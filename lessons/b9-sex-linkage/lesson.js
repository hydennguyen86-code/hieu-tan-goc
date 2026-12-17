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
      S.t(200, 34, '23 cặp NST ở người (46 NST)', '23 chromosome pairs in humans (46)', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(22, 66, 170, 126, { rx: 10, fill: '#1e293b', stroke: '#64748b', sw: 2 }),
      S.t(107, 102, '22 cặp thường', '22 autosome pairs', { size: 19, anchor: 'middle', fill: '#f8fafc', bold: true }),
      S.t(107, 152, 'Nam = Nữ', 'Same in M & F', { size: 19, anchor: 'middle', fill: '#94a3b8' }),
      S.rect(208, 66, 170, 126, { rx: 10, fill: '#312e81', stroke: '#818cf8', sw: 2 }),
      S.t(293, 102, '1 cặp giới tính', '1 sex pair', { size: 19, anchor: 'middle', fill: '#f8fafc', bold: true }),
      S.t(293, 152, 'Nữ XX · Nam XY', 'F XX · M XY', { size: 19, anchor: 'middle', fill: '#38bdf8', bold: true })
    ].join(''));
  }

  function figMeiosisSex() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.rect(22, 24, 156, 76, { rx: 10, fill: '#0c4a6e', stroke: '#38bdf8', sw: 2 }),
      S.t(100, 56, 'Bố: 44A + XY', 'Dad: 44A + XY', { size: 19, anchor: 'middle', fill: '#f8fafc', bold: true }),
      S.rect(222, 24, 156, 76, { rx: 10, fill: '#500724', stroke: '#f472b6', sw: 2 }),
      S.t(300, 56, 'Mẹ: 44A + XX', 'Mom: 44A + XX', { size: 19, anchor: 'middle', fill: '#f8fafc', bold: true }),
      S.rect(22, 126, 156, 72, { rx: 10, fill: '#1e293b', stroke: '#38bdf8', sw: 2 }),
      S.t(100, 156, '2 loại: X và Y', '2 types: X and Y', { size: 19, anchor: 'middle', fill: '#38bdf8', bold: true }),
      S.rect(222, 126, 156, 72, { rx: 10, fill: '#1e293b', stroke: '#f472b6', sw: 2 }),
      S.t(300, 156, '1 loại: chỉ X', '1 type: X only', { size: 19, anchor: 'middle', fill: '#f472b6', bold: true })
    ].join(''));
  }

  function figEnvSex() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 34, 'Ấp trứng rùa xanh theo nhiệt độ', 'Green turtle egg incubation', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 66, 170, 128, { rx: 10, fill: '#0c4a6e', stroke: '#38bdf8', sw: 2 }),
      S.t(105, 108, '< 28,5 °C', '< 28.5 °C', { size: 20, anchor: 'middle', fill: '#38bdf8', bold: true }),
      S.t(105, 156, 'Nở con đực', 'Hatches males', { size: 19, anchor: 'middle', fill: '#f8fafc' }),
      S.rect(210, 66, 170, 128, { rx: 10, fill: '#500724', stroke: '#f472b6', sw: 2 }),
      S.t(295, 108, '> 30,3 °C', '> 30.3 °C', { size: 20, anchor: 'middle', fill: '#f472b6', bold: true }),
      S.t(295, 156, 'Nở con cái', 'Hatches females', { size: 19, anchor: 'middle', fill: '#f8fafc' })
    ].join(''));
  }

  function figMorganCross() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Morgan (1910): lai phân tích F1', 'Morgan (1910): F1 testcross', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 62, 172, 134, { rx: 10, fill: '#1e293b', stroke: '#34d399', sw: 2 }),
      S.t(106, 102, '50% Xám, dài', '50% Grey, long', { size: 19, anchor: 'middle', fill: '#34d399', bold: true }),
      S.t(106, 152, 'BV / bv', 'BV / bv', { size: 20, anchor: 'middle', fill: '#f8fafc', bold: true }),
      S.rect(208, 62, 172, 134, { rx: 10, fill: '#1e293b', stroke: '#fb923c', sw: 2 }),
      S.t(294, 102, '50% Đen, cụt', '50% Black, short', { size: 19, anchor: 'middle', fill: '#fb923c', bold: true }),
      S.t(294, 152, 'bv / bv', 'bv / bv', { size: 20, anchor: 'middle', fill: '#f8fafc', bold: true })
    ].join(''));
  }

  function figLinkedChrom() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 34, 'Hai gene cùng nằm trên 1 NST', 'Two genes on one chromosome', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(80, 68, 240, 44, { rx: 22, fill: '#0c4a6e', stroke: '#38bdf8', sw: 2.5 }),
      S.t(145, 92, 'Gene B', 'Gene B', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(255, 92, 'Gene V', 'Gene V', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.rect(80, 136, 240, 44, { rx: 22, fill: '#3b1d4a', stroke: '#f472b6', sw: 2.5 }),
      S.t(145, 160, 'Gene b', 'Gene b', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(255, 160, 'Gene v', 'Gene v', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true })
    ].join(''));
  }

  function figSummary() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.rect(20, 22, 170, 82, { rx: 10, fill: '#0c4a6e', stroke: '#38bdf8', sw: 2 }),
      S.t(105, 52, 'NST giới tính', 'Sex chroms', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(105, 80, 'XX : XY = 1 : 1', 'XX : XY = 1 : 1', { size: 19, anchor: 'middle', fill: '#38bdf8' }),
      S.rect(210, 22, 170, 82, { rx: 10, fill: '#312e81', stroke: '#818cf8', sw: 2 }),
      S.t(295, 52, 'Môi trường', 'Environment', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(295, 80, 'Hormone, t°', 'Hormone, temp', { size: 19, anchor: 'middle', fill: '#c7d2fe' }),
      S.rect(42, 124, 316, 74, { rx: 10, fill: '#064e3b', stroke: '#34d399', sw: 2 }),
      S.t(200, 154, 'Di truyền liên kết: 1 : 1', 'Linkage: 1 : 1 ratio', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true })
    ].join(''));
  }

  function figConnectDivision() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 34, 'Giảm phân chia đôi cặp XY', 'Meiosis splits the XY pair', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(120, 62, 160, 46, { rx: 10, fill: '#1e293b', stroke: '#94a3b8', sw: 2 }),
      S.t(200, 86, '2n = 44A + XY', '2n = 44A + XY', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.rect(24, 134, 162, 62, { rx: 10, fill: '#500724', stroke: '#f472b6', sw: 2 }),
      S.t(105, 162, 'n = 22A + X', 'n = 22A + X', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.rect(214, 134, 162, 62, { rx: 10, fill: '#0c4a6e', stroke: '#38bdf8', sw: 2 }),
      S.t(295, 162, 'n = 22A + Y', 'n = 22A + Y', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true })
    ].join(''));
  }

  KL.registerLesson({
    id: 'b9-sex-linkage',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao tỉ lệ con trai và con gái xấp xỉ 1 : 1, và vì sao có những tính trạng luôn đi cùng nhau?',
      'Why is the boy-to-girl ratio roughly 1 : 1, and why do some traits always travel together?'
    ),
    terms: [
      q('NST thường (autosome)', 'Autosome'),
      q('NST giới tính (sex chromosome)', 'Sex chromosome'),
      q('Cơ chế xác định giới tính', 'Sex determination'),
      q('Di truyền liên kết', 'Genetic linkage'),
      q('Nhóm gene liên kết', 'Linkage group')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'NST giới tính, xác định giới tính', en: 'Sex chromosomes' }, url: 'https://www.youtube.com/watch?v=e3KfSys7AdI' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Di truyền liên kết', en: 'Genetic linkage' }, url: 'https://www.youtube.com/watch?v=M1ImY5oylGQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Cơ chế xác định giới tính', en: 'Sex determination' }, url: 'https://www.youtube.com/watch?v=tVzqGJj2NQs' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cơ chế xác định giới tính XX và XY', 'XX and XY sex determination explained'),
        url: 'https://www.youtube.com/results?search_query=XX+XY+sex+determination+biology+middle+school'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Thí nghiệm ruồi giấm của Morgan về liên kết gene', 'Thomas Hunt Morgan fruit fly genetic linkage'),
        url: 'https://www.youtube.com/results?search_query=Thomas+Hunt+Morgan+genetic+linkage+fruit+flies'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Một gia đình sinh liền ba con gái nên họ hàng trách người mẹ "không biết sinh con trai". Xét về bộ 46 nhiễm sắc thể ở người, lời trách đó đúng hay sai?',
          'A family has three daughters in a row, and relatives blame the mother for not having a son. Looking at the 46 human chromosomes, is that blame right or wrong?'
        ),
        prompt: q(
          'Giao tử của ai trực tiếp quyết định hợp tử phát triển thành con trai (XY) hay con gái (XX)?',
          'Whose gamete directly determines whether the zygote becomes a boy (XY) or a girl (XX)?'
        ),
        figure: { svg: figHook(), alt: q('22 cặp NST thường và 1 cặp NST giới tính ở người', '22 autosome pairs and 1 sex pair in humans') },
        options: [
          { text: q('Người mẹ, vì trứng lớn hơn và chứa nhiều tế bào chất hơn', 'The mother, because the egg is larger and holds more cytoplasm') },
          { text: q('Người bố, vì bố tạo hai loại tinh trùng mang X hoặc Y', 'The father, because he produces two sperm types carrying X or Y') },
          { text: q('Cả bố và mẹ đều tạo hai loại giao tử X và Y như nhau', 'Both parents make equal numbers of X and Y gametes') }
        ],
        answer: 1,
        reveal: q(
          'Lời trách người mẹ hoàn toàn sai về khoa học: mẹ (XX) chỉ tạo một loại trứng mang X, còn bố (XY) tạo tinh trùng mang X hoặc Y nên tinh trùng của bố mới quyết định giới tính con.',
          'Blaming the mother is scientifically wrong: the mother (XX) makes only X eggs, while the father (XY) makes X or Y sperm, so the sperm decides the child’s sex.'
        )
      },
      explore: {
        intro: q(
          'Thử ghép từng loại tinh trùng của bố với trứng của mẹ, rồi xem bảng đủ 4 tổ hợp để thấy vì sao tỉ lệ trai : gái xấp xỉ 1 : 1.',
          'Pair each sperm type from the father with the mother’s egg, then inspect all 4 combinations to see why the boy : girl ratio is roughly 1 : 1.'
        ),
        widget: 'b9-sex-linkage/sex-determiner',
        tasks: [
          { id: 'b9sl-t1', auto: true, text: q('Ghép tinh trùng 22A + X với trứng 22A + X để tạo hợp tử nữ.', 'Pair sperm 22A + X with egg 22A + X to form a female zygote.') },
          { id: 'b9sl-t2', auto: true, text: q('Chuyển sang tinh trùng 22A + Y để tạo hợp tử nam 44A + XY.', 'Switch to sperm 22A + Y to form a male zygote 44A + XY.') },
          { id: 'b9sl-t3', auto: true, text: q('Mở bảng đủ 4 tổ hợp và kiểm tra tỉ lệ lí thuyết XX : XY.', 'Open all 4 combinations and check the theoretical XX : XY ratio.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('1. NST giới tính và cơ chế xác định giới tính', '1. Sex chromosomes and sex determination'),
            items: [
              {
                svg: figMeiosisSex(),
                alt: q('Giảm phân ở bố XY tạo X và Y, mẹ XX chỉ tạo X', 'Meiosis in XY father makes X and Y; XX mother makes only X'),
                text: q('Bố (XY) tạo tinh trùng X, Y ngang nhau; mẹ (XX) chỉ tạo trứng X nên con đạt 1 : 1.', 'Father (XY) makes equal X, Y sperm; mother (XX) makes X eggs, giving 1 : 1.')
              },
              {
                svg: figEnvSex(),
                alt: q('Nhiệt độ ấp trứng rùa xanh ảnh hưởng giới tính con nở', 'Incubation temperature affects green turtle offspring sex'),
                text: q('Ngoài NST (XY, ZW, XO, bội thể ong), hormone và nhiệt độ ấp trứng cũng tác động giới tính.', 'Beyond chromosomes (XY, ZW, XO, bee ploidy), hormones and temperature also shape sex.')
              }
            ]
          },
          {
            type: 'chain',
            title: q('2. Di truyền liên kết (thí nghiệm Morgan, 1910)', '2. Genetic linkage (Morgan’s 1910 experiment)'),
            items: [
              {
                svg: figMorganCross(),
                alt: q('Lai phân tích ruồi giấm đực F1 cho tỉ lệ 1 : 1', 'Testcross of F1 male fruit fly gives 1 : 1 ratio'),
                text: q('Lai phân tích đực F1 xám, dài chỉ cho 50% xám, dài : 50% đen, cụt (1 : 1).', 'Testcrossing F1 grey-long males gave 50% grey-long : 50% black-vestigial (1 : 1).')
              },
              {
                svg: figLinkedChrom(),
                alt: q('Các gene B và V cùng nằm trên một NST nên đi cùng nhau', 'Genes B and V lie on one chromosome and travel together'),
                text: q('Các gene cùng trên một NST di truyền cùng nhau, giúp chọn giống giữ nhóm tính trạng tốt.', 'Genes on one chromosome inherit together, keeping desirable trait groups intact.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q(
              'Phân biệt nhanh: nếu hai cặp gene phân li độc lập, lai phân tích dị hợp 2 cặp cho 4 kiểu hình (1 : 1 : 1 : 1); khi liên kết hoàn toàn, chỉ còn 2 kiểu hình (1 : 1).',
              'Quick contrast: independent assortment gives 4 testcross phenotypes (1 : 1 : 1 : 1); complete linkage leaves only 2 phenotypes (1 : 1).'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b9sl-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Ở người, bộ nhiễm sắc thể trong tế bào sinh dưỡng bình thường của nam giới được viết như thế nào?',
                'How is the chromosome set of a normal human male body cell written?'
              ),
              options: [
                { text: q('22A + XY (tổng cộng 23 chiếc)', '22A + XY (23 chromosomes total)'), feedback: q('22A + X hoặc 22A + Y là bộ đơn bội trong tinh trùng, không phải tế bào sinh dưỡng.', '22A + X or 22A + Y is the haploid sperm set, not a body cell.') },
                { text: q('44A + XY (gồm 44 NST thường và 1 cặp XY)', '44A + XY (44 autosomes plus 1 XY pair)'), correct: true, feedback: q('Chính xác! Tế bào sinh dưỡng có 46 NST gồm 22 cặp thường (44A) và cặp giới tính XY.', 'Spot on! A body cell has 46 chromosomes: 22 autosome pairs (44A) and the XY pair.') },
                { text: q('44A + XX (gồm 44 NST thường và 1 cặp XX)', '44A + XX (44 autosomes plus 1 XX pair)'), feedback: q('44A + XX là bộ nhiễm sắc thể của nữ giới.', '44A + XX is the female chromosome set.') },
                { text: q('46A + XY (gồm 46 NST thường và 1 cặp XY)', '46A + XY (46 autosomes plus 1 XY pair)'), feedback: q('46 đã là tổng số NST của người, không phải số NST thường.', '46 is already the human total, not the autosome count.') }
              ],
              explain: q('Người có 2n = 46 gồm 44 NST thường (22 cặp) và 2 NST giới tính: nam 44A + XY, nữ 44A + XX.', 'Humans have 2n = 46: 44 autosomes (22 pairs) and 2 sex chromosomes, 44A + XY in males and 44A + XX in females.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b9sl-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Trong thí nghiệm năm 1910 của Morgan trên ruồi giấm, vì sao lai phân tích đực F1 chỉ cho 2 kiểu hình tỉ lệ 1 : 1?',
                'In Morgan’s 1910 fruit fly testcross, why did crossing F1 males produce only 2 phenotypes in a 1 : 1 ratio?'
              ),
              options: [
                { text: q('Do ruồi cái thân đen cánh cụt tạo ra tới bốn loại giao tử khác nhau', 'Because black, vestigial females produced four different gamete types'), feedback: q('Cơ thể đồng hợp lặn bv/bv chỉ tạo một loại giao tử bv.', 'A homozygous recessive bv/bv female makes only one gamete type, bv.') },
                { text: q('Hai cặp gene cùng nằm trên một cặp NST', 'Both gene pairs lie on one chromosome pair'), correct: true, feedback: q('Đúng rồi! Hai gene liên kết trên cùng NST nên đực F1 chỉ tạo hai loại giao tử BV và bv.', 'Right! Linked genes on one chromosome mean the F1 male makes only BV and bv gametes.') },
                { text: q('Do nhiệt độ phòng thí nghiệm làm chết hết hai kiểu hình tổ hợp mới', 'Because lab temperature killed off the two recombinant phenotypes'), feedback: q('Không có kiểu hình nào bị chết; đây là hiện tượng di truyền liên kết.', 'No phenotypes died; the ratio reflects genetic linkage.') },
                { text: q('Do tính trạng kích thước cánh luôn di truyền theo mẹ qua tế bào chất', 'Because wing size is always inherited from the mother through cytoplasm'), feedback: q('Hai tính trạng đều do gene trên NST trong nhân quy định.', 'Both traits are controlled by nuclear chromosomes.') }
              ],
              explain: q('Khi các gene nằm trên cùng một NST, chúng phân li cùng nhau trong giảm phân và di truyền theo nhóm.', 'Genes on the same chromosome segregate together during meiosis and are inherited as a group.')
            }
          }
        ]
      },
      summary: {
        figure: { svg: figSummary(), alt: q('Tóm tắt NST giới tính, yếu tố môi trường và di truyền liên kết', 'Summary of sex chromosomes, environment, and genetic linkage') },
        keyPoints: [
          { svg: figHook(), alt: q('22 cặp NST thường và 1 cặp NST giới tính', '22 autosome pairs and 1 sex pair'), text: q('Người có 44A + XX (nữ) và 44A + XY (nam).', 'Humans have 44A + XX (female) and 44A + XY (male).') },
          { svg: figMeiosisSex(), alt: q('Bố tạo X và Y tỉ lệ 1 : 1', 'Father makes X and Y in 1 : 1 ratio'), text: q('Tinh trùng X hoặc Y của bố quyết định tỉ lệ 1 : 1.', 'Father’s X or Y sperm sets the 1 : 1 ratio.') },
          { svg: figEnvSex(), alt: q('Nhiệt độ ảnh hưởng giới tính rùa xanh', 'Temperature affects green turtle sex'), text: q('Hormone và nhiệt độ có thể tác động phân hoá giới tính.', 'Hormones and temperature can influence sex differentiation.') },
          { svg: figLinkedChrom(), alt: q('Hai gene trên một NST', 'Two genes on one chromosome'), text: q('Gene cùng trên một NST di truyền liên kết thành nhóm.', 'Genes on one chromosome inherit together as a linkage group.') }
        ],
        links: [
          {
            lesson: 'b9-chromosomes-division',
            note: q('Giảm phân (Bài 43) tách cặp XY thành tinh trùng X và Y ngang nhau; thụ tinh khôi phục bộ 2n.', 'Meiosis (Lesson 43) splits the XY pair into equal X and Y sperm; fertilization restores 2n.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b9sl-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figConnectDivision(), alt: q('Giảm phân tách 44A + XY thành 22A + X và 22A + Y', 'Meiosis splits 44A + XY into 22A + X and 22A + Y') },
            prompt: q(
              'Liên hệ Bài 43 (Nguyên phân và giảm phân): quá trình nào tách cặp XY của bố thành hai loại tinh trùng 22A + X và 22A + Y?',
              'Connecting to Lesson 43 (Mitosis and meiosis): which process splits the father’s XY pair into 22A + X and 22A + Y sperm?'
            ),
            options: [
              { text: q('Nguyên phân ở tế bào da giúp tăng gấp đôi số lượng nhiễm sắc thể', 'Mitosis in skin cells that doubles the chromosome count'), feedback: q('Nguyên phân giữ nguyên bộ 2n = 44A + XY, không tạo giao tử đơn bội.', 'Mitosis keeps 2n = 44A + XY and does not form haploid gametes.') },
              { text: q('Giảm phân ở cơ quan sinh sản tạo giao tử đơn bội mang X hoặc Y', 'Meiosis in reproductive organs forming haploid gametes with X or Y'), correct: true, feedback: q('Chuẩn xác! Giảm phân phân li cặp XY về hai tế bào con tạo tỉ lệ 1 X : 1 Y.', 'Exact! Meiosis segregates X and Y into separate gametes in a 1 : 1 ratio.') },
              { text: q('Thụ tinh giữa hai tế bào sinh dưỡng trong cơ thể người bố', 'Fertilization between two body cells inside the father'), feedback: q('Thụ tinh là sự kết hợp tinh trùng và trứng, diễn ra sau khi giao tử đã hình thành.', 'Fertilization combines sperm and egg after gametes have already formed.') },
              { text: q('Tái bản DNA làm mất đi một chiếc NST Y trước khi phân chia', 'DNA replication that removes one Y chromosome before division'), feedback: q('Tái bản DNA nhân đôi vật chất di truyền chứ không xoá NST Y.', 'DNA replication duplicates genetic material rather than deleting Y.') }
            ],
            explain: q('Nhờ giảm phân phân li đồng đều cặp NST giới tính XY, bố tạo ra 50% tinh trùng 22A + X và 50% tinh trùng 22A + Y.', 'Because meiosis segregates XY evenly, the father makes 50% 22A + X and 50% 22A + Y sperm.')
          },
          {
            id: 'b9sl-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Bạn Nam nói: "Ở mọi loài động vật có xương sống và côn trùng, con đực luôn có cặp XY và con cái luôn có cặp XX." Nhận xét nào chỉ ra đúng chỗ sai?',
              'Nam says: "In all vertebrates and insects, males are always XY and females are always XX." Which statement pinpoints the error?'
            ),
            options: [
              { text: q('Chim đực ZZ cái ZW, ong đực n, châu chấu đực XO', 'Birds ZZ/ZW, male bees n, male grasshoppers XO'), correct: true, feedback: q('Chính xác! Cơ chế xác định giới tính rất đa dạng giữa các nhóm sinh vật.', 'Correct! Sex-determination systems vary widely across animal groups.') },
              { text: q('Sai ở chỗ con người không dùng hệ XY mà dùng hệ ZZ và ZW', 'Wrong because humans do not use XY but instead use ZZ and ZW'), feedback: q('Người, thú và ruồi giấm đều dùng hệ XY ở đực và XX ở cái.', 'Humans, mammals, and fruit flies all use XY males and XX females.') },
              { text: q('Đúng hoàn toàn vì cặp XY là quy luật duy nhất của giới động vật', 'Completely right because XY is the only rule in the animal kingdom'), feedback: q('Chim, ong, kiến và châu chấu không theo kiểu đực XY, cái XX.', 'Birds, bees, ants, and grasshoppers do not follow XY male / XX female.') },
              { text: q('Sai ở chỗ con cái ở người mang cặp XY còn con đực mang cặp XX', 'Wrong because human females carry XY and males carry XX'), feedback: q('Ở người, nữ mang XX còn nam mang XY.', 'In humans, females are XX and males are XY.') }
            ],
            explain: q('SGK nêu bốn kiểu chính: XY/XX (người, thú, ruồi giấm), ZZ/ZW (chim), mức bội thể (ong, kiến), và XO/XX (châu chấu, tôm).', 'The textbook lists four main systems: XY/XX (humans, mammals, fruit flies), ZZ/ZW (birds), ploidy (bees, ants), and XO/XX (grasshoppers, shrimp).')
          },
          {
            id: 'b9sl-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Điều gì xảy ra nếu ấp trứng rùa xanh (Vích) ở nhiệt độ ổn định trên 30,3 °C suốt giai đoạn phân hoá giới tính?',
              'What happens if green sea turtle eggs are incubated steadily above 30.3 °C during sex differentiation?'
            ),
            options: [
              { text: q('Tỉ lệ rùa con nở ra vẫn luôn giữ đúng 50% đực và 50% cái', 'The hatchling ratio still stays strictly 50% male and 50% female'), feedback: q('Tỉ lệ 50% đực : 50% cái ở rùa xanh chỉ xuất hiện trong khoảng 28,5 °C – 30,3 °C.', 'The 50% : 50% ratio in green turtles occurs only between 28.5 °C and 30.3 °C.') },
              { text: q('Trứng rùa sẽ nở ra toàn bộ hoặc hầu hết là rùa cái', 'The eggs will hatch as females'), correct: true, feedback: q('Đúng vậy! Trên 30,3 °C trứng rùa xanh nở con cái, còn dưới 28,5 °C nở con đực.', 'Yes! Above 30.3 °C green turtle eggs hatch females, while below 28.5 °C they hatch males.') },
              { text: q('Trứng rùa sẽ nở ra toàn bộ là rùa đực do nhiệt độ cao', 'The eggs will hatch entirely as males due to high heat'), feedback: q('Rùa xanh nở con đực khi nhiệt độ ấp dưới 28,5 °C, không phải trên 30,3 °C.', 'Green turtles hatch males below 28.5 °C, not above 30.3 °C.') },
              { text: q('Bộ NST của rùa con tự biến đổi từ loài rùa sang loài khác', 'The hatchlings’ chromosomes turn into a different species'), feedback: q('Nhiệt độ ảnh hưởng đến phân hoá giới tính, không làm đổi loài.', 'Temperature affects sex differentiation, not species identity.') }
            ],
            explain: q('Ở rùa xanh, nhiệt độ ấp < 28,5 °C cho con đực, > 30,3 °C cho con cái, và 28,5 °C – 30,3 °C cho tỉ lệ 50% : 50%.', 'In green turtles, < 28.5 °C yields males, > 30.3 °C yields females, and 28.5 °C – 30.3 °C yields 50% : 50%.')
          },
          {
            id: 'b9sl-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: q(
              'Một ruồi giấm đực có kiểu gene liên kết hoàn toàn BV/bv giảm phân bình thường. Tỉ lệ mỗi loại giao tử tạo ra là bao nhiêu?',
              'A male fruit fly with completely linked genotype BV/bv undergoes normal meiosis. What is the proportion of each gamete type?'
            ),
            options: [
              { text: q('25% BV : 25% Bv : 25% bV : 25% bv', '25% BV : 25% Bv : 25% bV : 25% bv'), feedback: q('Đó là tỉ lệ khi hai cặp gene phân li độc lập trên hai cặp NST khác nhau.', 'That ratio occurs only when two gene pairs assort independently on different chromosomes.') },
              { text: q('50% BV : 50% bv', '50% BV : 50% bv'), correct: true, feedback: q('Chuẩn! Vì B đi cùng V và b đi cùng v trên hai chiếc của một cặp NST.', 'Correct! B stays with V and b stays with v on the two homologous chromosomes.') },
              { text: q('75% BV : 25% bv', '75% BV : 25% bv'), feedback: q('Hai chiếc của cặp NST tương đồng phân li đều nhau về hai phía, nên tỉ lệ là 50% : 50%.', 'Homologous chromosomes segregate evenly, giving 50% : 50%.') },
              { text: q('100% BV vì gene trội luôn lấn át gene lặn khi tạo giao tử', '100% BV because dominant genes always override recessive ones in gametes'), feedback: q('Cả hai chiếc mang BV và bv đều được chia đều vào các giao tử.', 'Both the BV and bv chromosomes are distributed equally into gametes.') }
            ],
            explain: q('Khi liên kết hoàn toàn, cơ thể BV/bv chỉ tạo 2 loại giao tử BV và bv với tỉ lệ bằng nhau 1 : 1 (50% : 50%).', 'With complete linkage, BV/bv produces only two gamete types, BV and bv, in an equal 1 : 1 (50% : 50%) ratio.')
          },
          {
            id: 'b9sl-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Vì sao hiện tượng di truyền liên kết lại có ý nghĩa lớn trong chọn giống cây trồng và vật nuôi?',
              'Why is genetic linkage valuable in crop and livestock breeding?'
            ),
            options: [
              { text: q('Giúp làm tăng số lượng biến dị tổ hợp gấp bốn lần so với bình thường', 'It multiplies recombinant variations fourfold compared to normal'), feedback: q('Di truyền liên kết làm hạn chế biến dị tổ hợp, không làm tăng lên.', 'Genetic linkage limits recombinant variation rather than increasing it.') },
              { text: q('Giữ ổn định nhóm tính trạng tốt đi cùng nhau', 'Keeps groups of desirable traits together'), correct: true, feedback: q('Tốt lắm! Nhờ liên kết, các gene có lợi nằm gần nhau trên một NST sẽ di truyền bền vững cùng nhau.', 'Well done! Linked beneficial genes on one chromosome are inherited together stably.') },
              { text: q('Giúp biến đổi toàn bộ gene lặn có hại thành gene trội có lợi ngay lập tức', 'It instantly turns all harmful recessive alleles into helpful dominant ones'), feedback: q('Liên kết chỉ phản ánh vị trí các gene trên NST, không biến đổi bản chất allele.', 'Linkage reflects gene location on a chromosome and does not alter allele identity.') },
              { text: q('Giúp loại bỏ hoàn toàn vai trò của cặp nhiễm sắc thể giới tính', 'It completely removes the role of sex chromosomes'), feedback: q('Di truyền liên kết xảy ra trên cả NST thường lẫn NST giới tính.', 'Linkage happens on both autosomes and sex chromosomes.') }
            ],
            explain: q('Di truyền liên kết đảm bảo sự di truyền bền vững của từng nhóm tính trạng tốt và hỗ trợ lập bản đồ gene.', 'Genetic linkage preserves clusters of desirable traits reliably and helps build gene maps.')
          },
          {
            id: 'b9sl-p6',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Nếu một gia đình đã sinh hai con trai liên tiếp, xác suất lí thuyết để người con thứ ba là con gái bằng bao nhiêu?',
              'If a family already has two sons in a row, what is the theoretical probability that their third child is a girl?'
            ),
            options: [
              { text: q('100%, vì đã sinh hai trai nên lần thứ ba chắc chắn phải bù lại con gái', '100%, because after two boys the third must balance out as a girl'), feedback: q('Mỗi lần thụ tinh là một sự kiện độc lập, không "ghi nhớ" các lần sinh trước.', 'Each fertilization is independent and does not remember earlier births.') },
              { text: q('25%, vì tinh trùng mang X đã bị dùng bớt ở hai lần trước', '25%, because X sperm were partially used up in the first two births'), feedback: q('Cơ thể bố luôn tạo số tinh trùng X và Y ngang nhau ở mỗi lần thụ tinh.', 'The father continually produces equal X and Y sperm.') },
              { text: q('50%, vì mỗi lần thụ tinh là độc lập', '50%, because each fertilization is independent'), correct: true, feedback: q('Tuyệt vời! Các lần thụ tinh độc lập nhau nên tỉ lệ lí thuyết mỗi lần luôn là 50% : 50%.', 'Great! Each fertilization is independent, so the theoretical chance stays 50% : 50%.') },
              { text: q('0%, vì gia đình đó chỉ có thể sinh toàn con trai', '0%, because that family can only have boys'), feedback: q('Người bố bình thường (XY) vẫn tạo cả tinh trùng X và tinh trùng Y.', 'A normal XY father still produces both X and Y sperm.') }
            ],
            explain: q('Mỗi lần thụ tinh độc lập, xác suất tinh trùng X gặp trứng X luôn xấp xỉ 50% (tỉ lệ 1 : 1 trên số lượng lớn).', 'Each fertilization is independent, so the chance of an X sperm meeting an X egg stays roughly 50% (1 : 1 across large samples).')
          }
        ]
      },
      apply: {
        intro: q(
          'Vận dụng kiến thức về NST giới tính và yếu tố ảnh hưởng giới tính vào chăn nuôi và đời sống.',
          'Apply knowledge of sex chromosomes and sex-influencing factors to farming and everyday life.'
        ),
        mission: q(
          'Giải thích ứng dụng điều khiển giới tính trong nông nghiệp và đánh giá quan niệm dân gian về sinh con trai, con gái.',
          'Explain agricultural sex-control applications and evaluate traditional beliefs about having sons or daughters.'
        ),
        questions: [
          {
            id: 'b9sl-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Trong nghề nuôi tằm lấy tơ, người nuôi thường ưu tiên chọn nuôi nhiều tằm đực hơn tằm cái. Vì sao việc điều khiển tỉ lệ giới tính lại có lợi ở đây?',
              'In silkworm farming for silk, farmers prefer raising more male silkworms than females. Why is controlling the sex ratio useful here?'
            ),
            options: [
              { text: q('Tằm đực cho năng suất tơ cao hơn tằm cái', 'Male silkworms yield more silk than females'), correct: true, feedback: q('Chính xác! Điều khiển giới tính vật nuôi giúp nâng cao hiệu quả kinh tế theo mục tiêu sản xuất.', 'Right! Managing livestock sex ratios boosts production efficiency for each farming goal.') },
              { text: q('Vì tằm đực không cần ăn lá dâu mà vẫn tự nhả tơ quanh năm', 'Because male silkworms spin silk year-round without eating mulberry leaves'), feedback: q('Tằm đực vẫn cần ăn lá dâu để sinh trưởng và tạo kén tơ.', 'Male silkworms still need mulberry leaves to grow and spin cocoons.') },
              { text: q('Vì tằm cái không có nhiễm sắc thể giới tính nên không thể tạo kén', 'Because female silkworms lack sex chromosomes and cannot spin cocoons'), feedback: q('Tằm cái vẫn có NST giới tính và tạo kén, nhưng năng suất tơ thấp hơn tằm đực.', 'Female silkworms have sex chromosomes and spin cocoons, just with lower silk yield.') },
              { text: q('Vì chỉ có tằm đực mới có thể lai tạo ra thế hệ trứng tiếp theo', 'Because only male silkworms can produce the next generation of eggs'), feedback: q('Cần cả tằm đực và tằm cái để duy trì đàn giống sinh sản.', 'Both males and females are needed to maintain breeding stock.') }
            ],
            explain: q('Hiểu cơ chế xác định giới tính giúp chăn nuôi chủ động chọn giới tính cho năng suất cao: tằm đực lấy tơ, bê cái lấy sữa, bê đực lấy thịt.', 'Understanding sex determination lets farms favor higher-yield sexes: male silkworms for silk, female calves for milk, male calves for meat.')
          },
          {
            id: 'b9sl-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Một số trang trại cá vàng dùng hormone methyltestosterone tác động ở giai đoạn sớm để chuyển cá cái thành cá đực có màu sắc đẹp. Cách làm này dựa trên cơ sở nào?',
              'Some goldfish farms apply methyltestosterone early on to turn females into brightly colored males. What biological basis does this use?'
            ),
            options: [
              { text: q('Hormone thay đổi hoàn toàn số lượng cặp NST thường trong tế bào cá', 'The hormone changes the total number of autosome pairs in fish cells'), feedback: q('Hormone không làm tăng hay giảm số lượng NST thường.', 'Hormones do not add or remove autosome pairs.') },
              { text: q('Hormone (môi trường trong) tác động phân hoá giới tính', 'Hormones (internal factor) influence sex differentiation'), correct: true, feedback: q('Chuẩn xác! SGK nêu ví dụ methyltestosterone làm cá vàng cái chuyển thành cá đực.', 'Spot on! The textbook cites methyltestosterone turning female goldfish into males.') },
              { text: q('Hormone giúp tạo ra hiện tượng di truyền liên kết giữa các gene màu sắc', 'The hormone creates genetic linkage between color genes'), feedback: q('Di truyền liên kết do vị trí gene trên NST, không phải do bổ sung hormone.', 'Linkage depends on gene position on chromosomes, not added hormones.') },
              { text: q('Cá vàng là loài không có NST nên chỉ dựa vào thức ăn để đổi giới tính', 'Goldfish lack chromosomes and rely solely on food to switch sex'), feedback: q('Cá vàng vẫn có bộ NST đầy đủ; hormone chỉ tác động đến quá trình phân hoá giới tính.', 'Goldfish have a full chromosome set; hormones influence the differentiation pathway.') }
            ],
            explain: q('Sự phân hoá giới tính chịu ảnh hưởng của cả cặp NST giới tính lẫn nhân tố môi trường trong (hormone) và môi trường ngoài (nhiệt độ, ánh sáng).', 'Sex differentiation is shaped by sex chromosomes plus internal factors (hormones) and external factors (temperature, light).')
          },
          {
            id: 'b9sl-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q(
              'Em hãy viết 2–3 câu giải thích ngắn gọn cho một người lớn hiểu vì sao không nên đổ lỗi cho người phụ nữ khi gia đình chỉ sinh toàn con gái.',
              'Write 2–3 concise sentences explaining to an adult why a woman should never be blamed when a family has only daughters.'
            ),
            points: [
              q('Nêu được mẹ (XX) chỉ tạo một loại trứng mang X.', 'State that the mother (XX) makes only X eggs.'),
              q('Nêu được bố (XY) tạo hai loại tinh trùng X và Y tỉ lệ ngang nhau.', 'State that the father (XY) makes X and Y sperm equally.'),
              q('Kết luận giới tính con do tinh trùng X hay Y thụ tinh ngẫu nhiên quyết định.', 'Conclude that random X or Y sperm fertilization decides the child’s sex.')
            ],
            model: q(
              'Ở người, mẹ (XX) chỉ tạo trứng X, còn bố (XY) tạo tinh trùng X và Y ngang nhau. Con trai hay con gái phụ thuộc ngẫu nhiên vào tinh trùng X hay Y thụ tinh với trứng, nên đổ lỗi cho người mẹ là sai khoa học.',
              'In humans, the mother (XX) makes only X eggs, while the father (XY) makes equal X and Y sperm. Random sperm fertilization decides the child’s sex, so blaming the mother is wrong.'
            ),
            explain: q('Giới tính con ở người do tinh trùng mang X hay Y từ bố kết hợp ngẫu nhiên với trứng X từ mẹ quyết định.', 'Human sex is randomly determined by whether an X or Y sperm from the father fertilizes the mother’s X egg.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b9sl-r1', front: q('Bộ NST của nam và nữ ở người khác nhau ở cặp nào?', 'Which chromosome pair differs between human males and females?'), back: q('22 cặp NST thường giống nhau; khác ở 1 cặp NST giới tính: nữ 44A + XX, nam 44A + XY.', '22 autosome pairs match; 1 sex pair differs: female 44A + XX, male 44A + XY.') },
          { id: 'b9sl-r2', front: q('Vì sao tỉ lệ con trai : con gái ở người xấp xỉ 1 : 1?', 'Why is the human boy : girl ratio roughly 1 : 1?'), back: q('Bố tạo 50% tinh trùng X và 50% tinh trùng Y; mẹ chỉ tạo trứng X; thụ tinh ngẫu nhiên tạo 1 XX : 1 XY.', 'Father makes 50% X and 50% Y sperm; mother makes only X eggs; random fertilization yields 1 XX : 1 XY.') },
          { id: 'b9sl-r3', front: q('Kể 3 kiểu xác định giới tính ngoài kiểu XY/XX.', 'Name 3 sex-determination systems besides XY/XX.'), back: q('ZZ đực / ZW cái (chim); đơn bội n đực / lưỡng bội 2n cái (ong, kiến); XO đực / XX cái (châu chấu, tôm).', 'ZZ male / ZW female (birds); haploid n male / diploid 2n female (bees, ants); XO male / XX female (grasshoppers, shrimp).') },
          { id: 'b9sl-r4', front: q('Nhiệt độ ấp trứng ảnh hưởng đến rùa xanh như thế nào?', 'How does incubation temperature affect green turtles?'), back: q('< 28,5 °C nở con đực; > 30,3 °C nở con cái; 28,5 °C – 30,3 °C cho tỉ lệ 50% : 50%.', '< 28.5 °C hatches males; > 30.3 °C hatches females; 28.5 °C – 30.3 °C gives 50% : 50%.') },
          { id: 'b9sl-r5', front: q('Di truyền liên kết là gì?', 'What is genetic linkage?'), back: q('Là hiện tượng các gene cùng nằm trên một NST phân li cùng nhau trong giảm phân và di truyền theo nhóm.', 'Genes located on the same chromosome segregate together during meiosis and are inherited as a group.') },
          { id: 'b9sl-r6', front: q('Lai phân tích đực F1 (BV/bv) trong thí nghiệm Morgan cho tỉ lệ nào?', 'What ratio did Morgan’s testcross of F1 males (BV/bv) yield?'), back: q('1 thân xám, cánh dài : 1 thân đen, cánh cụt (50% : 50%), khác tỉ lệ 1 : 1 : 1 : 1 của phân li độc lập.', '1 grey, long-winged : 1 black, vestigial (50% : 50%), unlike the 1 : 1 : 1 : 1 independent ratio.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
