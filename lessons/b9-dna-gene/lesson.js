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
    '<rect x="18" y="24" width="166" height="172" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(101, 64, 'DNA (2 mạch)', 'DNA (2 strands)', { size: 19, weight: 700, fill: '#0369a1' }) +
    S.t(101, 126, 'A, T, G, C · Xoắn kép', 'A, T, G, C · Helix', { size: 19, fill: '#0284c7' }) +
    '<rect x="216" y="24" width="166" height="172" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(299, 64, 'RNA (1 mạch)', 'RNA (1 strand)', { size: 19, weight: 700, fill: '#92400e' }) +
    S.t(299, 126, 'A, U, G, C · 3 loại', 'A, U, G, C · 3 types', { size: 19, fill: '#b45309' }),
    220
  );

  var figHelix = tile(
    '<rect x="18" y="24" width="304" height="142" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(170, 62, 'DNA xoắn kép (1953)', 'Double helix (1953)', { size: 21, weight: 700, fill: '#0369a1' }) +
    S.t(170, 108, 'A–T (2 H) · G–C (3 H)', 'A–T (2 H) · G–C (3 H)', { size: 20, weight: 700, fill: '#0f172a' }) +
    S.t(170, 148, 'Đường kính 20 Å · 10 cặp/34 Å', '20 Å wide · 10 pairs/34 Å', { size: 19, fill: '#334155' })
  );

  var figGeneRna = tile(
    '<rect x="16" y="24" width="146" height="142" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
    S.t(89, 68, 'Gene trên DNA', 'Gene on DNA', { size: 19, weight: 700, fill: '#166534' }) +
    S.t(89, 126, '600–1 500 cặp', '600–1,500 pairs', { size: 19, fill: '#15803d' }) +
    '<rect x="178" y="24" width="146" height="142" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    S.t(251, 68, '3 loại RNA', '3 RNA types', { size: 19, weight: 700, fill: '#92400e' }) +
    S.t(251, 126, 'mRNA · tRNA · rRNA', 'mRNA · tRNA · rRNA', { size: 19, fill: '#b45309' })
  );

  var figRep = tile(
    '<rect x="18" y="24" width="112" height="142" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(74, 88, '1 DNA mẹ', '1 Parent', { size: 20, weight: 700, fill: '#0369a1' }) +
    S.arrow(136, 95, 184, 95, '#0f766e', 4) +
    '<rect x="190" y="24" width="132" height="142" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(256, 76, '2 DNA con', '2 Copies', { size: 20, weight: 700, fill: '#166534' }) +
    S.t(256, 130, '1 cũ + 1 mới', '1 old + 1 new', { size: 19, fill: '#15803d' })
  );

  var figTrans = tile(
    '<rect x="18" y="24" width="118" height="142" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(77, 88, 'Mạch khuôn', 'DNA strand', { size: 19, weight: 700, fill: '#0369a1' }) +
    S.arrow(142, 95, 188, 95, '#d97706', 4) +
    '<rect x="194" y="24" width="128" height="142" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(258, 76, 'Phiên mã', 'Transcribe', { size: 19, weight: 700, fill: '#92400e' }) +
    S.t(258, 130, 'RNA (A–U, G–C)', 'RNA (A–U, G–C)', { size: 19, fill: '#b45309' })
  );

  var figSummary = S.card(
    '<rect x="16" y="18" width="176" height="184" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(104, 52, 'DNA & Gene', 'DNA & Gene', { size: 19, weight: 700, fill: '#0369a1' }) +
    S.t(104, 104, '2 mạch: A–T, G–C', '2 strands: A–T, G–C', { size: 19, fill: '#0284c7' }) +
    S.t(104, 156, 'Lưu & truyền thông tin', 'Stores & passes info', { size: 19, fill: '#334155' }) +
    '<rect x="208" y="18" width="176" height="184" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(296, 52, 'Tái bản & Phiên mã', 'Copy & Transcribe', { size: 19, weight: 700, fill: '#92400e' }) +
    S.t(296, 104, '1 DNA → 2 DNA con', '1 DNA → 2 copies', { size: 19, fill: '#166534' }) +
    S.t(296, 156, 'DNA → RNA (A–U)', 'DNA → RNA (A–U)', { size: 19, fill: '#b45309' }),
    220
  );

  var figConnect = S.card(
    '<rect x="16" y="42" width="152" height="126" rx="14" fill="#f3e8ff" stroke="#9333ea" stroke-width="2.5"/>' +
    S.t(92, 84, 'Bài 36: Gene', 'L36: Gene', { size: 19, weight: 700, fill: '#6b21a8' }) +
    S.t(92, 132, 'Nhân tố di truyền', 'Hereditary factor', { size: 19, fill: '#7e22ce' }) +
    S.arrow(174, 105, 224, 105, '#0284c7', 4) +
    '<rect x="230" y="42" width="154" height="126" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(307, 84, 'Bài 38–39: DNA', 'L38–39: DNA', { size: 19, weight: 700, fill: '#0369a1' }) +
    S.t(307, 132, 'Đoạn DNA mang tin', 'DNA segment', { size: 19, fill: '#0284c7' }),
    210
  );

  KL.registerLesson({
    id: 'b9-dna-gene',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao chỉ từ 4 loại đơn phân nucleotide mà DNA định danh được từng người, và tế bào sao chép DNA thành RNA ra sao?',
      'How do just 4 nucleotides give each person unique DNA, and how do cells replicate DNA and transcribe RNA?'
    ),
    terms: [
      q('nucleic acid', 'nucleic acid'),
      q('nucleotide', 'nucleotide'),
      q('nguyên tắc bổ sung', 'base-pairing rule'),
      q('gene', 'gene'),
      q('tái bản DNA', 'DNA replication'),
      q('phiên mã', 'transcription')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Nucleic acid và gene', en: 'Nucleic acids and genes' }, url: 'https://www.youtube.com/watch?v=i0jAWERQG40' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Tái bản DNA, phiên mã', en: 'DNA replication and transcription' }, url: 'https://www.youtube.com/watch?v=-CtC6NpX8ZQ' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Cấu trúc DNA', en: 'DNA structure' }, url: 'https://www.youtube.com/watch?v=Nu49TYHfo2g' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem mô phỏng cấu trúc và tái bản DNA (EN)', 'DNA structure and replication animation (EN)'), url: search('DNA double helix structure and semiconservative replication animation') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem mô phỏng phiên mã DNA sang mRNA (EN)', 'Transcription DNA to mRNA animation (EN)'), url: search('transcription DNA to mRNA RNA polymerase animation') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Xét nghiệm DNA từ chân tóc hay tế bào niêm mạc miệng giúp xác định huyết thống và nhận dạng cá nhân với độ tin cậy rất cao.',
          'DNA testing from hair roots or cheek cells identifies kinship and individuals with high accuracy.'
        ),
        prompt: q(
          'Nucleic acid trong tế bào gồm hai loại nào và được cấu tạo từ loại đơn phân nào?',
          'Which two types of nucleic acids exist in cells, and what are their building-block monomers?'
        ),
        figure: { svg: figHook, alt: q('So sánh hai loại nucleic acid là DNA hai mạch và RNA một mạch', 'Comparing double-stranded DNA and single-stranded RNA') },
        options: [
          { text: q('DNA và RNA, cấu tạo từ đơn phân nucleotide', 'DNA and RNA, built from nucleotide monomers') },
          { text: q('Tinh bột và cellulose, cấu tạo từ glucose', 'Starch and cellulose, built from glucose') },
          { text: q('Chất béo và protein, cấu tạo từ amino acid', 'Fats and proteins, built from amino acids') }
        ],
        answer: 0,
        reveal: q(
          'Chính xác! Nucleic acid (chứa C, H, O, N, P) gồm hai loại là DNA và RNA, đều có cấu trúc đa phân với đơn phân là các nucleotide.',
          'Correct! Nucleic acids (containing C, H, O, N, P) include DNA and RNA, both polymers of nucleotide monomers.'
        )
      },

      explore: {
        intro: q(
          'Nhập một đoạn mạch khuôn DNA ngắn (chứa A, T, G, C) hoặc chọn mẫu có sẵn để xem mạch DNA bổ sung và mạch RNA phiên mã.',
          'Type a short DNA template (A, T, G, C) or pick a preset to see the complementary DNA and transcribed RNA.'
        ),
        widget: 'b9-dna-gene/strand-builder',
        tasks: [
          { id: 'b9dg-t1', auto: true, text: q('Chọn một đoạn mẫu hoặc gõ đoạn mạch khuôn DNA mới.', 'Pick a preset or type a new DNA template sequence.') },
          { id: 'b9dg-t2', auto: true, text: q('Thử thêm ít nhất một đoạn mạch nữa để so sánh cặp A–T và A–U.', 'Try at least one more sequence to compare A–T and A–U pairing.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cấu trúc DNA, khái niệm gene và ba loại RNA', 'DNA structure, gene concept, and three RNA types'),
            items: [
              {
                svg: figHelix,
                alt: q('DNA xoắn kép hai mạch ngược chiều, A liên kết T và G liên kết C', 'Double-helix DNA with complementary A-T and G-C pairing'),
                text: q('DNA xoắn kép hai mạch (A–T, G–C) giúp lưu giữ, bảo quản và truyền đạt thông tin di truyền.', 'Double-stranded DNA (A–T, G–C) stores, preserves, and transmits genetic information.')
              },
              {
                svg: figGeneRna,
                alt: q('Gene là đoạn DNA mang chức năng di truyền; RNA một mạch gồm mRNA, tRNA, rRNA', 'A gene is a functional DNA segment; single-stranded RNA has mRNA, tRNA, rRNA'),
                text: q('Gene là đoạn DNA có chức năng di truyền; RNA một mạch (A, U, G, C) gồm mRNA, tRNA, rRNA.', 'A gene is a functional DNA segment; single-stranded RNA (A, U, G, C) includes mRNA, tRNA, rRNA.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b9dg-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Vì sao chỉ từ 4 loại nucleotide (A, T, G, C) nhưng các phân tử DNA lại vô cùng đa dạng và đặc trưng cho từng loài, từng cá thể?',
                'Why can just 4 nucleotides (A, T, G, C) create immense DNA diversity unique to each species and individual?'
              ),
              options: [
                {
                  text: q('Do khác nhau về số lượng, thành phần và trình tự sắp xếp', 'Because of differing number, composition, and sequence'),
                  correct: true,
                  feedback: q('Chính xác! Số lượng, thành phần và đặc biệt là trình tự sắp xếp các nucleotide tạo nên tính đa dạng và đặc trưng của DNA.', 'Correct! The number, composition, and sequence of nucleotides create DNA diversity and specificity.')
                },
                {
                  text: q('Vì mỗi loài sinh vật có 4 nguyên tố hoá học hoàn toàn khác nhau trong DNA', 'Because each species uses 4 totally different elements in DNA'),
                  feedback: q('DNA ở mọi sinh vật đều cấu tạo từ C, H, O, N, P và 4 loại đơn phân A, T, G, C.', 'DNA in all organisms uses C, H, O, N, P and the same 4 nucleotides A, T, G, C.')
                },
                {
                  text: q('Vì phân tử DNA của mỗi người chỉ dài đúng 10 cặp nucleotide', 'Because every human DNA molecule is only 10 base pairs long'),
                  feedback: q('Mỗi phân tử DNA rất dài (hàng trăm micromet), chứa vài trăm đến hàng nghìn gene.', 'DNA molecules are huge, containing hundreds to thousands of genes.')
                },
                {
                  text: q('Vì DNA ở người chứa đơn phân uracil (U) thay cho thymine (T)', 'Because human DNA uses uracil (U) instead of thymine (T)'),
                  feedback: q('Uracil (U) chỉ có ở RNA, còn DNA chứa thymine (T).', 'Uracil (U) belongs to RNA, while DNA contains thymine (T).')
                }
              ],
              explain: q('Tính đa dạng và đặc trưng của DNA do số lượng, thành phần và trình tự sắp xếp của 4 loại nucleotide A, T, G, C quyết định.', 'DNA diversity and uniqueness arise from the number, composition, and order of A, T, G, and C.')
            }
          },
          {
            type: 'chain',
            title: q('Tái bản DNA và phiên mã tạo RNA', 'DNA replication and RNA transcription'),
            items: [
              {
                svg: figRep,
                alt: q('Tái bản DNA theo nguyên tắc bổ sung và bán bảo toàn tạo 2 DNA con giống hệt nhau', 'Semiconservative DNA replication forms two identical daughter DNA molecules'),
                text: q('Tái bản DNA tạo 2 DNA con giống nhau và giống DNA mẹ (mỗi DNA con gồm 1 mạch cũ và 1 mạch mới).', 'DNA replication yields 2 identical copies, each with one parent strand and one new strand.')
              },
              {
                svg: figTrans,
                alt: q('Phiên mã tổng hợp mạch RNA từ mạch khuôn gene theo A-U, T-A, G-C, C-G', 'Transcription synthesizes RNA from a DNA template via A-U, T-A, G-C, C-G'),
                text: q('Phiên mã tổng hợp phân tử RNA dựa trên mạch khuôn của gene theo nguyên tắc bổ sung: A–U, T–A, G–C, C–G.', 'Transcription builds an RNA strand from a gene template following A–U, T–A, G–C, and C–G.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              'Tránh hai nhầm lẫn thường gặp: (1) Gene không tách rời DNA mà chính là một đoạn của phân tử DNA; (2) RNA không có thymine (T) mà thay bằng uracil (U).',
              'Avoid two common myths: (1) genes are not separate from DNA—each gene is a segment of DNA; (2) RNA has uracil (U) instead of thymine (T).'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b9dg-chk2',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Trong tế bào, loại RNA nào trực tiếp làm khuôn cho quá trình tổng hợp chuỗi polypeptide (protein)?',
                'In cells, which type of RNA directly serves as the template for synthesizing a polypeptide chain?'
              ),
              options: [
                {
                  text: q('RNA thông tin (mRNA)', 'Messenger RNA (mRNA)'),
                  correct: true,
                  feedback: q('Chuẩn xác! mRNA có dạng thẳng, truyền đạt thông tin di truyền từ DNA và trực tiếp làm khuôn tổng hợp chuỗi polypeptide.', 'Spot on! Linear mRNA carries genetic info from DNA and acts as the direct polypeptide template.')
                },
                {
                  text: q('RNA vận chuyển (tRNA) mang amino acid tới ribosome', 'Transfer RNA (tRNA) carrying amino acids to ribosomes'),
                  feedback: q('tRNA làm nhiệm vụ vận chuyển amino acid, không làm mạch khuôn.', 'tRNA delivers amino acids rather than serving as the template.')
                },
                {
                  text: q('RNA ribosome (rRNA) cấu tạo nên bào quan ribosome', 'Ribosomal RNA (rRNA) forming part of the ribosome'),
                  feedback: q('rRNA là thành phần chủ yếu cấu tạo nên ribosome, không làm mạch khuôn.', 'rRNA builds ribosomes rather than acting as the template.')
                },
                {
                  text: q('Mọi phân tử lipid nằm ở màng tế bào chất', 'Every lipid molecule located in the cell membrane'),
                  feedback: q('Lipid không phải nucleic acid và không làm khuôn tổng hợp protein.', 'Lipids are not nucleic acids and do not template protein synthesis.')
                }
              ],
              explain: q('mRNA làm khuôn tổng hợp polypeptide; tRNA vận chuyển amino acid; rRNA cấu tạo nên ribosome.', 'mRNA is the template; tRNA carries amino acids; rRNA forms ribosomes.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tổng kết DNA, gene, RNA, tái bản DNA và phiên mã', 'Summary map of DNA, gene, RNA, replication, and transcription') },
        keyPoints: [
          { svg: figHelix, alt: q('Cấu trúc DNA', 'DNA structure'), text: q('DNA xoắn kép hai mạch gồm A, T, G, C liên kết bổ sung.', 'Double-helix DNA pairs A–T and G–C across two strands.') },
          { svg: figGeneRna, alt: q('Gene và RNA', 'Gene and RNA'), text: q('Gene là đoạn DNA; RNA một mạch gồm mRNA, tRNA, rRNA.', 'A gene is a DNA segment; RNA has mRNA, tRNA, rRNA.') },
          { svg: figRep, alt: q('Tái bản DNA', 'DNA replication'), text: q('Tái bản tạo 2 DNA con giống hệt nhau và giống DNA mẹ.', 'Replication produces two daughter DNAs identical to the parent.') },
          { svg: figTrans, alt: q('Phiên mã tạo RNA', 'Transcription'), text: q('Phiên mã tạo RNA từ mạch khuôn gene (A–U, T–A, G–C).', 'Transcription makes RNA from a gene template (A–U, T–A, G–C).') }
        ],
        links: [
          {
            lesson: 'b9-genetics-intro',
            note: q(
              'Bài 36 giới thiệu gene là trung tâm di truyền học; Bài 38–39 giải thích bản chất phân tử của gene là một đoạn DNA có khả năng tái bản và phiên mã.',
              'Lesson 36 introduced genes as heredity’s center; Lessons 38–39 reveal each gene as a DNA segment capable of replication and transcription.'
            )
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b9dg-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q(
              'Một đoạn mạch khuôn DNA có trình tự A–T–G–C–T–A. Mạch bổ sung DNA tương ứng được tổng hợp khi tái bản là gì?',
              'A DNA template strand reads A–T–G–C–T–A. What is its complementary DNA strand formed during replication?'
            ),
            options: [
              {
                text: q('T–A–C–G–A–T', 'T–A–C–G–A–T'),
                correct: true,
                feedback: q('Ghép rất chuẩn! Theo nguyên tắc bổ sung DNA (A–T, T–A, G–C, C–G), A–T–G–C–T–A cho mạch bổ sung T–A–C–G–A–T.', 'Exact match! By DNA pairing (A–T, G–C), A–T–G–C–T–A pairs with T–A–C–G–A–T.')
              },
              {
                text: q('U–A–C–G–A–U', 'U–A–C–G–A–U'),
                feedback: q('U–A–C–G–A–U là mạch RNA phiên mã; tái bản DNA phải dùng T chứ không dùng U.', 'U–A–C–G–A–U is the transcribed RNA; DNA replication uses T, not U.')
              },
              {
                text: q('A–T–G–C–T–A', 'A–T–G–C–T–A'),
                feedback: q('Hai mạch DNA ghép theo nguyên tắc bổ sung chứ không chép y nguyên cùng loại base đối diện nhau.', 'DNA strands pair complementarily rather than matching identical bases.')
              },
              {
                text: q('C–G–A–T–G–C', 'C–G–A–T–G–C'),
                feedback: q('A chỉ liên kết với T và G chỉ liên kết với C, không ghép A với C.', 'A pairs only with T and G only with C, never A with C.')
              }
            ],
            explain: q('Trong tái bản DNA, A liên kết với T và G liên kết với C, nên A–T–G–C–T–A ghép với T–A–C–G–A–T.', 'In DNA replication, A pairs with T and G with C, turning A–T–G–C–T–A into T–A–C–G–A–T.')
          },
          {
            id: 'b9dg-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Minh viết sản phẩm phiên mã RNA từ mạch khuôn DNA T–A–C–G–G–C là A–T–G–C–C–G. Minh mắc lỗi nào?',
              'Minh wrote the RNA transcript of DNA template T–A–C–G–G–C as A–T–G–C–C–G. What error did Minh make?'
            ),
            options: [
              {
                text: q('Viết T thay cho U ở vị trí ghép với A', 'Wrote T instead of U opposite A'),
                correct: true,
                feedback: q('Bắt lỗi rất tinh! Trong RNA không có thymine (T), nên A trên mạch khuôn phải ghép với U → đúng phải là A–U–G–C–C–G.', 'Sharp catch! RNA has no T, so template A pairs with U → A–U–G–C–C–G.')
              },
              {
                text: q('Quên ghép G với T và C với A theo nguyên tắc của RNA', 'Forgot to pair G with T and C with A in RNA'),
                feedback: q('Trong phiên mã, G vẫn liên kết với C và C liên kết với G.', 'In transcription, G still pairs with C and C with G.')
              },
              {
                text: q('Phiên mã phải tạo ra hai mạch xoắn kép dài gấp đôi DNA', 'Transcription must form a double helix twice as long as DNA'),
                feedback: q('Phiên mã chỉ tổng hợp một phân tử RNA mạch đơn.', 'Transcription synthesizes a single-stranded RNA molecule.')
              },
              {
                text: q('T trên mạch khuôn DNA phải giữ nguyên là T trên mạch RNA', 'Template T on DNA must remain T on RNA'),
                feedback: q('T trên mạch khuôn DNA liên kết bổ sung với A trên mạch RNA.', 'Template T on DNA pairs complementarily with A on RNA.')
              }
            ],
            explain: q('RNA dùng uracil (U) thay cho thymine (T), nên khi phiên mã, A trên mạch khuôn DNA ghép với U trên RNA.', 'RNA uses uracil (U) instead of thymine (T), so DNA A pairs with RNA U.')
          },
          {
            id: 'b9dg-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: q(
              'Theo SGK, mỗi chu kì xoắn của DNA dài 34 Å gồm 10 cặp nucleotide. Vậy kích thước trung bình của một cặp nucleotide là bao nhiêu Å?',
              'According to the textbook, one DNA helical turn is 34 Å long with 10 base pairs. What is the length of one base pair in Å?'
            ),
            options: [
              {
                text: q('3,4 Å', '3.4 Å'),
                correct: true,
                feedback: q('Tính chuẩn xác! 34 Å : 10 cặp = 3,4 Å cho mỗi cặp nucleotide.', 'Exact! 34 Å ÷ 10 pairs = 3.4 Å per base pair.')
              },
              {
                text: q('20 Å', '20 Å'),
                feedback: q('20 Å là đường kính của phân tử DNA xoắn kép, không phải chiều dài một cặp nucleotide.', '20 Å is the diameter of the double helix, not the spacing of one pair.')
              },
              {
                text: q('340 Å', '340 Å'),
                feedback: q('Để tìm độ dài một cặp, ta chia 34 cho 10 chứ không nhân 34 với 10.', 'Divide 34 by 10 to find one pair’s length, rather than multiplying.')
              },
              {
                text: q('1,7 Å', '1.7 Å'),
                feedback: q('Kiểm tra lại phép chia: 34 : 10 = 3,4 Å.', 'Check the division again: 34 ÷ 10 = 3.4 Å.')
              }
            ],
            explain: q('Mỗi chu kì xoắn dài 34 Å ứng với 10 cặp nucleotide nên chiều dài một cặp là 34 : 10 = 3,4 Å.', 'One turn of 34 Å holds 10 base pairs, so each base pair spans 34 ÷ 10 = 3.4 Å.')
          },
          {
            id: 'b9dg-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Điều gì xảy ra với thông tin di truyền khi tế bào phân chia nếu quá trình tái bản DNA không diễn ra trước đó?',
              'What happens to genetic information during cell division if DNA replication does not occur beforehand?'
            ),
            options: [
              {
                text: q('Tế bào con không nhận đủ thông tin di truyền giống mẹ', 'Daughter cells fail to receive a full copy of parent DNA'),
                correct: true,
                feedback: q('Đúng rồi! Tái bản DNA trước phân bào giúp mỗi tế bào con nhận trọn vẹn bản sao DNA giống tế bào mẹ, đảm bảo di truyền ổn định.', 'Right! Replicating DNA before division ensures each daughter cell inherits a complete identical copy.')
              },
              {
                text: q('Hai tế bào con tự tạo ra gấp đôi số gene so với tế bào mẹ ban đầu', 'Both daughter cells automatically double their gene count'),
                feedback: q('Không có tái bản DNA thì lượng DNA không được nhân đôi để chia đều cho hai tế bào con.', 'Without replication, DNA is not doubled to divide equally between daughter cells.')
              },
              {
                text: q('Phân tử RNA một mạch sẽ biến thành DNA hai mạch thay thế hoàn toàn', 'Single-stranded RNA permanently replaces double-stranded DNA'),
                feedback: q('DNA của tế bào nhân thực được nhân đôi từ chính DNA mẹ nhờ quá trình tái bản.', 'Cellular DNA is copied directly from parent DNA via replication.')
              },
              {
                text: q('Không có ảnh hưởng gì vì tế bào con không cần DNA để sống', 'No effect because daughter cells do not need DNA to live'),
                feedback: q('DNA lưu giữ chỉ dẫn tổng hợp protein điều khiển mọi hoạt động sống của tế bào.', 'DNA stores the instructions for proteins needed for all cell functions.')
              }
            ],
            explain: q('Tái bản DNA tạo hai bản sao giống hệt DNA mẹ, giúp thông tin di truyền truyền đạt ổn định và liên tục qua các thế hệ tế bào.', 'DNA replication creates two identical copies so genetic info passes stably across cell generations.')
          },
          {
            id: 'b9dg-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figConnect, alt: q('Liên hệ khái niệm gene ở Bài 36 với bản chất phân tử DNA ở Bài 38–39', 'Connecting the gene concept in Lesson 36 to molecular DNA in Lessons 38–39') },
            prompt: q(
              'Liên hệ Bài 36 (Khái quát về di truyền học): ở cấp độ phân tử, "nhân tố di truyền" hay "gene" mà Mendel đề xuất thực chất là gì?',
              'Connecting to Lesson 36 (Overview of genetics): at the molecular level, what is Mendel’s "hereditary factor" or "gene"?'
            ),
            options: [
              {
                text: q('Một đoạn phân tử DNA có chức năng di truyền xác định', 'A DNA segment with a defined genetic function'),
                correct: true,
                feedback: q('Kết nối xuất sắc! Mỗi phân tử DNA chứa vài trăm đến hàng nghìn gene; mỗi gene thường gồm 600–1 500 cặp nucleotide.', 'Excellent link! Each DNA molecule carries hundreds to thousands of genes, typically 600–1,500 base pairs each.')
              },
              {
                text: q('Một hạt đường glucose nằm tự do trong bào tương', 'A free glucose sugar molecule floating in the cytoplasm'),
                feedback: q('Glucose là nguồn năng lượng, không mang thông tin di truyền như đoạn DNA.', 'Glucose supplies energy rather than carrying genetic instructions.')
              },
              {
                text: q('Một loại phân tử tách biệt hoàn toàn không liên quan tới DNA', 'A molecule completely separate from DNA'),
                feedback: q('Gene nằm ngay trên phân tử DNA — là một đoạn xác định của phân tử DNA.', 'Genes reside directly on DNA as specific functional segments.')
              },
              {
                text: q('Toàn bộ màng tế bào bao bọc bên ngoài nhân tế bào', 'The entire cell membrane enclosing the cell'),
                feedback: q('Gene là đoạn phân tử DNA mang thông tin di truyền, không phải màng tế bào.', 'A gene is a genetic segment of DNA, not the cell membrane.')
              }
            ],
            explain: q('Ở cấp độ phân tử, gene là một đoạn của phân tử DNA có chức năng di truyền xác định (quy định RNA hoặc chuỗi polypeptide).', 'At the molecular level, a gene is a functional segment of DNA coding for RNA or a polypeptide.')
          },
          {
            id: 'b9dg-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Theo SGK, câu nào mô tả đúng liên kết giữa các nucleotide trên phân tử DNA xoắn kép?',
              'According to the textbook, which statement accurately describes the bonds between nucleotides in double-helix DNA?'
            ),
            options: [
              {
                text: q('Trên một mạch: cộng hoá trị; giữa hai mạch: hydrogen', 'Along a strand: covalent; between strands: hydrogen'),
                correct: true,
                feedback: q('Chính xác! Liên kết cộng hoá trị giữ bền từng mạch đơn, còn liên kết hydrogen (A–T: 2, G–C: 3) gắn hai mạch và dễ tách khi tái bản.', 'Correct! Covalent bonds stabilize each strand, while hydrogen bonds (2 for A–T, 3 for G–C) link the two strands.')
              },
              {
                text: q('Giữa hai mạch liên kết cộng hoá trị bền chắc không bao giờ tách ra', 'Between strands are permanent covalent bonds that never separate'),
                feedback: q('Giữa hai mạch là liên kết hydrogen để enzyme có thể tháo xoắn tách mạch khi tái bản.', 'Hydrogen bonds link the two strands so enzymes can unzip DNA during replication.')
              },
              {
                text: q('A liên kết với T bằng 3 liên kết hydrogen, còn G liên kết với C bằng 2', 'A pairs with T via 3 hydrogen bonds, and G with C via 2'),
                feedback: q('Ngược rồi: A–T liên kết bằng 2 liên kết hydrogen, còn G–C liên kết bằng 3 liên kết hydrogen.', 'Reversed: A–T has 2 hydrogen bonds and G–C has 3 hydrogen bonds.')
              },
              {
                text: q('Các nucleotide trên hai mạch đứng rời nhau hoàn toàn không có liên kết', 'Nucleotides on the two strands float with no bonds between them'),
                feedback: q('Hai mạch gắn kết chặt chẽ nhờ hàng loạt liên kết hydrogen theo nguyên tắc bổ sung.', 'The two strands are held together by complementary hydrogen bonds.')
              }
            ],
            explain: q('Trên mỗi mạch là liên kết cộng hoá trị; giữa hai mạch là liên kết hydrogen theo nguyên tắc bổ sung (A–T: 2; G–C: 3).', 'Covalent bonds link nucleotides along each strand; hydrogen bonds pair complementary bases between strands (A–T: 2, G–C: 3).')
          }
        ]
      },

      apply: {
        intro: q(
          'Vận dụng tính đặc trưng cá thể của DNA và nguyên tắc bổ sung vào xét nghiệm huyết thống, pháp y và sinh học tế bào.',
          'Apply individual DNA specificity and base pairing to kinship testing, forensics, and cell biology.'
        ),
        mission: q(
          'Tự viết một đoạn mạch khuôn DNA dài 6 nucleotide rồi tự suy ra mạch DNA bổ sung và mạch mRNA phiên mã, sau đó kiểm lại bằng mô phỏng trong bài.',
          'Write your own 6-base DNA template, deduce its complementary DNA and mRNA strands, and verify with the lesson widget.'
        ),
        questions: [
          {
            id: 'b9dg-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Trong thực tế, các trung tâm xét nghiệm có thể dùng mẫu chân tóc, tế bào niêm mạc miệng hay máu để xác định huyết thống nhờ cơ sở khoa học nào?',
              'Why can labs use hair roots, cheek cells, or blood samples to verify family kinship?'
            ),
            options: [
              {
                text: q('DNA đặc trưng cho từng cá thể và truyền từ bố mẹ sang con', 'DNA is individual-specific and inherited from parents'),
                correct: true,
                feedback: q('Đúng trọng tâm! Trình tự nucleotide trên DNA đặc trưng cho mỗi cá thể và được truyền đạt qua các thế hệ nên đối chiếu DNA xác định huyết thống chính xác.', 'Right on target! DNA sequences are unique to each person and inherited from parents, enabling accurate kinship matching.')
              },
              {
                text: q('Mỗi tế bào trên cơ thể một người lại mang một hệ DNA hoàn toàn khác nhau', 'Every cell in one person’s body carries a completely different DNA'),
                feedback: q('Các tế bào sinh dưỡng của cùng một người đều mang cùng một hệ gene DNA giống nhau.', 'Somatic cells of the same person share the same DNA genome.')
              },
              {
                text: q('Mọi người trong cùng một quốc gia đều có trình tự DNA giống hệt nhau', 'Everyone in the same country has an identical DNA sequence'),
                feedback: q('Trình tự DNA đặc trưng cho từng cá thể, không giống hệt nhau giữa mọi người.', 'DNA sequences are specific to each individual.')
              },
              {
                text: q('Chỉ có tế bào chân tóc mới chứa DNA còn tế bào niêm mạc miệng thì không', 'Only hair roots contain DNA while cheek cells do not'),
                feedback: q('Cả chân tóc, tế bào niêm mạc miệng, máu (bạch cầu) và xương đều chứa DNA để phân tích.', 'Hair roots, cheek cells, blood, and bone all contain analyzable DNA.')
              }
            ],
            explain: q('Trình tự nucleotide trên DNA đặc trưng cho từng cá thể và được truyền từ bố mẹ sang con, là cơ sở của xét nghiệm huyết thống và truy tìm tội phạm.', 'Individual-specific, inherited DNA sequences form the basis for kinship testing and forensic identification.')
          },
          {
            id: 'b9dg-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Trong các đối tượng SGK nêu: da, tóc (chân tóc), lục lạp, ti thể, virus HIV — điểm chung nào khiến chúng đều được nhắc tới trong bài Nucleic acid?',
              'Among textbook examples—skin, hair root, chloroplasts, mitochondria, HIV virus—what do they share regarding nucleic acids?'
            ),
            options: [
              {
                text: q('Đều có chứa nucleic acid (DNA hoặc RNA)', 'All contain nucleic acids (DNA or RNA)'),
                correct: true,
                feedback: q('Chính xác! Nucleic acid có mặt trong nhân tế bào, trong bào quan như ti thể, lục lạp và cả trong virus.', 'Correct! Nucleic acids occur in cell nuclei, organelles like mitochondria and chloroplasts, and viruses.')
              },
              {
                text: q('Đều là những cơ thể thực vật có khả năng quang hợp', 'All are photosynthetic plant organisms'),
                feedback: q('Da người, ti thể động vật và virus HIV không phải thực vật quang hợp.', 'Human skin, animal mitochondria, and HIV are not photosynthetic plants.')
              },
              {
                text: q('Đều hoàn toàn không chứa nguyên tố carbon và phosphorus', 'All completely lack carbon and phosphorus'),
                feedback: q('Nucleic acid được cấu tạo từ 5 nguyên tố C, H, O, N, P.', 'Nucleic acids are built from C, H, O, N, and P.')
              },
              {
                text: q('Đều chỉ tồn tại duy nhất ở vi khuẩn E. coli', 'All exist exclusively inside E. coli bacteria'),
                feedback: q('Đây là các cấu trúc ở người, thực vật và virus, không chỉ ở E. coli.', 'These span humans, plants, and viruses, not just E. coli.')
              }
            ],
            explain: q('Nucleic acid (DNA, RNA) có trong tế bào sinh vật (nhân, ti thể, lục lạp) và trong virus.', 'Nucleic acids (DNA, RNA) are present in living cells (nucleus, mitochondria, chloroplasts) and viruses.')
          },
          {
            id: 'b9dg-a3',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'So sánh ngắn gọn 2 điểm khác nhau giữa DNA và RNA về cấu trúc mạch và loại đơn phân nucleotide.',
              'Briefly compare 2 differences between DNA and RNA in strand structure and nucleotide types.'
            ),
            points: [
              q('Cấu trúc mạch: DNA xoắn kép gồm hai mạch; RNA chỉ gồm một mạch đơn.', 'Strands: DNA is a double helix (2 strands); RNA is single-stranded (1 strand).'),
              q('Đơn phân: DNA gồm A, T, G, C; RNA gồm A, U, G, C (thay T bằng U).', 'Monomers: DNA uses A, T, G, C; RNA uses A, U, G, C (U replaces T).'),
              q('Kích thước: DNA thường lớn và dài hơn nhiều so với RNA.', 'Size: DNA is generally much larger and longer than RNA.')
            ],
            model: q(
              'DNA có cấu trúc xoắn kép gồm hai mạch polynucleotide với 4 loại đơn phân A, T, G, C. Còn RNA có cấu trúc một mạch đơn, kích thước nhỏ hơn DNA và gồm 4 loại đơn phân A, U, G, C (thay thymine bằng uracil).',
              'DNA is a double helix of two strands built from A, T, G, and C. RNA is single-stranded, generally smaller than DNA, and built from A, U, G, and C (uracil replaces thymine).'
            ),
            explain: q('Nêu đúng hai điểm khác biệt cốt lõi: 2 mạch vs 1 mạch và A, T, G, C vs A, U, G, C.', 'States the two core differences: double vs single strand, and A, T, G, C vs A, U, G, C.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'b9dg-r1', front: q('Nucleic acid gồm những loại nào và nguyên tố cấu tạo?', 'Types and elements of nucleic acids?'), back: q('Gồm DNA và RNA, cấu tạo từ C, H, O, N, P theo nguyên tắc đa phân (đơn phân nucleotide).', 'DNA and RNA, made of C, H, O, N, P as polymers of nucleotide monomers.') },
          { id: 'b9dg-r2', front: q('Nguyên tắc bổ sung và kích thước chuẩn của DNA?', 'DNA base-pairing rule and standard dimensions?'), back: q('A–T (2 liên kết H), G–C (3 liên kết H); đường kính 20 Å, mỗi chu kì 34 Å gồm 10 cặp nucleotide.', 'A–T (2 H-bonds), G–C (3 H-bonds); diameter 20 Å, each turn 34 Å with 10 base pairs.') },
          { id: 'b9dg-r3', front: q('Gene là gì? Số gene tham khảo ở người theo SGK?', 'What is a gene? Approximate human gene count?'), back: q('Gene là một đoạn DNA có chức năng di truyền xác định (thường 600–1 500 cặp); người có khoảng 21 300 gene.', 'A gene is a functional DNA segment (typically 600–1,500 base pairs); humans have ~21,300 genes.') },
          { id: 'b9dg-r4', front: q('Phân biệt chức năng mRNA, tRNA và rRNA?', 'Compare functions of mRNA, tRNA, and rRNA?'), back: q('mRNA làm khuôn tổng hợp polypeptide; tRNA vận chuyển amino acid; rRNA cấu tạo nên ribosome.', 'mRNA templates polypeptides; tRNA transports amino acids; rRNA forms ribosomes.') },
          { id: 'b9dg-r5', front: q('Kết quả và ý nghĩa của quá trình tái bản DNA?', 'Outcome and significance of DNA replication?'), back: q('Tạo 2 DNA con giống nhau và giống DNA mẹ (1 mạch cũ + 1 mạch mới), truyền thông tin ổn định qua thế hệ.', 'Makes 2 identical daughter DNAs (1 old + 1 new strand), preserving genetic info across generations.') },
          { id: 'b9dg-r6', front: q('Nguyên tắc bổ sung trong phiên mã tạo RNA?', 'Base-pairing rule in RNA transcription?'), back: q('Từ mạch khuôn DNA sang RNA: A–U, T–A, G–C, C–G (RNA không có T).', 'From DNA template to RNA: A–U, T–A, G–C, C–G (RNA has U, not T).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
