(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(92, 40, 'Cáp quang truyền tin', 'Optical fiber', { size: 16, weight: 700, fill: '#1e40af' }),
      '<rect x="30" y="92" width="124" height="28" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>',
      '<polyline points="34,114 66,96 98,114 130,96 150,108" fill="none" stroke="#dc2626" stroke-width="3"/>',
      T(92, 168, 'Phản xạ toàn phần', 'Total reflection', { size: 15, fill: '#1d4ed8' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(268, 40, 'Ánh sáng qua lăng kính', 'Light through prism', { size: 16, weight: 700, fill: '#92400e' }),
      '<polygon points="268,74 304,132 232,132" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>',
      '<line x1="202" y1="108" x2="250" y2="104" stroke="#475569" stroke-width="3"/>',
      '<line x1="286" y1="104" x2="334" y2="96" stroke="#dc2626" stroke-width="2.5"/>',
      '<line x1="286" y1="108" x2="334" y2="112" stroke="#16a34a" stroke-width="2.5"/>',
      '<line x1="286" y1="112" x2="334" y2="128" stroke="#7c3aed" stroke-width="2.5"/>',
      T(268, 168, 'Dải màu đỏ -> tím', 'Red to violet band', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figTirConditions() {
    var inner = [
      '<rect x="14" y="14" width="332" height="182" rx="12" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>',
      '<rect x="16" y="106" width="328" height="88" rx="8" fill="#dbeafe"/>',
      '<line x1="16" y1="106" x2="344" y2="106" stroke="#1e293b" stroke-width="2.5"/>',
      '<line x1="180" y1="26" x2="180" y2="186" stroke="#64748b" stroke-width="2" stroke-dasharray="5,4"/>',
      '<polyline points="96,174 180,106 264,174" fill="none" stroke="#dc2626" stroke-width="3.5"/>',
      T(92, 54, 'Môi trường n2 nhỏ', 'Lower n2 medium', { size: 15, weight: 700, fill: '#334155' }),
      T(272, 54, 'Không có tia khúc xạ', 'No refracted ray', { size: 15, weight: 700, fill: '#dc2626' }),
      T(180, 148, 'n1 > n2 và i ≥ i_th', 'n1 > n2 and i ≥ i_c', { size: 16, weight: 700, fill: '#1e3a8a' })
    ];
    return '<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figPrismDispersion() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#f8fafc" stroke="#7c3aed" stroke-width="2"/>',
      '<polygon points="164,42 216,144 112,144" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>',
      '<line x1="34" y1="108" x2="138" y2="92" stroke="#334155" stroke-width="3.5"/>',
      '<line x1="190" y1="92" x2="296" y2="82" stroke="#dc2626" stroke-width="3"/>',
      '<line x1="190" y1="98" x2="296" y2="104" stroke="#eab308" stroke-width="3"/>',
      '<line x1="190" y1="104" x2="296" y2="124" stroke="#16a34a" stroke-width="3"/>',
      '<line x1="190" y1="110" x2="296" y2="146" stroke="#7c3aed" stroke-width="3"/>',
      T(76, 70, 'Ánh sáng trắng', 'White light', { size: 15, weight: 700, fill: '#0f172a' }),
      T(316, 86, 'Đỏ', 'Red', { size: 15, weight: 700, fill: '#dc2626' }),
      T(316, 152, 'Tím', 'Violet', { size: 15, weight: 700, fill: '#7c3aed' }),
      T(180, 174, 'Tia ló lệch về phía đáy', 'Rays bend toward base', { size: 15, weight: 700, fill: '#0369a1' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figObjectColor() {
    var inner = [
      '<rect x="14" y="14" width="156" height="176" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>',
      T(92, 40, 'Vật màu vàng', 'Yellow object', { size: 16, weight: 700, fill: '#854d0e' }),
      '<rect x="38" y="114" width="108" height="22" rx="4" fill="#facc15" stroke="#a16207" stroke-width="2"/>',
      '<line x1="56" y1="68" x2="86" y2="112" stroke="#475569" stroke-width="3"/>',
      '<line x1="94" y1="112" x2="126" y2="68" stroke="#ca8a04" stroke-width="3.5"/>',
      T(92, 164, 'Phản xạ tia vàng', 'Reflects yellow', { size: 15, fill: '#854d0e' }),

      '<rect x="190" y="14" width="156" height="176" rx="12" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>',
      T(268, 40, 'Vật màu đen', 'Black object', { size: 16, weight: 700, fill: '#0f172a' }),
      '<rect x="214" y="114" width="108" height="22" rx="4" fill="#0f172a"/>',
      '<line x1="236" y1="68" x2="266" y2="112" stroke="#475569" stroke-width="3"/>',
      T(268, 164, 'Hấp thụ mọi màu', 'Absorbs all colors', { size: 15, fill: '#334155' })
    ];
    return '<svg viewBox="0 0 360 204" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="84" y="12" width="192" height="52" rx="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.5"/>',
      T(180, 34, 'Quang học ánh sáng', 'Light optics', { size: 16, weight: 700, fill: '#312e81' }),

      '<line x1="130" y1="64" x2="88" y2="112" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="64" x2="272" y2="112" stroke="#475569" stroke-width="2.5"/>',

      '<rect x="14" y="114" width="148" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 144, 'Phản xạ toàn phần', 'Total reflection', { size: 15, weight: 700, fill: '#1e40af' }),
      T(88, 174, 'n1 > n2, i ≥ i_th', 'n1 > n2, i ≥ i_c', { size: 15, fill: '#1d4ed8' }),

      '<rect x="198" y="114" width="148" height="86" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(272, 144, 'Lăng kính & màu', 'Prism & colors', { size: 15, weight: 700, fill: '#92400e' }),
      T(272, 174, 'Tán sắc đỏ -> tím', 'Red to violet', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 214" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectRefraction() {
    var inner = [
      '<rect x="14" y="16" width="148" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 48, 'Khúc xạ (Bài 5)', 'Refraction (L5)', { size: 16, weight: 700, fill: '#1e40af' }),
      T(88, 112, 'n1 sin i = n2 sin r', 'n1 sin i = n2 sin r', { size: 15, fill: '#1d4ed8' }),

      '<line x1="166" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',

      '<rect x="198" y="16" width="148" height="162" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>',
      T(272, 48, 'Khi r đạt 90°', 'When r hits 90°', { size: 16, weight: 700, fill: '#991b1b' }),
      T(272, 112, 'sin i_th = n2 / n1', 'sin i_c = n2 / n1', { size: 15, fill: '#b91c1c' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'p9-total-reflection-prism',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao tia sáng có thể phản xạ toàn bộ trong cáp quang và lăng kính tách ánh sáng trắng thành cầu vồng thế nào?',
      'Why does light stay trapped inside optical fibers, and how does a prism split white light into colors?'
    ),
    terms: [
      { vi: 'phản xạ toàn phần', en: 'total internal reflection' },
      { vi: 'góc tới hạn', en: 'critical angle' },
      { vi: 'cáp quang', en: 'optical fiber' },
      { vi: 'lăng kính', en: 'prism' },
      { vi: 'tán sắc ánh sáng', en: 'dispersion of light' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Phản xạ toàn phần', en: 'Total internal reflection' }, url: 'https://www.youtube.com/watch?v=Sbw1PckhH78' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Lăng kính', en: 'Prisms' }, url: 'https://www.youtube.com/watch?v=f-AQE84f4iI' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Cáp quang, ảo ảnh', en: 'Optical fibre and mirages' }, url: 'https://www.youtube.com/watch?v=jXbW1Ungx5s' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phản xạ toàn phần và cáp quang (tiếng Anh)', 'Total internal reflection and optical fibers (English)'), url: search('total internal reflection critical angle optical fiber physics') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tán sắc ánh sáng qua lăng kính (tiếng Anh)', 'Light dispersion through a prism (English)'), url: search('dispersion of white light through glass prism colors of objects') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Chiếu một chùm ánh sáng trắng hẹp qua lăng kính thuỷ tinh, ta thấy trên màn hiện ra dải màu rực rỡ từ đỏ đến tím.',
          'Shine a narrow beam of white light through a glass prism and a bright red-to-violet band appears on the screen.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Bên trái: tia sáng phản xạ toàn phần trong cáp quang. Bên phải: ánh sáng trắng qua lăng kính tách thành dải màu đỏ đến tím.', 'Left: light reflecting inside an optical fiber. Right: white light splitting through a prism into red to violet.')
        },
        prompt: q('Lăng kính đã làm gì với chùm ánh sáng trắng đó?', 'What did the prism do to that beam of white light?'),
        options: [
          { text: q('Tách riêng các ánh sáng màu có sẵn trong ánh sáng trắng theo các phương khác nhau', 'Separated the colored lights already in white light into different directions') },
          { text: q('Lăng kính tự nhuộm màu cho ánh sáng trắng vốn chỉ có một màu', 'The prism painted colors onto single-color white light') },
          { text: q('Lăng kính phản xạ toàn phần mọi tia sáng để tạo ra cầu vồng', 'The prism totally reflected all light to make a rainbow') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Ánh sáng trắng vốn là hỗn hợp nhiều ánh sáng đơn sắc từ đỏ đến tím; lăng kính chỉ tách chúng ra theo những góc lệch khác nhau.',
          'Right! White light is already a mixture of colors from red to violet; the prism simply separates them by bending each color differently.'
        )
      },
      explore: {
        intro: q(
          'Chọn cặp môi trường và kéo góc tới i để quan sát lúc tia khúc xạ biến mất và xảy ra phản xạ toàn phần.',
          'Pick a medium pair and drag incidence angle i to see when the refracted ray vanishes into total internal reflection.'
        ),
        widget: 'p9-total-reflection-prism/critical-angle',
        tasks: [
          { id: 'p9tr-t1', auto: true, text: q('Chỉnh góc tới i ≤ 35° để quan sát đồng thời tia khúc xạ và tia phản xạ.', 'Set angle i ≤ 35° to see both refracted and reflected rays.') },
          { id: 'p9tr-t2', auto: true, text: q('Tăng góc tới i vượt góc tới hạn để xảy ra phản xạ toàn phần.', 'Increase angle i past the critical angle to trigger total internal reflection.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Phản xạ toàn phần, tán sắc và màu sắc vật', 'Total reflection, dispersion, and colors'),
            items: [
              {
                svg: figTirConditions(),
                alt: q('Phản xạ toàn phần khi ánh sáng truyền từ n1 > n2 và góc tới i >= góc tới hạn.', 'Total internal reflection when light goes from n1 > n2 with i >= critical angle.'),
                text: q('Phản xạ toàn phần xảy ra khi ánh sáng đi từ n1 > n2 và i ≥ i_th (sin i_th = n2 / n1).', 'Total internal reflection occurs when light travels from n1 > n2 with i ≥ i_c (sin i_c = n2 / n1).')
              },
              {
                svg: figPrismDispersion(),
                alt: q('Ánh sáng trắng qua lăng kính tách thành đỏ đến tím, lệch về phía đáy; tia tím lệch nhiều nhất.', 'White light splits red to violet bending toward prism base; violet bends most.'),
                text: q('Tia qua lăng kính trong không khí lệch về đáy. Chiết suất lớn nhất với tia tím, nhỏ nhất với tia đỏ.', 'Rays in a prism in air bend toward the base. Index is highest for violet and lowest for red.')
              },
              {
                svg: figObjectColor(),
                alt: q('Vật màu vàng phản xạ tia vàng; vật màu đen hấp thụ mọi ánh sáng màu.', 'Yellow object reflects yellow; black object absorbs all colors.'),
                text: q('Dưới ánh sáng trắng, vật màu nào phản xạ màu đó và hấp thụ màu khác; vật đen hấp thụ mọi màu.', 'Under white light, objects reflect their color and absorb others; black absorbs all.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Phản xạ toàn phần giải thích ảo ảnh trên đường nhựa trời nắng nóng và là nguyên lí dẫn sáng của sợi cáp quang (lõi có chiết suất lớn hơn lớp vỏ).',
              'Total internal reflection explains hot-road mirages and guides light along optical fibers (core index greater than cladding index).'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Khi làm thí nghiệm quang học bằng đèn laser trong phòng thực hành, tuyệt đối không chiếu tia laser trực tiếp vào mắt mình hoặc mắt bạn.',
              'When using lab laser sources for optics experiments, never shine the laser beam directly into your eyes or anyone else\'s.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p9tr-c1',
              type: 'mcq',
              prompt: q('Chiếu ánh sáng trắng qua lăng kính thuỷ tinh trong không khí, tia màu nào lệch nhiều nhất về phía đáy?', 'When white light passes through a glass prism in air, which color bends most toward the base?'),
              options: [
                { text: q('Tia màu tím', 'Violet light'), correct: true, feedback: q('Chính xác! Chiết suất lăng kính lớn nhất với tia tím nên tia tím lệch nhiều nhất.', 'Correct! The prism index is highest for violet, so it bends the most.') },
                { text: q('Tia màu đỏ', 'Red light'), feedback: q('Chiết suất lăng kính nhỏ nhất với tia đỏ nên tia đỏ lệch ít nhất.', 'The prism index is lowest for red, so red bends the least.') },
                { text: q('Tia màu vàng', 'Yellow light'), feedback: q('Tia vàng ở giữa dải màu nên lệch ít hơn tia tím.', 'Yellow sits mid-spectrum and bends less than violet.') },
                { text: q('Mọi màu đều lệch góc bằng nhau', 'All colors bend equally'), feedback: q('Nếu lệch bằng nhau thì ánh sáng trắng đã không bị tán sắc.', 'If all bent equally, white light would not disperse.') }
              ],
              explain: q('Chiết suất lăng kính tăng dần từ đỏ đến tím nên tia tím lệch nhiều nhất, tia đỏ lệch ít nhất.', 'Refractive index increases from red to violet, so violet bends most and red least.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ tổng hợp Phản xạ toàn phần và Lăng kính & màu sắc.', 'Concept map summarizing Total internal reflection and Prism & colors.'),
          caption: q('Hai hiện tượng quang học quan trọng của ánh sáng.', 'Two key optical phenomena of light.')
        },
        keyPoints: [
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'n1 > n2 và i ≥ i_th', 'n1 > n2 and i ≥ i_c'),
            alt: q('Hai điều kiện phản xạ toàn phần.', 'Two conditions for TIR.'),
            text: q('Phản xạ toàn phần cần n1 > n2 và i ≥ i_th.', 'Total reflection requires n1 > n2 and i ≥ i_c.')
          },
          {
            svg: figKpCard('#ecfdf5', '#10b981', 'Ứng dụng cáp quang', 'Optical fiber guide'),
            alt: q('Ứng dụng cáp quang.', 'Optical fiber application.'),
            text: q('Lõi sợi quang có n1 > n2 vỏ để dẫn ánh sáng.', 'Fiber core has n1 > n2 cladding to guide light.')
          },
          {
            svg: figKpCard('#fef3c7', '#d97706', 'Đỏ, cam, vàng, lục, lam, chàm, tím', 'Red to violet band'),
            alt: q('Quang phổ 7 màu ánh sáng trắng.', '7-color white light spectrum.'),
            text: q('Lăng kính tách ánh sáng trắng thành 7 màu đỏ đến tím.', 'Prisms split white light into 7 colors, red to violet.')
          },
          {
            svg: figKpCard('#f3e8ff', '#9333ea', 'Phản xạ & hấp thụ', 'Reflect & absorb'),
            alt: q('Màu sắc vật do phản xạ và hấp thụ.', 'Object color from reflection and absorption.'),
            text: q('Vật phản xạ màu của nó; vật đen hấp thụ mọi màu.', 'Objects reflect their color; black absorbs all.')
          }
        ],
        links: [
          {
            lesson: 'p9-refraction',
            note: q(
              'Công thức góc tới hạn sin i_th = n2 / n1 suy ra trực tiếp từ định luật khúc xạ ánh sáng (Bài 5) khi góc khúc xạ r = 90°.',
              'The critical angle formula sin i_c = n2 / n1 comes directly from Snell\'s law (Lesson 5) when r = 90°.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p9tr-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Hùng nói: "Chiếu tia laser từ không khí xuống mặt hồ nước với góc tới 85° sẽ xảy ra phản xạ toàn phần." Lỗi sai ở đâu?',
              'Hung says: "Shining a laser from air into a pond at 85° causes total internal reflection." What is wrong?'
            ),
            options: [
              { text: q('Sai vì không khí có n1 < n2 của nước', 'Air has n1 < n2 of water, no TIR'), correct: true, feedback: q('Đúng! Phản xạ toàn phần chỉ xảy ra khi ánh sáng đi từ chiết suất lớn sang nhỏ.', 'Right! TIR requires going from higher to lower refractive index.') },
              { text: q('Góc 85° còn quá nhỏ, phải chiếu đúng 90° mới phản xạ toàn phần', '85° is too small; it must be exactly 90°'), feedback: q('Đi từ n nhỏ sang n lớn luôn có tia khúc xạ lệch gần pháp tuyến.', 'Going from lower to higher index always produces a refracted ray.') },
              { text: q('Tia laser là ánh sáng đơn sắc nên không bao giờ phản xạ toàn phần', 'Monochromatic lasers never undergo total internal reflection'), feedback: q('Ánh sáng đơn sắc vẫn phản xạ toàn phần khi đủ hai điều kiện.', 'Monochromatic light undergoes TIR whenever both conditions hold.') },
              { text: q('Nước trong hồ không phải là môi trường trong suốt', 'Pond water is not a transparent medium'), feedback: q('Nước là môi trường trong suốt có chiết suất 1,333 > 1.', 'Water is transparent with refractive index 1.333 > 1.') }
            ],
            explain: q('Ánh sáng đi từ không khí (n = 1) vào nước (n = 1,333) không thoả n1 > n2 nên không phản xạ toàn phần.', 'Going from air (n = 1) to water (n = 1.333) fails n1 > n2, so TIR cannot occur.')
          },
          {
            id: 'p9tr-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q(
              'Chiếu tia sáng từ bản bán trụ thuỷ tinh (chiết suất 1,5) ra không khí (chiết suất 1). Giá trị sin i_th bằng bao nhiêu?',
              'Light travels from a glass block (n = 1.5) into air (n = 1). What is sin i_c for the critical angle?'
            ),
            options: [
              { text: q('2/3 (≈ 0,67)', '2/3 (≈ 0.67)'), correct: true, feedback: q('Chuẩn xác! sin i_th = n2 / n1 = 1 : 1,5 = 2/3 ≈ 0,67, suy ra i_th ≈ 41,8°.', 'Spot on! sin i_c = n2 / n1 = 1 / 1.5 = 2/3 ≈ 0.67, giving i_c ≈ 41.8°.') },
              { text: q('3/2 (bằng 1,5)', '3/2 (equals 1.5)'), feedback: q('Nhớ sin i_th = n2 / n1 (nhỏ chia lớn), và sin không bao giờ lớn hơn 1.', 'Remember sin i_c = n2 / n1 (smaller over larger); sine never exceeds 1.') },
              { text: q('1/2 (bằng 0,5; tương ứng 30°)', '1/2 (equals 0.5; giving 30°)'), feedback: q('1 : 1,5 = 2/3 chứ không phải 1/2.', '1 / 1.5 equals 2/3, not 1/2.') },
              { text: q('1/3 (khoảng 0,33)', '1/3 (about 0.33)'), feedback: q('Kiểm tra lại phép chia: 1 : 1,5 = 2/3.', 'Recheck the ratio: 1 / 1.5 = 2/3.') }
            ],
            explain: q('sin i_th = n2 / n1 = 1 : 1,5 = 2/3 ≈ 0,67 -> i_th ≈ 41,8°.', 'sin i_c = n2 / n1 = 1 / 1.5 = 2/3 ≈ 0.67 -> i_c ≈ 41.8°.')
          },
          {
            id: 'p9tr-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Chiếu chùm sáng đỏ đơn sắc qua lăng kính thuỷ tinh trong không khí, chùm tia ló ra sẽ thế nào?', 'If monochromatic red light enters a glass prism in air, what happens to the exiting beam?'),
            options: [
              { text: q('Lệch về đáy và giữ nguyên màu đỏ', 'Bends toward base and stays red'), correct: true, feedback: q('Tuyệt vời! Ánh sáng đơn sắc có một màu nhất định nên không bị tán sắc.', 'Great! Monochromatic light has one color and does not disperse.') },
              { text: q('Bị tách thành đủ 7 màu từ đỏ đến tím như ánh sáng trắng', 'Splits into 7 colors from red to violet'), feedback: q('Chỉ ánh sáng phức tạp (như ánh sáng trắng) mới bị tán sắc.', 'Only polychromatic light like white light disperses.') },
              { text: q('Truyền thẳng xuyên qua lăng kính không lệch phương', 'Passes straight through without bending'), feedback: q('Tia sáng vẫn bị khúc xạ hai lần và lệch về phía đáy.', 'The ray still refracts twice toward the base.') },
              { text: q('Đổi thành ánh sáng màu tím sau khi ra khỏi lăng kính', 'Turns into violet light after leaving the prism'), feedback: q('Lăng kính không làm đổi màu ánh sáng đơn sắc.', 'A prism never changes the color of monochromatic light.') }
            ],
            explain: q('Ánh sáng đơn sắc qua lăng kính bị lệch về phía đáy và không bị tán sắc.', 'Monochromatic light bends toward the prism base without dispersing.')
          },
          {
            id: 'p9tr-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Trong cấu tạo sợi cáp quang dẫn sáng, chiết suất lõi (n1) và lớp vỏ (n2) phải thoả điều kiện nào?', 'In an optical fiber, how must core index (n1) compare with cladding index (n2)?'),
            options: [
              { text: q('Chiết suất lõi lớn hơn chiết suất lớp vỏ (n1 > n2)', 'Core index is greater than cladding index (n1 > n2)'), correct: true, feedback: q('Chính xác! Nhờ n1 > n2, tia sáng phản xạ toàn phần liên tiếp bên trong lõi.', 'Correct! With n1 > n2, light reflects totally along the core.') },
              { text: q('Chiết suất lõi nhỏ hơn chiết suất lớp vỏ (n1 < n2)', 'Core index is smaller than cladding index (n1 < n2)'), feedback: q('Nếu n1 < n2 thì ánh sáng sẽ khúc xạ thoát ra ngoài vỏ.', 'If n1 < n2, light refracts out into the cladding.') },
              { text: q('Lõi và lớp vỏ có chiết suất bằng nhau (n1 = n2)', 'Core and cladding have equal indices (n1 = n2)'), feedback: q('Nếu n1 = n2 thì không có phản xạ toàn phần giữ tia sáng.', 'Equal indices give no total internal reflection.') },
              { text: q('Lõi làm bằng kim loại đục để phản chiếu ánh sáng', 'Core is opaque metal to mirror light'), feedback: q('Lõi sợi quang làm bằng thuỷ tinh hoặc chất dẻo trong suốt.', 'The fiber core is transparent glass or plastic.') }
            ],
            explain: q('Sợi quang có lõi chiết suất n1 lớn hơn lớp vỏ n2 để xảy ra phản xạ toàn phần.', 'Optical fibers have core n1 > cladding n2 so light undergoes TIR.')
          },
          {
            id: 'p9tr-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectRefraction(),
              alt: q('Sơ đồ nối định luật khúc xạ Bài 5 n1 sin i = n2 sin r với điều kiện r = 90° cho sin i_th = n2/n1.', 'Diagram linking Lesson 5 Snell law to r = 90° giving sin i_c = n2/n1.')
            },
            prompt: q('Từ định luật khúc xạ ánh sáng (Bài 5): n1 · sin i = n2 · sin r, góc tới hạn i_th xuất hiện lúc góc khúc xạ r bằng bao nhiêu?', 'From Snell\'s law (Lesson 5), n1 · sin i = n2 · sin r, the critical angle i_c occurs at what angle r?'),
            options: [
              { text: q('r = 90°', 'r = 90°'), correct: true, feedback: q('Đúng rồi! Thay r = 90° (sin 90° = 1) thu được ngay sin i_th = n2 / n1.', 'Right! Setting r = 90° (sin 90° = 1) gives sin i_c = n2 / n1.') },
              { text: q('r = 0° (tia khúc xạ trùng pháp tuyến)', 'r = 0° (refracted ray lies on normal)'), feedback: q('Khi r = 0° thì i = 0°, tia truyền thẳng.', 'r = 0° means i = 0°, passing straight through.') },
              { text: q('r = 45° (góc khúc xạ bằng nửa góc vuông)', 'r = 45° (half a right angle)'), feedback: q('Khi r = 45° vẫn còn tia khúc xạ sang môi trường thứ hai.', 'At r = 45°, the refracted ray still enters medium 2.') },
              { text: q('r = i (góc khúc xạ bằng góc tới)', 'r = i (refracted equals incidence angle)'), feedback: q('Khi n1 > n2 thì r luôn lớn hơn i (trừ i = 0°).', 'When n1 > n2, r is always larger than i (except at 0°).') }
            ],
            explain: q('Khi r = 90° thì sin r = 1, từ định luật khúc xạ suy ra sin i_th = n2 / n1.', 'When r = 90°, sin r = 1, yielding sin i_c = n2 / n1.')
          },
          {
            id: 'p9tr-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Chiếu ánh sáng trắng qua tấm lọc màu lục (xanh lá). Ánh sáng ló ra có màu gì?', 'White light passes through a green filter. What color light emerges?'),
            options: [
              { text: q('Ánh sáng màu lục', 'Green light'), correct: true, feedback: q('Chính xác! Tấm lọc màu nào cho ánh sáng màu đó đi qua và hấp thụ mạnh màu khác.', 'Correct! A filter transmits its own color and absorbs others.') },
              { text: q('Vẫn là ánh sáng trắng không đổi', 'Unchanged white light'), feedback: q('Tấm lọc màu giữ lại các màu khác, chỉ cho màu của nó đi qua.', 'Filters absorb other colors and pass only their own.') },
              { text: q('Ánh sáng màu đỏ bổ sung với màu lục', 'Red light, complementing green'), feedback: q('Tấm lọc màu lục hấp thụ mạnh ánh sáng đỏ.', 'A green filter strongly absorbs red light.') },
              { text: q('Không có ánh sáng nào đi qua được', 'No light passes through at all'), feedback: q('Ánh sáng trắng chứa sẵn màu lục nên ánh sáng lục vẫn đi qua.', 'White light contains green, which passes through.') }
            ],
            explain: q('Tấm lọc màu nào hấp thụ ít màu đó và hấp thụ mạnh các màu còn lại.', 'A color filter transmits its own color and strongly absorbs all others.')
          }
        ]
      },
      apply: {
        intro: q('Giải thích các hiện tượng quang học quen thuộc trong tự nhiên và công nghệ.', 'Explain everyday optical phenomena in nature and technology.'),
        questions: [
          {
            id: 'p9tr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Trưa nắng đi trên đường nhựa thấy phía xa như có vũng nước phản chiếu, lại gần thì khô ráo. Nguyên nhân chính là gì?', 'On a hot sunny road, a distant patch looks like a puddle, yet it is dry up close. What causes this?'),
            options: [
              { text: q('Phản xạ toàn phần qua lớp khí nóng sát đường', 'Total reflection in hot air near road'), correct: true, feedback: q('Rất đúng! Đó là hiện tượng ảo ảnh do các tia sáng uốn cong và phản xạ toàn phần ở lớp khí nóng.', 'Spot on! This mirage comes from refraction and TIR in hot air near the road.') },
              { text: q('Nhựa đường tan thành nước thật rồi bốc hơi ngay khi ta đến gần', 'Asphalt melts into water that evaporates before you arrive'), feedback: q('Mặt đường thực tế khô ráo; đó chỉ là ảo ảnh quang học.', 'The road is dry; the puddle look is an optical mirage.') },
              { text: q('Lớp khí sát mặt đường lạnh hơn nên có chiết suất lớn hơn lớp trên', 'Air near the road is cooler with a higher refractive index'), feedback: q('Mặt đường nóng làm lớp khí sát mặt đường nóng hơn và chiết suất nhỏ hơn.', 'Hot asphalt heats air near the ground, lowering its index.') },
              { text: q('Ánh sáng Mặt Trời bị tán sắc qua nhựa đường tạo ra vũng nước', 'Sunlight disperses through asphalt to form a puddle'), feedback: q('Hiện tượng do khúc xạ liên tiếp và phản xạ toàn phần trong không khí.', 'It comes from refraction and TIR in air layers.') }
            ],
            explain: q('Lớp khí sát mặt đường nóng có chiết suất nhỏ hơn lớp trên gây phản xạ toàn phần tạo ảo ảnh.', 'Hot air near asphalt has a lower refractive index, causing TIR and a mirage.')
          },
          {
            id: 'p9tr-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Dưới ánh sáng Mặt Trời, vì sao ta thấy cánh hoa hướng dương màu vàng còn lá cây màu xanh lục?', 'Under sunlight, why do sunflower petals look yellow while leaves look green?'),
            options: [
              { text: q('Hoa phản xạ tia vàng, lá phản xạ tia lục', 'Petals reflect yellow, leaves reflect green'), correct: true, feedback: q('Chính xác! Màu sắc nhìn thấy của vật phụ thuộc vào ánh sáng màu vật phản xạ tới mắt.', 'Correct! An object\'s color is the light color it reflects to our eyes.') },
              { text: q('Cánh hoa tự phát ra ánh sáng vàng như bóng đèn', 'Petals emit yellow light like a lamp'), feedback: q('Hoa và lá không tự phát sáng; trong bóng tối hoàn toàn ta không thấy màu của chúng.', 'Petals and leaves do not emit light; in total darkness they look black.') },
              { text: q('Cánh hoa hấp thụ ánh sáng vàng và phản xạ mọi màu khác', 'Petals absorb yellow and reflect all other colors'), feedback: q('Ngược lại: vật có màu nào thì phản xạ mạnh màu đó.', 'The opposite: an object reflects its own color.') },
              { text: q('Mặt Trời chỉ chiếu tia vàng vào hoa và tia xanh vào lá', 'Sunlight sends only yellow rays to petals and green to leaves'), feedback: q('Ánh sáng trắng chiếu xuống cả hoa lẫn lá đều chứa đủ các màu.', 'White sunlight reaching both contains all colors.') }
            ],
            explain: q('Dưới ánh sáng trắng, vật có màu nào là do nó phản xạ ánh sáng màu đó tới mắt.', 'Under white light, objects appear the color they reflect to our eyes.')
          },
          {
            id: 'p9tr-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Cáp quang được ứng dụng rộng rãi trong những lĩnh vực nào nhờ dẫn sáng bằng phản xạ toàn phần?', 'Where are optical fibers widely applied thanks to guiding light via total internal reflection?'),
            options: [
              { text: q('Truyền dữ liệu mạng và nội soi y học', 'Data networks and medical endoscopes'), correct: true, feedback: q('Tuyệt vời! Sợi quang truyền tín hiệu ánh sáng đi xa, ít hao hụt và uốn cong linh hoạt.', 'Great! Fibers transmit light signals far with low loss and bend flexibly.') },
              { text: q('Thay dây đồng dẫn dòng điện xoay chiều thắp sáng nhà ở', 'Replacing copper wires to carry household AC power'), feedback: q('Sợi quang bằng thuỷ tinh/nhựa trong suốt để dẫn ánh sáng, không dẫn điện.', 'Optical fibers guide light, not electric current.') },
              { text: q('Làm nam châm hút vật bằng sắt trong nhà máy', 'Acting as magnets to lift iron in factories'), feedback: q('Sợi quang không có từ tính.', 'Optical fibers are non-magnetic.') },
              { text: q('Đun sôi nước nhanh hơn bếp điện nhờ giữ nhiệt', 'Boiling water faster than electric stoves'), feedback: q('Cáp quang dùng truyền tín hiệu và chiếu sáng, không dùng đun nước.', 'Optical fibers transmit light, not heat water.') }
            ],
            explain: q('Sợi quang ứng dụng phổ biến trong truyền dữ liệu internet và nội soi y học.', 'Optical fibers are widely used in internet data transmission and medical endoscopes.')
          },
          {
            id: 'p9tr-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Nêu đủ hai điều kiện phản xạ toàn phần và giải thích vì sao nhìn thấy cầu vồng sau mưa ta quay lưng về phía Mặt Trời.', 'State both conditions for total internal reflection and explain why the Sun is behind you when seeing a rainbow.'),
            points: [
              q('Hai điều kiện: ánh sáng đi từ n1 > n2 và góc tới i ≥ i_th', 'Two conditions: light goes from n1 > n2 and angle i ≥ i_c'),
              q('Tia Mặt Trời vào giọt nước bị khúc xạ, phản xạ toàn phần và tán sắc hắt ngược về mắt', 'Sunlight refracts, totally reflects, and disperses back toward the viewer')
            ],
            model: q(
              'Hai điều kiện phản xạ toàn phần là ánh sáng truyền từ môi trường chiết suất lớn sang nhỏ (n1 > n2) và góc tới i ≥ i_th. Sau mưa, ánh sáng Mặt Trời đi vào giọt nước bị khúc xạ, phản xạ toàn phần rồi tán sắc hắt ngược lại nên mắt thấy cầu vồng khi quay lưng về phía Mặt Trời.',
              'Total internal reflection requires n1 > n2 and i ≥ i_c. After rain, sunlight enters droplets, refracts, undergoes total internal reflection, and disperses back toward the observer, so you see a rainbow with the Sun behind you.'
            ),
            explain: q('Cầu vồng hình thành do khúc xạ, phản xạ toàn phần và tán sắc trong giọt nước mưa.', 'Rainbows form via refraction, total internal reflection, and dispersion in raindrops.')
          }
        ],
        mission: q(
          'Quan sát một vật màu đỏ và một vật màu đen dưới ánh sáng trắng, rồi thử vẽ lại đĩa tròn 7 màu (đỏ, da cam, vàng, lục, lam, chàm, tím) và quay nhanh để thấy hiệu ứng trộn màu như gợi ý trong sách.',
          'Observe a red and a black object under white light, or make a 7-color paper disc (red to violet) and spin it quickly to observe color mixing.'
        )
      },
      review: {
        cards: [
          { id: 'p9tr-r1', front: q('Hiện tượng phản xạ toàn phần là gì?', 'What is total internal reflection?'), back: q('Hiện tượng phản xạ toàn bộ tia tới ở mặt phân cách giữa hai môi trường trong suốt.', 'Reflection of the entire incident ray at the boundary between two transparent media.') },
          { id: 'p9tr-r2', front: q('Hai điều kiện để có phản xạ toàn phần?', 'Two conditions for total internal reflection?'), back: q('Truyền từ chiết suất lớn sang nhỏ (n1 > n2) và góc tới i ≥ i_th (sin i_th = n2 / n1).', 'From higher to lower index (n1 > n2) and incidence angle i ≥ i_c (sin i_c = n2 / n1).') },
          { id: 'p9tr-r3', front: q('Nguyên lí dẫn sáng của sợi cáp quang?', 'How does an optical fiber guide light?'), back: q('Lõi có chiết suất lớn hơn lớp vỏ (n1 > n2) nên tia sáng phản xạ toàn phần liên tiếp bên trong lõi.', 'Core index exceeds cladding index (n1 > n2), causing repeated total internal reflection.') },
          { id: 'p9tr-r4', front: q('Thứ tự 7 màu trong quang phổ ánh sáng trắng qua lăng kính?', 'Order of 7 colors in white light dispersion?'), back: q('Đỏ, da cam, vàng, lục, lam, chàm, tím (tia đỏ lệch ít nhất, tia tím lệch nhiều nhất).', 'Red, orange, yellow, green, blue, indigo, violet (red bends least, violet most).') },
          { id: 'p9tr-r5', front: q('Ánh sáng đơn sắc khác ánh sáng trắng ở điểm nào?', 'How does monochromatic light differ from white light?'), back: q('Ánh sáng đơn sắc có một màu nhất định và không bị tán sắc khi đi qua lăng kính.', 'Monochromatic light has one color and does not disperse through a prism.') },
          { id: 'p9tr-r6', front: q('Vì sao ta nhìn thấy vật màu đen dưới ánh sáng trắng?', 'Why does an object appear black under white light?'), back: q('Vì vật màu đen hấp thụ tất cả các ánh sáng màu và không phản xạ ánh sáng tới mắt.', 'Because a black object absorbs all colored light and reflects none to our eyes.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
