(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(92, 40, 'Đặt vật xa (d > f)', 'Object far (d > f)', { size: 15, weight: 700, fill: '#1e40af' }),
      '<line x1="92" y1="68" x2="92" y2="144" stroke="#2563eb" stroke-width="4"/>',
      '<line x1="42" y1="112" x2="42" y2="86" stroke="#0f172a" stroke-width="4"/>',
      '<line x1="142" y1="112" x2="142" y2="138" stroke="#dc2626" stroke-width="4"/>',
      T(92, 170, 'Ảnh thật, ngược chiều', 'Real, inverted image', { size: 15, fill: '#1d4ed8' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(268, 40, 'Đặt vật gần (d < f)', 'Object near (d < f)', { size: 15, weight: 700, fill: '#065f46' }),
      '<line x1="288" y1="68" x2="288" y2="144" stroke="#10b981" stroke-width="4"/>',
      '<line x1="262" y1="118" x2="262" y2="96" stroke="#0f172a" stroke-width="4"/>',
      '<line x1="224" y1="118" x2="224" y2="76" stroke="#dc2626" stroke-width="4" stroke-dasharray="5,4"/>',
      T(268, 170, 'Ảnh ảo, phóng to', 'Virtual, magnified', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figLensTypes() {
    var inner = [
      '<rect x="14" y="14" width="156" height="178" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(92, 40, 'Thấu kính hội tụ', 'Converging lens', { size: 15, weight: 700, fill: '#1e40af' }),
      '<ellipse cx="92" cy="106" rx="16" ry="42" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>',
      T(92, 170, 'Rìa mỏng hơn giữa', 'Thinner at edges', { size: 15, fill: '#1d4ed8' }),

      '<rect x="190" y="14" width="156" height="178" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(268, 40, 'Thấu kính phân kì', 'Diverging lens', { size: 15, weight: 700, fill: '#92400e' }),
      '<path d="M250,64 L286,64 Q272,106 286,148 L250,148 Q264,106 250,64 Z" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>',
      T(268, 170, 'Rìa dày hơn giữa', 'Thicker at edges', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 206" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figRays() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>',
      '<line x1="28" y1="106" x2="332" y2="106" stroke="#64748b" stroke-width="2"/>',
      '<line x1="180" y1="36" x2="180" y2="176" stroke="#1d4ed8" stroke-width="4"/>',
      '<circle cx="180" cy="106" r="4" fill="#0f172a"/>',
      '<circle cx="250" cy="106" r="4" fill="#dc2626"/>',
      '<line x1="44" y1="68" x2="180" y2="68" stroke="#f59e0b" stroke-width="3"/>',
      '<line x1="180" y1="68" x2="306" y2="136" stroke="#f59e0b" stroke-width="3"/>',
      '<line x1="44" y1="68" x2="306" y2="142" stroke="#10b981" stroke-width="3"/>',
      T(180, 184, 'Tia qua O truyền thẳng · Song song qua F', 'Via O straight · Parallel via F', { size: 15, weight: 700, fill: '#0f172a' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figMagnifier() {
    var inner = [
      '<rect x="14" y="14" width="332" height="176" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(180, 44, 'Kính lúp: thấu kính hội tụ f < 25 cm', 'Magnifier: converging f < 25 cm', { size: 15, weight: 700, fill: '#065f46' }),
      '<rect x="34" y="68" width="136" height="96" rx="10" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>',
      T(102, 102, 'Đặt vật d < f', 'Place object d < f', { size: 15, weight: 700, fill: '#047857' }),
      T(102, 138, 'Ảnh ảo lớn hơn', 'Larger virtual image', { size: 15, fill: '#15803d' }),
      '<rect x="190" y="68" width="136" height="96" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>',
      T(258, 102, 'G = 25 / f', 'G = 25 / f', { size: 16, weight: 700, fill: '#0369a1' }),
      T(258, 138, 'f tính bằng cm', 'f in centimeters', { size: 15, fill: '#0284c7' })
    ];
    return '<svg viewBox="0 0 360 204" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="92" y="12" width="176" height="50" rx="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.5"/>',
      T(180, 34, 'Thấu kính & Kính lúp', 'Lenses & Magnifier', { size: 16, weight: 700, fill: '#312e81' }),
      '<line x1="130" y1="62" x2="88" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="62" x2="272" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<rect x="14" y="112" width="148" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 142, 'Hội tụ (rìa mỏng)', 'Converging (thin)', { size: 15, weight: 700, fill: '#1e40af' }),
      T(88, 174, 'Ảnh thật hoặc ảo', 'Real or virtual', { size: 15, fill: '#1d4ed8' }),
      '<rect x="198" y="112" width="148" height="86" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(272, 142, 'Phân kì (rìa dày)', 'Diverging (thick)', { size: 15, weight: 700, fill: '#92400e' }),
      T(272, 174, 'Luôn ảnh ảo nhỏ', 'Always small virtual', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectPrism() {
    var inner = [
      '<rect x="14" y="16" width="148" height="162" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(88, 48, 'Lăng kính (Bài 7)', 'Prism (Lesson 7)', { size: 15, weight: 700, fill: '#92400e' }),
      T(88, 112, 'Tia lệch về đáy', 'Ray bends to base', { size: 15, fill: '#78350f' }),
      '<line x1="166" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',
      '<rect x="198" y="16" width="148" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(272, 48, 'Thấu kính (Bài 8)', 'Lens (Lesson 8)', { size: 15, weight: 700, fill: '#1e40af' }),
      T(272, 112, 'Nhiều lăng kính nhỏ', 'Tiny stacked prisms', { size: 15, fill: '#1d4ed8' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'p9-lenses',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao cùng một thấu kính hội tụ lúc lại cho ảnh ngược chiều trên màn, lúc lại phóng to như kính lúp?',
      'Why can the same converging lens project an inverted image on a screen or magnify upright like a magnifier?'
    ),
    terms: [
      { vi: 'thấu kính hội tụ', en: 'converging lens' },
      { vi: 'thấu kính phân kì', en: 'diverging lens' },
      { vi: 'quang tâm O', en: 'optical center O' },
      { vi: 'tiêu điểm chính F', en: 'principal focus F' },
      { vi: 'tiêu cự f', en: 'focal length f' },
      { vi: 'số bội giác G', en: 'magnifying power G' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Thấu kính', en: 'Lenses' }, url: 'https://www.youtube.com/watch?v=pMmTebJNv8o' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Kính lúp, bài tập thấu kính', en: 'Magnifiers and lens problems' }, url: 'https://www.youtube.com/watch?v=87Q2rPCs17Y' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Ảnh qua thấu kính', en: 'Images through lenses' }, url: 'https://www.youtube.com/watch?v=T3xqLncL3fo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cách vẽ tia qua thấu kính (tiếng Anh)', 'Ray diagrams for convex and concave lenses (English)'), url: search('convex and concave lens ray diagrams physics') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Ảnh thật và ảnh ảo qua thấu kính (tiếng Anh)', 'Real vs virtual images through lenses (English)'), url: search('real vs virtual image converging lens magnifying glass') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Cầm một chiếc kính lúp đưa ra xa cửa sổ, em hứng được ảnh ngọn cây lộn ngược trên tờ giấy. Nhưng khi dí sát vào trang sách, chữ lại hiện cùng chiều và to hẳn lên!',
          'Hold a magnifier far from a window and an upside-down tree appears on paper. Hold it close to a book and letters look upright and huge!'
        ),
        figure: {
          svg: figHook(),
          alt: q('Cùng một thấu kính hội tụ: đặt vật xa cho ảnh thật ngược chiều, đặt vật gần trong tiêu cự cho ảnh ảo phóng to.', 'Same converging lens: far object gives real inverted image; near object inside focus gives magnified virtual image.')
        },
        prompt: q('Điều gì quyết định thấu kính hội tụ tạo ra ảnh thật ngược chiều hay ảnh ảo cùng chiều?', 'What decides whether a converging lens forms a real inverted image or a virtual upright image?'),
        options: [
          { text: q('Khoảng cách d từ vật đến thấu kính so với tiêu cự f', 'Object distance d compared with focal length f') },
          { text: q('Màu sắc của tờ giấy dùng làm màn chắn', 'The color of the paper screen') },
          { text: q('Độ sáng mạnh hay yếu của ánh nắng ngoài trời', 'How bright the outdoor sunlight is') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Với thấu kính hội tụ: khi d > f ta thu được ảnh thật ngược chiều hứng được trên màn; còn khi d < f ta thu được ảnh ảo cùng chiều, lớn hơn vật.',
          'Right! For a converging lens, d > f yields a real inverted image on a screen, while d < f yields an upright, enlarged virtual image.'
        )
      },
      explore: {
        intro: q(
          'Kéo thanh trượt khoảng cách vật d và đổi loại thấu kính để xem hai tia đặc biệt tạo ảnh thật hay ảnh ảo.',
          'Drag object distance d and switch lens types to see how the two special rays form real or virtual images.'
        ),
        widget: 'p9-lenses/drag-object',
        tasks: [
          { id: 'p9ln-t1', auto: true, text: q('Chọn thấu kính hội tụ và kéo vật ra ngoài tiêu cự (d > 10 cm) để thấy ảnh thật.', 'Pick converging lens with d > 10 cm to view a real image.') },
          { id: 'p9ln-t2', auto: true, text: q('Kéo vật vào trong tiêu cự (d < 10 cm) của thấu kính hội tụ để thấy ảnh ảo phóng to.', 'Drag inside the focus (d < 10 cm) of a converging lens to view a magnified virtual image.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Phân loại thấu kính, đường truyền tia sáng và kính lúp', 'Lens types, special rays, and magnifiers'),
            items: [
              {
                svg: figLensTypes(),
                alt: q('Thấu kính hội tụ có rìa mỏng hơn phần giữa; thấu kính phân kì có rìa dày hơn phần giữa.', 'Converging lens is thinner at edges; diverging lens is thicker at edges.'),
                text: q('Trong không khí, thấu kính rìa mỏng là thấu kính hội tụ, rìa dày là thấu kính phân kì.', 'In air, thin-edged lenses converge light while thick-edged lenses diverge light.')
              },
              {
                svg: figRays(),
                alt: q('Hai tia đặc biệt: tia qua quang tâm O truyền thẳng; tia song song trục chính cho tia ló qua tiêu điểm F.', 'Two special rays: through O goes straight; parallel to axis goes through F.'),
                text: q('Tia qua quang tâm O truyền thẳng; tia song song trục chính cho tia ló (hoặc kéo dài) qua F.', 'Rays through O pass straight; parallel rays refract through (or from) F.')
              },
              {
                svg: figMagnifier(),
                alt: q('Kính lúp là thấu kính hội tụ tiêu cự ngắn dưới 25 cm, đặt vật d < f, số bội giác G = 25/f.', 'Magnifier is a short-focus converging lens (f < 25 cm), object at d < f, G = 25/f.'),
                text: q('Kính lúp là thấu kính hội tụ (f < 25 cm), đặt vật trong tiêu cự (d < f), G = 25/f.', 'A magnifier is a converging lens (f < 25 cm) with object at d < f and G = 25/f.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Ảnh thật hứng được trên màn; ảnh ảo không hứng được. Đo tiêu cự Silbermann khi d = d\' = 2f: f = (d + d\') / 4.',
              'Real images project onto a screen; virtual ones do not. Silbermann method at d = d\' = 2f gives f = (d + d\') / 4.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Không dùng kính lúp hay thấu kính hội tụ nhìn trực tiếp Mặt Trời và không chiếu tia laser thí nghiệm vào mắt vì dễ gây tổn thương võng mạc.',
              'Never look directly at the Sun through a magnifier or converging lens, and never aim lab lasers at eyes.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p9ln-c1',
              type: 'mcq',
              prompt: q('Đặt một vật sáng trước thấu kính phân kì ở mọi vị trí khác nhau. Ảnh thu được luôn có đặc điểm nào?', 'Place a bright object at any distance before a diverging lens. What image always forms?'),
              options: [
                { text: q('Ảnh ảo, cùng chiều, nhỏ hơn vật', 'Virtual, upright, smaller image'), correct: true, feedback: q('Chính xác! Thấu kính phân kì luôn cho ảnh ảo, cùng chiều và nhỏ hơn vật.', 'Correct! A diverging lens always produces a virtual, upright, smaller image.') },
                { text: q('Ảnh thật, ngược chiều, lớn hơn vật trên màn chắn', 'Real, inverted, larger image on a screen'), feedback: q('Thấu kính phân kì không bao giờ tạo ảnh thật hứng được trên màn.', 'Diverging lenses never form real images on a screen.') },
                { text: q('Ảnh ảo, cùng chiều và luôn lớn hơn vật nhiều lần', 'Virtual, upright, and much larger than object'), feedback: q('Ảnh ảo lớn hơn vật là của thấu kính hội tụ khi d < f, không phải phân kì.', 'An enlarged virtual image comes from a converging lens at d < f.') },
                { text: q('Ảnh thật khi đặt xa và ảnh ảo khi đặt gần kính', 'Real when far and virtual when near the lens'), feedback: q('Đó là tính chất của thấu kính hội tụ, còn phân kì luôn cho ảnh ảo.', 'That describes a converging lens; diverging lenses always give virtual images.') }
              ],
              explain: q('Vật đặt ở mọi vị trí trước thấu kính phân kì đều cho ảnh ảo, cùng chiều và nhỏ hơn vật.', 'An object anywhere before a diverging lens gives a virtual, upright, diminished image.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ tóm tắt thấu kính hội tụ (rìa mỏng) và thấu kính phân kì (rìa dày).', 'Concept map of converging (thin-edge) and diverging (thick-edge) lenses.'),
          caption: q('Nhận biết hai loại thấu kính và tính chất ảnh.', 'Two lens types and their image properties.')
        },
        keyPoints: [
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'Rìa mỏng / Rìa dày', 'Thin vs thick edge'),
            alt: q('Phân biệt hai loại thấu kính.', 'Distinguish two lens types.'),
            text: q('Hội tụ rìa mỏng; phân kì rìa dày.', 'Converging has thin edges; diverging thick edges.')
          },
          {
            svg: figKpCard('#ecfdf5', '#10b981', 'Thật (d>f) · Ảo (d<f)', 'Real (d>f) · Virtual (d<f)'),
            alt: q('Tính chất ảnh qua thấu kính hội tụ.', 'Converging lens images.'),
            text: q('Hội tụ: d>f ảnh thật; d<f ảnh ảo lớn.', 'Converging: d>f real; d<f enlarged virtual.')
          },
          {
            svg: figKpCard('#fef3c7', '#d97706', 'Phân kì: luôn ảo nhỏ', 'Diverging: small virtual'),
            alt: q('Tính chất ảnh qua thấu kính phân kì.', 'Diverging lens images.'),
            text: q('Phân kì luôn cho ảnh ảo cùng chiều, nhỏ.', 'Diverging always makes small upright virtual image.')
          },
          {
            svg: figKpCard('#f3e8ff', '#9333ea', 'Kính lúp: G = 25/f', 'Magnifier: G = 25/f'),
            alt: q('Số bội giác kính lúp.', 'Magnifying power formula.'),
            text: q('Kính lúp có f<25 cm, số bội giác G=25/f.', 'Magnifier has f<25 cm and G=25/f.')
          }
        ],
        links: [
          {
            lesson: 'p9-refraction',
            note: q(
              'Ánh sáng đổi phương khi đi qua thấu kính chính là do hiện tượng khúc xạ ở hai mặt cong (Bài 5), tương tự nhiều lăng kính nhỏ ghép lại (Bài 7).',
              'Light bends through lenses by refraction at both curved surfaces (Lesson 5), like tiny stacked prisms (Lesson 7).'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p9ln-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Hải nói: "Vì thấu kính hội tụ làm chùm tia sáng chụm lại nên đặt vật ở đâu trước nó cũng hứng được ảnh thật trên màn." Lỗi sai ở đâu?',
              'Hai says: "Because a converging lens focuses light, an object anywhere before it projects a real image on a screen." What is wrong?'
            ),
            options: [
              { text: q('Khi đặt vật trong tiêu cự (d < f), ảnh là ảnh ảo', 'When d < f, the image is virtual, not real'), correct: true, feedback: q('Đúng! Khi d < f, chùm tia ló phân kì nên chỉ cho ảnh ảo, không hứng được trên màn.', 'Right! At d < f, rays diverge and form a virtual image that cannot hit a screen.') },
              { text: q('Thấu kính hội tụ chỉ tạo được ảnh ảo, không có ảnh thật', 'Converging lenses only make virtual images, never real'), feedback: q('Khi đặt vật ngoài tiêu cự (d > f), thấu kính hội tụ vẫn tạo ảnh thật rõ nét.', 'When d > f, a converging lens forms a sharp real image.') },
              { text: q('Màn chắn chỉ hứng được ảnh của thấu kính phân kì', 'Only diverging lenses project images onto screens'), feedback: q('Ngược lại, thấu kính phân kì luôn cho ảnh ảo không hứng được trên màn.', 'Diverging lenses never project images onto screens.') },
              { text: q('Ảnh thật chỉ xuất hiện khi vật đặt đúng tại tiêu điểm F', 'Real images appear only when the object sits at F'), feedback: q('Khi đặt đúng tại F (d = f), hai tia ló song song nên không có ảnh trên màn.', 'At d = f, emerging rays are parallel and do not meet on a screen.') }
            ],
            explain: q('Thấu kính hội tụ chỉ cho ảnh thật khi d > f; khi d < f ảnh là ảnh ảo không hứng được trên màn.', 'Converging lenses give real images only for d > f; for d < f the image is virtual.')
          },
          {
            id: 'p9ln-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Một kính lúp có tiêu cự f = 5 cm. Tính số bội giác G ghi trên vành kính theo quy ước G = 25 / f.',
              'Example: A magnifying glass has focal length f = 5 cm. Find its magnifying power G = 25 / f.'
            ),
            answer: 5,
            unit: q('x', 'x'),
            wrongFeedback: q('Áp dụng công thức G = 25 : f = 25 : 5 = 5 (ghi 5x).', 'Use G = 25 / f = 25 / 5 = 5 (labeled 5x).'),
            explain: q('G = 25 : 5 = 5 (kí hiệu 5x trên khung kính).', 'G = 25 / 5 = 5 (marked 5x on the frame).')
          },
          {
            id: 'p9ln-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Đang đặt vật cách thấu kính hội tụ (f = 10 cm) một khoảng 15 cm. Nếu dịch vật lại gần còn 6 cm, ảnh thay đổi ra sao?', 'An object sits 15 cm from a converging lens (f = 10 cm). If moved closer to 6 cm, how does the image change?'),
            options: [
              { text: q('Chuyển từ ảnh thật ngược chiều sang ảnh ảo cùng chiều', 'Switches from real inverted to virtual upright'), correct: true, feedback: q('Chính xác! Vật đi từ d > f (15 > 10) vào trong khoảng tiêu cự d < f (6 < 10).', 'Correct! Moving from d > f to d < f turns the real inverted image into a virtual upright one.') },
              { text: q('Vẫn là ảnh thật ngược chiều nhưng nhỏ hơn trước nhiều lần', 'Stays real inverted but becomes much smaller'), feedback: q('Khi d < f không còn ảnh thật trên màn mà xuất hiện ảnh ảo lớn hơn vật.', 'For d < f, no real image forms; it becomes an enlarged virtual image.') },
              { text: q('Biến mất hoàn toàn vì vật đã ở quá gần mặt kính', 'Vanishes completely because it is too close'), feedback: q('Nhìn qua thấu kính vẫn thấy rõ ảnh ảo phóng to cùng chiều.', 'Looking through the lens still shows a clear magnified virtual image.') },
              { text: q('Chuyển thành ảnh ảo cùng chiều và nhỏ hơn vật', 'Becomes a smaller upright virtual image'), feedback: q('Ảnh ảo nhỏ hơn vật là của thấu kính phân kì; hội tụ cho ảnh ảo lớn hơn vật.', 'Smaller virtual images belong to diverging lenses; converging gives larger virtual images.') }
            ],
            explain: q('Khi vật vượt qua tiêu điểm vào vùng d < f, ảnh của thấu kính hội tụ đổi từ ảnh thật ngược chiều sang ảnh ảo cùng chiều, lớn hơn vật.', 'Crossing inside f switches a converging lens image from real inverted to enlarged virtual upright.')
          },
          {
            id: 'p9ln-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Trong bài đo tiêu cự bằng phương pháp Silbermann, khi ảnh thật trên màn cao bằng vật, đo được d = 24 cm và d\' = 24 cm. Tính tiêu cự f của thấu kính (đơn vị cm).',
              'Example: In Silbermann\'s method, an equal-sized sharp image forms at d = 24 cm and d\' = 24 cm. Find focal length f (in cm).'
            ),
            answer: 12,
            unit: q('cm', 'cm'),
            wrongFeedback: q('Áp dụng f = (d + d\') : 4 = (24 + 24) : 4 = 12 cm.', 'Use f = (d + d\') / 4 = (24 + 24) / 4 = 12 cm.'),
            explain: q('Khi ảnh thật cao bằng vật thì d = d\' = 2f, nên f = (24 + 24) : 4 = 12 cm.', 'Equal-sized real image occurs at d = d\' = 2f, so f = (24 + 24) / 4 = 12 cm.')
          },
          {
            id: 'p9ln-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectPrism(),
              alt: q('Sơ đồ nối Lăng kính Bài 7 (tia lệch về đáy) với Thấu kính Bài 8 (ghép từ các lăng kính nhỏ).', 'Diagram linking Lesson 7 Prisms (rays bend to base) with Lesson 8 Lenses (stacked tiny prisms).')
            },
            prompt: q('Dựa vào kiến thức Lăng kính (Bài 7), vì sao thấu kính rìa mỏng làm chùm tia song song hội tụ về trục chính?', 'Using Prisms (Lesson 7), why does a thin-edged lens converge parallel rays toward the principal axis?'),
            options: [
              { text: q('Đáy các lăng kính nhỏ hướng vào trục chính', 'Tiny prism bases face the principal axis'), correct: true, feedback: q('Tuyệt vời! Tia sáng qua lăng kính luôn lệch về phía đáy nên chụm vào trục chính.', 'Great! Rays bend toward each prism base, converging toward the axis.') },
              { text: q('Đáy các lăng kính nhỏ quay hết ra phía rìa ngoài', 'All tiny prism bases face outward at the edge'), feedback: q('Đáy quay ra rìa ngoài là mô hình của thấu kính phân kì (rìa dày).', 'Outward bases model a diverging (thick-edged) lens.') },
              { text: q('Do phản xạ toàn phần liên tiếp ở hai mặt kính', 'Due to repeated total internal reflection'), feedback: q('Ánh sáng truyền xuyên qua thấu kính nhờ hiện tượng khúc xạ, không phải phản xạ toàn phần.', 'Light passes through lenses by refraction, not total reflection.') },
              { text: q('Vì tia sáng qua thấu kính bị tán sắc thành bảy màu', 'Because light disperses into seven colors'), feedback: q('Khi giải thích đường truyền tia qua thấu kính ta không xét tác dụng tán sắc.', 'Dispersion is ignored when explaining lens ray convergence.') }
            ],
            explain: q('Thấu kính hội tụ tương đương các lăng kính nhỏ có đáy hướng về trục chính nên làm tia ló lệch vào trong.', 'A converging lens acts like small prisms with bases toward the axis, bending rays inward.')
          },
          {
            id: 'p9ln-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Có hai thấu kính không ghi nhãn đặt trên bàn. Cách đơn giản nhất để nhận biết đâu là thấu kính phân kì là gì?', 'Two unlabeled lenses sit on a desk. What is the simplest way to spot the diverging lens?'),
            options: [
              { text: q('So độ dày rìa lớn hơn giữa hoặc soi chữ thấy nhỏ đi', 'Thicker edges than center, or shrinks text up close'), correct: true, feedback: q('Chuẩn xác! Thấu kính phân kì có rìa dày hơn giữa và soi sát trang chữ thấy chữ nhỏ lại.', 'Spot on! Diverging lenses have thicker edges and make nearby text look smaller.') },
              { text: q('Đưa kính ra sát trang sách thấy chữ hiện to hơn nhiều', 'Hold close to text and letters look much larger'), feedback: q('Soi sát thấy chữ to hơn là đặc điểm của thấu kính hội tụ (kính lúp).', 'Enlarging nearby text indicates a converging lens.') },
              { text: q('Cân khối lượng xem chiếc nào nặng hơn thì là phân kì', 'Weigh both; the heavier one must be diverging'), feedback: q('Khối lượng phụ thuộc kích thước và vật liệu, không phân biệt được loại thấu kính.', 'Mass depends on size and material, not lens type.') },
              { text: q('Chiếu ánh nắng qua kính thấy hội tụ thành điểm sáng nhỏ', 'Focus sunlight into a tiny bright spot'), feedback: q('Làm hội tụ ánh nắng thành điểm sáng là tính chất của thấu kính hội tụ.', 'Focusing sunlight to a bright spot is a converging lens trait.') }
            ],
            explain: q('Thấu kính phân kì có phần rìa dày hơn phần giữa và luôn cho ảnh ảo nhỏ hơn vật.', 'A diverging lens is thicker at the edges and always forms a smaller virtual image.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức thấu kính và kính lúp vào quan sát vật nhỏ và thực hành.', 'Apply lens and magnifier rules to real observation and lab tasks.'),
        questions: [
          {
            id: 'p9ln-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Bác thợ sửa đồng hồ có hai kính lúp ghi 2,5x và 5x. Muốn nhìn rõ bánh răng cực nhỏ hơn, bác chọn kính nào và đặt vật ở đâu?', 'A watchmaker has 2.5x and 5x magnifiers. To view tinier gears, which lens should they pick and where should the gear sit?'),
            options: [
              { text: q('Chọn kính 5x và đặt vật trong khoảng tiêu cự', 'Pick 5x and place object inside focal length'), correct: true, feedback: q('Đúng chuẩn! Số bội giác càng lớn quan sát vật càng nhỏ, và phải đặt vật ở d < f.', 'Exactly! Higher magnifying power reveals finer detail, with the object at d < f.') },
              { text: q('Chọn kính 2,5x và đặt vật xa gấp đôi tiêu cự', 'Pick 2.5x and place object at twice focal length'), feedback: q('Đặt ở d = 2f tạo ảnh thật ngược chiều bằng vật, không dùng để soi như kính lúp.', 'd = 2f gives an equal-sized inverted real image, not magnifier viewing.') },
              { text: q('Chọn kính 5x nhưng đặt vật thật xa ngoài tiêu cự', 'Pick 5x but place the gear far outside the focus'), feedback: q('Đặt ngoài tiêu cự sẽ cho ảnh thật ngược chiều, không soi trực tiếp bằng mắt được.', 'Outside the focus forms an inverted real image.') },
              { text: q('Chọn kính 2,5x vì tiêu cự dài hơn nên phóng to hơn', 'Pick 2.5x because longer focus magnifies more'), feedback: q('Theo G = 25 / f, tiêu cự càng ngắn thì số bội giác G càng lớn.', 'By G = 25 / f, shorter focal length means larger G.') }
            ],
            explain: q('Kính lúp có số bội giác lớn hơn (5x) giúp xem vật nhỏ hơn; vật luôn đặt trong tiêu cự (d < f).', 'Higher G (5x) views smaller details; always place the object within the focal length.')
          },
          {
            id: 'p9ln-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Khi dùng bộ thí nghiệm giá quang học để hứng ảnh chữ F rõ nét trên màn chắn, tại sao dịch thấu kính khỏi vị trí nét thì ảnh bị nhoè?', 'On an optical bench, why does moving the converging lens away from the sharp position blur the F image on the screen?'),
            options: [
              { text: q('Vì giao điểm chùm tia ló không còn nằm đúng mặt màn', 'Emerging rays no longer meet right on the screen'), correct: true, feedback: q('Chính xác! Ảnh thật chỉ sắc nét khi màn chắn đặt đúng vị trí các tia ló hội tụ.', 'Correct! A real image is sharp only where emerging rays converge on the screen.') },
              { text: q('Vì thấu kính hội tụ tự đổi thành thấu kính phân kì', 'The converging lens turns into a diverging lens'), feedback: q('Hình dạng và tiêu cự của thấu kính thuỷ tinh không thay đổi khi dịch chuyển.', 'Moving a glass lens does not change its shape or focal length.') },
              { text: q('Vì ảnh thật đã biến thành ảnh ảo không có ánh sáng', 'The real image became a dark virtual image'), feedback: q('Khi d vẫn lớn hơn f thì ảnh thật vẫn tạo ra, chỉ lệch vị trí so với màn.', 'While d > f, the real image still forms, just in front of or behind the screen.') },
              { text: q('Vì đèn chiếu sáng tự giảm độ sáng khi dịch thấu kính', 'The lamp dims automatically when moving the lens'), feedback: q('Độ sáng nguồn đèn không đổi; ảnh nhoè do màn không đúng mặt phẳng ảnh.', 'Lamp brightness stays steady; blur happens because the screen is out of focus.') }
            ],
            explain: q('Màn chắn phải đặt đúng vị trí hội tụ của chùm tia ló mới thu được ảnh thật rõ nét.', 'The screen must sit right where the converging rays meet to capture a sharp real image.')
          },
          {
            id: 'p9ln-a3',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Hai ảnh ảo: một do thấu kính hội tụ tạo ra (khi d < f), một do thấu kính phân kì tạo ra. Điểm khác nhau cơ bản là gì?', 'Compare a virtual image from a converging lens (d < f) and one from a diverging lens. What is the key difference?'),
            options: [
              { text: q('Hội tụ cho ảnh ảo lớn hơn vật; phân kì nhỏ hơn vật', 'Converging is larger; diverging is smaller'), correct: true, feedback: q('Rất chuẩn! Cả hai đều là ảnh ảo cùng chiều, nhưng khác nhau ở kích thước so với vật.', 'Spot on! Both are upright virtual images, differing in size relative to the object.') },
              { text: q('Ảnh ảo của thấu kính hội tụ hứng được trên màn chắn', 'Converging lens virtual images can hit a screen'), feedback: q('Mọi ảnh ảo đều không hứng được trên màn chắn.', 'No virtual image can ever be projected on a screen.') },
              { text: q('Ảnh ảo của thấu kính phân kì ngược chiều với vật', 'Diverging lens virtual images are upside down'), feedback: q('Cả hai ảnh ảo này đều cùng chiều với vật.', 'Both virtual images are upright.') },
              { text: q('Ảnh ảo của thấu kính hội tụ luôn nằm khác phía với vật', 'Converging virtual images lie opposite the object'), feedback: q('Cả hai ảnh ảo đều nằm cùng phía với vật so với thấu kính.', 'Both virtual images lie on the same side of the lens as the object.') }
            ],
            explain: q('Ảnh ảo qua thấu kính hội tụ (d < f) lớn hơn vật, còn qua thấu kính phân kì luôn nhỏ hơn vật.', 'Virtual images are larger than the object for converging lenses and smaller for diverging lenses.')
          },
          {
            id: 'p9ln-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Nêu cách đặt vật và cách dịch chuyển kính lúp để quan sát rõ một vật nhỏ; giải thích vì sao ta nhìn thấy vật to lên.', 'Explain how to position an object and move a magnifier to view it clearly, and why it appears larger.'),
            points: [
              q('Đặt vật trong khoảng tiêu cự (d < f), dịch kính từ từ ra xa đến khi rõ nét', 'Place object inside focal length (d < f), move lens back slowly until sharp'),
              q('Kính tạo ảnh ảo cùng chiều, lớn hơn vật và nằm trong khoảng nhìn rõ của mắt', 'Forms an enlarged upright virtual image within the eye\'s clear viewing range')
            ],
            model: q(
              'Ta đặt kính lúp gần sát vật (trong khoảng tiêu cự d < f) rồi dịch kính ra xa từ từ đến khi thấy rõ nét. Vì kính lúp là thấu kính hội tụ có tiêu cự ngắn, vật đặt trong tiêu cự tạo ra ảnh ảo cùng chiều, lớn hơn vật và nằm trong khoảng nhìn rõ của mắt.',
              'Hold the magnifier close to the object (within focal length d < f) and slowly pull back until sharp. As a short-focus converging lens, it forms an enlarged upright virtual image inside the eye\'s clear viewing range.'
            ),
            explain: q('Kính lúp phóng to vật nhờ tạo ảnh ảo cùng chiều, lớn hơn vật khi d < f.', 'A magnifier enlarges objects by creating an upright magnified virtual image for d < f.')
          }
        ],
        mission: q(
          'Nếu ở nhà có kính lúp (hoặc thử làm thấu kính nước bằng chai nhựa trong như mục Em có thể SGK), hãy đặt gần dòng chữ nhỏ và từ từ dịch ra xa để thấy độ phóng đại thay đổi (tuyệt đối không soi Mặt Trời).',
          'If you have a magnifier at home, hold it close to small print and slowly pull back to watch the magnification change (never look at the Sun).'
        )
      },
      review: {
        cards: [
          { id: 'p9ln-r1', front: q('Phân biệt thấu kính hội tụ và phân kì theo hình dạng?', 'How to tell converging from diverging lenses by shape?'), back: q('Trong không khí, thấu kính hội tụ có rìa mỏng hơn giữa; thấu kính phân kì có rìa dày hơn giữa.', 'In air, converging lenses have thin edges; diverging lenses have thick edges.') },
          { id: 'p9ln-r2', front: q('Hai tia sáng đặc biệt dùng để dựng ảnh qua thấu kính?', 'Two special rays used to draw lens images?'), back: q('Tia qua quang tâm O truyền thẳng; tia song song trục chính cho tia ló (hoặc kéo dài) qua tiêu điểm F.', 'Ray through O goes straight; ray parallel to axis refracts through (or from) F.') },
          { id: 'p9ln-r3', front: q('Ảnh thật và ảnh ảo khác nhau thế nào?', 'How do real and virtual images differ?'), back: q('Ảnh thật hứng được trên màn chắn; ảnh ảo không hứng được trên màn chắn.', 'Real images can be projected onto a screen; virtual images cannot.') },
          { id: 'p9ln-r4', front: q('Tính chất ảnh qua thấu kính hội tụ khi d > f và d < f?', 'Converging lens image for d > f vs d < f?'), back: q('d > f: ảnh thật, ngược chiều. d < f: ảnh ảo, cùng chiều, lớn hơn vật.', 'd > f: real, inverted. d < f: virtual, upright, larger than object.') },
          { id: 'p9ln-r5', front: q('Tính chất ảnh qua thấu kính phân kì?', 'Image properties of a diverging lens?'), back: q('Ở mọi vị trí vật đều cho ảnh ảo, cùng chiều và nhỏ hơn vật.', 'At all object positions, it gives a virtual, upright, smaller image.') },
          { id: 'p9ln-r6', front: q('Công thức số bội giác của kính lúp và cách đo tiêu cự Silbermann?', 'Magnifier G formula and Silbermann focal length formula?'), back: q('G = 25 / f (f tính bằng cm); Silbermann khi d = d\' = 2f thì f = (d + d\') / 4.', 'G = 25 / f (f in cm); Silbermann with d = d\' = 2f gives f = (d + d\') / 4.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
