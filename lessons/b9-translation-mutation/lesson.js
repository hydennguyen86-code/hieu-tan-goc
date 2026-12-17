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
    '<rect x="16" y="22" width="174" height="176" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>' +
    S.t(103, 62, 'Cà chua thường', 'Regular tomato', { size: 19, weight: 700, fill: '#991b1b' }) +
    S.t(103, 126, 'Hàm lượng GABA 1×', 'GABA level 1×', { size: 19, fill: '#b91c1c' }) +
    '<rect x="210" y="22" width="174" height="176" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(297, 62, 'Cà chua đột biến', 'Mutant tomato', { size: 19, weight: 700, fill: '#166534' }) +
    S.t(297, 126, 'Giàu GABA gấp 5–6×', '5–6× higher GABA', { size: 19, fill: '#15803d' }),
    220
  );

  var figCodon = tile(
    '<rect x="14" y="20" width="312" height="150" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(170, 56, 'Mã bộ ba (Codon)', 'Triplet code (Codon)', { size: 20, weight: 700, fill: '#0c4a6e' }) +
    S.t(170, 102, '4³ = 64 codon · 20 amino acid', '4³ = 64 codons · 20 amino acids', { size: 19, fill: '#0369a1' }) +
    S.t(170, 142, '61 mã hoá · 3 kết thúc', '61 coding · 3 stop', { size: 19, fill: '#334155' })
  );

  var figTranslate = tile(
    '<rect x="18" y="22" width="304" height="58" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(170, 52, 'Ribosome + tRNA', 'Ribosome + tRNA', { size: 20, weight: 700, fill: '#92400e' }) +
    S.arrow(170, 84, 170, 114, '#d97706', 4) +
    '<rect x="18" y="118" width="304" height="54" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(170, 146, 'mRNA → Chuỗi polypeptide', 'mRNA → Polypeptide chain', { size: 19, weight: 700, fill: '#166534' })
  );

  var figFlow = tile(
    '<rect x="16" y="22" width="136" height="58" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    S.t(84, 52, 'Gene (DNA)', 'Gene (DNA)', { size: 19, weight: 700, fill: '#1e3a8a' }) +
    S.arrow(156, 51, 184, 51, '#2563eb', 3.5) +
    '<rect x="188" y="22" width="136" height="58" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    S.t(256, 52, 'mRNA', 'mRNA', { size: 19, weight: 700, fill: '#0c4a6e' }) +
    S.arrow(256, 84, 256, 106, '#0284c7', 3.5) +
    '<rect x="188" y="110" width="136" height="58" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    S.t(256, 140, 'Protein', 'Protein', { size: 19, weight: 700, fill: '#92400e' }) +
    S.arrow(184, 139, 156, 139, '#16a34a', 3.5) +
    '<rect x="16" y="110" width="136" height="58" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
    S.t(84, 140, 'Tính trạng', 'Trait', { size: 19, weight: 700, fill: '#166534' })
  );

  var figMutTypes = tile(
    '<rect x="14" y="22" width="96" height="146" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    S.t(62, 68, 'Thay thế', 'Sub', { size: 19, weight: 700, fill: '#1e3a8a' }) +
    S.t(62, 126, '1 bộ ba', '1 codon', { size: 18, fill: '#1e40af' }) +
    '<rect x="122" y="22" width="96" height="146" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
    S.t(170, 68, 'Thêm 1', 'Insert', { size: 19, weight: 700, fill: '#991b1b' }) +
    S.t(170, 126, 'Dịch khung', 'Shift', { size: 18, fill: '#b91c1c' }) +
    '<rect x="230" y="22" width="96" height="146" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    S.t(278, 68, 'Mất 1', 'Delete', { size: 19, weight: 700, fill: '#92400e' }) +
    S.t(278, 126, 'Dịch khung', 'Shift', { size: 18, fill: '#b45309' })
  );

  var figSummary = S.card(
    '<rect x="16" y="18" width="176" height="184" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(104, 52, 'Dịch mã & Tính trạng', 'Translation & Traits', { size: 19, weight: 700, fill: '#0c4a6e' }) +
    S.t(104, 104, '64 codon · AUG · Pro', '64 codons · AUG · Pro', { size: 19, fill: '#0369a1' }) +
    S.t(104, 156, 'Gene → mRNA → Protein', 'Gene → mRNA → Protein', { size: 19, fill: '#334155' }) +
    '<rect x="208" y="18" width="176" height="184" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>' +
    S.t(296, 52, 'Đột biến gene', 'Gene mutations', { size: 19, weight: 700, fill: '#991b1b' }) +
    S.t(296, 104, 'Thay · Thêm · Mất', 'Sub · Ins · Del', { size: 19, fill: '#b91c1c' }) +
    S.t(296, 156, 'Lợi · Hại · Trung tính', 'Good · Harm · Neutral', { size: 19, fill: '#334155' }),
    220
  );

  var figConnect = S.card(
    '<rect x="16" y="34" width="154" height="142" rx="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
    S.t(93, 76, 'Bài 39: Phiên mã', 'L39: Transcription', { size: 19, weight: 700, fill: '#1e3a8a' }) +
    S.t(93, 130, 'DNA: GGG → GGT', 'DNA: GGG → GGT', { size: 19, fill: '#1d4ed8' }) +
    S.arrow(176, 105, 224, 105, '#0f766e', 4) +
    '<rect x="230" y="34" width="154" height="142" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(307, 76, 'Bài 40: Dịch mã', 'L40: Translation', { size: 19, weight: 700, fill: '#166534' }) +
    S.t(307, 130, 'mRNA: CCC → ?', 'mRNA: CCC → ?', { size: 19, fill: '#15803d' }),
    210
  );

  KL.registerLesson({
    id: 'b9-translation-mutation',
    version: 1,
    minutes: 30,
    summary: q(
      'Làm sao mã bộ ba trên mRNA tạo ra protein và tính trạng, và điều gì xảy ra khi một cặp nucleotide bị đột biến?',
      'How do mRNA triplet codons build proteins and traits, and what happens when one base pair mutates?'
    ),
    terms: [
      q('mã di truyền (codon)', 'genetic code (codon)'),
      q('dịch mã', 'translation'),
      q('ribosome', 'ribosome'),
      q('tRNA', 'transfer RNA (tRNA)'),
      q('chuỗi polypeptide', 'polypeptide chain'),
      q('đột biến gene', 'gene mutation'),
      q('đột biến điểm', 'point mutation')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Dịch mã, gene đến tính trạng', en: 'Translation, gene to trait' }, url: 'https://www.youtube.com/watch?v=ImcoAkQ3ucY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Đột biến gene', en: 'Gene mutations' }, url: 'https://www.youtube.com/watch?v=Z1uFtDcg1rU' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Mã di truyền', en: 'The genetic code' }, url: 'https://www.youtube.com/watch?v=guPo5HXxM0M' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem dịch mã mRNA tại ribosome (EN)', 'mRNA translation at the ribosome (EN)'), url: search('mRNA translation codons tRNA ribosome biology') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem ba dạng đột biến điểm (EN)', 'Point mutations explained (EN)'), url: search('point mutation substitution insertion deletion frameshift') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Các nhà khoa học tạo được giống cà chua đột biến giàu chất GABA cao hơn 5 đến 6 lần so với giống thường, giúp hỗ trợ sức khoẻ.',
          'Scientists developed a mutant tomato variety with 5 to 6 times more GABA than regular tomatoes, offering health benefits.'
        ),
        prompt: q(
          'Ví dụ giống cà chua giàu GABA này cho thấy nhận định nào đúng về đột biến gene?',
          'What does this high-GABA tomato example show about gene mutations?'
        ),
        figure: { svg: figHook, alt: q('So sánh cà chua thường và cà chua đột biến giàu GABA gấp 5 đến 6 lần', 'Comparing regular tomato and mutant tomato with 5 to 6 times more GABA') },
        options: [
          { text: q('Đột biến có thể có lợi, có hại hoặc trung tính', 'Mutations can be beneficial, harmful, or neutral') },
          { text: q('Đột biến lúc nào cũng gây bệnh và có hại', 'Mutations always cause disease and harm') },
          { text: q('Đột biến chỉ xảy ra ở động vật, không có ở cây', 'Mutations occur only in animals, not plants') }
        ],
        answer: 0,
        reveal: q(
          'Chính xác! Đột biến gene có thể có hại, trung tính hoặc có lợi (như cà chua giàu GABA, lúa CM5), tuỳ tổ hợp gene và môi trường.',
          'Right! Gene mutations can be harmful, neutral, or beneficial (like high-GABA tomatoes or CM5 rice), depending on genotype and environment.'
        )
      },

      explore: {
        intro: q(
          'Thử gây đột biến thay thế, thêm hoặc mất 1 nucleotide trên đoạn mRNA mẫu AUG-CCC-GAA để quan sát số bộ ba bị ảnh hưởng.',
          'Test substituting, inserting, or deleting 1 nucleotide in mRNA AUG-CCC-GAA to observe how many codons change.'
        ),
        widget: 'b9-translation-mutation/point-mutation',
        tasks: [
          { id: 'b9tm-t1', auto: true, text: q('Chọn Thay thế 1 nu và quan sát số bộ ba bị đổi.', 'Select Substitute 1 nt and observe how many codons change.') },
          { id: 'b9tm-t2', auto: true, text: q('Chọn Thêm 1 nu hoặc Mất 1 nu để thấy hiện tượng dịch khung đọc.', 'Select Insert 1 nt or Delete 1 nt to observe a frameshift.') },
          { id: 'b9tm-t3', auto: false, text: q('So sánh vì sao thêm hoặc mất 1 nu thường ảnh hưởng nhiều bộ ba hơn thay thế.', 'Compare why inserting or deleting 1 nt usually alters more codons than substitution.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ mã bộ ba đến dịch mã và tính trạng', 'From triplet codons to translation and traits'),
            items: [
              {
                svg: figCodon,
                alt: q('4 loại nucleotide tạo 64 codon mã hoá 20 loại amino acid', '4 nucleotides form 64 codons for 20 amino acids'),
                text: q('4 loại nucleotide ghép bộ ba tạo 64 codon: 61 mã hoá 20 amino acid, 3 mã kết thúc.', '4 nucleotides form 64 codons: 61 code for 20 amino acids and 3 are stop codons.')
              },
              {
                svg: figTranslate,
                alt: q('Ribosome và tRNA dịch mã khuôn mRNA tạo chuỗi polypeptide', 'Ribosome and tRNA translate mRNA into a polypeptide chain'),
                text: q('Tại ribosome, tRNA mang amino acid khớp codon trên mRNA để nối chuỗi polypeptide.', 'At the ribosome, tRNA brings amino acids matching mRNA codons to build a polypeptide.')
              },
              {
                svg: figFlow,
                alt: q('Sơ đồ dòng thông tin từ gene sang mRNA sang protein đến tính trạng', 'Flow diagram from gene to mRNA to protein to trait'),
                text: q('Thông tin đi theo gene → mRNA → protein → tính trạng; môi trường cũng tác động biểu hiện.', 'Information flows gene → mRNA → protein → trait, while environment also shapes expression.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q(
              'Năm 1961, Nirenberg và Matthaei dùng mRNA nhân tạo CCC...CCC tạo chuỗi chỉ gồm proline (Pro). Codon AUG vừa mở đầu dịch mã vừa mã hoá methionine (Met).',
              'In 1961, Nirenberg and Matthaei used artificial mRNA CCC...CCC to synthesize pure proline chains. Codon AUG both starts translation and codes methionine (Met).'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b9tm-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Vì sao mã di truyền phải là mã bộ ba chứ không phải mã 1 hoặc 2 nucleotide?',
                'Why must the genetic code be a triplet code rather than 1 or 2 nucleotides?'
              ),
              options: [
                {
                  text: q('4¹ = 4 và 4² = 16 không đủ 20 amino acid; 4³ = 64 mới đủ', '4¹ = 4 and 4² = 16 cannot cover 20 amino acids; 4³ = 64 suffices'),
                  correct: true,
                  feedback: q('Chính xác! Có 20 loại amino acid nên phải ghép bộ ba (4³ = 64 tổ hợp) mới đủ mã hoá.', 'Correct! With 20 amino acids, triplets (4³ = 64 combinations) are the smallest size that suffices.')
                },
                {
                  text: q('Vì mỗi tế bào sinh vật chỉ chứa đúng 3 loại nucleotide tham gia tạo mRNA', 'Because every living cell contains only 3 nucleotide types for mRNA'),
                  feedback: q('mRNA có 4 loại nucleotide là A, U, G, C chứ không phải 3 loại.', 'mRNA has 4 nucleotide types (A, U, G, C), not 3.')
                },
                {
                  text: q('Vì chiều dài của mọi phân tử mRNA trong nhân đều chỉ bằng đúng 3 nucleotide', 'Because every mRNA molecule in the nucleus is exactly 3 nucleotides long'),
                  feedback: q('Một phân tử mRNA có hàng trăm đến hàng nghìn nucleotide ghép thành nhiều bộ ba nối tiếp.', 'An mRNA molecule has hundreds or thousands of nucleotides forming many consecutive codons.')
                },
                {
                  text: q('Vì ribosome chỉ có thể bám chặt vào đúng 3 phân tử protein cùng một lúc', 'Because a ribosome can only attach to 3 protein molecules at once'),
                  feedback: q('Ribosome đọc các bộ ba nucleotide trên mRNA để lắp ráp chuỗi polypeptide.', 'Ribosomes read nucleotide triplets on mRNA to assemble polypeptides.')
                }
              ],
              explain: q('4¹ = 4 và 4² = 16 đều nhỏ hơn 20 loại amino acid, nên mã di truyền phải là mã bộ ba (4³ = 64).', 'Since 4¹ = 4 and 4² = 16 are below 20 amino acids, the code must be triplets (4³ = 64).')
            }
          },
          {
            type: 'chain',
            title: q('Đột biến gene và ba dạng đột biến điểm', 'Gene mutations and three point mutation types'),
            items: [
              {
                svg: figMutTypes,
                alt: q('Ba dạng đột biến điểm gồm thay thế, thêm và mất một cặp nucleotide', 'Three point mutations: substitution, insertion, and deletion'),
                text: q('Đột biến điểm gồm thay thế, thêm hoặc mất 1 cặp nucleotide; thêm hay mất gây dịch khung.', 'Point mutations include substitution, insertion, or deletion of 1 base pair; insertion/deletion shifts the frame.')
              },
              {
                svg: figHook,
                alt: q('So sánh cà chua thường và cà chua đột biến giàu GABA gấp 5 đến 6 lần', 'Comparing regular tomato and mutant tomato with 5 to 6 times more GABA'),
                text: q('Đột biến gene có thể có hại, trung tính hoặc có lợi tuỳ tổ hợp gene và môi trường.', 'Gene mutations can be harmful, neutral, or beneficial depending on genotype and environment.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              'Tránh hai ngộ nhận: (1) Không phải mỗi nucleotide mã hoá 1 amino acid mà là từng bộ ba; (2) Đột biến tự nhiên (tần số 10⁻⁶–10⁻⁴) đa số lặn và có hại nhưng vẫn có nhiều đột biến có lợi cho chọn giống.',
              'Avoid two myths: (1) triplets—not single bases—code amino acids; (2) spontaneous mutations (10⁻⁶–10⁻⁴) are mostly recessive and harmful, yet many are beneficial for breeding.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b9tm-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Dạng đột biến điểm nào thường làm thay đổi nhiều bộ ba mã hoá nhất từ vị trí đột biến trở về sau?',
                'Which point mutation usually alters the most codons from the mutation site onward?'
              ),
              options: [
                {
                  text: q('Thêm hoặc mất 1 cặp nucleotide', 'Inserting or deleting 1 base pair'),
                  correct: true,
                  feedback: q('Chuẩn xác! Thêm hoặc mất 1 cặp nucleotide làm dịch khung đọc bộ ba từ vị trí đột biến trở về cuối gene.', 'Spot on! Inserting or deleting 1 base pair shifts the reading frame for all downstream codons.')
                },
                {
                  text: q('Thay thế 1 cặp nucleotide này bằng 1 cặp nucleotide khác loại', 'Substituting 1 base pair with a different base pair'),
                  feedback: q('Thay thế 1 cặp nucleotide chỉ ảnh hưởng tối đa 1 bộ ba ngay tại vị trí đột biến.', 'Substituting 1 base pair affects at most 1 codon at that exact position.')
                },
                {
                  text: q('Không có dạng đột biến điểm nào làm thay đổi trình tự codon của mRNA', 'No point mutation ever changes the mRNA codon sequence'),
                  feedback: q('Đột biến trên mạch khuôn DNA sẽ truyền sang trình tự codon trên mRNA khi phiên mã.', 'Mutations on the DNA template are copied into mRNA codons during transcription.')
                },
                {
                  text: q('Chỉ xảy ra khi tế bào bị mất hoàn toàn ribosome trong tế bào chất', 'Only occurs when cells completely lose cytoplasmic ribosomes'),
                  feedback: q('Đột biến điểm là biến đổi cấu trúc gene trên DNA, không phải mất ribosome.', 'Point mutations alter gene sequence on DNA, not ribosome presence.')
                }
              ],
              explain: q('Thêm hoặc mất 1 cặp nucleotide gây dịch khung đọc từ vị trí đột biến trở về sau, làm đổi nhiều codon liên tiếp.', 'Insertion or deletion of 1 base pair causes a frameshift, changing many consecutive downstream codons.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tổng kết dịch mã, từ gene đến tính trạng và đột biến gene', 'Summary map of translation, gene to trait, and gene mutations') },
        keyPoints: [
          { svg: figCodon, alt: q('64 codon mã di truyền', '64 genetic codons'), text: q('64 codon gồm 61 mã hoá 20 amino acid và 3 mã kết thúc.', '64 codons include 61 for 20 amino acids and 3 stop codons.') },
          { svg: figTranslate, alt: q('Quá trình dịch mã', 'Translation process'), text: q('Ribosome và tRNA dịch mã mRNA tạo chuỗi polypeptide.', 'Ribosomes and tRNA translate mRNA into polypeptide chains.') },
          { svg: figFlow, alt: q('Gene đến tính trạng', 'Gene to trait'), text: q('Gene → mRNA → protein → tính trạng, chịu tác động môi trường.', 'Gene → mRNA → protein → trait, shaped by environment.') },
          { svg: figMutTypes, alt: q('Ba dạng đột biến điểm', 'Three point mutations'), text: q('Đột biến điểm gồm thay thế, thêm hoặc mất 1 cặp nucleotide.', 'Point mutations include substitution, insertion, or deletion of 1 base pair.') },
          { svg: figHook, alt: q('Đột biến có lợi và có hại', 'Beneficial and harmful mutations'), text: q('Đột biến có thể có lợi, có hại hoặc trung tính tuỳ môi trường.', 'Mutations can be beneficial, harmful, or neutral by environment.') }
        ],
        links: [
          {
            lesson: 'b9-dna-gene',
            note: q(
              'Ôn lại phiên mã từ mạch khuôn DNA sang mRNA (Bài 39) để thấy rõ vì sao đột biến trên DNA làm đổi codon trên mRNA.',
              'Review transcription from DNA to mRNA (Lesson 39) to see how DNA mutations alter mRNA codons.'
            )
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b9tm-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q(
              'Trong 64 codon trên mRNA có 3 codon kết thúc (UAA, UAG, UGA) không mã hoá amino acid. Hỏi có bao nhiêu codon mã hoá amino acid?',
              'Out of 64 mRNA codons, 3 are stop codons (UAA, UAG, UGA) coding no amino acid. How many codons code for amino acids?'
            ),
            options: [
              {
                text: q('61 codon', '61 codons'),
                correct: true,
                feedback: q('Chính xác! Lấy 64 − 3 = 61 codon mã hoá cho 20 loại amino acid (trong đó AUG vừa mở đầu vừa mã hoá Met).', 'Correct! 64 − 3 = 61 codons encoding 20 amino acids (AUG starts translation and codes Met).')
              },
              {
                text: q('20 codon vì chỉ có đúng 20 loại amino acid trong tự nhiên', '20 codons because there are only 20 natural amino acids'),
                feedback: q('Nhiều codon khác nhau có thể cùng mã hoá một loại amino acid; số codon mã hoá là 64 − 3 = 61.', 'Multiple codons can code for the same amino acid; coding codons equal 64 − 3 = 61.')
              },
              {
                text: q('60 codon vì phải trừ thêm codon mở đầu AUG không mã hoá', '60 codons because start codon AUG supposedly codes nothing'),
                feedback: q('Codon AUG vừa mở đầu dịch mã vừa mã hoá amino acid methionine (Met), nên vẫn tính trong 61 codon.', 'AUG both starts translation and codes methionine (Met), so it counts among the 61.')
              },
              {
                text: q('64 codon vì mọi bộ ba trên mRNA đều mã hoá amino acid', '64 codons because every mRNA triplet codes an amino acid'),
                feedback: q('Ba codon kết thúc UAA, UAG, UGA không mã hoá amino acid nào.', 'The three stop codons UAA, UAG, and UGA do not code for any amino acid.')
              }
            ],
            explain: q('Trong 64 codon có 3 codon kết thúc không mã hoá amino acid, nên còn 64 − 3 = 61 codon mã hoá amino acid.', 'Of 64 codons, 3 are stop codons, leaving 64 − 3 = 61 amino-acid coding codons.')
          },
          {
            id: 'b9tm-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'An nói: "Mỗi nucleotide trên mRNA mã hoá 1 amino acid, nên đoạn mRNA dài 9 nucleotide sẽ tạo 9 amino acid." An sai ở đâu?',
              'An says: "Each mRNA nucleotide codes 1 amino acid, so a 9-nucleotide mRNA makes 9 amino acids." Where is An wrong?'
            ),
            options: [
              {
                text: q('3 nucleotide mới lập 1 codon, nên 9 nu ứng với 3 codon', '3 nucleotides form 1 codon, so 9 nt equal 3 codons'),
                correct: true,
                feedback: q('Bắt lỗi chuẩn xác! Mã di truyền là mã bộ ba: 9 : 3 = 3 codon chứ không phải 9 amino acid.', 'Great catch! The genetic code is read in triplets: 9 : 3 = 3 codons, not 9 amino acids.')
              },
              {
                text: q('Đoạn mRNA dài 9 nucleotide phải mã hoá tới 27 amino acid mới đúng', 'A 9-nucleotide mRNA must code for 27 amino acids instead'),
                feedback: q('Phải chia 9 cho 3 (9 : 3 = 3 codon), không phải nhân 9 với 3.', 'Divide 9 by 3 (9 : 3 = 3 codons), do not multiply by 3.')
              },
              {
                text: q('mRNA không tham gia dịch mã mà chỉ có DNA trực tiếp tạo amino acid', 'mRNA never joins translation; only DNA directly builds amino acids'),
                feedback: q('mRNA là mạch khuôn trực tiếp cho ribosome đọc mã trong quá trình dịch mã.', 'mRNA is the direct template read by ribosomes during translation.')
              },
              {
                text: q('Mỗi amino acid cần tới 4 nucleotide liên tiếp trên tRNA để mã hoá', 'Each amino acid requires 4 consecutive nucleotides on tRNA'),
                feedback: q('Mã di truyền là bộ ba (3 nucleotide trên mRNA khớp bộ ba đối mã 3 nucleotide trên tRNA).', 'The code uses triplets (3 nucleotides on mRNA paired with 3-nt anticodons on tRNA).')
              }
            ],
            explain: q('Mã di truyền là mã bộ ba (3 nucleotide = 1 codon), nên 9 nucleotide tương ứng 9 : 3 = 3 codon.', 'The genetic code is a triplet code (3 nucleotides = 1 codon), so 9 nucleotides equal 9 : 3 = 3 codons.')
          },
          {
            id: 'b9tm-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Nếu đoạn mRNA AUG-CCC-GAA bị mất nucleotide thứ 4 (chữ C đầu của bộ ba thứ 2), khung đọc các bộ ba thay đổi ra sao?',
              'If mRNA AUG-CCC-GAA loses its 4th nucleotide (first C of codon 2), how does the codon reading frame change?'
            ),
            options: [
              {
                text: q('AUG giữ nguyên; các bộ ba từ vị trí 4 bị dịch khung', 'AUG stays intact; codons from site 4 shift frame'),
                correct: true,
                feedback: q('Đúng rồi! Mất chữ C ở vị trí 4 giữ nguyên bộ ba đầu AUG nhưng phần sau dồn thành CCG-AA (dịch khung đọc).', 'Right! Losing the 4th base leaves AUG unchanged while shifting the rest to CCG-AA.')
              },
              {
                text: q('Chỉ bộ ba đầu AUG bị biến đổi, hai bộ ba đứng sau giữ nguyên', 'Only codon 1 (AUG) changes while codons 2 and 3 stay identical'),
                feedback: q('Vị trí thứ 4 nằm ở bộ ba thứ 2 nên AUG không đổi, còn từ bộ ba thứ 2 trở đi bị dịch khung.', 'Site 4 is in codon 2, so AUG stays intact and downstream codons shift.')
              },
              {
                text: q('Cả ba bộ ba đều giữ nguyên trình tự giống hệt mạch mRNA ban đầu', 'All three codons keep the exact original sequence unchanged'),
                feedback: q('Mất 1 nucleotide làm thay đổi độ dài và khung đọc từ vị trí mất trở về sau.', 'Deleting 1 nucleotide changes length and shifts the downstream reading frame.')
              },
              {
                text: q('Đoạn mRNA tự động nhân đôi thành 18 nucleotide để bù lại chỗ mất', 'The mRNA automatically doubles to 18 nucleotides to fill the gap'),
                feedback: q('mRNA không tự nhân đôi để bù nucleotide bị mất.', 'mRNA does not double itself to replace a deleted nucleotide.')
              }
            ],
            explain: q('Mất nucleotide ở vị trí 4 giữ nguyên bộ ba trước đó (AUG) nhưng làm dịch khung đọc các bộ ba từ vị trí 4 trở về sau.', 'Deleting nucleotide 4 preserves AUG before it but shifts the reading frame from site 4 onward.')
          },
          {
            id: 'b9tm-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Trong dịch mã, phân tử nào mang amino acid đến ribosome và khớp bộ ba đối mã với codon trên mRNA?',
              'During translation, which molecule brings amino acids to the ribosome and pairs its anticodon with mRNA?'
            ),
            options: [
              {
                text: q('Phân tử tRNA (RNA vận chuyển)', 'Transfer RNA (tRNA)'),
                correct: true,
                feedback: q('Chính xác! tRNA có một đầu gắn amino acid và một bộ ba đối mã bắt cặp bổ sung với codon trên mRNA.', 'Correct! tRNA carries an amino acid and pairs its anticodon with the mRNA codon.')
              },
              {
                text: q('Phân tử DNA mạch kép nằm cố định trong nhân tế bào', 'Double-stranded DNA staying fixed inside the nucleus'),
                feedback: q('DNA làm khuôn phiên mã trong nhân, không trực tiếp vận chuyển amino acid tới ribosome.', 'DNA serves as the nuclear transcription template and does not carry amino acids.')
              },
              {
                text: q('Phân tử tinh bột dự trữ năng lượng trong tế bào thực vật', 'Starch molecules storing energy in plant cells'),
                feedback: q('Tinh bột là carbohydrate dự trữ, không tham gia vận chuyển amino acid.', 'Starch is a storage carbohydrate, not an amino acid carrier.')
              },
              {
                text: q('Phân tử khí ethylene điều hoà quá trình chín của quả', 'Ethylene gas regulating fruit ripening'),
                feedback: q('Ethylene là hormone thực vật giúp quả chín, không phải phân tử dịch mã.', 'Ethylene is a plant ripening hormone, not a translation carrier.')
              }
            ],
            explain: q('tRNA (RNA vận chuyển) mang amino acid đặc hiệu và có bộ ba đối mã khớp bổ sung với codon trên mRNA tại ribosome.', 'tRNA delivers specific amino acids and matches its anticodon to mRNA codons at the ribosome.')
          },
          {
            id: 'b9tm-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figConnect, alt: q('Liên hệ phiên mã Bài 39 với dịch mã Bài 40 khi DNA đổi từ GGG sang GGT', 'Connecting Lesson 39 transcription to Lesson 40 translation when DNA changes GGG to GGT') },
            prompt: q(
              'Liên hệ Bài 39 (Phiên mã tạo RNA): nếu một đột biến thay thế làm bộ ba GGG trên mạch khuôn DNA đổi thành GGT, codon tương ứng trên mRNA sẽ đổi thành gì?',
              'Connecting to Lesson 39 (Transcription): if a substitution changes DNA template triplet GGG to GGT, what does the mRNA codon become?'
            ),
            options: [
              {
                text: q('Đổi từ CCC thành CCA', 'Changes from CCC to CCA'),
                correct: true,
                feedback: q('Kết nối chuẩn xác! Theo nguyên tắc bổ sung phiên mã (G–C, T–A), DNA GGT phiên mã thành mRNA CCA.', 'Spot-on link! By transcription pairing (G–C, T–A), DNA GGT transcribes to mRNA CCA.')
              },
              {
                text: q('Giữ nguyên CCC vì phiên mã không phụ thuộc trình tự DNA', 'Stays CCC because transcription ignores the DNA sequence'),
                feedback: q('Phiên mã dựa trực tiếp trên mạch khuôn DNA theo nguyên tắc bổ sung.', 'Transcription directly follows complementary pairing on the DNA template.')
              },
              {
                text: q('Đổi thành CCT có chứa nucleotide loại thymine (T)', 'Changes to CCT containing the base thymine (T)'),
                feedback: q('RNA không có T (chỉ có A, U, G, C), hơn nữa T trên DNA bắt cặp với A trên mRNA.', 'RNA has no T (only A, U, G, C), and DNA T pairs with mRNA A.')
              },
              {
                text: q('Đổi ngược lại thành quá trình tái bản DNA mạch kép', 'Reverses into double-stranded DNA replication'),
                feedback: q('Đột biến trên DNA vẫn phiên mã sang mRNA theo nguyên tắc bổ sung A–U, T–A, G–C, C–G.', 'Mutated DNA still transcribes to mRNA via A–U, T–A, G–C, C–G.')
              }
            ],
            explain: q('Theo nguyên tắc bổ sung phiên mã (G–C, T–A), bộ ba DNA GGT phiên mã thành codon CCA trên mRNA thay vì CCC.', 'By transcription base pairing (G–C, T–A), DNA GGT transcribes into mRNA codon CCA instead of CCC.')
          },
          {
            id: 'b9tm-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Cây cẩm tú cầu có cùng kiểu gene nhưng trồng ở đất có độ pH khác nhau lại ra hoa màu khác nhau. Hiện tượng này cho thấy điều gì?',
              'Hydrangea plants with identical genotypes produce different flower colors in soils of different pH. What does this show?'
            ),
            options: [
              {
                text: q('Tính trạng do kiểu gene quy định và chịu tác động môi trường', 'Traits depend on genotype and environmental conditions'),
                correct: true,
                feedback: q('Đúng trọng tâm! Kiểu gene quy định khả năng tổng hợp protein, còn môi trường (như pH đất) ảnh hưởng đến sự biểu hiện tính trạng.', 'Right on target! Genotype guides protein synthesis while environment (like soil pH) shapes trait expression.')
              },
              {
                text: q('Tính trạng màu hoa chỉ do độ pH đất quyết định, không liên quan đến gene', 'Flower color depends only on soil pH with zero gene involvement'),
                feedback: q('Cả kiểu gene lẫn điều kiện môi trường đều góp phần tạo nên tính trạng biểu hiện.', 'Both genotype and environment contribute to the expressed trait.')
              },
              {
                text: q('Độ pH đất luôn biến cây cẩm tú cầu thành một loài thực vật khác hẳn', 'Soil pH always turns hydrangea into a completely different species'),
                feedback: q('Cây vẫn giữ nguyên loài và kiểu gene, chỉ thay đổi màu hoa biểu hiện theo pH đất.', 'The species and genotype stay the same; only flower color expression shifts with pH.')
              },
              {
                text: q('Cây cẩm tú cầu không chứa phân tử DNA hay protein trong cánh hoa', 'Hydrangea petals contain neither DNA nor protein molecules'),
                feedback: q('Mọi tế bào thực vật sống đều có DNA và protein tham gia tạo sắc tố hoa.', 'All living plant cells contain DNA and proteins involved in flower pigments.')
              }
            ],
            explain: q('Gene quy định protein và tính trạng, nhưng điều kiện môi trường (như pH đất ở cẩm tú cầu) cũng tác động đến sự biểu hiện tính trạng.', 'Genes specify proteins and traits, while environmental factors like soil pH also affect expression.')
          }
        ]
      },

      apply: {
        intro: q(
          'Vận dụng kiến thức dịch mã và đột biến gene vào chọn giống cây trồng và bảo vệ sức khoẻ hằng ngày.',
          'Apply translation and gene mutation concepts to crop breeding and everyday health protection.'
        ),
        mission: q(
          'Tìm hiểu thêm một ví dụ đột biến có lợi ở cây trồng Việt Nam (như lúa CM5) và liệt kê 2 cách hạn chế tiếp xúc tia UV, hoá chất gây đột biến.',
          'Explore one beneficial crop mutation in Vietnam (like CM5 rice) and list 2 ways to limit UV and chemical mutagens.'
        ),
        questions: [
          {
            id: 'b9tm-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Viện Di truyền Nông nghiệp tạo giống lúa đột biến CM5 năng suất cao, chịu rét và chịu mặn tốt; còn bệnh thiếu máu hồng cầu hình liềm ở người do thay 1 cặp T–A thành A–T. Hai ví dụ này chứng tỏ điều gì?',
              'Vietnam’s Agricultural Genetics Institute bred mutant CM5 rice with high yield and salt/cold tolerance, while sickle-cell anemia stems from one T–A to A–T change. What do both prove?'
            ),
            options: [
              {
                text: q('Đột biến vừa có thể gây hại vừa tạo nguồn chọn giống quý', 'Mutations can both cause harm and supply valuable breeding traits'),
                correct: true,
                feedback: q('Chính xác! Đột biến gene có hai mặt: có thể gây bệnh di truyền nhưng cũng cung cấp biến dị quý cho chọn giống (lúa CM5, cà chua giàu GABA).', 'Correct! Gene mutations have two sides: causing genetic disorders yet providing valuable breeding traits.')
              },
              {
                text: q('Mọi đột biến thay thế 1 cặp nucleotide đều gây cùng một bệnh ở mọi loài', 'Every single-base substitution causes the exact same disease across species'),
                feedback: q('Hậu quả đột biến phụ thuộc gene bị đột biến, tổ hợp gene và môi trường, không giống nhau ở mọi loài.', 'Mutation effects depend on the gene, genotype, and environment, varying widely across species.')
              },
              {
                text: q('Giống lúa đột biến CM5 hoàn toàn không thay đổi cấu trúc gene nào', 'Mutant CM5 rice has no changes in any gene structure at all'),
                feedback: q('Đột biến gene bản chất là biến đổi trong cấu trúc của gene tạo ra allele mới.', 'Gene mutations inherently alter gene structure to create new alleles.')
              },
              {
                text: q('Bệnh thiếu máu hồng cầu hình liềm ở người do ăn gạo lúa CM5 gây ra', 'Sickle-cell anemia in humans is caused by eating CM5 rice'),
                feedback: q('Hai ví dụ hoàn toàn độc lập: lúa CM5 là giống cây chọn tạo an toàn, còn hồng cầu hình liềm là bệnh di truyền ở allele Hbβ.', 'The two examples are unrelated: CM5 is a safe crop variety, while sickle-cell anemia involves the human Hbβ allele.')
              }
            ],
            explain: q('Đột biến gene có thể gây bệnh hại (hồng cầu hình liềm) nhưng cũng là nguồn nguyên liệu quý cho chọn giống (lúa CM5, cà chua giàu GABA).', 'Gene mutations can cause disorders (sickle-cell anemia) or provide valuable traits for breeding (CM5 rice, high-GABA tomatoes).')
          },
          {
            id: 'b9tm-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Biện pháp nào sau đây giúp hạn chế tiếp xúc với các tác nhân vật lí và hoá học gây đột biến gene có hại trong đời sống?',
              'Which everyday habit helps reduce exposure to physical and chemical agents that cause harmful gene mutations?'
            ),
            options: [
              {
                text: q('Che chắn tia UV khi nắng gắt và tránh hoá chất độc hại', 'Block UV in harsh sun and avoid toxic chemicals'),
                correct: true,
                feedback: q('Chuẩn xác! Tia UV mạnh, tia X quá liều và hoá chất ô nhiễm là tác nhân gây đột biến; phòng tránh đúng cách giúp bảo vệ DNA tế bào.', 'Spot on! Strong UV, excessive X-rays, and toxic chemicals are mutagens; proper protection safeguards DNA.')
              },
              {
                text: q('Đứng phơi nắng gắt giữa trưa không che chắn để tăng hấp thụ tia UV', 'Stand unprotected in harsh midday sun to absorb more UV light'),
                feedback: q('Tia UV cường độ mạnh có thể gây tổn thương DNA và đột biến ở tế bào da.', 'Intense UV radiation can damage DNA and cause mutations in skin cells.')
              },
              {
                text: q('Chụp tia X y tế liên tục mỗi tuần dù không có chỉ định của bác sĩ', 'Take medical X-rays every week without a doctor’s order'),
                feedback: q('Tia X là bức xạ ion hoá có thể gây đột biến; chỉ chụp khi thật sự cần theo chỉ định bác sĩ.', 'X-rays are ionizing radiation that can cause mutations; only use when medically prescribed.')
              },
              {
                text: q('Đốt rác thải nhựa ngay trong phòng kín để khử mùi không khí', 'Burn plastic waste inside a closed room to deodorize the air'),
                feedback: q('Khói đốt nhựa sinh ra nhiều hoá chất độc hại gây ô nhiễm và tăng nguy cơ đột biến.', 'Burning plastic releases toxic pollutants that increase mutation risks.')
              }
            ],
            explain: q('Tia UV mạnh, tia X không cần thiết và hoá chất ô nhiễm là tác nhân gây đột biến nên cần che chắn nắng và tránh hoá chất độc hại.', 'Strong UV, unnecessary X-rays, and toxic pollutants are mutagens, so sun protection and chemical safety matter.')
          },
          {
            id: 'b9tm-a3',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'Giải thích ngắn gọn vì sao thay thế 1 cặp nucleotide trong gene có thể làm đổi tính trạng cơ thể (nêu đủ gene → mRNA → protein → tính trạng).',
              'Briefly explain why substituting 1 base pair in a gene can alter an organism’s trait (include gene → mRNA → protein → trait).'
            ),
            points: [
              q('Đột biến trên gene làm đổi codon tương ứng trên mRNA khi phiên mã.', 'A gene mutation changes the matching mRNA codon during transcription.'),
              q('Codon mới có thể làm đổi amino acid trong chuỗi polypeptide khi dịch mã.', 'The new codon can replace an amino acid in the polypeptide during translation.'),
              q('Protein đổi cấu trúc hoặc chức năng dẫn đến thay đổi tính trạng biểu hiện.', 'Altered protein structure or function leads to a changed trait.')
            ],
            model: q(
              'Khi 1 cặp nucleotide trên gene bị thay thế, phiên mã tạo mRNA mang codon mới. Khi dịch mã tại ribosome, codon mới có thể gắn amino acid khác vào chuỗi polypeptide, làm đổi cấu trúc và chức năng protein, từ đó làm biến đổi tính trạng cơ thể.',
              'When 1 base pair in a gene is substituted, transcription makes mRNA with a new codon. During translation at the ribosome, this codon can insert a different amino acid into the polypeptide, altering protein structure and function and changing the trait.'
            ),
            explain: q('Câu trả lời đầy đủ nối đúng 4 mắt xích: gene (DNA) → mRNA → protein → tính trạng.', 'A complete answer links all 4 steps: gene (DNA) → mRNA → protein → trait.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'b9tm-r1', front: q('Mã di truyền gồm bao nhiêu codon và mã hoá bao nhiêu amino acid?', 'How many codons are in the genetic code and how many amino acids do they code?'), back: q('64 codon (4³): 61 codon mã hoá 20 loại amino acid và 3 codon kết thúc (UAA, UAG, UGA).', '64 codons (4³): 61 code for 20 amino acids and 3 are stop codons (UAA, UAG, UGA).') },
          { id: 'b9tm-r2', front: q('Codon AUG có vai trò gì đặc biệt?', 'What special role does codon AUG have?'), back: q('AUG vừa là mã mở đầu dịch mã vừa mã hoá amino acid methionine (Met).', 'AUG both starts translation and codes for methionine (Met).') },
          { id: 'b9tm-r3', front: q('Dịch mã diễn ra ở đâu và tạo sản phẩm nào?', 'Where does translation happen and what does it build?'), back: q('Diễn ra tại ribosome với khuôn mRNA và tRNA, tổng hợp chuỗi polypeptide.', 'Occurs at ribosomes using mRNA and tRNA to synthesize a polypeptide chain.') },
          { id: 'b9tm-r4', front: q('Viết sơ đồ mối quan hệ từ gene đến tính trạng?', 'What is the flow from gene to trait?'), back: q('Gene (DNA) —phiên mã→ mRNA —dịch mã→ Protein → Tính trạng (chịu tác động môi trường).', 'Gene (DNA) —transcription→ mRNA —translation→ Protein → Trait (shaped by environment).') },
          { id: 'b9tm-r5', front: q('Kể tên 3 dạng đột biến điểm ở gene?', 'Name the 3 types of point mutations?'), back: q('Mất 1 cặp nucleotide, thêm 1 cặp nucleotide và thay thế 1 cặp nucleotide.', 'Deletion, insertion, and substitution of 1 nucleotide pair.') },
          { id: 'b9tm-r6', front: q('Đột biến gene luôn có hại đúng hay sai?', 'Are gene mutations always harmful?'), back: q('Sai. Đột biến có thể có hại, trung tính hoặc có lợi (như lúa CM5, cà chua giàu GABA).', 'False. Mutations can be harmful, neutral, or beneficial (CM5 rice, high-GABA tomatoes).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
