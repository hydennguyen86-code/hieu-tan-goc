/* Lesson: c8-lab-safety — Sử dụng một số hoá chất, thiết bị cơ bản trong phòng thí nghiệm (KHTN 8 KNTT · Bài 1). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  var picLabel = card([
    /* Bottle silhouette on the left */
    '<rect x="46" y="18" width="44" height="16" rx="4" fill="#475569"/>',
    '<rect x="52" y="34" width="32" height="16" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>',
    '<rect x="24" y="50" width="88" height="144" rx="12" fill="#f8fafc" stroke="#475569" stroke-width="1.8"/>',

    /* Self-drawn label on bottle */
    '<rect x="30" y="66" width="76" height="112" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>',
    '<rect x="30" y="66" width="76" height="24" rx="6" fill="#dbeafe"/>',
    T(68, 79, 'HCl 37%', 'HCl 37%', { size: 10.5, weight: 700, fill: '#1e3a8a' }),
    T(68, 106, 'Hydrochloric', 'acid', { size: 9.2, weight: 700, fill: '#0f172a' }),

    /* Simple red diamond warning icon on label */
    '<polygon points="68,124 81,137 68,150 55,137" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>',
    '<text x="68" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">!</text>',
    T(68, 162, 'Đậy kín', 'Keep closed', { size: 8.2, fill: '#475569' }),

    /* 4 callouts on the right */
    '<line x1="108" y1="78" x2="152" y2="38" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3 2"/>',
    '<rect x="152" y="18" width="234" height="38" rx="7" fill="#eff6ff" stroke="#2563eb"/>',
    T(269, 34, '1. Tên, công thức & nồng độ', '1. Name, formula & concentration', { size: 10.5, weight: 700, fill: '#1d4ed8' }),

    '<line x1="108" y1="108" x2="152" y2="86" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="3 2"/>',
    '<rect x="152" y="66" width="234" height="38" rx="7" fill="#f0fdfa" stroke="#0f766e"/>',
    T(269, 82, '2. Khối lượng / thể tích, độ tinh khiết', '2. Mass / volume & purity', { size: 10.5, weight: 700, fill: '#115e59' }),

    '<line x1="108" y1="142" x2="152" y2="134" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3 2"/>',
    '<rect x="152" y="114" width="234" height="38" rx="7" fill="#fef2f2" stroke="#dc2626"/>',
    T(269, 130, '3. Kí hiệu cảnh báo nguy hiểm', '3. Hazard warning symbols', { size: 10.5, weight: 700, fill: '#b91c1c' }),

    '<line x1="108" y1="168" x2="152" y2="182" stroke="#475569" stroke-width="1.4" stroke-dasharray="3 2"/>',
    '<rect x="152" y="162" width="234" height="38" rx="7" fill="#f8fafc" stroke="#64748b"/>',
    T(269, 178, '4. Điều kiện bảo quản & hạn dùng', '4. Storage & expiry date', { size: 10.5, weight: 700, fill: '#334155' })
  ].join(''), 214);

  var picHazards = card([
    /* 3 countable red-bordered hazard diamonds */
    '<rect x="12" y="14" width="118" height="156" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>',
    '<polygon data-hazard="flammable" points="71,28 101,58 71,88 41,58" fill="#ffffff" stroke="#dc2626" stroke-width="3"/>',
    '<path d="M71 42 C76 50 80 56 76 66 C74 70 68 70 66 66 C62 56 66 50 71 42 Z" fill="#ea580c"/>',
    T(71, 112, 'Dễ cháy', 'Flammable', { size: 11.5, weight: 700, fill: '#9a3412' }),
    T(71, 144, 'Tránh xa lửa', 'Keep from flame', { size: 9.8, fill: '#475569' }),

    '<rect x="141" y="14" width="118" height="156" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>',
    '<polygon data-hazard="corrosive" points="200,28 230,58 200,88 170,58" fill="#ffffff" stroke="#dc2626" stroke-width="3"/>',
    '<rect x="184" y="64" width="32" height="6" rx="2" fill="#475569"/>',
    '<path d="M200 42 C204 49 205 54 200 58 C195 54 196 49 200 42 Z" fill="#dc2626"/>',
    T(200, 112, 'Ăn mòn', 'Corrosive', { size: 11.5, weight: 700, fill: '#991b1b' }),
    T(200, 144, 'Hỏng da, kim loại', 'Burns skin/metal', { size: 9.8, fill: '#475569' }),

    '<rect x="270" y="14" width="118" height="156" rx="10" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4"/>',
    '<polygon data-hazard="toxic" points="329,28 359,58 329,88 299,58" fill="#ffffff" stroke="#dc2626" stroke-width="3"/>',
    '<line x1="319" y1="48" x2="339" y2="68" stroke="#1e293b" stroke-width="3"/>',
    '<line x1="339" y1="48" x2="319" y2="68" stroke="#1e293b" stroke-width="3"/>',
    T(329, 112, 'Chất độc', 'Toxic', { size: 11.5, weight: 700, fill: '#854d0e' }),
    T(329, 144, 'Không ngửi, nếm', 'Never sniff/taste', { size: 9.8, fill: '#475569' })
  ].join(''), 184);

  var picBench = card([
    /* Bench top */
    '<line x1="14" y1="114" x2="386" y2="114" stroke="#94a3b8" stroke-width="2.5"/>',

    /* 1. Test tube */
    '<g data-tool="test-tube">',
    '<rect x="44" y="28" width="20" height="82" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>',
    '<line x1="40" y1="28" x2="68" y2="28" stroke="#0284c7" stroke-width="2.2"/>',
    '<rect x="46" y="74" width="16" height="34" rx="8" fill="#7dd3fc"/>',
    '</g>',
    T(54, 134, '1. Ống nghiệm', '1. Test tube', { size: 10, weight: 700, fill: '#0369a1' }),

    /* 2. Beaker */
    '<g data-tool="beaker">',
    '<rect x="126" y="42" width="52" height="70" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>',
    '<line x1="122" y1="42" x2="180" y2="42" stroke="#d97706" stroke-width="2.2"/>',
    '<line x1="134" y1="62" x2="146" y2="62" stroke="#b45309" stroke-width="1.2"/>',
    '<line x1="134" y1="80" x2="146" y2="80" stroke="#b45309" stroke-width="1.2"/>',
    '<line x1="134" y1="98" x2="146" y2="98" stroke="#b45309" stroke-width="1.2"/>',
    '</g>',
    T(152, 134, '2. Cốc thuỷ tinh', '2. Beaker', { size: 10, weight: 700, fill: '#b45309' }),

    /* 3. Graduated cylinder */
    '<g data-tool="cylinder">',
    '<rect x="236" y="24" width="24" height="86" rx="2" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>',
    '<rect x="226" y="108" width="44" height="6" rx="2" fill="#15803d"/>',
    '<line x1="242" y1="42" x2="254" y2="42" stroke="#166534" stroke-width="1.2"/>',
    '<line x1="242" y1="62" x2="254" y2="62" stroke="#166534" stroke-width="1.2"/>',
    '<line x1="242" y1="82" x2="254" y2="82" stroke="#166534" stroke-width="1.2"/>',
    '</g>',
    T(248, 134, '3. Ống đong', '3. Cylinder', { size: 10, weight: 700, fill: '#166534' }),

    /* 4. Dropper */
    '<g data-tool="dropper">',
    '<ellipse cx="344" cy="36" rx="11" ry="15" fill="#dc2626"/>',
    '<polygon points="339,50 349,50 346,104 342,104" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/>',
    '<circle cx="344" cy="109" r="2.5" fill="#2563eb"/>',
    '</g>',
    T(344, 134, '4. Ống hút giọt', '4. Dropper', { size: 10, weight: 700, fill: '#991b1b' })
  ].join(''), 166);

  var picCircuit = card([
    /* Complete DC circuit: DC power supply (with + and -), fuse, switch, ammeter, protective resistor + LED */
    /* Wire loop */
    '<rect x="44" y="54" width="312" height="112" rx="6" fill="none" stroke="#334155" stroke-width="2.2"/>',

    /* DC Power supply on left side */
    '<rect x="16" y="74" width="60" height="72" rx="8" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.8"/>',
    '<circle cx="44" cy="80" r="6" fill="#dc2626"/>',
    '<text x="44" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">+</text>',
    '<circle cx="44" cy="140" r="6" fill="#0f172a"/>',
    '<text x="44" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">–</text>',
    T(46, 108, 'DC 6 V', 'Source', { size: 9.5, weight: 700, fill: '#1e293b' }),

    /* Conventional current arrow from + along top wire */
    '<line x1="88" y1="54" x2="112" y2="54" stroke="#dc2626" stroke-width="2.8"/>',
    '<polygon points="110,49 118,54 110,59" fill="#dc2626"/>',

    /* Fuse on top wire */
    '<rect x="132" y="44" width="44" height="20" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    '<line x1="132" y1="54" x2="176" y2="54" stroke="#d97706" stroke-width="1.4"/>',
    T(154, 18, 'Cầu chì', 'Fuse', { size: 9.5, weight: 700, fill: '#b45309' }),

    /* Switch on top wire */
    '<rect x="206" y="46" width="44" height="16" fill="#f8fafc"/>',
    '<circle cx="212" cy="54" r="3.5" fill="#1e293b"/>',
    '<circle cx="244" cy="54" r="3.5" fill="#1e293b"/>',
    '<line x1="212" y1="54" x2="244" y2="54" stroke="#1e293b" stroke-width="2.2"/>',
    T(228, 18, 'Công tắc', 'Switch', { size: 9.5, weight: 700, fill: '#334155' }),

    /* Ammeter on top-right */
    '<circle cx="304" cy="54" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>',
    '<text x="304" y="59" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">A</text>',
    T(304, 18, 'Ampe kế', 'Ammeter', { size: 9.5, weight: 700, fill: '#1d4ed8' }),

    /* Protective resistor on bottom wire */
    '<rect x="136" y="156" width="52" height="20" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>',
    T(162, 192, 'Điện trở bảo vệ', 'Resistor', { size: 9.5, weight: 700, fill: '#166534' }),

    /* LED on bottom wire */
    '<circle cx="268" cy="166" r="16" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>',
    '<polygon points="274,159 274,173 262,166" fill="#ca8a04"/>',
    '<line x1="261" y1="159" x2="261" y2="173" stroke="#ca8a04" stroke-width="2"/>',
    T(268, 192, 'Đèn LED (+ / –)', 'LED (+ / –)', { size: 9.5, weight: 700, fill: '#854d0e' })
  ].join(''), 220);

  var picSummary = card([
    '<rect x="10" y="14" width="122" height="148" rx="9" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>',
    T(71, 38, 'Hoá chất', 'Chemicals', { size: 11.5, weight: 700, fill: '#991b1b' }),
    T(71, 78, 'Đọc kĩ nhãn', 'Read label first', { size: 10, fill: '#1e293b' }),
    T(71, 118, 'Không đổ thừa lại', 'No return leftovers', { size: 9.5, weight: 700, fill: '#b91c1c' }),

    '<rect x="139" y="14" width="122" height="148" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>',
    T(200, 38, 'Dụng cụ & đo', 'Tools & meters', { size: 11.5, weight: 700, fill: '#075985' }),
    T(200, 78, 'Kẹp 1/3 ống, bóp giọt', 'Clamp 1/3, dropper', { size: 9.5, fill: '#1e293b' }),
    T(200, 118, 'Máy đo pH, huyết áp', 'pH & BP meters', { size: 9.5, fill: '#1e293b' }),

    '<rect x="268" y="14" width="122" height="148" rx="9" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>',
    T(329, 38, 'Thiết bị điện', 'Electric tools', { size: 11.5, weight: 700, fill: '#166534' }),
    T(329, 78, 'Nguồn DC: đỏ +, đen –', 'DC: red +, black –', { size: 9.5, fill: '#1e293b' }),
    T(329, 118, 'Chọn đúng thang đo', 'Pick safe range', { size: 9.5, weight: 700, fill: '#15803d' })
  ].join(''), 176);

  root.KL.registerLesson({
    id: 'c8-lab-safety',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Đọc nhãn hoá chất, cầm ống nghiệm và mắc biến áp nguồn thế nào để thí nghiệm KHTN 8 vừa chuẩn vừa an toàn?',
      en: 'How do you read chemical labels, heat test tubes, and wire DC power supplies safely in a Grade 8 science lab?'
    },
    terms: [
      { vi: 'nhãn hoá chất và kí hiệu cảnh báo', en: 'chemical label and hazard symbols' },
      { vi: 'ống nghiệm và ống hút nhỏ giọt', en: 'test tube and dropper' },
      { vi: 'biến áp nguồn một chiều (DC)', en: 'DC power supply' },
      { vi: 'ampe kế, vôn kế và joulemeter', en: 'ammeter, voltmeter, and joulemeter' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Dùng hoá chất và thiết bị an toàn', en: 'Using chemicals and equipment safely' }, url: 'https://www.youtube.com/watch?v=ZDJu-qL4iRU' },
      { kind: 'video', lang: 'vi', source: 'Hiếu Học TV | Toán Lý Hóa', verified: '2026-12-17', title: { vi: 'Dụng cụ và thiết bị điện KHTN 8', en: 'Lab tools and electrical equipment' }, url: 'https://www.youtube.com/watch?v=gnETrrocK44' },
      { kind: 'video', lang: 'vi', source: 'thầy Hiếu', verified: '2026-12-17', title: { vi: 'Bài giảng an toàn phòng thí nghiệm', en: 'Lesson on lab safety' }, url: 'https://www.youtube.com/watch?v=cfd4IkTlFeo' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Chemistry lab safety rules for middle school', en: 'Chemistry lab safety rules for middle school' },
        url: 'https://www.youtube.com/results?search_query=chemistry+lab+safety+rules+middle+school'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'How to use a DC power supply, ammeter, and voltmeter', en: 'How to use a DC power supply, ammeter, and voltmeter' },
        url: 'https://www.youtube.com/results?search_query=how+to+use+DC+power+supply+ammeter+voltmeter+school+lab'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Trước khi rót dung dịch hydrochloric acid (HCl) từ lọ thuỷ tinh vào cốc trong giờ thực hành, cô giáo nhắc phải quay mặt nhãn lên phía trên.',
          en: 'Before pouring hydrochloric acid (HCl) from a glass bottle into a beaker during lab class, the teacher reminds you to keep the label facing up.'
        },
        prompt: {
          vi: 'Vì sao khi rót hoá chất lỏng từ lọ ta phải hướng nhãn hoá chất lên phía trên?',
          en: 'Why should you keep the chemical label facing upward when pouring liquid from a bottle?'
        },
        figure: {
          svg: picLabel,
          alt: {
            vi: 'Nhãn chai hoá chất HCl 37% gồm tên, công thức, nồng độ, kí hiệu cảnh báo và lưu ý bảo quản',
            en: 'Chemical bottle label for HCl 37% showing name, formula, concentration, hazard symbol, and storage note'
          }
        },
        options: [
          { text: { vi: 'Để giọt hoá chất nếu chảy dọc cổ lọ không làm ướt, mờ hỏng nhãn', en: 'So any stray drips down the neck do not wet or ruin the label' } },
          { text: { vi: 'Để dung dịch bên trong lọ tự động giảm nồng độ xuống mức trung tính', en: 'So the liquid inside automatically drops to a neutral concentration' } },
          { text: { vi: 'Để hoá chất chảy nhanh hơn và không cần dùng phễu hay cốc có mỏ', en: 'So the liquid flows faster without needing a funnel or spouted beaker' } },
          { text: { vi: 'Chỉ để mọi người ở bàn đối diện dễ nhìn thấy tên nhà sản xuất', en: 'Only so students across the table can read the manufacturer name' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Rót hoá chất lỏng hướng nhãn lên trên giúp tránh giọt hoá chất dính vào nhãn làm mờ chữ; hoá chất mất nhãn sẽ không được phép dùng nữa.',
          en: 'Pouring with the label facing up keeps stray drips off the label; bottles with damaged or missing labels must never be used.'
        }
      },
      explore: {
        intro: {
          vi: 'Xem lần lượt 6 tình huống trong phòng thí nghiệm hoá chất và điện DC, rồi quyết định thao tác đó an toàn hay không an toàn.',
          en: 'Review 6 lab situations with chemicals and DC electricity, then decide whether each action is safe or unsafe.'
        },
        widget: 'c8-lab-safety/lab-check',
        tasks: [
          {
            id: 'chemical',
            text: { vi: 'Đánh giá đúng ít nhất 1 tình huống về hoá chất hoặc dụng cụ.', en: 'Correctly evaluate at least 1 chemical or glassware case.' },
            auto: true
          },
          {
            id: 'electric',
            text: { vi: 'Đánh giá đúng ít nhất 1 tình huống về thiết bị điện.', en: 'Correctly evaluate at least 1 electrical-safety case.' },
            auto: true
          },
          {
            id: 'four',
            text: { vi: 'Đánh giá đúng ít nhất 4/6 tình huống an toàn phòng thí nghiệm.', en: 'Correctly evaluate at least 4 of 6 lab safety cases.' },
            auto: true
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Mỗi lọ hoá chất cần có nhãn rõ tên, công thức, nồng độ, cảnh báo; tuyệt đối không dùng lọ mất nhãn.',
                  en: 'Every chemical bottle needs a clear label with name, formula, concentration, and warnings; never use unlabeled bottles.'
                },
                svg: picLabel,
                alt: { vi: 'Các thông tin cần đọc trên nhãn lọ hoá chất', en: 'Key details to read on a chemical bottle label' }
              },
              {
                text: {
                  vi: 'Ba kí hiệu cảnh báo: dễ cháy, ăn mòn và độc. Không dùng tay lấy, không đổ hoá chất thừa lại lọ.',
                  en: 'Three hazard symbols: flammable, corrosive, and toxic. Never touch chemicals directly or return leftovers to bottles.'
                },
                svg: picHazards,
                alt: { vi: 'Ba kí hiệu cảnh báo hình thoi viền đỏ: dễ cháy, ăn mòn và chất độc', en: 'Three red-bordered diamond hazard symbols: flammable, corrosive, and toxic' }
              },
              {
                text: {
                  vi: 'Bốn dụng cụ cơ bản: ống nghiệm (kẹp 1/3 khi đun), cốc thuỷ tinh, ống đong và ống hút nhỏ giọt.',
                  en: 'Four core tools: test tube (clamp 1/3 when heating), beaker, graduated cylinder, and dropper.'
                },
                svg: picBench,
                alt: { vi: 'Bốn dụng cụ phòng thí nghiệm trên bàn: ống nghiệm, cốc thuỷ tinh, ống đong và ống hút nhỏ giọt', en: 'Four lab tools on a bench: test tube, beaker, graduated cylinder, and dropper' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Cảnh báo: không tự làm thí nghiệm với hoá chất, đèn cồn hay điện lưới 220 V ở nhà. Chỉ thực hành tại phòng thí nghiệm có giáo viên hướng dẫn và báo ngay khi đổ tràn.',
              en: 'Safety warning: never run chemical, alcohol-burner, or 220 V mains experiments at home. Practice only under teacher supervision and report any spill immediately.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8ls-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Khi lấy hoá chất rắn dạng bột (như bột lưu huỳnh hay NaOH rắn) ra khỏi lọ, em cần dùng dụng cụ nào?',
                en: 'Which tool should you use to take powdered or granular solid chemicals out of a bottle?'
              },
              explain: {
                vi: 'Hoá chất rắn dạng hạt nhỏ hay bột dùng thìa kim loại hoặc thuỷ tinh để xúc (còn hạt to, dây, thanh dùng panh gắp), không dùng tay trực tiếp và không đặt thìa đã dùng lại vào lọ.',
                en: 'Use a clean metal or glass spatula for powders/granules (or forceps for large pieces/strips); never use bare hands or put a used spatula back in the bottle.'
              },
              options: [
                {
                  text: { vi: 'Dùng tay khô bốc nhanh một ít rồi rửa tay ngay sau đó', en: 'Pinch a small amount with dry bare fingers and wash right after' },
                  feedback: { vi: 'Tuyệt đối không dùng tay trực tiếp lấy hoá chất vì dễ gây bỏng hoặc ngộ độc.', en: 'Never touch chemicals with bare hands due to burn or toxicity risks.' }
                },
                {
                  text: { vi: 'Dùng thìa kim loại hoặc thuỷ tinh sạch để xúc', en: 'Scoop with a clean metal or glass spatula' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Thìa sạch giúp lấy hoá chất rắn dạng bột an toàn và không làm bẩn lọ gốc.', en: 'Correct! A clean spatula safely scoops powdered solids without contaminating the bottle.' }
                },
                {
                  text: { vi: 'Dùng ống hút nhỏ giọt có quả bóp cao su để hút bột lên', en: 'Use a rubber-bulb dropper to suck the dry powder upward' },
                  feedback: { vi: 'Ống hút nhỏ giọt chỉ dùng lấy lượng nhỏ chất lỏng, không dùng cho chất rắn dạng bột.', en: 'Droppers are for small volumes of liquid, not dry powders.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt ba nhóm quy tắc phòng thí nghiệm KHTN 8: hoá chất, dụng cụ và thiết bị điện', en: 'Summary of three Grade 8 lab groups: chemicals, glassware/meters, and DC electrical equipment' }
        },
        keyPoints: [
          {
            text: { vi: 'Đọc kĩ nhãn hoá chất; không dùng lọ mất nhãn.', en: 'Read chemical labels carefully; never use unlabeled bottles.' },
            svg: picLabel,
            alt: { vi: 'Nhãn chai hoá chất có đủ 4 thông tin chính', en: 'Chemical label with 4 key parts' }
          },
          {
            text: { vi: 'Nhận đúng kí hiệu dễ cháy, ăn mòn, độc; không đổ thừa lại.', en: 'Recognize flammable, corrosive, toxic signs; never return leftovers.' },
            svg: picHazards,
            alt: { vi: 'Ba kí hiệu cảnh báo nguy hiểm cơ bản', en: 'Three basic hazard symbols' }
          },
          {
            text: { vi: 'Dùng đúng ống nghiệm, ống hút giọt và nguồn DC an toàn.', en: 'Use test tubes, droppers, and low-voltage DC equipment safely.' },
            svg: picBench,
            alt: { vi: 'Bốn dụng cụ cơ bản trên bàn thí nghiệm', en: 'Four basic lab instruments on a bench' }
          }
        ],
        links: [
          {
            lesson: 'c8-reactions',
            note: {
              vi: 'Áp dụng ngay quy tắc lấy hoá chất và đun ống nghiệm khi quan sát phản ứng hoá học.',
              en: 'Apply chemical handling and test-tube heating rules directly during chemical reaction labs.'
            }
          },
          {
            lesson: 'p8-circuits',
            note: {
              vi: 'Vận dụng biến áp nguồn DC, công tắc, cầu chì, ampe kế và vôn kế khi lắp mạch điện.',
              en: 'Use DC power supplies, switches, fuses, ammeters, and voltmeters when building circuits.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8ls-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Nhìn vào một chai dung dịch ghi “Hydrochloric acid 37% · HCl · M.Wt 36,46 g/mol”, con số 37% cho biết thông tin gì?',
              en: 'On a bottle labeled “Hydrochloric acid 37% · HCl · M.Wt 36.46 g/mol”, what does 37% tell you?'
            },
            explain: {
              vi: 'Với dung dịch pha sẵn, nhãn ghi nồng độ chất tan (ở đây là 37%) cùng tên, công thức hoá học và kí hiệu cảnh báo.',
              en: 'Pre-mixed chemical solutions list solute concentration (here 37%) along with name, formula, and hazard symbols.'
            },
            options: [
              {
                text: { vi: 'Tỉ lệ thể tích thuỷ tinh dùng để làm vỏ chai đựng dung dịch', en: 'The fraction of glass used to manufacture the storage bottle' },
                feedback: { vi: '37% là thông số của dung dịch bên trong, không phải vỏ chai.', en: '37% describes the solution inside, not the glass bottle.' }
              },
              {
                text: { vi: 'Nồng độ của chất tan HCl trong dung dịch', en: 'The concentration of HCl solute in the solution' },
                correct: true,
                feedback: { vi: 'Đúng! Nhãn dung dịch pha sẵn luôn ghi nồng độ chất tan để người làm thí nghiệm pha chế an toàn.', en: 'Correct! Ready-made solutions list solute concentration for safe handling.' }
              },
              {
                text: { vi: 'Nhiệt độ sôi tối đa cho phép khi đun trực tiếp trên ngọn lửa', en: 'The maximum boiling temperature allowed over a burner flame' },
                feedback: { vi: 'Nhiệt độ có đơn vị °C, không ghi bằng dấu phần trăm (%).', en: 'Temperatures use °C, not percent (%).' }
              }
            ]
          },
          {
            id: 'c8ls-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Hùng lấy thừa dung dịch NaOH nên đổ ngược vào lọ gốc rồi ghé mũi sát miệng lọ ngửi xem còn mùi không. Bạn ấy mắc những lỗi nào?',
              en: 'Hung pours leftover NaOH back into the stock bottle and sniffs right over the rim. Which errors did he make?'
            },
            explain: {
              vi: 'Hoá chất còn thừa không bao giờ đổ trở lại lọ gốc (gây nhiễm bẩn/phản ứng), và tuyệt đối không ngửi trực tiếp miệng lọ hoá chất.',
              en: 'Never return leftover chemicals to stock bottles (contamination risk), and never sniff directly over a bottle mouth.'
            },
            options: [
              {
                text: { vi: 'Đổ hoá chất thừa lại lọ gốc và ngửi trực tiếp miệng lọ', en: 'Returning leftover chemical to stock and sniffing directly at the rim' },
                correct: true,
                feedback: { vi: 'Chuẩn! Cả hai thao tác đều vi phạm quy tắc an toàn: thừa phải xử lí theo giáo viên và không ngửi trực tiếp.', en: 'Spot on! Both break safety rules: follow teacher disposal rules and never sniff directly.' }
              },
              {
                text: { vi: 'Chỉ sai ở chỗ không dùng tay trần khuấy đều dung dịch trước khi đổ lại', en: 'Only wrong because he did not stir the liquid with bare fingers first' },
                feedback: { vi: 'Không bao giờ dùng tay chạm vào hoá chất hay đổ thừa lại lọ gốc.', en: 'Never touch chemicals with bare hands or return leftovers.' }
              },
              {
                text: { vi: 'Không sai gì vì đổ lại giúp tiết kiệm và NaOH hoàn toàn vô hại', en: 'No mistake, since pouring back saves reagent and NaOH is harmless' },
                feedback: { vi: 'NaOH có tính ăn mòn và việc đổ ngược lại làm hỏng cả lọ hoá chất gốc.', en: 'NaOH is corrosive, and pouring back contaminates the entire stock bottle.' }
              }
            ]
          },
          {
            id: 'c8ls-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Khi đun nóng chất lỏng trong ống nghiệm trên đèn cồn, điều gì dễ xảy ra nếu đặt ngay đáy ống sát bấc đèn và hướng miệng ống về phía bạn ngồi đối diện?',
              en: 'When heating liquid in a test tube over an alcohol burner, what risks happen if the bottom touches the wick and the mouth points at a classmate?'
            },
            explain: {
              vi: 'Đặt sát bấc đèn dễ làm nứt vỡ ống do nhiệt không đều (phải hơ đều rồi đun ở 2/3 ngọn lửa từ dưới lên); miệng ống hướng vào người rất nguy hiểm nếu hoá chất sôi bắn ra.',
              en: 'Touching the wick heats unevenly and risks cracking glass (heat gently, then at 2/3 up the flame), and aiming at someone risks scalding splashes.'
            },
            options: [
              {
                text: { vi: 'Chất lỏng sôi êm hơn và không bao giờ bắn ra ngoài miệng ống', en: 'The liquid boils more smoothly and can never splash out the rim' },
                feedback: { vi: 'Ngược lại, đun sai cách dễ làm dung dịch sôi bùng và bắn ra ngoài.', en: 'The opposite: poor heating causes sudden bumping and splashes.' }
              },
              {
                text: { vi: 'Ống dễ nứt vỡ và hoá chất sôi có thể bắn vào bạn đối diện', en: 'The tube may crack and boiling chemical could splash the classmate' },
                correct: true,
                feedback: { vi: 'Đúng! Phải kẹp ở 1/3 từ miệng, hướng miệng ra chỗ trống, hơ đều rồi đun ở 2/3 ngọn lửa.', en: 'Correct! Clamp 1/3 from the rim, point away from people, warm evenly, then heat at 2/3 flame height.' }
              },
              {
                text: { vi: 'Ngọn lửa đèn cồn tự tắt ngay lập tức trước khi ống kịp nóng lên', en: 'The alcohol flame goes out instantly before the tube gets warm' },
                feedback: { vi: 'Đáy ống vẫn nóng lên không đều và bám muội, dễ vỡ chứ lửa không tự tắt an toàn.', en: 'The tube heats unevenly and gets sooty rather than extinguishing safely.' }
              }
            ]
          },
          {
            id: 'c8ls-p4',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi dùng ống hút nhỏ giọt lấy vài giọt dung dịch từ lọ sang ống nghiệm, thao tác nào dưới đây đúng quy tắc?',
              en: 'When transferring a few drops of liquid with a dropper from a bottle to a test tube, which procedure is correct?'
            },
            explain: {
              vi: 'Bóp chặt quả bóp cao su trước khi nhúng vào lọ, thả chậm để hút lên, rồi bóp nhẹ nhỏ từng giọt mà không chạm đầu ống hút vào thành ống nghiệm (tuyệt đối không hút bằng miệng).',
              en: 'Squeeze the rubber bulb before dipping into the bottle, release slowly to draw liquid, and drip without touching the test-tube wall (never pipette by mouth).'
            },
            options: [
              {
                text: { vi: 'Tháo quả bóp cao su rồi dùng miệng hút nhẹ chất lỏng lên cho chính xác', en: 'Remove the rubber bulb and gently suck liquid upward by mouth' },
                feedback: { vi: 'Tuyệt đối cấm hút hoá chất bằng miệng vì nguy cơ nuốt phải chất độc, ăn mòn.', en: 'Mouth pipetting is strictly forbidden due to poisoning and burn risks.' }
              },
              {
                text: { vi: 'Bóp quả bóp trước khi nhúng, thả chậm hút lên, nhỏ không chạm thành ống', en: 'Squeeze before dipping, release slowly, and drip without touching tube walls' },
                correct: true,
                feedback: { vi: 'Chính xác! Cách này tránh tạo bọt khí trong lọ gốc và tránh làm bẩn đầu ống hút.', en: 'Right! This avoids bubbling into the stock bottle and keeps the dropper tip clean.' }
              },
              {
                text: { vi: 'Cắm đầu ống hút quệt sát vào thành ống nghiệm để chất lỏng chảy bám theo', en: 'Rub the dropper tip against the test-tube wall so drops slide down' },
                feedback: { vi: 'Chạm đầu ống hút vào thành ống nghiệm sẽ làm nhiễm bẩn hoá chất ở lọ gốc khi hút lần sau.', en: 'Touching the tube wall contaminates the dropper tip and stock bottle.' }
              }
            ]
          },
          {
            id: 'c8ls-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picCircuit,
              alt: {
                vi: 'Sơ đồ mạch điện DC 6 V gồm biến áp nguồn có chốt đỏ dương và đen âm, cầu chì, công tắc, ampe kế, điện trở bảo vệ và đèn LED',
                en: 'DC 6 V circuit diagram with red + and black – power supply, fuse, switch, ammeter, protective resistor, and LED'
              }
            },
            prompt: {
              vi: 'Quan sát sơ đồ mạch thí nghiệm DC 6 V: bộ phận nào bảo vệ đèn LED không bị hỏng do dòng quá lớn, và chốt màu đỏ trên biến áp nguồn là cực nào?',
              en: 'In the 6 V DC circuit diagram, which part protects the LED from excess current, and which pole is the red terminal on the power supply?'
            },
            explain: {
              vi: 'Để đèn LED không hỏng cần mắc nối tiếp điện trở bảo vệ (và mắc đúng cực + với +, – với –); trên biến áp nguồn DC, chốt màu đỏ là cực dương (+) và chốt màu đen là cực âm (–).',
              en: 'A series protective resistor prevents excess current from burning out the LED, and on a DC power supply red is positive (+) while black is negative (–).'
            },
            options: [
              {
                text: { vi: 'Điện trở bảo vệ nối tiếp LED; chốt màu đỏ là cực dương (+)', en: 'Series protective resistor; the red terminal is positive (+)' },
                correct: true,
                feedback: { vi: 'Đúng! Chốt đỏ là cực dương (+), chốt đen là cực âm (–), và điện trở nối tiếp giúp bảo vệ LED.', en: 'Correct! Red is positive (+), black is negative (–), and the series resistor protects the LED.' }
              },
              {
                text: { vi: 'Công tắc đóng mở mạch; chốt màu đỏ là cực âm (–) của biến áp', en: 'The circuit switch; the red terminal is the negative (–) pole' },
                feedback: { vi: 'Chốt màu đỏ luôn là cực dương (+), và công tắc chỉ đóng ngắt mạch chứ không hạn chế dòng cho LED.', en: 'Red is always positive (+), and a switch only opens/closes the circuit.' }
              },
              {
                text: { vi: 'Ampe kế đo cường độ; biến áp nguồn DC không phân biệt cực dương âm', en: 'The ammeter; a DC power supply has no positive or negative poles' },
                feedback: { vi: 'Nguồn một chiều (DC) phân cực rõ: đỏ (+) và đen (–); ampe kế dùng để đo dòng điện.', en: 'DC supplies have fixed polarity (red +, black –); ammeters measure current.' }
              }
            ]
          },
          {
            id: 'c8ls-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: {
              vi: 'Cần lắp bộ nguồn một chiều 6 V từ các pin 1,5 V giống nhau trong phòng thí nghiệm, em cần mấy viên pin và phải chỉnh joulemeter về nút nào trước khi đo lượt mới?',
              en: 'To build a 6 V DC source from identical 1.5 V cells, how many cells do you need, and which joulemeter button zeroes the display for a new run?'
            },
            explain: {
              vi: 'Mỗi pin cung cấp 1,5 V nên cần 6 : 1,5 = 4 viên pin; trên joulemeter, nút Reset cài đặt lại thiết bị để màn hình hiển thị số 0.',
              en: 'Each cell gives 1.5 V, so 6 : 1.5 = 4 cells; on a joulemeter, Reset clears the display back to 0.'
            },
            options: [
              {
                text: { vi: '2 viên pin 1,5 V và nhấn nút Start để đưa màn hình về 0', en: '2 cells of 1.5 V and press Start to zero the display' },
                feedback: { vi: '2 viên pin chỉ cho 3 V, và Start là nút khởi động thiết bị.', en: 'Two cells give only 3 V, and Start begins measurement.' }
              },
              {
                text: { vi: '4 viên pin 1,5 V và nhấn nút Reset', en: '4 cells of 1.5 V and press Reset' },
                correct: true,
                feedback: { vi: 'Chính xác! 4 × 1,5 V = 6 V, và nút Reset đưa màn hình joulemeter về 0.', en: 'Correct! 4 × 1.5 V = 6 V, and Reset zeroes the joulemeter display.' }
              },
              {
                text: { vi: '6 viên pin 1,5 V và tháo hết dây nối để màn hình tự tắt', en: '6 cells of 1.5 V and unplug every lead to clear the screen' },
                feedback: { vi: '6 viên pin 1,5 V cho 9 V (vượt 6 V), còn đưa về 0 dùng nút Reset.', en: 'Six 1.5 V cells give 9 V, and Reset zeroes the meter.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng quy tắc an toàn hoá chất và thiết bị điện vào tình huống thực tế ở phòng thí nghiệm.',
          en: 'Apply chemical and electrical safety rules to realistic school lab situations.'
        },
        questions: [
          {
            id: 'c8ls-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Trong giờ thực hành đo điện, tay bạn vừa rửa cốc còn ướt và bạn chuẩn bị đo hiệu điện thế nguồn 6 V bằng vôn kế có hai thang đo 3 V và 15 V. Cách làm nào an toàn nhất?',
              en: 'During an electricity lab, your hands are wet from rinsing a beaker and you need to measure a 6 V source with a voltmeter having 3 V and 15 V scales. What is safest?'
            },
            explain: {
              vi: 'Phải lau thật khô tay trước khi chạm thiết bị điện, và chọn thang đo 15 V (lớn hơn 6 V) để không làm hỏng vôn kế.',
              en: 'Dry your hands completely before touching electrical gear, and select the 15 V scale (above 6 V) so the voltmeter is not damaged.'
            },
            options: [
              {
                text: { vi: 'Cứ để tay ướt vì 6 V nhỏ, và chọn thang 3 V cho kim lệch nhiều dễ đọc', en: 'Keep hands wet since 6 V is low, and pick the 3 V scale for bigger deflection' },
                feedback: { vi: 'Không bao giờ thao tác điện khi tay ướt, và đo 6 V bằng thang 3 V sẽ làm hỏng vôn kế.', en: 'Never handle electrical gear with wet hands, and 6 V exceeds the 3 V scale.' }
              },
              {
                text: { vi: 'Lau thật khô tay và chọn thang đo 15 V lớn hơn 6 V', en: 'Dry hands thoroughly and choose the 15 V scale above 6 V' },
                correct: true,
                feedback: { vi: 'Chính xác! Tay khô đảm bảo an toàn điện và thang 15 V bảo vệ kim vôn kế khỏi quá tải.', en: 'Correct! Dry hands keep you safe and the 15 V scale prevents overloading the meter.' }
              },
              {
                text: { vi: 'Cắm thẳng dây vôn kế vào ổ điện lưới 220 V để kiểm tra trước', en: 'Plug the voltmeter leads directly into the 220 V wall outlet to test it' },
                feedback: { vi: 'Tuyệt đối cấm chạm hay cắm dụng cụ thí nghiệm vào ổ điện lưới 220 V!', en: 'Never plug school lab meters into a 220 V wall outlet!' }
              }
            ]
          },
          {
            id: 'c8ls-a2',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Cuối tiết thực hành hoá học, nhóm em thấy trên bàn có một lọ dung dịch bị bong mất nhãn và một cốc dung dịch NaOH còn thừa. Hãy nêu 2 việc cần làm đúng quy tắc an toàn.',
              en: 'At the end of chemistry lab, your group spots a bottle whose label peeled off and a beaker of leftover NaOH solution. State 2 safe actions to take.'
            },
            explain: {
              vi: 'Tuyệt đối không dùng hay ngửi thử lọ mất nhãn và không đổ NaOH thừa ngược lại lọ gốc; báo ngay giáo viên để kiểm tra và hướng dẫn xử lí đúng quy định.',
              en: 'Never use or sniff the unlabeled bottle and never pour leftover NaOH back into the stock bottle; notify the teacher for proper inspection and disposal.'
            },
            model: {
              vi: '1) Không sử dụng, không chạm tay hay ngửi thử lọ bị mất nhãn mà báo ngay cho giáo viên biết. 2) Không đổ dung dịch NaOH còn thừa trở lại lọ gốc mà thu gom, xử lí theo đúng hướng dẫn của giáo viên.',
              en: '1) Do not use, touch, or sniff the unlabeled bottle; report it to the teacher right away. 2) Do not pour leftover NaOH back into the stock bottle; dispose of it following the teacher’s instructions.'
            },
            points: [
              { vi: 'Không dùng, không ngửi thử lọ mất nhãn và báo ngay cho giáo viên.', en: 'Do not use or sniff the unlabeled bottle; notify the teacher immediately.' },
              { vi: 'Không đổ dung dịch NaOH thừa trở lại lọ gốc.', en: 'Do not pour leftover NaOH solution back into the stock bottle.' },
              { vi: 'Thu gom, xử lí hoá chất thừa và rửa sạch dụng cụ theo hướng dẫn của giáo viên.', en: 'Dispose of leftovers and clean glassware according to teacher instructions.' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8ls-r1',
            front: { vi: 'Nhãn chai hoá chất gồm những thông tin chính nào?', en: 'What key details appear on a chemical bottle label?' },
            back: { vi: 'Tên, công thức hoá học, nồng độ (nếu là dung dịch), khối lượng/thể tích, độ tinh khiết, kí hiệu cảnh báo và cách bảo quản.', en: 'Name, formula, concentration (for solutions), mass/volume, purity, hazard symbols, and storage conditions.' }
          },
          {
            id: 'c8ls-r2',
            front: { vi: 'Xử lí hoá chất còn thừa sau thí nghiệm thế nào?', en: 'How should you handle leftover chemicals after a lab?' },
            back: { vi: 'Không đổ trở lại bình chứa gốc; xử lí theo đúng hướng dẫn của giáo viên.', en: 'Never pour them back into stock bottles; dispose of them as the teacher directs.' }
          },
          {
            id: 'c8ls-r3',
            front: { vi: 'Khi đun ống nghiệm trên đèn cồn cần nhớ 3 điểm nào?', en: 'What 3 rules apply when heating a test tube over a burner?' },
            back: { vi: 'Kẹp ở 1/3 từ miệng ống, hướng miệng về phía không có người, hơ đều rồi đun ở 2/3 ngọn lửa từ dưới lên.', en: 'Clamp 1/3 from the rim, point away from people, warm evenly, then heat at 2/3 flame height.' }
          },
          {
            id: 'c8ls-r4',
            front: { vi: 'Chốt đỏ và chốt đen ở đầu ra DC của biến áp nguồn là cực nào?', en: 'Which poles are the red and black DC terminals on a power supply?' },
            back: { vi: 'Chốt màu đỏ là cực dương (+), chốt màu đen là cực âm (–); điện áp đầu ra DC nhỏ an toàn (3–24 V).', en: 'Red is positive (+) and black is negative (–), supplying safe low-voltage DC (3–24 V).' }
          },
          {
            id: 'c8ls-r5',
            front: { vi: 'Làm sao tránh làm hỏng ampe kế, vôn kế và đèn LED?', en: 'How do you protect ammeters, voltmeters, and LEDs?' },
            back: { vi: 'Chọn thang đo lớn hơn giá trị ước lượng cho ampe kế/vôn kế; mắc LED đúng cực (+) (–) và nối tiếp điện trở bảo vệ.', en: 'Pick a meter scale above the estimated value; wire LEDs with matching polarity and a series protective resistor.' }
          },
          {
            id: 'c8ls-r6',
            front: { vi: 'Joulemeter đo những đại lượng nào và có các nút gì?', en: 'What does a joulemeter measure and what are its buttons?' },
            back: { vi: 'Đo dòng điện, điện áp, công suất và năng lượng điện; gồm nút Start, nút cài đặt đại lượng và nút Reset về 0.', en: 'Measures current, voltage, power, and electrical energy; buttons are Start, mode/setting, and Reset to 0.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
