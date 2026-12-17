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
    '<rect x="18" y="24" width="166" height="172" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(101, 64, 'Di truyền', 'Heredity', { size: 20, weight: 700, fill: '#166534' }) +
    S.t(101, 126, 'Con giống bố mẹ', 'Like parents', { size: 19, fill: '#15803d' }) +
    '<rect x="216" y="24" width="166" height="172" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(299, 64, 'Biến dị', 'Variation', { size: 20, weight: 700, fill: '#92400e' }) +
    S.t(299, 126, 'Con khác bố mẹ', 'Differs from parents', { size: 19, fill: '#b45309' }),
    220
  );

  var figMendel = tile(
    '<circle cx="72" cy="64" r="24" fill="#9333ea" stroke="#4c1d95" stroke-width="2"/>' +
    S.t(72, 124, 'P: Tím × Trắng', 'P: Purple × White', { size: 19, weight: 700, fill: '#4c1d95' }) +
    S.arrow(140, 64, 198, 64, '#334155', 4) +
    '<circle cx="256" cy="64" r="24" fill="#9333ea" stroke="#4c1d95" stroke-width="2"/>' +
    S.t(256, 124, 'F₁: 100% tím', 'F₁: 100% purple', { size: 19, weight: 700, fill: '#6b21a8' })
  );

  var figPair = tile(
    '<rect x="20" y="26" width="300" height="138" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(170, 68, 'Nhân tố di truyền (Gene)', 'Hereditary factors (Genes)', { size: 20, weight: 700, fill: '#0369a1' }) +
    S.t(170, 128, 'Tồn tại từng cặp, không hoà trộn', 'In pairs, never blend', { size: 19, fill: '#0284c7' })
  );

  var figTerms = tile(
    '<rect x="16" y="24" width="146" height="64" rx="10" fill="#f3e8ff" stroke="#9333ea" stroke-width="2"/>' +
    S.t(89, 58, 'Kiểu gene: AA, Aa', 'Genotype: AA, Aa', { size: 19, weight: 700, fill: '#6b21a8' }) +
    '<rect x="178" y="24" width="146" height="64" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
    S.t(251, 58, 'Kiểu hình: Tím', 'Phenotype: Purple', { size: 19, weight: 700, fill: '#166534' }) +
    '<rect x="16" y="102" width="146" height="64" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    S.t(89, 136, 'Thuần: AA, aa', 'Pure: AA, aa', { size: 19, weight: 700, fill: '#92400e' }) +
    '<rect x="178" y="102" width="146" height="64" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    S.t(251, 136, 'Dị hợp: Aa', 'Hybrid: Aa', { size: 19, weight: 700, fill: '#0369a1' })
  );

  var figSymbols = tile(
    '<rect x="18" y="22" width="304" height="146" rx="14" fill="#f1f5f9" stroke="#475569" stroke-width="2.5"/>' +
    S.t(170, 62, 'Kí hiệu sơ đồ lai', 'Cross symbols', { size: 21, weight: 700, fill: '#0f172a' }) +
    S.t(170, 108, 'P (bố mẹ) · × (lai) · G (giao tử)', 'P (parents) · × · G (gametes)', { size: 19, fill: '#334155' }) +
    S.t(170, 146, 'F₁ (đời con 1) · F₂ (đời con 2)', 'F₁ (1st gen) · F₂ (2nd gen)', { size: 19, fill: '#334155' })
  );

  var figSummary = S.card(
    '<rect x="16" y="18" width="176" height="184" rx="14" fill="#f3e8ff" stroke="#9333ea" stroke-width="2.5"/>' +
    S.t(104, 52, 'Di truyền & Gene', 'Genetics & Gene', { size: 19, weight: 700, fill: '#6b21a8' }) +
    S.t(104, 104, 'Di truyền · Biến dị', 'Heredity · Variation', { size: 19, fill: '#7e22ce' }) +
    S.t(104, 156, 'Cặp allele không trộn', 'Unblended alleles', { size: 19, fill: '#334155' }) +
    '<rect x="208" y="18" width="176" height="184" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(296, 52, 'Thuật ngữ & Kí hiệu', 'Terms & Symbols', { size: 19, weight: 700, fill: '#0369a1' }) +
    S.t(296, 104, 'Trội/lặn · Thuần', 'Dominant · Pure', { size: 19, fill: '#0284c7' }) +
    S.t(296, 156, 'P · G · F₁ · F₂ · ×', 'P · G · F₁ · F₂ · ×', { size: 19, fill: '#334155' }),
    220
  );

  var figConnect = S.card(
    '<rect x="16" y="42" width="152" height="126" rx="14" fill="#f3e8ff" stroke="#9333ea" stroke-width="2.5"/>' +
    S.t(92, 84, 'Bài 36: Thuật ngữ', 'L36: Terms', { size: 19, weight: 700, fill: '#6b21a8' }) +
    S.t(92, 132, 'P, G, F₁, AA, Aa, aa', 'P, G, F₁, AA, Aa, aa', { size: 19, fill: '#7e22ce' }) +
    S.arrow(174, 105, 224, 105, '#0f766e', 4) +
    '<rect x="230" y="42" width="154" height="126" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(307, 84, 'Bài 37: Quy luật', 'L37: Mendel Laws', { size: 19, weight: 700, fill: '#166534' }) +
    S.t(307, 132, 'Tỉ lệ F₂ 3 : 1', 'F₂ ratio 3 : 1', { size: 19, fill: '#15803d' }),
    210
  );

  KL.registerLesson({
    id: 'b9-genetics-intro',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao bố mẹ tóc xoăn có thể sinh con tóc thẳng, và làm sao đọc đúng các kí hiệu P, F₁, AA, Aa, aa của Mendel?',
      'Why can curly-haired parents have a straight-haired child, and how do we read Mendel’s P, F₁, AA, Aa, aa symbols?'
    ),
    terms: [
      q('di truyền', 'heredity'),
      q('biến dị', 'variation'),
      q('tính trạng', 'trait'),
      q('allele', 'allele'),
      q('kiểu gene', 'genotype'),
      q('kiểu hình', 'phenotype'),
      q('dòng thuần', 'pure line')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Khái quát về di truyền học', en: 'An overview of genetics' }, url: 'https://www.youtube.com/watch?v=YLfkQUhOdWQ' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Thuật ngữ di truyền', en: 'Genetics terms' }, url: 'https://www.youtube.com/watch?v=4d0K_PhGAVI' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Phương pháp của Mendel', en: 'Mendel’s method' }, url: 'https://www.youtube.com/watch?v=88cun4RdL3U' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem thí nghiệm đậu hà lan của Mendel (EN)', 'Mendel pea plant experiment (EN)'), url: search('Gregor Mendel pea plant experiment alleles genotype phenotype') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem phân biệt kiểu gene và kiểu hình (EN)', 'Genotype vs phenotype explained (EN)'), url: search('genotype vs phenotype homozygous heterozygous explained') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Một cặp vợ chồng đều có tóc xoăn: người con thứ nhất có tóc xoăn giống bố mẹ, còn người con thứ hai lại có tóc thẳng khác bố mẹ.',
          'Two curly-haired parents have two children: the first has curly hair like them, while the second has straight hair.'
        ),
        prompt: q(
          'Hai hiện tượng con có tóc xoăn giống bố mẹ và con có tóc thẳng khác bố mẹ được gọi lần lượt là gì?',
          'What are the two phenomena—inheriting curly hair and showing straight hair—called respectively?'
        ),
        figure: { svg: figHook, alt: q('So sánh hiện tượng di truyền và biến dị giữa bố mẹ và con cái', 'Comparing heredity and variation between parents and children') },
        options: [
          { text: q('Di truyền và biến dị', 'Heredity and variation') },
          { text: q('Biến dị và bệnh lí', 'Variation and disease') },
          { text: q('Hô hấp và trao đổi chất', 'Respiration and metabolism') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Con giống bố mẹ (tóc xoăn) là hiện tượng di truyền; con có đặc điểm khác bố mẹ (tóc thẳng) là hiện tượng biến dị bình thường trong tự nhiên.',
          'Right! Resembling parents (curly hair) is heredity; differing from parents (straight hair) is natural variation.'
        )
      },

      explore: {
        intro: q(
          'Chọn lần lượt các kiểu gene AA, Aa, aa để xem kiểu hình màu hoa tương ứng và phân biệt cơ thể thuần chủng với dị hợp.',
          'Select genotypes AA, Aa, and aa to see the matching flower phenotype and tell purebred from hybrid.'
        ),
        widget: 'b9-genetics-intro/genotype-reader',
        tasks: [
          { id: 'b9gi-t1', auto: true, text: q('Chọn một kiểu gene để xem kiểu hình và trạng thái thuần chủng.', 'Select a genotype to view its phenotype and purity.') },
          { id: 'b9gi-t2', auto: true, text: q('Kiểm tra đủ cả ba kiểu gene AA, Aa và aa để so sánh.', 'Inspect all three genotypes AA, Aa, and aa to compare.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Thí nghiệm Mendel và ý tưởng nhân tố di truyền', 'Mendel’s experiment and hereditary factors'),
            items: [
              {
                svg: figMendel,
                alt: q('Lai đậu hà lan hoa tím thuần chủng với hoa trắng thuần chủng cho F1 toàn hoa tím', 'Crossing pure purple and white peas yields 100% purple F1'),
                text: q('Mendel lai đậu hà lan hoa tím thuần chủng với hoa trắng: F₁ toàn hoa tím, F₂ lại xuất hiện hoa trắng.', 'Mendel crossed pure purple and white peas: F₁ were all purple, and white reappeared in F₂.')
              },
              {
                svg: figPair,
                alt: q('Nhân tố di truyền tồn tại thành từng cặp và không hoà trộn vào nhau', 'Hereditary factors exist in pairs and do not blend'),
                text: q('Mỗi tính trạng do một cặp nhân tố di truyền (cặp gene/allele) quy định và chúng không hoà trộn nhau.', 'Each trait is controlled by a pair of hereditary factors (gene/alleles) that never blend.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b9gi-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Vì sao hiện nay gene được xem là trung tâm của di truyền học?',
                'Why is the gene considered the center of genetics today?'
              ),
              options: [
                {
                  text: q('Vì gene quy định cả di truyền và biến dị', 'Genes govern both heredity and variation'),
                  correct: true,
                  feedback: q('Chính xác! Cả di truyền và biến dị ở sinh vật đều do gene nằm trong tế bào quy định.', 'Correct! Both heredity and variation in organisms are determined by genes in cells.')
                },
                {
                  text: q('Vì gene chỉ có ở cây đậu hà lan mà không có ở động vật', 'Genes exist only in pea plants and not in animals'),
                  feedback: q('Mọi sinh vật đều có gene quy định các tính trạng di truyền và biến dị.', 'All living organisms have genes controlling their traits.')
                },
                {
                  text: q('Vì gene luôn làm con sinh ra giống hệt bố mẹ không bao giờ khác', 'Genes always make offspring identical to parents with zero variation'),
                  feedback: q('Gene quy định cả tính di truyền lẫn hiện tượng biến dị giữa các thế hệ.', 'Genes govern both inheritance and variation across generations.')
                },
                {
                  text: q('Vì gene chỉ xuất hiện khi cơ thể bị bệnh di truyền', 'Genes only appear when an organism has a genetic disease'),
                  feedback: q('Gene tồn tại trong tế bào của mọi cơ thể khoẻ mạnh để quy định mọi tính trạng.', 'Genes exist in all healthy cells to specify normal traits.')
                }
              ],
              explain: q('Hiện tượng di truyền và biến dị ở sinh vật đều do gene quy định nên gene là trung tâm của di truyền học.', 'Both heredity and variation are controlled by genes, making the gene the center of genetics.')
            }
          },
          {
            type: 'chain',
            title: q('Thuật ngữ và kí hiệu trong nghiên cứu di truyền', 'Terms and symbols in genetics'),
            items: [
              {
                svg: figTerms,
                alt: q('So sánh kiểu gene, kiểu hình, cơ thể thuần chủng và dị hợp', 'Comparing genotype, phenotype, purebred, and heterozygous'),
                text: q('Kiểu gene là tổ hợp gene; kiểu hình là biểu hiện ra ngoài; thuần chủng có cặp allele giống nhau (AA, aa).', 'Genotype is the gene set; phenotype is the visible trait; purebreds have matching alleles (AA, aa).')
              },
              {
                svg: figSymbols,
                alt: q('Các kí hiệu P, x, G, F1, F2 trong sơ đồ lai', 'Cross symbols P, x, G, F1, F2'),
                text: q('Sơ đồ lai dùng các kí hiệu chuẩn: P (bố mẹ xuất phát), × (phép lai), G (giao tử), F₁, F₂ (đời con).', 'Cross diagrams use standard symbols: P (parents), × (cross), G (gametes), F₁ and F₂ (offspring).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              'Cẩn thận hai ngộ nhận phổ biến: (1) Biến dị không phải là bệnh mà là sự khác biệt tự nhiên; (2) Hai cây cùng kiểu hình hoa tím vẫn có thể khác kiểu gene (AA hoặc Aa).',
              'Watch two common myths: (1) variation is normal difference, not disease; (2) two purple-flowered plants can still differ in genotype (AA vs Aa).'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b9gi-chk2',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Trong thí nghiệm lai đậu hà lan hoa tím thuần chủng với hoa trắng thuần chủng, cặp "hoa tím – hoa trắng" được gọi là gì?',
                'In Mendel’s cross of pure purple and white peas, what is the pair "purple flower – white flower" called?'
              ),
              options: [
                {
                  text: q('Tính trạng tương phản', 'Contrasting traits'),
                  correct: true,
                  feedback: q('Chuẩn xác! Tính trạng tương phản là hai trạng thái biểu hiện trái ngược nhau của cùng một loại tính trạng.', 'Spot on! Contrasting traits are two opposite forms of the same trait.')
                },
                {
                  text: q('Hai cơ thể dị hợp tử không có liên hệ gì với nhau', 'Two unrelated heterozygous organisms'),
                  feedback: q('Hoa tím và hoa trắng là hai trạng thái biểu hiện đối lập của tính trạng màu hoa.', 'Purple and white are opposite expressions of the flower-color trait.')
                },
                {
                  text: q('Kí hiệu thế hệ con lai đời thứ hai F₂ trong sơ đồ lai', 'The symbol for the second filial generation F₂'),
                  feedback: q('F₂ là kí hiệu thế hệ con lai đời thứ hai, không phải tên cặp trạng thái đối lập.', 'F₂ denotes the second offspring generation, not contrasting traits.')
                },
                {
                  text: q('Sự hoà trộn hoàn toàn của vật chất di truyền như hai chất lỏng', 'Complete blending of hereditary material like two liquids'),
                  feedback: q('Thí nghiệm của Mendel đã bác bỏ quan niệm hoà trộn vật chất di truyền.', 'Mendel’s experiments disproved blending inheritance.')
                }
              ],
              explain: q('Hai trạng thái biểu hiện trái ngược nhau của cùng một loại tính trạng (như hoa tím – hoa trắng) gọi là tính trạng tương phản.', 'Two opposite states of the same trait (purple vs white flowers) are contrasting traits.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tổng kết di truyền, biến dị, thuật ngữ và kí hiệu lai', 'Summary map of heredity, variation, terms, and cross symbols') },
        keyPoints: [
          { svg: figHook, alt: q('Di truyền và biến dị', 'Heredity and variation'), text: q('Gene quy định cả di truyền và biến dị ở sinh vật.', 'Genes control both heredity and variation in organisms.') },
          { svg: figPair, alt: q('Nhân tố di truyền', 'Hereditary factors'), text: q('Mendel nêu nhân tố di truyền tồn tại thành cặp, không trộn.', 'Mendel proposed paired hereditary factors that do not blend.') },
          { svg: figTerms, alt: q('Kiểu gene và kiểu hình', 'Genotype and phenotype'), text: q('Trội biểu hiện ở AA, Aa; lặn chỉ biểu hiện ở aa.', 'Dominant shows in AA, Aa; recessive shows only in aa.') },
          { svg: figSymbols, alt: q('Kí hiệu sơ đồ lai', 'Cross symbols'), text: q('Dùng P, ×, G, F₁, F₂ để viết sơ đồ phép lai.', 'Use P, ×, G, F₁, F₂ to write genetic cross diagrams.') }
        ],
        links: [
          {
            lesson: 'b9-mendel',
            note: q(
              'Nắm chắc các thuật ngữ kiểu gene, kiểu hình, allele, thuần chủng và kí hiệu P, G, F₁, F₂ ở Bài 36 giúp giải thích quy luật phân li tỉ lệ 3 : 1 ở Bài 37.',
              'Mastering genotype, phenotype, allele, purebred, and P, G, F₁, F₂ in Lesson 36 unlocks the 3 : 1 segregation law in Lesson 37.'
            )
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b9gi-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Cơ thể đậu hà lan nào sau đây được gọi là thuần chủng về tính trạng màu hoa (quy ước A: hoa tím, a: hoa trắng)?',
              'Which pea plants are purebred for flower color (A: purple, a: white)?'
            ),
            options: [
              {
                text: q('Cả cây AA và cây aa', 'Both AA and aa plants'),
                correct: true,
                feedback: q('Đúng rồi! Cơ thể thuần chủng có kiểu gene đồng hợp gồm hai allele giống nhau, tức cả AA (đồng hợp trội) lẫn aa (đồng hợp lặn).', 'Right! Purebreds are homozygous with two identical alleles—both AA and aa.')
              },
              {
                text: q('Chỉ cây có kiểu gene dị hợp Aa vì chứa đủ cả hai allele', 'Only heterozygous Aa because it carries both alleles'),
                feedback: q('Aa có hai allele khác nhau nên là cơ thể dị hợp, không thuần chủng.', 'Aa has two different alleles, so it is heterozygous, not purebred.')
              },
              {
                text: q('Chỉ cây có kiểu gene AA, còn cây aa không bao giờ thuần chủng', 'Only AA, while aa is never purebred'),
                feedback: q('Cây aa gồm hai allele lặn giống nhau nên cũng là cơ thể thuần chủng (đồng hợp lặn).', 'aa has two identical recessive alleles, so it is also purebred.')
              },
              {
                text: q('Mọi cây có kiểu hình hoa tím bất kể kiểu gene bên trong là gì', 'Every purple-flowered plant regardless of its genotype'),
                feedback: q('Cây hoa tím có thể là AA (thuần chủng) hoặc Aa (không thuần chủng).', 'Purple plants can be AA (purebred) or Aa (heterozygous).')
              }
            ],
            explain: q('Cơ thể thuần chủng về một tính trạng có cặp allele giống nhau (đồng hợp): cả AA và aa đều thuần chủng.', 'A purebred organism is homozygous for the trait, so both AA and aa are purebred.')
          },
          {
            id: 'b9gi-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Nam nói: "Hai cây đậu đều có hoa tím nên chắc chắn hai cây đó có kiểu gene giống hệt nhau." Nam sai ở chỗ nào?',
              'Nam said: "Two pea plants both have purple flowers, so their genotypes must be identical." Where is Nam wrong?'
            ),
            options: [
              {
                text: q('Hoa tím có thể là AA hoặc Aa', 'Purple flowers can be AA or Aa'),
                correct: true,
                feedback: q('Bắt lỗi chuẩn xác! Tính trạng trội biểu hiện ở cả đồng hợp trội (AA) và dị hợp (Aa), nên cùng kiểu hình chưa chắc cùng kiểu gene.', 'Great catch! Dominant traits appear in both AA and Aa, so matching phenotypes need not share one genotype.')
              },
              {
                text: q('Hoa tím luôn có kiểu gene đồng hợp lặn aa giống nhau', 'Purple flowers always share the recessive genotype aa'),
                feedback: q('Hoa tím là tính trạng trội (AA hoặc Aa), còn aa biểu hiện hoa trắng.', 'Purple is dominant (AA or Aa); aa produces white flowers.')
              },
              {
                text: q('Màu hoa của cây đậu hoàn toàn không do gene quy định', 'Pea flower color is not controlled by genes at all'),
                feedback: q('Màu hoa đậu hà lan do cặp allele quy định rõ ràng như thí nghiệm Mendel.', 'Pea flower color is clearly controlled by a pair of alleles.')
              },
              {
                text: q('Cây hoa tím thuần chủng không thể truyền gene cho đời sau', 'Pure purple plants cannot pass genes to offspring'),
                feedback: q('Cây AA vẫn truyền allele A cho đời sau qua giao tử.', 'AA plants pass allele A to offspring through gametes.')
              }
            ],
            explain: q('Cùng kiểu hình trội (hoa tím) có thể ứng với hai kiểu gene khác nhau là đồng hợp trội (AA) và dị hợp (Aa).', 'The same dominant phenotype (purple) can come from two different genotypes: AA or Aa.')
          },
          {
            id: 'b9gi-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Nếu quan niệm cũ thế kỉ XIX ("vật chất di truyền hoà trộn như hai chất lỏng") là đúng, thì khi lai đậu hoa tím thuần chủng với hoa trắng thuần chủng, F₁ sẽ có màu gì?',
              'If the 19th-century blending idea were true, what flower color would F₁ have when crossing pure purple and pure white peas?'
            ),
            options: [
              {
                text: q('Màu tím nhạt pha trộn giữa tím và trắng', 'Pale purple blended from purple and white'),
                correct: true,
                feedback: q('Đúng hướng! Nếu hoà trộn như hai chất lỏng, F₁ sẽ ra màu tím nhạt và không bao giờ tách lại hoa trắng thuần ở F₂ — thực tế F₁ 100% hoa tím đậm.', 'Good reasoning! Blending would give pale purple F₁, whereas Mendel saw 100% purple F₁ and white reappearing in F₂.')
              },
              {
                text: q('100% hoa trắng và hoa tím biến mất hoàn toàn ở mọi đời sau', '100% white with purple vanishing forever in all generations'),
                feedback: q('Hoà trộn như hai chất lỏng sẽ tạo màu trung gian (tím nhạt), không phải trắng hoàn toàn.', 'Blending two liquids would yield an intermediate shade, not pure white.')
              },
              {
                text: q('100% hoa tím đậm và F₂ tách lại đúng cả hoa tím lẫn hoa trắng', '100% deep purple with F₂ yielding both purple and white'),
                feedback: q('Đó là kết quả thực tế của Mendel giúp bác bỏ quan niệm hoà trộn.', 'That was Mendel’s actual result disproving the blending idea.')
              },
              {
                text: q('Cây đậu sẽ không thể ra hoa và không tạo được hạt', 'The pea plants could not flower or produce any seeds'),
                feedback: q('Quan niệm hoà trộn nói về màu sắc trung gian ở đời con, không làm cây mất hoa.', 'Blending predicts an intermediate color, not loss of flowers.')
              }
            ],
            explain: q('Quan niệm hoà trộn dự đoán màu tím nhạt trung gian, trái với kết quả thực tế F₁ 100% hoa tím và F₂ xuất hiện lại hoa trắng của Mendel.', 'Blending predicted pale purple, contradicting Mendel’s 100% purple F₁ and white reappearing in F₂.')
          },
          {
            id: 'b9gi-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Trong sơ đồ lai đậu hà lan thân cao thuần chủng × thân thấp thuần chủng, kí hiệu G biểu thị thành phần nào?',
              'In a cross diagram of pure tall × pure short peas, what does the symbol G stand for?'
            ),
            options: [
              {
                text: q('Giao tử của thế hệ đang xét', 'Gametes of the current generation'),
                correct: true,
                feedback: q('Chính xác! Trong quy ước di truyền học: P là bố mẹ xuất phát, G là giao tử, F₁ là đời con thứ nhất.', 'Correct! P = parental generation, G = gametes, F₁ = first filial generation.')
              },
              {
                text: q('Thế hệ con lai đời thứ hai sinh ra khi F₁ tự thụ phấn', 'The second offspring generation from selfing F₁'),
                feedback: q('Thế hệ con lai đời thứ hai được kí hiệu là F₂, không phải G.', 'The second offspring generation is F₂, not G.')
              },
              {
                text: q('Cặp bố mẹ thuần chủng xuất phát ở đầu phép lai', 'The initial purebred parents at the start of the cross'),
                feedback: q('Cặp bố mẹ thế hệ xuất phát được kí hiệu là P.', 'The starting parental generation is denoted by P.')
              },
              {
                text: q('Tên viết tắt của hiện tượng biến dị bất thường ở cây', 'Abbreviation for abnormal variation in plants'),
                feedback: q('G là kí hiệu quy ước của giao tử (Gamete).', 'G is the standard symbol for gametes.')
              }
            ],
            explain: q('Trong sơ đồ lai: P là bố mẹ xuất phát, × là phép lai, G là giao tử, F₁ và F₂ là các thế hệ con lai.', 'In cross notation: P = parents, × = cross, G = gametes, F₁ and F₂ = filial generations.')
          },
          {
            id: 'b9gi-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figConnect, alt: q('Liên hệ thuật ngữ Bài 36 với tỉ lệ phân li 3 : 1 ở Bài 37', 'Connecting Lesson 36 terms to the 3 : 1 segregation ratio in Lesson 37') },
            prompt: q(
              'Liên hệ Bài 37 (Các quy luật di truyền của Mendel): lai đậu thân cao thuần chủng với thân thấp thuần chủng cho F₁ 100% thân cao, F₂ có tỉ lệ 3 thân cao : 1 thân thấp. Kết luận nào đúng?',
              'Connecting to Lesson 37 (Mendel’s laws): pure tall × pure short gives 100% tall F₁ and 3 tall : 1 short F₂. Which conclusion is right?'
            ),
            options: [
              {
                text: q('Thân cao trội, thân thấp lặn', 'Tall is dominant, short is recessive'),
                correct: true,
                feedback: q('Kết nối chuẩn xác! Tính trạng biểu hiện ở F₁ (thân cao) là trội; tính trạng bị lấn át ở F₁ và xuất hiện lại ở F₂ (thân thấp) là lặn.', 'Spot-on link! The trait expressed in F₁ (tall) is dominant; the hidden trait reappearing in F₂ (short) is recessive.')
              },
              {
                text: q('Thân thấp là tính trạng trội hoàn toàn so với thân cao', 'Short stem is completely dominant over tall stem'),
                feedback: q('F₁ đồng loạt thân cao chứng tỏ thân cao là trội, còn thân thấp là lặn.', '100% tall F₁ proves tall is dominant and short is recessive.')
              },
              {
                text: q('Nhân tố quy định thân thấp đã biến mất vĩnh viễn từ đời F₁', 'The short-stem factor vanished permanently in F₁'),
                feedback: q('Ở F₂ vẫn xuất hiện thân thấp (tỉ lệ 1/4) chứng tỏ allele lặn không hề biến mất.', 'Short plants reappear at F₂ (1/4), proving the recessive allele remained intact.')
              },
              {
                text: q('Mọi cây thân cao ở F₂ đều là cơ thể thuần chủng đồng hợp', 'Every tall plant in F₂ is homozygous purebred'),
                feedback: q('Ở F₂, cây thân cao gồm cả đồng hợp trội (AA) và dị hợp (Aa).', 'Tall F₂ plants include both homozygous AA and heterozygous Aa.')
              }
            ],
            explain: q('Tính trạng biểu hiện 100% ở F₁ (thân cao) là tính trạng trội; tính trạng xuất hiện lại ở F₂ (thân thấp) là tính trạng lặn.', 'The trait shown by 100% of F₁ (tall) is dominant; the trait reappearing in F₂ (short) is recessive.')
          },
          {
            id: 'b9gi-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Vì sao trước khi tiến hành các phép lai, Mendel cho cây đậu hà lan tự thụ phấn qua nhiều thế hệ?',
              'Why did Mendel self-pollinate pea plants for several generations before starting his crosses?'
            ),
            options: [
              {
                text: q('Để tạo ra các dòng thuần chủng ổn định', 'To obtain stable purebred lines'),
                correct: true,
                feedback: q('Đúng rồi! Tạo dòng thuần chủng giúp các thế hệ đồng nhất về tính trạng, đảm bảo kết quả phép lai chính xác.', 'Right! Purebred lines keep traits uniform and stable so cross results are reliable.')
              },
              {
                text: q('Để cây đậu đổi màu hoa tím sang màu tím nhạt pha trộn', 'To blend purple flowers into pale purple'),
                feedback: q('Tự thụ phấn nhiều đời tạo dòng thuần có đặc tính ổn định, không tạo màu pha trộn.', 'Selfing builds stable pure lines, not blended colors.')
              },
              {
                text: q('Để xoá bỏ toàn bộ các allele lặn ra khỏi mọi giống đậu', 'To erase all recessive alleles from every pea variety'),
                feedback: q('Mendel tạo cả dòng thuần trội (như hoa tím) lẫn dòng thuần lặn (như hoa trắng).', 'Mendel created both pure dominant (purple) and pure recessive (white) lines.')
              },
              {
                text: q('Để cây đậu không cần tạo giao tử khi sinh sản hữu tính', 'So pea plants no longer need gametes to reproduce'),
                feedback: q('Đậu hà lan tự thụ phấn vẫn sinh sản hữu tính thông qua giao tử đực và cái.', 'Self-pollinating peas still reproduce sexually via gametes.')
              }
            ],
            explain: q('Cho tự thụ phấn qua nhiều thế hệ giúp tạo ra các dòng thuần chủng có đặc tính di truyền đồng nhất và ổn định.', 'Self-pollination over generations creates pure lines with uniform, stable traits.')
          }
        ]
      },

      apply: {
        intro: q(
          'Vận dụng kiến thức về di truyền, biến dị, dòng thuần và kí hiệu lai vào quan sát gia đình và chọn giống cây trồng.',
          'Apply heredity, variation, pure lines, and cross symbols to family observations and plant breeding.'
        ),
        mission: q(
          'Quan sát 2 đặc điểm của bản thân (như mí mắt, dái tai, tóc xoăn/thẳng) để nhận biết đặc điểm giống bố mẹ (di truyền) và khác bố mẹ (biến dị).',
          'Observe 2 of your own traits (like hair type or earlobes) to spot similarities (heredity) and differences (variation) with your parents.'
        ),
        questions: [
          {
            id: 'b9gi-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Bố mẹ của Lan đều có dái tai rời, chị của Lan có dái tai rời còn Lan có dái tai dính. Kết luận nào đúng theo di truyền học?',
              'Both of Lan’s parents and her sister have free earlobes, while Lan has attached earlobes. Which conclusion is right?'
            ),
            options: [
              {
                text: q('Chị Lan thể hiện di truyền; Lan thể hiện biến dị', 'Her sister shows heredity; Lan shows variation'),
                correct: true,
                feedback: q('Chính xác! Đặc điểm giống bố mẹ là di truyền, đặc điểm khác bố mẹ ở người con bình thường là hiện tượng biến dị.', 'Correct! Matching parents is heredity; differing naturally from parents is variation.')
              },
              {
                text: q('Lan chắc chắn đang mắc một bệnh di truyền nguy hiểm cần điều trị', 'Lan must have a dangerous genetic disease needing treatment'),
                feedback: q('Dái tai dính là một dạng biến dị hình thái hoàn toàn bình thường, không phải bệnh.', 'Attached earlobes are a completely normal variation, not a disease.')
              },
              {
                text: q('Bố mẹ Lan không truyền bất kì nhân tố di truyền nào cho Lan', 'Lan’s parents passed no hereditary factors to her'),
                feedback: q('Lan vẫn nhận cặp allele từ bố và mẹ; khi hai allele lặn gặp nhau sẽ biểu hiện tính trạng lặn.', 'Lan still inherited alleles from both parents; two recessive alleles express the recessive trait.')
              },
              {
                text: q('Dái tai rời và dái tai dính không phải là cặp tính trạng tương phản', 'Free and attached earlobes are not contrasting traits'),
                feedback: q('Đó là hai trạng thái biểu hiện trái ngược của cùng tính trạng hình dạng dái tai.', 'They are two opposite expressions of the same earlobe trait.')
              }
            ],
            explain: q('Con có đặc điểm giống bố mẹ là di truyền; con có đặc điểm bình thường khác bố mẹ là biến dị.', 'Resembling parents is heredity; having a normal differing trait is variation.')
          },
          {
            id: 'b9gi-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Vì sao nông dân muốn giữ ổn định năng suất và chất lượng hạt qua nhiều vụ thường chọn gieo giống lúa thuộc dòng thuần chủng?',
              'Why do farmers wanting stable grain yield and quality across seasons often sow a purebred rice line?'
            ),
            options: [
              {
                text: q('Dòng thuần di truyền đồng nhất và ổn định', 'Pure lines inherit uniformly and stably'),
                correct: true,
                feedback: q('Đúng trọng tâm! Dòng thuần có kiểu gene đồng hợp nên đời sau giữ nguyên đặc tính tốt, không bị phân tính lộn xộn.', 'Right on target! Homozygous pure lines pass consistent traits across generations.')
              },
              {
                text: q('Dòng thuần có kiểu gene dị hợp nên mỗi vụ cho ra một loài lúa mới', 'Pure lines are heterozygous so each season yields a new species'),
                feedback: q('Dòng thuần có kiểu gene đồng hợp và ổn định, không phải dị hợp.', 'Pure lines are homozygous and stable, not heterozygous.')
              },
              {
                text: q('Dòng thuần không cần nước hay ánh sáng vẫn lớn bình thường', 'Pure lines grow normally without water or sunlight'),
                feedback: q('Mọi giống lúa đều cần nước, ánh sáng và chất dinh dưỡng để sinh trưởng.', 'All rice varieties need water, sunlight, and nutrients.')
              },
              {
                text: q('Dòng thuần không bao giờ chứa gene trong tế bào hạt lúa', 'Pure lines contain no genes inside rice grain cells'),
                feedback: q('Mọi cơ thể sinh vật đều có gene; dòng thuần chỉ đồng hợp về các cặp gene.', 'All organisms have genes; pure lines are homozygous for their gene pairs.')
              }
            ],
            explain: q('Dòng thuần có kiểu gene đồng hợp nên đặc tính di truyền đồng nhất và ổn định qua các thế hệ.', 'Pure lines are homozygous, giving uniform and stable inheritance across generations.')
          },
          {
            id: 'b9gi-a3',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'Phân biệt kiểu gene với kiểu hình, và lấy ví dụ hai cây đậu hà lan cùng kiểu hình nhưng khác kiểu gene.',
              'Distinguish genotype from phenotype, and give an example of two pea plants with the same phenotype but different genotypes.'
            ),
            points: [
              q('Kiểu gene là tổ hợp gene trong tế bào; kiểu hình là tổ hợp tính trạng biểu hiện.', 'Genotype is the gene set in cells; phenotype is the expressed traits.'),
              q('Ví dụ: quy ước A (hoa tím) trội hoàn toàn so với a (hoa trắng).', 'Example: A (purple flower) is completely dominant over a (white flower).'),
              q('Cây AA (thuần chủng) và cây Aa (dị hợp) đều có kiểu hình hoa tím nhưng khác kiểu gene.', 'AA (purebred) and Aa (hybrid) both have purple flowers but different genotypes.')
            ],
            model: q(
              'Kiểu gene là tổ hợp gene trong tế bào, còn kiểu hình là tổ hợp tính trạng biểu hiện ra ngoài. Ví dụ ở đậu hà lan (A: hoa tím, a: hoa trắng), cây AA và cây Aa đều có kiểu hình hoa tím nhưng khác kiểu gene.',
              'Genotype is the set of genes in cells, while phenotype is the expressed traits. In peas (A: purple, a: white), both AA and Aa plants have purple flowers (same phenotype) but different genotypes.'
            ),
            explain: q('Nêu đúng định nghĩa kiểu gene, kiểu hình và chỉ ra ví dụ AA và Aa cùng biểu hiện tính trạng trội.', 'Defines genotype and phenotype accurately and cites AA vs Aa sharing the dominant phenotype.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'b9gi-r1', front: q('Phân biệt di truyền và biến dị?', 'Distinguish heredity and variation?'), back: q('Di truyền: truyền đạt tính trạng từ bố mẹ sang con. Biến dị: con có đặc điểm khác nhau và khác bố mẹ.', 'Heredity: passing traits from parents to offspring. Variation: offspring differing from parents and each other.') },
          { id: 'b9gi-r2', front: q('Vì sao gene là trung tâm của di truyền học?', 'Why is the gene the center of genetics?'), back: q('Vì hiện tượng di truyền và biến dị ở sinh vật đều do gene (nhân tố di truyền) trong tế bào quy định.', 'Because both heredity and variation are controlled by genes (hereditary factors) in cells.') },
          { id: 'b9gi-r3', front: q('Ý tưởng cốt lõi của Mendel về nhân tố di truyền?', 'Mendel’s core idea about hereditary factors?'), back: q('Mỗi tính trạng do một cặp nhân tố di truyền (cặp gene/allele) quy định và chúng không hoà trộn nhau.', 'Each trait is determined by a pair of hereditary factors (alleles) that never blend.') },
          { id: 'b9gi-r4', front: q('Phân biệt tính trạng trội và tính trạng lặn?', 'Distinguish dominant and recessive traits?'), back: q('Trội biểu hiện ở đồng hợp trội (AA) và dị hợp (Aa); lặn chỉ biểu hiện ở đồng hợp lặn (aa).', 'Dominant appears in AA and Aa; recessive appears only in homozygous recessive aa.') },
          { id: 'b9gi-r5', front: q('Cơ thể thuần chủng và dòng thuần là gì?', 'What are purebred organisms and pure lines?'), back: q('Thuần chủng có cặp allele giống nhau (AA, aa); dòng thuần đồng hợp và di truyền ổn định qua các thế hệ.', 'Purebreds have matching alleles (AA, aa); pure lines are homozygous and breed true stably.') },
          { id: 'b9gi-r6', front: q('Ý nghĩa các kí hiệu P, ×, G, F₁, F₂?', 'Meaning of P, ×, G, F₁, F₂?'), back: q('P: bố mẹ xuất phát; ×: phép lai; G: giao tử; F₁, F₂: thế hệ con lai đời thứ nhất, thứ hai.', 'P: parents; ×: cross; G: gametes; F₁, F₂: first and second offspring generations.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
