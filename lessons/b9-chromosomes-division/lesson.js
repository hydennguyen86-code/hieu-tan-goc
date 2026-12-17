(function (root) {
  'use strict';
  var KL = root.KL;
  var S = KL.svg;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function tile(inner) {
    return '<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg"><rect width="340" height="190" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }

  var figHook = S.card(
    '<rect x="16" y="22" width="174" height="176" rx="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
    S.t(103, 62, 'Người (Human)', 'Human', { size: 19, weight: 700, fill: '#1e3a8a' }) +
    S.t(103, 126, '2n = 46 NST', '2n = 46 chr.', { size: 20, weight: 700, fill: '#1d4ed8' }) +
    '<rect x="210" y="22" width="174" height="176" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(297, 62, 'Gà (Chicken)', 'Chicken', { size: 19, weight: 700, fill: '#92400e' }) +
    S.t(297, 126, '2n = 78 NST', '2n = 78 chr.', { size: 20, weight: 700, fill: '#b45309' }),
    220
  );

  var figChromStruct = tile(
    '<rect x="16" y="20" width="308" height="150" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(170, 56, 'NST kép ở kì giữa', 'Metaphase chromosome', { size: 20, weight: 700, fill: '#0c4a6e' }) +
    S.t(170, 102, '2 chromatid chị em + tâm động', '2 sister chromatids + centromere', { size: 19, fill: '#0369a1' }) +
    S.t(170, 142, 'Cấu tạo: DNA + protein histone', 'Made of DNA + histone proteins', { size: 19, fill: '#334155' })
  );

  var figPloidy = tile(
    '<rect x="14" y="22" width="148" height="146" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(88, 64, 'Lưỡng bội 2n', 'Diploid 2n', { size: 19, weight: 700, fill: '#166534' }) +
    S.t(88, 120, 'TB sinh dưỡng', 'Body cells', { size: 19, fill: '#15803d' }) +
    '<rect x="178" y="22" width="148" height="146" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(252, 64, 'Đơn bội n', 'Haploid n', { size: 19, weight: 700, fill: '#92400e' }) +
    S.t(252, 120, 'Giao tử', 'Gametes', { size: 19, fill: '#b45309' })
  );

  var figMitosis = tile(
    '<circle cx="72" cy="95" r="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
    S.t(72, 90, '1 TB 2n', '1 cell 2n', { size: 19, weight: 700, fill: '#1e3a8a' }) +
    S.arrow(114, 95, 172, 95, '#16a34a', 4) +
    '<circle cx="242" cy="54" r="32" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(242, 50, '2n', '2n', { size: 20, weight: 700, fill: '#166534' }) +
    '<circle cx="242" cy="136" r="32" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(242, 132, '2n', '2n', { size: 20, weight: 700, fill: '#166534' })
  );

  var figMeiosis = tile(
    '<circle cx="64" cy="95" r="34" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
    S.t(64, 90, '1 TB 2n', '1 cell 2n', { size: 19, weight: 700, fill: '#1e3a8a' }) +
    S.arrow(104, 95, 152, 95, '#d97706', 4) +
    '<circle cx="198" cy="54" r="28" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(198, 50, 'n', 'n', { size: 20, weight: 700, fill: '#92400e' }) +
    '<circle cx="274" cy="54" r="28" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(274, 50, 'n', 'n', { size: 20, weight: 700, fill: '#92400e' }) +
    '<circle cx="198" cy="136" r="28" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(198, 132, 'n', 'n', { size: 20, weight: 700, fill: '#92400e' }) +
    '<circle cx="274" cy="136" r="28" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(274, 132, 'n', 'n', { size: 20, weight: 700, fill: '#92400e' })
  );

  var figSummary = S.card(
    '<rect x="16" y="18" width="176" height="184" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(104, 52, 'Nguyên phân', 'Mitosis', { size: 19, weight: 700, fill: '#166534' }) +
    S.t(104, 104, '1 TB 2n → 2 TB 2n', '1 (2n) → 2 (2n)', { size: 19, fill: '#15803d' }) +
    S.t(104, 156, 'Sinh trưởng · Vô tính', 'Growth · Asexual', { size: 19, fill: '#334155' }) +
    '<rect x="208" y="18" width="176" height="184" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(296, 52, 'Giảm phân', 'Meiosis', { size: 19, weight: 700, fill: '#92400e' }) +
    S.t(296, 104, '1 TB 2n → 4 TB n', '1 (2n) → 4 (n)', { size: 19, fill: '#b45309' }) +
    S.t(296, 156, 'Tạo giao tử · Đa dạng', 'Gametes · Diversity', { size: 19, fill: '#334155' }),
    220
  );

  var figConnect = S.card(
    '<rect x="16" y="34" width="154" height="142" rx="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
    S.t(93, 76, 'Bài 39: Tái bản DNA', 'L39: DNA replication', { size: 19, weight: 700, fill: '#1e3a8a' }) +
    S.t(93, 130, '1 DNA → 2 DNA giống', '1 DNA → 2 copies', { size: 19, fill: '#1d4ed8' }) +
    S.arrow(176, 105, 224, 105, '#0f766e', 4) +
    '<rect x="230" y="34" width="154" height="142" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(307, 76, 'Bài 42–43: NST kép', 'L42–43: Chromosomes', { size: 19, weight: 700, fill: '#166534' }) +
    S.t(307, 130, '2 chromatid chị em', '2 sister chromatids', { size: 19, fill: '#15803d' }),
    210
  );

  KL.registerLesson({
    id: 'b9-chromosomes-division',
    version: 1,
    minutes: 30,
    summary: q(
      'Nhiễm sắc thể đóng gói DNA thế nào, và vì sao nguyên phân tạo 2 tế bào 2n còn giảm phân tạo 4 tế bào n?',
      'How do chromosomes pack DNA, and why does mitosis make 2 diploid cells while meiosis makes 4 haploid cells?'
    ),
    terms: [
      q('nhiễm sắc thể (NST)', 'chromosome'),
      q('chromatid chị em', 'sister chromatids'),
      q('tâm động', 'centromere'),
      q('bộ NST lưỡng bội (2n)', 'diploid set (2n)'),
      q('bộ NST đơn bội (n)', 'haploid set (n)'),
      q('nguyên phân', 'mitosis'),
      q('giảm phân', 'meiosis')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Nhiễm sắc thể', en: 'Chromosomes' }, url: 'https://www.youtube.com/watch?v=m153-DpIfVE' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Nguyên phân và giảm phân', en: 'Mitosis and meiosis' }, url: 'https://www.youtube.com/watch?v=QSGGUw8yy1A' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Các kì phân bào', en: 'Stages of cell division' }, url: 'https://www.youtube.com/watch?v=SVHx6lKhxmo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem cấu trúc nhiễm sắc thể và bộ 2n, n (EN)', 'Chromosome structure diploid vs haploid (EN)'), url: search('chromosome structure sister chromatids centromere diploid haploid') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem so sánh nguyên phân và giảm phân (EN)', 'Mitosis vs meiosis compared (EN)'), url: search('mitosis vs meiosis side by side biology') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Theo bảng số lượng nhiễm sắc thể của các loài, tế bào sinh dưỡng của người có 2n = 46 NST, còn ở gà là 2n = 78 NST.',
          'According to species chromosome tables, human body cells have 2n = 46 chromosomes, whereas chicken cells have 2n = 78.'
        ),
        prompt: q(
          'Từ hai con số 46 ở người và 78 ở gà, kết luận nào sau đây là đúng?',
          'From 46 in humans and 78 in chickens, which conclusion is correct?'
        ),
        figure: { svg: figHook, alt: q('So sánh bộ nhiễm sắc thể của người 2n = 46 và gà 2n = 78', 'Comparing diploid chromosome counts: human 2n = 46 and chicken 2n = 78') },
        options: [
          { text: q('Số lượng NST không phản ánh mức độ tiến hoá của loài', 'Chromosome count does not reflect a species’ evolutionary level') },
          { text: q('Gà có nhiều NST hơn nên gà tiến hoá hơn loài người', 'Chickens have more chromosomes so they are more evolved than humans') },
          { text: q('Hai loài có cùng số NST chắc chắn là cùng một loài', 'Any two species with the same chromosome count must be one species') }
        ],
        answer: 0,
        reveal: q(
          'Chính xác! Mỗi loài có bộ NST đặc trưng về số lượng, hình dạng và cấu trúc; số NST nhiều hơn không có nghĩa là tiến hoá hơn (cà chua và lúa nước đều có 2n = 24 nhưng là hai loài khác nhau).',
          'Right! Each species has a characteristic chromosome number, shape, and structure; more chromosomes does not mean more evolved (tomato and rice both have 2n = 24 yet are distinct species).'
        )
      },

      explore: {
        intro: q(
          'Chọn Nguyên phân hoặc Giảm phân và thử các loài quen thuộc (Ruồi giấm, Đậu hà lan, Lúa nước, Người, Gà) để so sánh số tế bào con và số NST.',
          'Choose Mitosis or Meiosis and test familiar species (fruit fly, pea, rice, human, chicken) to compare daughter cells and chromosome counts.'
        ),
        widget: 'b9-chromosomes-division/cell-divider',
        tasks: [
          { id: 'b9cd-t1', auto: true, text: q('Chạy Nguyên phân cho một loài và ghi nhận số tế bào con cùng số NST.', 'Run Mitosis for a species and note daughter cell and chromosome counts.') },
          { id: 'b9cd-t2', auto: true, text: q('Chuyển sang Giảm phân cùng loài đó để thấy số NST giảm đi một nửa.', 'Switch to Meiosis for the same species to see chromosomes halve.') },
          { id: 'b9cd-t3', auto: false, text: q('Nêu điểm khác biệt lớn nhất về kết quả giữa nguyên phân và giảm phân.', 'State the main difference in outcomes between mitosis and meiosis.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cấu trúc nhiễm sắc thể và bộ NST 2n, n', 'Chromosome structure and 2n, n sets'),
            items: [
              {
                svg: figChromStruct,
                alt: q('Nhiễm sắc thể kép ở kì giữa gồm 2 chromatid chị em gắn ở tâm động', 'Metaphase chromosome with 2 sister chromatids joined at centromere'),
                text: q('NST gồm DNA và protein histone đóng gói hệ gene trong nhân; kì giữa có 2 chromatid chị em gắn tâm động.', 'Chromosomes contain DNA and histones packing the genome; at metaphase, 2 sister chromatids join at a centromere.')
              },
              {
                svg: figPloidy,
                alt: q('So sánh bộ nhiễm sắc thể lưỡng bội 2n ở tế bào sinh dưỡng và đơn bội n ở giao tử', 'Comparing diploid 2n body cells and haploid n gametes'),
                text: q('Tế bào sinh dưỡng mang bộ NST lưỡng bội (2n) từng cặp tương đồng; giao tử mang bộ đơn bội (n).', 'Body cells carry a diploid set (2n) in homologous pairs; gametes carry a haploid set (n).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q(
              'Hệ gene người dài khoảng 3 tỉ cặp nucleotide nhưng xếp gọn trong nhân 5 μm nhờ NST. Ví dụ: ruồi giấm 2n = 8, đậu hà lan 14, lúa và cà chua 24, người 46, gà 78.',
              'The human genome (3 billion base pairs) packs into a 5 μm nucleus via chromosomes. Examples: fruit fly 2n = 8, pea 14, rice and tomato 24, human 46, chicken 78.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b9cd-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Ở kì nào của quá trình phân bào, nhiễm sắc thể đóng xoắn cực đại và quan sát hình dạng rõ nhất dưới kính hiển vi?',
                'During which stage of cell division are chromosomes maximally condensed and clearest under a microscope?'
              ),
              options: [
                {
                  text: q('Kì giữa (trạng thái NST kép)', 'Metaphase (duplicated chromosomes)'),
                  correct: true,
                  feedback: q('Chính xác! Ở kì giữa, NST đóng xoắn cực đại nên hiện rõ hình dạng đặc trưng gồm 2 chromatid chị em gắn ở tâm động.', 'Correct! At metaphase, chromosomes reach maximum condensation, clearly showing 2 sister chromatids joined at the centromere.')
                },
                {
                  text: q('Kì trung gian khi DNA đang tháo xoắn để tái bản và phiên mã', 'Interphase when DNA unwinds for replication and transcription'),
                  feedback: q('Ở kì trung gian NST ở dạng sợi mảnh giãn xoắn nên khó quan sát rõ hình dạng đặc trưng.', 'During interphase, chromosomes are uncoiled threads and hard to distinguish individually.')
                },
                {
                  text: q('Chỉ quan sát được khi tế bào đã chết khô hoàn toàn', 'Only visible after the cell has completely dried and died'),
                  feedback: q('Ta quan sát NST rõ nhất ở tế bào đang phân chia tại kì giữa khi nhuộm màu kiềm tính.', 'Chromosomes are clearest in dividing cells at metaphase with basic dyes.')
                },
                {
                  text: q('Chỉ quan sát được trong màng tế bào chất ngoài nhân', 'Only visible inside the outer plasma membrane'),
                  feedback: q('NST nằm trong nhân tế bào sinh vật nhân thực, không nằm trong màng sinh chất.', 'Chromosomes reside inside the eukaryotic nucleus, not in the plasma membrane.')
                }
              ],
              explain: q('Ở kì giữa phân bào, NST ở trạng thái kép và đóng xoắn cực đại nên quan sát hình dạng, kích thước rõ nhất.', 'At metaphase, duplicated chromosomes are maximally condensed, making their shapes clearest.')
            }
          },
          {
            type: 'chain',
            title: q('Nguyên phân và giảm phân', 'Mitosis and meiosis'),
            items: [
              {
                svg: figMitosis,
                alt: q('Nguyên phân tạo 2 tế bào con có bộ nhiễm sắc thể 2n giống mẹ', 'Mitosis produces 2 daughter cells with diploid 2n sets identical to parent'),
                text: q('Nguyên phân (1 lần chia) tạo 2 tế bào con 2n giống mẹ, giúp sinh trưởng, liền mô và sinh sản vô tính.', 'Mitosis (1 division) yields 2 identical 2n cells for growth, tissue repair, and asexual reproduction.')
              },
              {
                svg: figMeiosis,
                alt: q('Giảm phân qua 2 lần chia tạo 4 tế bào con đơn bội n', 'Meiosis undergoes 2 divisions to produce 4 haploid n daughter cells'),
                text: q('Giảm phân (2 lần chia) tạo 4 giao tử đơn bội n, giúp ổn định 2n qua thụ tinh và tạo biến dị.', 'Meiosis (2 divisions) forms 4 haploid n gametes, maintaining 2n via fertilization and creating variation.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              'Tránh hai ngộ nhận: (1) Số NST nhiều không đồng nghĩa tiến hoá cao hơn; (2) Giảm phân chỉ xảy ra ở tế bào sinh dục giai đoạn chín để tạo giao tử, không xảy ra ở mọi tế bào cơ thể.',
              'Avoid two myths: (1) more chromosomes does not mean higher evolution; (2) meiosis occurs only in maturing germ cells to make gametes, not in all body cells.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b9cd-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Quá trình giảm phân xảy ra ở loại tế bào nào và tạo ra bao nhiêu tế bào con từ 1 tế bào mẹ?',
                'In which cells does meiosis occur, and how many daughter cells arise from 1 parent cell?'
              ),
              options: [
                {
                  text: q('Tế bào sinh dục giai đoạn chín; tạo 4 tế bào con đơn bội (n)', 'Maturing germ cells; produces 4 haploid (n) daughter cells'),
                  correct: true,
                  feedback: q('Chuẩn xác! Từ 1 tế bào sinh dục chín (2n), giảm phân qua 2 lần phân chia tạo 4 tế bào con đơn bội (n).', 'Spot on! From 1 maturing germ cell (2n), two meiotic divisions yield 4 haploid (n) cells.')
                },
                {
                  text: q('Mọi tế bào da và tế bào cơ của cơ thể; tạo 2 tế bào con (2n)', 'All skin and muscle cells of the body; produces 2 diploid cells'),
                  feedback: q('Tế bào da, cơ là tế bào sinh dưỡng thực hiện nguyên phân tạo 2 tế bào 2n, không giảm phân.', 'Skin and muscle cells are body cells that undergo mitosis to make 2 diploid cells.')
                },
                {
                  text: q('Tế bào sinh dục chín; tạo 2 tế bào con có bộ NST tăng gấp đôi (4n)', 'Maturing germ cells; produces 2 daughter cells with doubled 4n sets'),
                  feedback: q('Giảm phân làm số NST giảm đi một nửa (từ 2n xuống n) và tạo 4 tế bào con.', 'Meiosis halves chromosome count (2n to n) and forms 4 daughter cells.')
                },
                {
                  text: q('Chỉ xảy ra ở vi khuẩn không có nhân thực để tạo 4 bào tử', 'Only in bacteria without nuclei to produce 4 spores'),
                  feedback: q('Giảm phân là cơ chế tạo giao tử ở sinh vật nhân thực sinh sản hữu tính.', 'Meiosis produces gametes in sexually reproducing eukaryotes.')
                }
              ],
              explain: q('Giảm phân diễn ra ở tế bào sinh dục giai đoạn chín, từ 1 tế bào (2n) qua 2 lần chia tạo 4 tế bào con đơn bội (n).', 'Meiosis occurs in maturing germ cells, turning 1 diploid (2n) cell into 4 haploid (n) cells via 2 divisions.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tổng kết so sánh nguyên phân và giảm phân', 'Summary comparison of mitosis and meiosis') },
        keyPoints: [
          { svg: figChromStruct, alt: q('Cấu trúc nhiễm sắc thể', 'Chromosome structure'), text: q('NST gồm DNA và protein histone; kì giữa có 2 chromatid gắn tâm động.', 'Chromosomes contain DNA and histones; metaphase shows 2 chromatids at a centromere.') },
          { svg: figPloidy, alt: q('Bộ 2n và bộ n', 'Diploid 2n and haploid n'), text: q('Tế bào sinh dưỡng mang bộ 2n; giao tử mang bộ n.', 'Body cells are diploid (2n); gametes are haploid (n).') },
          { svg: figHook, alt: q('Số NST đặc trưng loài', 'Species chromosome count'), text: q('Số NST đặc trưng cho loài nhưng không phản ánh mức độ tiến hoá.', 'Chromosome counts are species-specific but do not measure evolution.') },
          { svg: figMitosis, alt: q('Kết quả nguyên phân', 'Mitosis outcome'), text: q('Nguyên phân: 1 tế bào 2n tạo 2 tế bào con 2n giống mẹ.', 'Mitosis: 1 diploid cell forms 2 identical diploid daughter cells.') },
          { svg: figMeiosis, alt: q('Kết quả giảm phân', 'Meiosis outcome'), text: q('Giảm phân: 1 tế bào 2n tạo 4 tế bào con đơn bội n.', 'Meiosis: 1 diploid cell forms 4 haploid daughter cells.') }
        ],
        links: [
          {
            lesson: 'b9-dna-gene',
            note: q(
              'Ôn lại tái bản DNA (Bài 39) để hiểu vì sao trước khi nguyên phân hay giảm phân, mỗi NST nhân đôi thành 2 chromatid chị em giống hệt nhau.',
              'Review DNA replication (Lesson 39) to see why each chromosome duplicates into 2 identical sister chromatids before division.'
            )
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b9cd-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q(
              'Ở người, tế bào sinh dục chín có bộ NST 2n = 46. Khi 1 tế bào này hoàn thành giảm phân sẽ tạo ra bao nhiêu tế bào con và mỗi tế bào có mấy NST?',
              'In humans, a maturing germ cell has 2n = 46 chromosomes. After completing meiosis, how many daughter cells form and how many chromosomes are in each?'
            ),
            options: [
              {
                text: q('4 tế bào con, mỗi tế bào có 23 NST', '4 daughter cells, each with 23 chromosomes'),
                correct: true,
                feedback: q('Chính xác! Giảm phân từ 1 tế bào mẹ (2n = 46) tạo 4 tế bào con đơn bội, mỗi tế bào có n = 46 : 2 = 23 NST.', 'Correct! Meiosis of 1 parent cell (2n = 46) produces 4 haploid cells, each with n = 46 : 2 = 23 chromosomes.')
              },
              {
                text: q('2 tế bào con giống mẹ, mỗi tế bào vẫn giữ nguyên 46 NST', '2 identical daughter cells, each still keeping 46 chromosomes'),
                feedback: q('Đó là kết quả của nguyên phân, không phải giảm phân.', 'That is the outcome of mitosis, not meiosis.')
              },
              {
                text: q('4 tế bào con, mỗi tế bào đều giữ nguyên 46 NST như tế bào mẹ', '4 daughter cells, each keeping all 46 chromosomes like the parent'),
                feedback: q('Trong giảm phân, số NST giảm đi một nửa còn n = 23 chứ không giữ nguyên 46.', 'In meiosis, chromosome number halves to n = 23 rather than staying at 46.')
              },
              {
                text: q('2 tế bào con, mỗi tế bào chỉ còn 23 NST đơn bội', '2 daughter cells, each with only 23 haploid chromosomes'),
                feedback: q('Giảm phân trải qua 2 lần phân chia liên tiếp nên tạo ra 4 tế bào con, không phải 2.', 'Meiosis involves 2 consecutive divisions, yielding 4 daughter cells, not 2.')
              }
            ],
            explain: q('1 tế bào mẹ (2n = 46) giảm phân qua 2 lần chia tạo 4 tế bào con đơn bội, mỗi tế bào có n = 46 : 2 = 23 NST.', '1 diploid cell (2n = 46) undergoes 2 meiotic divisions to form 4 haploid cells with n = 46 : 2 = 23 chromosomes each.')
          },
          {
            id: 'b9cd-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Minh xem bảng NST thấy lúa nước và cà chua đều có 2n = 24 nên kết luận: "Lúa nước và cà chua chắc chắn có bộ NST giống hệt nhau." Minh sai ở đâu?',
              'Minh sees rice and tomato both have 2n = 24 and concludes their chromosome sets are identical. Where is Minh mistaken?'
            ),
            options: [
              {
                text: q('Cùng số lượng 24 nhưng khác hình dạng và cấu trúc NST', 'Same count of 24, yet different chromosome shapes and structures'),
                correct: true,
                feedback: q('Bắt lỗi chuẩn xác! Bộ NST đặc trưng cho loài không chỉ ở số lượng mà còn ở hình dạng, kích thước và cấu trúc gene trên NST.', 'Great catch! A species’ chromosome set is defined by shape, size, and gene structure, not count alone.')
              },
              {
                text: q('Thực ra cà chua không hề có nhiễm sắc thể trong nhân tế bào', 'Tomatoes actually have no chromosomes in their cell nuclei'),
                feedback: q('Cà chua là sinh vật nhân thực có bộ NST lưỡng bội 2n = 24.', 'Tomatoes are eukaryotes with a diploid set of 2n = 24 chromosomes.')
              },
              {
                text: q('Số lượng 2n = 24 chứng tỏ lúa nước và cà chua là cùng một loài', 'Having 2n = 24 proves rice and tomato belong to one species'),
                feedback: q('Hai loài khác nhau vẫn có thể tình cờ có cùng số lượng NST.', 'Two distinct species can happen to share the same chromosome count.')
              },
              {
                text: q('Lúa nước có bộ đơn bội n = 24 chứ không phải lưỡng bội 2n = 24', 'Rice has haploid n = 24 rather than diploid 2n = 24'),
                feedback: q('Theo bảng SGK, lúa nước có 2n = 24 và n = 12.', 'Per the textbook table, rice has 2n = 24 and n = 12.')
              }
            ],
            explain: q('Lúa nước và cà chua cùng có 2n = 24 nhưng khác nhau về hình dạng, kích thước và cấu trúc NST đặc trưng của từng loài.', 'Rice and tomato both have 2n = 24 but differ in chromosome shape, size, and gene structure.')
          },
          {
            id: 'b9cd-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Điều gì sẽ xảy ra với bộ NST của loài sinh sản hữu tính nếu giao tử được tạo ra bằng nguyên phân (giữ nguyên 2n) thay vì giảm phân (còn n)?',
              'What would happen to a sexually reproducing species’ chromosome set if gametes formed by mitosis (2n) instead of meiosis (n)?'
            ),
            options: [
              {
                text: q('Bộ NST sẽ tăng gấp đôi sau mỗi thế hệ thụ tinh (2n → 4n → 8n)', 'Chromosome count would double every generation after fertilization (2n → 4n → 8n)'),
                correct: true,
                feedback: q('Đúng hướng! Nếu giao tử đều là 2n thì thụ tinh tạo hợp tử 4n, rồi 8n... Nhờ giảm phân giảm còn n nên thụ tinh mới khôi phục đúng 2n.', 'Good reasoning! Two 2n gametes would form a 4n zygote, then 8n; meiosis halving to n lets fertilization restore 2n.')
              },
              {
                text: q('Bộ NST của loài sẽ giảm một nửa sau mỗi thế hệ cho tới khi bằng 0', 'The species’ chromosome count would halve each generation until reaching 0'),
                feedback: q('Kết hợp hai giao tử 2n làm tổng số NST tăng gấp đôi (2n + 2n = 4n), không giảm.', 'Combining two 2n gametes doubles the set (2n + 2n = 4n), rather than halving it.')
              },
              {
                text: q('Bộ NST của loài vẫn giữ nguyên ổn định là 2n qua mọi thế hệ', 'The chromosome set would still remain stable at 2n across generations'),
                feedback: q('Chỉ khi giảm phân tạo giao tử n thì thụ tinh (n + n = 2n) mới giữ ổn định bộ 2n.', 'Only when meiosis produces n gametes can fertilization (n + n = 2n) maintain 2n.')
              },
              {
                text: q('Cơ thể con sinh ra sẽ không có bất kì phân tử DNA nào trong nhân', 'Offspring would have no DNA molecules inside their nuclei'),
                feedback: q('Trái lại, hợp tử nhận gấp đôi lượng NST và DNA (4n).', 'On the contrary, the zygote would receive double the normal chromosomes and DNA (4n).')
              }
            ],
            explain: q('Nhờ giảm phân tạo giao tử đơn bội n, thụ tinh (n + n) mới khôi phục bộ 2n ổn định; nếu không giảm phân, số NST sẽ tăng gấp đôi qua từng thế hệ.', 'Meiosis creates haploid n gametes so fertilization restores 2n; without it, chromosome counts would double each generation.')
          },
          {
            id: 'b9cd-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Khi em bị trầy da nhẹ ở đầu gối và vết thương dần liền lại sau vài ngày, quá trình phân bào nào đã tạo ra các tế bào da mới thay thế?',
              'When a scraped knee heals over several days, which cell division process produces the new replacement skin cells?'
            ),
            options: [
              {
                text: q('Nguyên phân', 'Mitosis'),
                correct: true,
                feedback: q('Chính xác! Nguyên phân tạo ra các tế bào sinh dưỡng mới có bộ NST 2n giống hệt tế bào ban đầu để thay thế mô bị tổn thương.', 'Correct! Mitosis creates new diploid (2n) body cells identical to original skin cells to repair the tissue.')
              },
              {
                text: q('Giảm phân để tạo ra các giao tử đơn bội n ở vùng da trầy', 'Meiosis producing haploid n gametes at the scraped skin'),
                feedback: q('Giảm phân chỉ xảy ra ở tế bào sinh dục chín để tạo giao tử, không dùng để liền vết thương da.', 'Meiosis occurs only in maturing germ cells for gamete production, not skin healing.')
              },
              {
                text: q('Thụ tinh giữa hai tế bào da để tạo hợp tử mới', 'Fertilization between two skin cells to form a new zygote'),
                feedback: q('Thụ tinh là sự kết hợp giữa giao tử đực và giao tử cái, không xảy ra ở tế bào da.', 'Fertilization joins male and female gametes, not skin cells.')
              },
              {
                text: q('Đột biến mất toàn bộ nhiễm sắc thể trong nhân tế bào da', 'Mutation deleting all chromosomes from skin cell nuclei'),
                feedback: q('Liền vết thương dựa vào nguyên phân giữ nguyên bộ NST 2n bình thường.', 'Wound healing relies on mitosis preserving the normal 2n set.')
              }
            ],
            explain: q('Nguyên phân tạo các tế bào con 2n giống hệt tế bào mẹ, giúp cơ thể sinh trưởng và thay thế tế bào già hoặc tổn thương.', 'Mitosis generates identical 2n daughter cells for growth and replacing aged or damaged cells.')
          },
          {
            id: 'b9cd-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figConnect, alt: q('Liên hệ tái bản DNA Bài 39 với nhiễm sắc thể kép gồm 2 chromatid chị em', 'Connecting Lesson 39 DNA replication to duplicated chromosomes with 2 sister chromatids') },
            prompt: q(
              'Liên hệ Bài 39 (Tái bản DNA): trước khi bước vào nguyên phân, vì sao mỗi NST lại ở trạng thái kép gồm 2 chromatid chị em giống hệt nhau?',
              'Connecting to Lesson 39 (DNA replication): why does each chromosome consist of 2 identical sister chromatids before mitosis?'
            ),
            options: [
              {
                text: q('Vì DNA trong NST đã tái bản tạo 2 bản sao giống hệt nhau', 'Because chromosomal DNA replicated into 2 identical copies'),
                correct: true,
                feedback: q('Kết nối chuẩn xác! Tái bản DNA theo nguyên tắc bổ sung và bán bảo toàn tạo 2 phân tử DNA con giống hệt nhau nằm trong 2 chromatid chị em.', 'Spot-on link! Semiconservative DNA replication creates 2 identical DNA copies housed in the 2 sister chromatids.')
              },
              {
                text: q('Vì hai tế bào con đã gộp lại thành một tế bào trước khi phân chia', 'Because two daughter cells fused together before dividing'),
                feedback: q('NST nhân đôi từ chính DNA bên trong 1 tế bào mẹ, không phải do hai tế bào gộp lại.', 'Chromosomes duplicate from the parent cell’s own DNA, not by two cells fusing.')
              },
              {
                text: q('Vì protein histone tự biến đổi hoá học thành phân tử DNA mới', 'Because histone proteins chemically transform into new DNA'),
                feedback: q('DNA mới được tổng hợp bằng quá trình tái bản DNA từ mạch khuôn DNA ban đầu.', 'New DNA is synthesized by DNA replication from the original DNA template.')
              },
              {
                text: q('Vì tế bào vừa hoàn thành quá trình dịch mã tổng hợp mRNA', 'Because the cell just finished translation to synthesize mRNA'),
                feedback: q('Dịch mã tạo chuỗi polypeptide (protein), còn nhân đôi vật chất di truyền là tái bản DNA.', 'Translation builds polypeptides; duplicating genetic material is DNA replication.')
              }
            ],
            explain: q('Trước khi phân bào, DNA trong NST tái bản tạo 2 bản sao giống hệt nhau, đóng gói cùng histone thành 2 chromatid chị em gắn ở tâm động.', 'Before division, chromosomal DNA replicates into 2 identical copies packed with histones into 2 sister chromatids.')
          },
          {
            id: 'b9cd-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Ở loài sinh sản hữu tính, vì sao đời con có sự đa dạng di truyền phong phú hơn nhiều so với sinh sản vô tính?',
              'In sexually reproducing species, why do offspring show far greater genetic diversity than in asexual reproduction?'
            ),
            options: [
              {
                text: q('Nhờ giảm phân tạo nhiều loại giao tử và thụ tinh ngẫu nhiên', 'Meiosis forms diverse gametes and fertilization combines them randomly'),
                correct: true,
                feedback: q('Đúng trọng tâm! Giảm phân phân li độc lập các NST tạo nhiều loại giao tử khác nhau, kết hợp ngẫu nhiên khi thụ tinh tạo biến dị tổ hợp phong phú.', 'Right on target! Meiosis generates varied gametes that combine randomly at fertilization to create rich genetic recombination.')
              },
              {
                text: q('Vì sinh sản hữu tính chỉ dùng nguyên phân nên mọi cá thể con đều giống hệt nhau', 'Because sexual reproduction uses only mitosis making all offspring identical'),
                feedback: q('Nguyên phân tạo các cá thể giống hệt nhau (đặc trưng của sinh sản vô tính), không tạo biến dị tổ hợp.', 'Mitosis produces identical offspring (asexual reproduction), not recombination diversity.')
              },
              {
                text: q('Vì mỗi lần thụ tinh số lượng NST của loài tăng lên gấp ba lần', 'Because each fertilization triples the species’ chromosome count'),
                feedback: q('Thụ tinh kết hợp giao tử n đực và n cái để giữ ổn định bộ NST 2n.', 'Fertilization joins male n and female n gametes to maintain a stable 2n set.')
              },
              {
                text: q('Vì giao tử không chứa nhiễm sắc thể nào nên đời con tự tạo gene mới', 'Because gametes contain no chromosomes so offspring invent new genes'),
                feedback: q('Mỗi giao tử mang bộ NST đơn bội n truyền gene từ bố và mẹ sang con.', 'Each gamete carries a haploid n chromosome set passing parental genes to offspring.')
              }
            ],
            explain: q('Giảm phân tạo nhiều loại giao tử đơn bội khác nhau về nguồn gốc NST; thụ tinh kết hợp ngẫu nhiên tạo ra nhiều biến dị tổ hợp.', 'Meiosis generates varied haploid gametes; random fertilization creates abundant genetic recombination.')
          }
        ]
      },

      apply: {
        intro: q(
          'Vận dụng cơ chế nguyên phân và giảm phân để giải thích các ứng dụng công nghệ sinh học và y học hiện đại.',
          'Apply mitosis and meiosis mechanisms to explain modern biotechnology and medical applications.'
        ),
        mission: q(
          'So sánh một ứng dụng của nguyên phân (như nuôi cấy mô hoa lan) với một ứng dụng của giảm phân và thụ tinh (như IVF).',
          'Compare one application of mitosis (such as orchid tissue culture) with one of meiosis and fertilization (such as IVF).'
        ),
        questions: [
          {
            id: 'b9cd-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Kĩ thuật nuôi cấy mô thực vật giúp nhân nhanh hàng nghìn cây giống (như hoa lan, chuối) giữ nguyên đặc tính quý của cây mẹ. Kĩ thuật này dựa trên cơ sở sinh học nào?',
              'Plant tissue culture rapidly multiplies thousands of saplings (like orchids or bananas) keeping the parent’s prized traits. What biological process does it rely on?'
            ),
            options: [
              {
                text: q('Nguyên phân tạo tế bào con 2n giống hệt cây mẹ', 'Mitosis producing 2n daughter cells identical to the parent'),
                correct: true,
                feedback: q('Chính xác! Nuôi cấy mô thực vật và nuôi cấy tế bào gốc đều dựa trên nguyên phân để nhân nhanh các tế bào giữ nguyên bộ gene 2n ban đầu.', 'Correct! Plant tissue culture and stem-cell culture rely on mitosis to multiply cells with the exact same 2n genome.')
              },
              {
                text: q('Giảm phân tạo giao tử đơn bội n để làm giảm một nửa bộ NST cây con', 'Meiosis creating haploid n gametes to halve sapling chromosomes'),
                feedback: q('Nuôi cấy mô cần giữ nguyên bộ NST 2n và đặc tính tốt của cây mẹ, nên dựa vào nguyên phân.', 'Tissue culture preserves the parent’s 2n set and traits via mitosis, not meiosis.')
              },
              {
                text: q('Gây đột biến mất hàng loạt NST để mỗi cây con mang một kiểu hình khác nhau', 'Inducing massive chromosome loss so every sapling looks different'),
                feedback: q('Mục tiêu của nuôi cấy mô là nhân nhanh đồng loạt cây giống đồng nhất với cây mẹ.', 'Tissue culture aims to multiply uniform plants matching the parent.')
              },
              {
                text: q('Ngăn cản hoàn toàn sự tái bản DNA để tế bào ngừng phân chia', 'Blocking DNA replication completely so cells stop dividing'),
                feedback: q('Muốn nhân nhanh từ mô nhỏ thành nhiều cây con, tế bào phải tái bản DNA và nguyên phân liên tục.', 'Growing many plants from tissue requires repeated DNA replication and mitosis.')
              }
            ],
            explain: q('Nuôi cấy mô thực vật dựa vào nguyên phân để nhân nhanh số lượng lớn cây con mang bộ NST 2n giống hệt cây mẹ.', 'Plant tissue culture relies on mitosis to rapidly produce large numbers of 2n plants identical to the parent.')
          },
          {
            id: 'b9cd-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Trong hỗ trợ sinh sản bằng thụ tinh trong ống nghiệm (IVF), bác sĩ cho trứng (n) và tinh trùng (n) kết hợp tạo hợp tử (2n), rồi nuôi phôi phát triển vài ngày trước khi chuyển vào tử cung. Quá trình này kết hợp những cơ chế nào?',
              'In in-vitro fertilization (IVF), egg (n) and sperm (n) fuse into a zygote (2n), which develops into an embryo before transfer. Which mechanisms are combined?'
            ),
            options: [
              {
                text: q('Giảm phân tạo giao tử n, thụ tinh tạo 2n và nguyên phân phát triển phôi', 'Meiosis forms n gametes, fertilization restores 2n, and mitosis grows the embryo'),
                correct: true,
                feedback: q('Chuẩn xác! Giao tử n hình thành nhờ giảm phân; thụ tinh khôi phục hợp tử 2n; sau đó hợp tử nguyên phân liên tiếp tạo phôi nhiều tế bào.', 'Spot on! Meiosis makes n gametes, fertilization restores the 2n zygote, and mitosis divides it into a multicellular embryo.')
              },
              {
                text: q('Chỉ có giảm phân diễn ra từ lúc tạo giao tử cho đến khi phôi lớn thành cơ thể', 'Only meiosis occurs from gamete formation through full embryo growth'),
                feedback: q('Sau khi tạo hợp tử 2n, phôi phát triển nhờ nguyên phân chứ không phải giảm phân.', 'After forming the 2n zygote, embryo growth occurs via mitosis, not meiosis.')
              },
              {
                text: q('Chỉ có nguyên phân tạo ra trứng 2n và tinh trùng 2n rồi gộp thành phôi 4n', 'Only mitosis makes 2n eggs and sperm that fuse into a 4n embryo'),
                feedback: q('Trứng và tinh trùng là giao tử đơn bội n tạo ra từ giảm phân để hợp tử có đúng 2n = 46 NST.', 'Eggs and sperm are haploid n gametes from meiosis so the zygote has 2n = 46.')
              },
              {
                text: q('Phôi phát triển mà không cần bất kì quá trình phân chia tế bào nào', 'The embryo grows without any cell division taking place'),
                feedback: q('Từ 1 tế bào hợp tử phát triển thành phôi nhiều tế bào bắt buộc phải qua nhiều lần nguyên phân.', 'Developing from a single-cell zygote into an embryo requires repeated mitosis.')
              }
            ],
            explain: q('IVF vận dụng đủ ba quá trình: giảm phân tạo trứng và tinh trùng (n), thụ tinh tạo hợp tử (2n) và nguyên phân giúp phôi phát triển.', 'IVF combines meiosis (n gametes), fertilization (2n zygote), and mitosis (embryo growth).')
          },
          {
            id: 'b9cd-a3',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'So sánh ngắn gọn nguyên phân và giảm phân về: nơi xảy ra, số lần phân chia, số tế bào con và bộ NST của tế bào con.',
              'Briefly compare mitosis and meiosis by: location, number of divisions, daughter cell count, and daughter chromosome set.'
            ),
            points: [
              q('Nguyên phân ở tế bào sinh dưỡng, 1 lần chia, tạo 2 tế bào con 2n giống mẹ.', 'Mitosis occurs in body cells, 1 division, making 2 identical 2n cells.'),
              q('Giảm phân ở tế bào sinh dục chín, 2 lần chia, tạo 4 tế bào con đơn bội n.', 'Meiosis occurs in maturing germ cells, 2 divisions, making 4 haploid n cells.'),
              q('Nguyên phân giúp sinh trưởng/vô tính; giảm phân tạo giao tử cho sinh sản hữu tính.', 'Mitosis supports growth/asexual reproduction; meiosis makes gametes for sexual reproduction.')
            ],
            model: q(
              'Nguyên phân xảy ra ở tế bào sinh dưỡng (và sinh sản đang sinh trưởng), gồm 1 lần chia tạo 2 tế bào con có bộ NST 2n giống hệt mẹ. Giảm phân xảy ra ở tế bào sinh dục giai đoạn chín, gồm 2 lần phân chia tạo 4 tế bào con có bộ NST đơn bội n giảm đi một nửa.',
              'Mitosis occurs in body cells with 1 division, producing 2 diploid (2n) daughter cells identical to the parent. Meiosis occurs in maturing germ cells with 2 divisions, producing 4 haploid (n) daughter cells with half the chromosome count.'
            ),
            explain: q('Câu trả lời tốt so sánh rõ 4 tiêu chí: loại tế bào, số lần chia, số tế bào con và bộ NST (2n so với n).', 'A strong answer contrasts all 4 criteria: cell type, divisions, daughter cell count, and ploidy (2n vs n).')
          }
        ]
      },

      review: {
        cards: [
          { id: 'b9cd-r1', front: q('Nhiễm sắc thể được cấu tạo từ hai thành phần chính nào?', 'What two main components make up a chromosome?'), back: q('Cấu tạo từ DNA và protein histone, sắp xếp các gene theo chiều dọc trên NST.', 'Made of DNA and histone proteins, with genes arranged linearly along the chromosome.') },
          { id: 'b9cd-r2', front: q('Hình thái NST quan sát rõ nhất ở kì nào và gồm những phần nào?', 'When is chromosome shape clearest and what parts does it show?'), back: q('Rõ nhất ở kì giữa (trạng thái kép, đóng xoắn cực đại), gồm 2 chromatid chị em gắn ở tâm động.', 'Clearest at metaphase (maximally condensed), showing 2 sister chromatids joined at the centromere.') },
          { id: 'b9cd-r3', front: q('Phân biệt bộ NST lưỡng bội (2n) và đơn bội (n)?', 'Distinguish diploid (2n) and haploid (n) sets?'), back: q('Lưỡng bội 2n có ở tế bào sinh dưỡng (các cặp tương đồng); đơn bội n có ở giao tử (giảm một nửa).', 'Diploid 2n occurs in body cells (homologous pairs); haploid n occurs in gametes (half the count).') },
          { id: 'b9cd-r4', front: q('Số lượng NST nhiều hơn có chứng tỏ loài tiến hoá hơn không?', 'Does a higher chromosome count mean a species is more evolved?'), back: q('Không. Ví dụ gà 2n = 78 nhiều hơn người 2n = 46; cà chua và lúa nước đều 2n = 24 nhưng khác loài.', 'No. Chickens (2n = 78) have more than humans (2n = 46); tomato and rice both have 2n = 24 yet differ.') },
          { id: 'b9cd-r5', front: q('Kết quả và ý nghĩa chính của nguyên phân là gì?', 'What are the outcome and main roles of mitosis?'), back: q('1 tế bào mẹ (2n) → 2 tế bào con (2n) giống mẹ; giúp sinh trưởng, sửa chữa mô và sinh sản vô tính.', '1 parent (2n) → 2 identical 2n cells; enables growth, tissue repair, and asexual reproduction.') },
          { id: 'b9cd-r6', front: q('Kết quả và ý nghĩa chính của giảm phân là gì?', 'What are the outcome and main roles of meiosis?'), back: q('1 tế bào sinh dục chín (2n) → 4 tế bào con (n); kết hợp thụ tinh giữ ổn định 2n và tạo biến dị tổ hợp.', '1 maturing germ cell (2n) → 4 haploid (n) cells; with fertilization maintains 2n and creates diversity.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
