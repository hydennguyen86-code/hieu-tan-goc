/* p9-power-bank — Sạc dự phòng có được mang lên máy bay?
 * Liên môn: KHTN 9 (Bài 13: Năng lượng của dòng điện và công suất điện, KNTT tr. 64–66)
 *         × Toán 9 (Bài 6: Bất phương trình bậc nhất một ẩn, KNTT).
 * Quy chuẩn: IATA DGR 2026 (ấn bản 67) & Chỉ thị 3557/CT-CHK (Cục Hàng không VN, ban hành 24/06/2026, hiệu lực 01/07/2026).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* Hook: hai cục sạc cùng ghi 16 000 mAh nhưng khác hiệu điện thế lõi (3,7 V và 7,4 V) */
  function figHook() {
    var s = [
      T(180, 24, 'Cùng ghi 16 000 mAh, khác lõi V', 'Same 16,000 mAh, different cell V', { size: 16, weight: 800, fill: INK }),
      '<rect x="16" y="54" width="154" height="168" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>',
      T(93, 76, 'Cục A (điện thoại)', 'Pack A (phone)', { size: 15, weight: 700, fill: BLUE }),
      T(93, 114, '16 000 mAh', '16,000 mAh', { size: 16, weight: 800, fill: INK }),
      T(93, 152, 'U = 3,7 V', 'U = 3.7 V', { size: 16, weight: 800, fill: BLUE }),
      T(93, 190, 'Năng lượng: ? Wh', 'Energy: ? Wh', { size: 15, weight: 700, fill: SLATE }),

      '<rect x="190" y="54" width="154" height="168" rx="12" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>',
      T(267, 76, 'Cục B (máy quay)', 'Pack B (camera)', { size: 15, weight: 700, fill: AMBER }),
      T(267, 114, '16 000 mAh', '16,000 mAh', { size: 16, weight: 800, fill: INK }),
      T(267, 152, 'U = 7,4 V', 'U = 7.4 V', { size: 16, weight: 800, fill: AMBER }),
      T(267, 190, 'Năng lượng: ? Wh', 'Energy: ? Wh', { size: 15, weight: 700, fill: SLATE })
    ];
    return svgWrap(360, 236, s.join(''));
  }

  /* Why 1: Công thức đổi mAh sang Wh */
  function figFormula() {
    var s = [
      T(180, 24, 'Đổi dung lượng sang năng lượng', 'Convert capacity to energy', { size: 16, weight: 800, fill: INK }),
      '<rect x="18" y="56" width="324" height="68" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>',
      '<text x="180" y="96" text-anchor="middle" font-size="19" font-weight="800" fill="' + BLUE + '">W (Wh) = U (V) · Q (mAh) / 1 000</text>',
      '<rect x="18" y="136" width="324" height="62" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>',
      T(180, 160, 'Từ W = U · I · t (KHTN 9 Bài 13)', 'From W = U · I · t (Sci 9 L13)', { size: 15, weight: 700, fill: GREEN })
    ];
    return svgWrap(360, 212, s.join(''));
  }

  /* Why 2: Thước 3 miền bất phương trình 0–200 Wh (vẽ đúng tỉ lệ tuyến tính) */
  function figThresholds() {
    /* x(w) = 24 + (w / 200) * 312 => x(0)=24, x(100)=180, x(160)=273.6, x(200)=336 */
    var s = [
      T(180, 24, 'Ba miền bất phương trình (Wh)', 'Three inequality zones (Wh)', { size: 16, weight: 800, fill: INK }),
      '<rect x="24" y="68" width="156" height="44" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2" data-zone="ok" data-max="100"/>',
      '<rect x="180" y="68" width="93.6" height="44" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2" data-zone="approve" data-max="160"/>',
      '<rect x="273.6" y="68" width="62.4" height="44" fill="#fee2e2" stroke="' + RED + '" stroke-width="2" data-zone="ban" data-max="200"/>',
      '<text x="102" y="96" text-anchor="middle" font-size="16" font-weight="800" fill="' + GREEN + '">≤ 100 Wh</text>',
      '<text x="226.8" y="96" text-anchor="middle" font-size="15" font-weight="800" fill="' + AMBER + '">100–160</text>',
      '<text x="304.8" y="96" text-anchor="middle" font-size="15" font-weight="800" fill="' + RED + '">&gt; 160</text>',
      '<text x="24" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="' + SLATE + '">0</text>',
      '<text x="180" y="134" text-anchor="middle" font-size="16" font-weight="800" fill="' + GREEN + '">100</text>',
      '<text x="273.6" y="134" text-anchor="middle" font-size="16" font-weight="800" fill="' + AMBER + '">160</text>',
      '<text x="336" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="' + RED + '">200</text>',
      T(180, 164, 'Xách tay | Xin hãng (tối đa 2) | Cấm', 'Carry-on | Airline OK (max 2) | Ban', { size: 15, weight: 700, fill: INK })
    ];
    return svgWrap(360, 206, s.join(''));
  }

  /* Why 3: Quy định 3557/CT-CHK & giới hạn thông tin trên nhãn */
  function figRule3557() {
    var s = [
      T(180, 24, 'Chỉ thị 3557/CT-CHK (từ 01/07/2026)', 'Directive 3557/CT-CHK (01/07/2026)', { size: 15, weight: 800, fill: RED }),
      '<rect x="16" y="54" width="156" height="136" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>',
      T(94, 82, 'Hành lý xách tay', 'Carry-on only', { size: 15, weight: 700, fill: GREEN }),
      T(94, 126, 'Tối đa 2 cục mỗi người.', 'Max 2 packs per person.', { size: 15, weight: 700, fill: INK }),
      T(94, 166, 'Bọc riêng từng cục.', 'Pack each unit separately.', { size: 15, weight: 700, fill: AMBER }),

      '<rect x="188" y="54" width="156" height="136" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>',
      T(266, 82, 'Nhãn phải rõ số', 'Label must be clear', { size: 15, weight: 700, fill: RED }),
      T(266, 126, 'Ghi Wh hoặc V & mAh', 'Shows Wh or V & mAh', { size: 15, weight: 700, fill: INK }),
      T(266, 166, 'Cấm ký gửi khoang hàng', 'No checked baggage', { size: 15, weight: 700, fill: RED })
    ];
    return svgWrap(360, 206, s.join(''));
  }

  /* Connect figure: ghép KHTN 9 (W = U·I·t) + Toán 9 (ax ≤ b) */
  function figConnect() {
    var s = [
      T(180, 24, 'Ghép Vật lí 9 và Toán 9', 'Combine Physics 9 and Maths 9', { size: 16, weight: 800, fill: INK }),
      '<rect x="14" y="54" width="146" height="122" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>',
      T(87, 82, 'KHTN 9 (Bài 13)', 'Science 9 (L13)', { size: 15, weight: 700, fill: BLUE }),
      '<text x="87" y="132" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">W = U · Q / 1000</text>',

      '<text x="180" y="122" text-anchor="middle" font-size="22" font-weight="800" fill="' + AMBER + '">+</text>',

      '<rect x="200" y="54" width="146" height="122" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(273, 82, 'Toán 9 (Bài 6)', 'Maths 9 (L6)', { size: 15, weight: 700, fill: GREEN }),
      '<text x="273" y="132" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">W ≤ 100 Wh</text>'
    ];
    return svgWrap(360, 194, s.join(''));
  }

  function figSummaryMap() {
    var s = [
      T(180, 24, 'Quy trình kiểm tra sạc dự phòng', 'Power bank flight check', { size: 16, weight: 800, fill: INK }),
      '<rect x="16" y="54" width="328" height="46" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      T(180, 72, '1. Tính W (Wh) = U (V) · Q (mAh) / 1 000', '1. Compute W (Wh) = U (V) · Q (mAh) / 1,000', { size: 15, weight: 700, fill: BLUE }),
      '<rect x="16" y="110" width="328" height="46" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>',
      T(180, 128, '2. So ngưỡng: ≤ 100 | 100–160 | > 160 Wh', '2. Compare: ≤ 100 | 100–160 | > 160 Wh', { size: 15, weight: 700, fill: GREEN }),
      '<rect x="16" y="166" width="328" height="46" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>',
      T(180, 184, '3. Đối chiếu quy định Việt Nam và hãng bay.', '3. Check Vietnam and airline rules.', { size: 15, weight: 700, fill: AMBER })
    ];
    return svgWrap(360, 226, s.join(''));
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="10" y="10" width="300" height="100" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 52, vi, en, { size: 16, weight: 700, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'p9-power-bank',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao hai cục sạc cùng ghi 16 000 mAh lại có thể một cục qua cửa an ninh sân bay, còn cục kia bị yêu cầu xin phép?',
      'Why can two 16,000 mAh power banks face completely different rules at airport security?'
    ),
    terms: [
      { vi: 'oát-giờ (Wh)', en: 'watt-hour (Wh)', note: q('đơn vị đo năng lượng điện: 1 Wh = 1 W · 1 h = 3 600 J', 'unit of electrical energy: 1 Wh = 1 W · 1 h = 3,600 J') },
      { vi: 'miliampe-giờ (mAh)', en: 'milliamp-hour (mAh)', note: q('điện lượng danh định của pin; cần nhân hiệu điện thế U mới ra năng lượng Wh', 'nominal battery charge capacity; must multiply by voltage U to get Wh') },
      { vi: 'hiệu điện thế lõi pin (U)', en: 'nominal cell voltage (U)', note: q('thường là 3,7 V với pin lithium-ion 1 ngăn, hoặc 7,4 V với 2 ngăn nối tiếp', 'typically 3.7 V for single-cell Li-ion or 7.4 V for 2 cells in series') },
      { vi: 'bất phương trình bậc nhất', en: 'linear inequality', note: q('dạng a·Q ≤ b giúp tìm dung lượng tối đa thoả ngưỡng năng lượng cho phép', 'form a·Q ≤ b used to find the maximum allowed capacity') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Quy định pin dự phòng lên máy bay và cách đổi ra Wh', 'Power-bank flight rules and converting to Wh'), url: 'https://www.youtube.com/watch?v=r5Ag6Law8BA' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Wh và mAh là gì? Cách đổi mAh sang Wh', 'What are Wh and mAh? Converting mAh to Wh'), url: 'https://www.youtube.com/watch?v=PYgj1eNEAn4' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Sạc 20 000 mAh bằng bao nhiêu Wh, có được mang lên máy bay?', 'How many Wh is a 20,000 mAh pack, and can it fly?'), url: 'https://www.youtube.com/watch?v=eolTDJ4K3qA' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Đổi mAh sang Wh cho pin lithium (tiếng Anh)', 'Converting mAh to Wh for lithium batteries (English)'), url: search('convert mAh to Wh lithium battery airplane limit 100Wh') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Quy định mang sạc dự phòng lên máy bay (tiếng Anh)', 'Power bank airline safety rules 100 Wh (English)'), url: search('IATA power bank 100Wh carry on rule explained') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Ở cửa soi chiếu sân bay có hai cục sạc dự phòng cùng ghi 16 000 mAh: cục A dùng lõi 3,7 V, cục B dùng lõi 7,4 V. Quy định hàng không đặt ngưỡng xách tay trực tiếp là 100 Wh.',
          'At airport security, two power banks both read 16,000 mAh: Pack A has a 3.7 V cell, Pack B has a 7.4 V pack. Airline rules set a 100 Wh direct carry-on threshold.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Hai cục sạc dự phòng cùng ghi 16 000 mAh: cục A lõi 3,7 V và cục B lõi 7,4 V.', 'Two 16,000 mAh power banks: Pack A at 3.7 V and Pack B at 7.4 V.')
        },
        prompt: q('Có thể kết luận cả hai cục cùng ghi 16 000 mAh đều được mang xách tay không cần hỏi hãng bay không?', 'Can we conclude both 16,000 mAh packs qualify for carry-on without airline approval?'),
        options: [
          { text: q('Có, vì cả hai đều ghi 16 000 mAh nên cùng năng lượng và nhỏ hơn mức giới hạn.', 'Yes, both say 16,000 mAh so they hold the same energy under the limit.') },
          { text: q('Không, vì ngưỡng tính theo Wh phụ thuộc cả dung lượng mAh lẫn hiệu điện thế U.', 'No, the limit uses Wh, which depends on both mAh and cell voltage U.') },
          { text: q('Không, vì mọi cục sạc từ 16 000 mAh trở lên đều bị cấm hoàn toàn trên máy bay.', 'No, every power bank rated 16,000 mAh or above is banned on flights.') }
        ],
        answer: 1,
        reveal: q(
          'Đúng! Quy định tính theo oát-giờ (Wh) chứ không theo mAh. Cục A có W = 3,7 · 16 = 59,2 Wh (≤ 100 Wh), còn cục B có W = 7,4 · 16 = 118,4 Wh (> 100 Wh, phải xin hãng bay chấp thuận).',
          'Right! Airline rules use watt-hours (Wh), not mAh. Pack A has 3.7 × 16 = 59.2 Wh (≤ 100 Wh), while Pack B has 7.4 × 16 = 118.4 Wh (> 100 Wh, requiring airline approval).'
        )
      },
      explore: {
        intro: q(
          'Dự đoán trước vùng năng lượng của cục sạc 30 000 mAh (3,7 V) và ngưỡng mAh tối đa cho lõi 3,7 V để mở thước kiểm tra Wh tương tác.',
          'First predict the zone for a 30,000 mAh (3.7 V) pack and the max mAh for a 3.7 V cell to unlock the interactive Wh threshold gauge.'
        ),
        widget: 'p9-power-bank/power-bank-check',
        tasks: [
          { id: 'predict-label', auto: true, text: q('Dự đoán cục sạc 30 000 mAh (lõi 3,7 V) rơi vào vùng nào (≤ 100 Wh, 100–160 Wh hay > 160 Wh).', 'Predict which zone a 30,000 mAh (3.7 V) pack falls into (≤ 100, 100–160, or > 160 Wh).') },
          { id: 'predict-max-mah', auto: true, text: q('Dự đoán mức nghìn mAh nguyên lớn nhất cho lõi 3,7 V vẫn thoả W ≤ 100 Wh.', 'Predict the highest whole thousand-mAh rating for a 3.7 V cell keeping W ≤ 100 Wh.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ công thức năng lượng điện đến bất phương trình an ninh sân bay', 'From electrical energy to airport security inequalities'),
            items: [
              {
                svg: figFormula(),
                alt: q('Công thức W (Wh) = U (V) nhân Q (mAh) chia 1 000, suy từ W = U I t.', 'Formula W (Wh) = U (V) times Q (mAh) divided by 1,000, derived from W = U I t.'),
                text: q('Từ W = UIt (KHTN 9 Bài 13), đổi 1 Ah = 1 000 mAh được W = U·Q/1000 (Wh).', 'From W = UIt (Sci 9 L13), 1 Ah = 1,000 mAh gives W = U·Q/1000 (Wh).')
              },
              {
                svg: figThresholds(),
                alt: q('Thước 3 miền năng lượng: 0 đến 100 Wh xách tay, 100 đến 160 Wh xin hãng, trên 160 Wh cấm.', 'Three energy zones: 0 to 100 Wh carry-on, 100 to 160 Wh airline approval, over 160 Wh banned.'),
                text: q('IATA DGR 2026 (ấn bản 67): ≤100 Wh xách tay; 100–160 Wh xin hãng (tối đa 2); >160 Wh cấm.', 'IATA DGR 2026 (67th ed.): ≤100 Wh carry-on; 100–160 Wh airline OK (max 2); >160 Wh banned.')
              },
              {
                svg: figRule3557(),
                alt: q('Chỉ thị 3557/CT-CHK hiệu lực 01/07/2026: hành lý xách tay, tối đa 2 cục mỗi người, bọc riêng từng cục, nhãn rõ.', 'Directive 3557/CT-CHK effective 01/07/2026: carry-on only, max 2 packs per person, pack separately, clear label.'),
                text: q('Chỉ thị 3557/CT-CHK (từ 01/07/2026) siết thêm cách mang và dùng sạc trên tàu bay.', 'Directive 3557/CT-CHK (from 01/07/2026) tightens how power banks are carried and used on board.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Hãng bay có thể đặt mức chặt hơn IATA; xem quy định của hãng trước ngày bay.',
              'Airlines may be stricter than IATA; check your airline\'s rules before flying.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Tuyệt đối không để sạc dự phòng trong hành lý ký gửi, không mang cục pin phồng rộp hoặc nứt vỏ, và bọc riêng để tránh đoản mạch các cực kim loại.',
              'Never place power banks in checked luggage, never carry swollen or damaged batteries, and store each pack separately to prevent short circuits.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p9pb-w1',
              type: 'mcq',
              prompt: q('Vì sao quy định hàng không đặt giới hạn theo Wh thay vì đặt chung một mức mAh cho mọi loại pin?', 'Why do aviation rules set limits in Wh instead of a single mAh cap for all batteries?'),
              options: [
                { text: q('Vì nhiệt lượng cháy nổ phụ thuộc tổng năng lượng W, còn mAh chưa nhân với hiệu điện thế U.', 'Because thermal hazard depends on total energy W, while mAh omits cell voltage U.'), correct: true, feedback: q('Chính xác! Cùng số mAh nhưng U gấp đôi sẽ chứa năng lượng gấp đôi.', 'Correct! At the same mAh, double the voltage means double the energy.') },
                { text: q('Vì đơn vị mAh chỉ dùng cho pin máy ảnh còn Wh chỉ dùng riêng cho pin điện thoại.', 'Because mAh is only for camera batteries while Wh is only for phone batteries.'), feedback: q('Cả hai đều có thể ghi mAh và Wh; Wh phản ánh đúng năng lượng tích trữ hơn.', 'Both types can list mAh and Wh; Wh accurately reflects stored energy.') },
                { text: q('Vì 1 Wh luôn nhỏ hơn 1 mAh nên viết bằng Wh giúp con số trên nhãn trông gọn hơn.', 'Because 1 Wh is always smaller than 1 mAh, making label numbers shorter to print.'), feedback: q('Wh và mAh đo hai đại lượng khác nhau (năng lượng và điện lượng), không so lớn bé trực tiếp.', 'Wh and mAh measure different quantities (energy vs charge), not the same unit.') },
                { text: q('Vì số mAh trên vỏ đo ở cổng ra 5 V nên không dùng được.', 'Because the printed mAh is measured at the 5 V output, so it is unusable.'), feedback: q('mAh ghi theo lõi pin; cần nhân với U của lõi để ra Wh.', 'mAh is rated at the cell; multiply by the cell voltage to get Wh.') }
              ],
              explain: q('Tổng năng lượng tích trữ quyết định mức độ rủi ro khi sự cố nhiệt là W = U · I · t (Wh), không phải riêng điện lượng mAh.', 'Total stored energy W = U · I · t (Wh) governs thermal risk, not mAh alone.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ 3 bước kiểm tra sạc dự phòng: tính Wh, so ngưỡng 100 và 160 Wh, tuân thủ quy định xách tay.', '3-step power bank check: calculate Wh, compare against 100 and 160 Wh, follow carry-on rules.')
        },
        keyPoints: [
          {
            svg: figKpCard('#eff6ff', BLUE, 'W = U · Q / 1 000', 'W = U · Q / 1,000'),
            alt: q('Công thức đổi mAh sang Wh.', 'Formula converting mAh to Wh.'),
            text: q('Đổi sang Wh: W = U·Q/1000.', 'Convert to Wh: W = U·Q/1000.')
          },
          {
            svg: figKpCard('#f0fdf4', GREEN, '≤ 100 | 100–160 | > 160', '≤ 100 | 100–160 | > 160'),
            alt: q('Ba vùng bất phương trình năng lượng.', 'Three energy inequality zones.'),
            text: q('≤100 Wh xách tay; 100–160 Wh xin hãng; >160 Wh cấm.', '≤100 Wh carry-on; 100–160 Wh approval; >160 Wh banned.')
          },
          {
            svg: figKpCard('#fef3c7', AMBER, 'Chỉ thị 3557/CT-CHK', 'Directive 3557/CT-CHK'),
            alt: q('Chỉ thị 3557/CT-CHK hiệu lực 01/07/2026.', 'Directive 3557/CT-CHK effective 01/07/2026.'),
            text: q('Chỉ thị 3557/CT-CHK (01/07/2026): xách tay tối đa 2 cục.', 'Directive 3557/CT-CHK (01/07/2026): carry-on max 2 packs.')
          }
        ],
        links: [
          {
            lesson: 'p9-electric-power',
            note: q('Ôn lại công thức năng lượng dòng điện W = U · I · t và công suất điện ở KHTN 9 Bài 13.', 'Review electrical energy W = U · I · t and electric power in Science 9 Lesson 13.')
          },
          {
            lesson: 'm9-inequalities',
            note: q('Ôn lại cách lập và giải bất phương trình bậc nhất một ẩn a·x ≤ b ở Toán 9.', 'Review setting up and solving linear inequalities a·x ≤ b in Maths 9.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p9pb-p1',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Một cục sạc dự phòng có dung lượng 15 000 mAh và hiệu điện thế lõi 3,7 V. Năng lượng của cục sạc này bằng bao nhiêu Wh?',
              'A power bank is rated 15,000 mAh with a 3.7 V nominal cell. What is its energy in Wh?'
            ),
            answer: 55.5,
            tolerance: 0.1,
            unit: q('Wh', 'Wh'),
            wrongFeedback: q('Dùng công thức W = U · Q / 1 000 = 3,7 · 15 000 / 1 000 = 55,5 Wh.', 'Use W = U · Q / 1,000 = 3.7 × 15,000 / 1,000 = 55.5 Wh.'),
            explain: q('W = 3,7 · 15 000 / 1 000 = 3,7 · 15 = 55,5 Wh (nhỏ hơn 100 Wh nên đủ điều kiện mang xách tay).', 'W = 3.7 × 15,000 / 1,000 = 55.5 Wh (under 100 Wh, allowed in carry-on).')
          },
          {
            id: 'p9pb-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Một bộ pin LiFePO4 có hiệu điện thế lõi 3,2 V muốn thoả ngưỡng xách tay không cần xin phép (W ≤ 100 Wh). Dung lượng tối đa của pin bằng bao nhiêu mAh?',
              'A LiFePO4 battery pack with a 3.2 V nominal cell must stay within the 100 Wh carry-on limit (W ≤ 100 Wh). What is its maximum capacity in mAh?'
            ),
            answer: 31250,
            unit: q('mAh', 'mAh'),
            wrongFeedback: q('Giải bất phương trình 3,2 · Q / 1 000 ≤ 100 ⇒ 0,0032 · Q ≤ 100 ⇒ Q ≤ 31 250 mAh.', 'Solve 3.2 · Q / 1,000 ≤ 100 ⇒ 0.0032 · Q ≤ 100 ⇒ Q ≤ 31,250 mAh.'),
            explain: q('Từ 3,2 · Q / 1 000 ≤ 100 suy ra Q ≤ 100 · 1 000 / 3,2 = 31 250 mAh.', 'From 3.2 · Q / 1,000 ≤ 100 we get Q ≤ 100,000 / 3.2 = 31,250 mAh.')
          },
          {
            id: 'p9pb-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Nam có cục sạc cũ bị trầy mất dòng Wh và điện áp V, trên vỏ chỉ còn thấy số 10 000 mAh nên khẳng định: "Chắc chắn qua cửa an ninh sân bay!". Lỗi lập luận của Nam là gì?',
              'Nam’s old power bank has both Wh and V scratched off, showing only 10,000 mAh. He claims: "It will definitely pass airport security!" What is his mistake?'
            ),
            options: [
              { text: q('Nhãn thiếu Wh và U nên không đủ dữ kiện xác minh năng lượng, có thể bị từ chối.', 'Missing Wh and U leaves no way to verify energy, so security may refuse it.'), correct: true, feedback: q('Đúng! Nhãn chỉ cho biết phần còn đọc được; thiếu U và Wh thì không chứng minh được W ≤ 100 Wh.', 'Right! A label only shows what is legible; without U or Wh you cannot verify W ≤ 100 Wh.') },
              { text: q('Mọi cục sạc ghi 10 000 mAh đều vượt ngưỡng 100 Wh nên luôn bị tịch thu.', 'Every 10,000 mAh power bank exceeds 100 Wh and is always confiscated.'), feedback: q('Nếu lõi 3,7 V thì 10 000 mAh chỉ là 37 Wh; vấn đề là nhãn bị mờ nên không xác định được U.', 'At 3.7 V, 10,000 mAh is only 37 Wh; the issue is the missing voltage/Wh marking.') },
              { text: q('Sạc dự phòng bị trầy vỏ phải chuyển xuống hành lý ký gửi mới được mang đi.', 'Any scratched power bank must be placed in checked baggage instead of carry-on.'), feedback: q('Sạc dự phòng tuyệt đối cấm để trong hành lý ký gửi dù vỏ mới hay cũ.', 'Power banks are strictly forbidden in checked baggage regardless of condition.') },
              { text: q('Chỉ cần nói miệng với nhân viên an ninh là pin 3,7 V thì chắc chắn được qua.', 'Simply telling security staff that it is a 3.7 V pack guarantees clearance.'), feedback: q('Quy định yêu cầu thông số hiển thị rõ ràng trên thiết bị, không dựa vào lời nói miệng.', 'Rules require clearly marked ratings on the battery, not verbal estimates.') }
            ],
            explain: q('Nhãn thiếu cả Wh lẫn U không đủ căn cứ tính năng lượng; an ninh sân bay có quyền từ chối thiết bị không rõ thông số.', 'Without Wh or U printed on the pack, energy cannot be verified and security can deny boarding.')
          },
          {
            id: 'p9pb-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Sơ đồ ghép công thức W = U Q / 1 000 của KHTN 9 và bất phương trình W <= 100 Wh của Toán 9.', 'Diagram combining Science 9 W = U Q / 1,000 with Maths 9 inequality W <= 100 Wh.')
            },
            prompt: q(
              'Ghép công thức KHTN 9 và bất phương trình Toán 9: với pin máy quay có lõi U = 7,4 V và dung lượng Q (mAh), bất phương trình nào diễn tả đúng điều kiện mang xách tay không cần xin phép hãng bay?',
              'Combining Science 9 and Maths 9: for a 7.4 V camera battery of capacity Q (mAh), which inequality states the carry-on rule without airline approval?'
            ),
            options: [
              { text: q('0,0074 · Q ≤ 100', '0.0074 · Q ≤ 100'), correct: true, feedback: q('Chuẩn xác! W = 7,4 · Q / 1 000 = 0,0074 · Q, đặt W ≤ 100 cho ngay 0,0074 · Q ≤ 100.', 'Spot on! W = 7.4 · Q / 1,000 = 0.0074 · Q, so W ≤ 100 gives 0.0074 · Q ≤ 100.') },
              { text: q('7,4 · Q ≤ 100', '7.4 · Q ≤ 100'), feedback: q('Bạn quên chia 1 000 để đổi từ mAh sang Ah.', 'You forgot to divide by 1,000 to convert mAh to Ah.') },
              { text: q('Q / 7,4 ≤ 100', 'Q / 7.4 ≤ 100'), feedback: q('Phải nhân U với Q (W = U · I · t), không phải chia Q cho U.', 'Multiply U by Q (W = U · I · t), do not divide Q by U.') },
              { text: q('0,0074 · Q > 160', '0.0074 · Q > 160'), feedback: q('Bất phương trình này mô tả miền bị cấm hoàn toàn, không phải miền xách tay.', 'That inequality describes the banned zone, not carry-on.') }
            ],
            explain: q('Đổi Q (mAh) sang Ah bằng Q/1 000 nên W = 7,4 · Q / 1 000 = 0,0074 · Q ≤ 100.', 'Converting Q (mAh) to Ah gives W = 7.4 · Q / 1,000 = 0.0074 · Q ≤ 100.')
          },
          {
            id: 'p9pb-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Cùng dung lượng 25 000 mAh, nếu đổi từ pin lõi 3,7 V sang pin lõi 7,4 V thì trạng thái mang lên máy bay thay đổi thế nào?',
              'At the same 25,000 mAh rating, how does flight eligibility change if cell voltage switches from 3.7 V to 7.4 V?'
            ),
            options: [
              { text: q('Từ được xách tay (92,5 Wh) chuyển sang bị cấm hoàn toàn (185 Wh)', 'Switches from carry-on allowed (92.5 Wh) to completely banned (185 Wh)'), correct: true, feedback: q('Đúng! 3,7 · 25 = 92,5 Wh ≤ 100, còn 7,4 · 25 = 185 Wh > 160 nên bị cấm.', 'Right! 3.7 × 25 = 92.5 Wh ≤ 100, while 7.4 × 25 = 185 Wh > 160 is banned.') },
              { text: q('Cả hai đều được mang xách tay vì 25 000 mAh nằm dưới ngưỡng an toàn', 'Both stay allowed in carry-on because 25,000 mAh is below the limit'), feedback: q('Khi U gấp đôi lên 7,4 V, năng lượng tăng lên 185 Wh, vượt cả trần 160 Wh.', 'Doubling U to 7.4 V raises energy to 185 Wh, above the 160 Wh ban limit.') },
              { text: q('Từ được xách tay (92,5 Wh) chuyển sang vùng xin phép hãng (140 Wh)', 'Switches from carry-on (92.5 Wh) to the airline-approval zone (140 Wh)'), feedback: q('Kiểm tra phép nhân: 7,4 · 25 = 185 Wh, đã vượt mốc 160 Wh chứ không phải 140 Wh.', 'Recheck: 7.4 × 25 = 185 Wh, which exceeds 160 Wh, not 140 Wh.') },
              { text: q('Năng lượng giảm một nửa vì hiệu điện thế tăng thì dòng điện giảm', 'Energy drops by half because higher voltage reduces current'), feedback: q('Với cùng Q = 25 Ah, W = U · Q tăng tỉ lệ thuận với U.', 'At fixed Q = 25 Ah, W = U · Q scales directly with U.') }
            ],
            explain: q('Với 25 000 mAh: ở 3,7 V có 92,5 Wh (≤ 100, xách tay); ở 7,4 V có 185 Wh (> 160, cấm mang).', 'At 25,000 mAh: 3.7 V gives 92.5 Wh (carry-on); 7.4 V gives 185 Wh (> 160 Wh, banned).')
          },
          {
            id: 'p9pb-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Vì sao các quy định hàng không đều cấm để sạc dự phòng trong hành lý ký gửi và yêu cầu để ở hành lý xách tay dễ quan sát?',
              'Why do aviation rules ban power banks from checked baggage and require keeping them visible in carry-on?'
            ),
            options: [
              { text: q('Để tiếp viên phát hiện và dập sự cố quá nhiệt kịp thời trong khoang khách', 'So crew can spot and handle overheating incidents quickly in the cabin'), correct: true, feedback: q('Đúng! Pin lithium có thể quá nhiệt do đoản mạch; xử lí sớm trong khoang khách an toàn hơn nhiều.', 'Right! Lithium cells can overheat from shorts; rapid cabin response is far safer.') },
              { text: q('Vì khoang hàng rất lạnh làm pin hết điện trước khi hạ cánh', 'Because the cold cargo hold drains the battery before landing'), feedback: q('Nhiệt độ không phải lí do; rủi ro là cháy ở nơi không ai tiếp cận được.', 'Cold is not the reason; the risk is a fire nobody can reach.') },
              { text: q('Vì hành khách cần lấy sạc dự phòng ra để cắm sạc điện thoại suốt chuyến bay', 'Because passengers need to plug in and charge phones throughout the flight'), feedback: q('Phương án này không giải thích vì sao cấm ký gửi.', 'This does not explain the checked-baggage ban.') },
              { text: q('Vì máy soi hành lý ký gửi không thể nhìn thấy vật liệu kim loại bên trong pin', 'Because checked-baggage X-ray machines cannot detect metal inside batteries'), feedback: q('Máy soi thấy pin rất rõ; lí do nằm ở khả năng phát hiện và chữa cháy kịp thời.', 'Scanners see batteries clearly; the reason is early detection and fire response.') }
            ],
            explain: q('Khi pin lithium gặp sự cố nhiệt trong khoang khách, phi hành đoàn có thể phát hiện khói và xử lí ngay bằng bình chữa cháy.', 'If a lithium battery overheats in the cabin, flight crew can detect and extinguish it immediately.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng công thức Wh, bất phương trình và Chỉ thị 3557/CT-CHK (hiệu lực 01/07/2026) vào chuẩn bị hành lý bay.', 'Apply Wh formulas, inequalities, and Directive 3557/CT-CHK (effective 01/07/2026) to flight packing.'),
        questions: [
          {
            id: 'p9pb-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Theo Chỉ thị 3557/CT-CHK của Cục Hàng không Việt Nam (áp dụng từ 01/07/2026), hành khách mang 1 cục sạc 10 000 mAh — 3,7 V (37 Wh) trên chuyến bay nội địa phải thực hiện đúng điều nào?',
              'Under Vietnam CAAV Directive 3557/CT-CHK (effective 01/07/2026), what must a passenger carrying one 10,000 mAh — 3.7 V (37 Wh) pack on a domestic flight do?'
            ),
            options: [
              { text: q('Mang xách tay, đặt nơi dễ quan sát và không dùng sạc thiết bị suốt chuyến bay', 'Keep in carry-on, place visibly, and do not charge devices during the flight'), correct: true, feedback: q('Chính xác! Đó là các yêu cầu bắt buộc từ 01/07/2026 theo Chỉ thị 3557/CT-CHK.', 'Correct! Those are the mandatory rules from 01/07/2026 under Directive 3557/CT-CHK.') },
              { text: q('Gửi trong vali ký gửi vì 37 Wh nhỏ hơn rất nhiều so với ngưỡng 100 Wh', 'Pack it in checked luggage because 37 Wh is far below the 100 Wh limit'), feedback: q('Mọi sạc dự phòng đều bị cấm ký gửi, kể cả loại dung lượng nhỏ 37 Wh.', 'All power banks are banned from checked baggage, even small 37 Wh ones.') },
              { text: q('Mang xách tay và thoải mái cắm sạc điện thoại khi máy bay đã đạt độ cao ổn định', 'Keep in carry-on and freely charge phones once the plane reaches cruise altitude'), feedback: q('Chỉ thị 3557/CT-CHK không cho phép dùng sạc dự phòng để sạc thiết bị khác trong suốt thời gian ở trên tàu bay.', 'Directive 3557/CT-CHK prohibits using power banks to charge devices throughout the flight.') },
              { text: q('Phải nộp đơn xin chấp thuận trước của hãng hàng không vì có chứa pin lithium', 'Apply for prior airline approval simply because it contains a lithium battery'), feedback: q('Chỉ mức > 100 Wh đến 160 Wh mới cần hãng bay chấp thuận; 37 Wh ≤ 100 Wh.', 'Only packs over 100 Wh up to 160 Wh require prior approval; 37 Wh ≤ 100 Wh.') }
            ],
            explain: q('Chỉ thị 3557/CT-CHK (từ 01/07/2026): sạc dự phòng chỉ đi hành lý xách tay, đặt ở nơi dễ quan sát và không sử dụng trên tàu bay.', 'Directive 3557/CT-CHK (from 01/07/2026): carry-on only, kept visible, and no use on board.')
          },
          {
            id: 'p9pb-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Hành khách có 3 cục sạc rõ nhãn: cục A (37 Wh), cục B (99 Wh) và cục C (120 Wh). Theo giới hạn tối đa 2 cục và ngưỡng 100 Wh, phương án nào mang được mà KHÔNG cần xin phép hãng bay trước?',
              'A traveler owns 3 clearly labeled packs: A (37 Wh), B (99 Wh), and C (120 Wh). Given max 2 packs and the 100 Wh rule, which option requires NO prior airline approval?'
            ),
            options: [
              { text: q('Mang cục A và cục B trong hành lý xách tay (bỏ lại cục C)', 'Carry Pack A and Pack B in carry-on (leave Pack C behind)'), correct: true, feedback: q('Đúng! Số lượng là 2 cục và cả hai đều thoả W ≤ 100 Wh.', 'Right! Count is 2 packs and both satisfy W ≤ 100 Wh.') },
              { text: q('Mang cả 3 cục A, B, C vì trung bình mỗi cục nhỏ hơn 100 Wh', 'Carry all 3 packs because their average is below 100 Wh'), feedback: q('Vượt giới hạn tối đa 2 cục và cục C (120 Wh) cần hãng chấp thuận.', 'Exceeds the 2-pack limit, and Pack C (120 Wh) requires approval.') },
              { text: q('Mang cục A và cục C trong xách tay, còn cục B để hành lý ký gửi', 'Put A and C in carry-on and place Pack B in checked baggage'), feedback: q('Cấm ký gửi sạc dự phòng, hơn nữa cục C (120 Wh) phải xin phép hãng.', 'Checked baggage is banned, and Pack C (120 Wh) requires prior approval.') },
              { text: q('Mang cục B và cục C vì cả hai đều dưới mức cấm 160 Wh', 'Carry Pack B and Pack C since both are under the 160 Wh ban'), feedback: q('Cục C (120 Wh) vượt 100 Wh nên phải được hãng bay chấp thuận trước.', 'Pack C (120 Wh) exceeds 100 Wh and needs prior airline approval.') }
            ],
            explain: q('Tối đa 2 cục và không cần xin phép đòi hỏi mỗi cục đều ≤ 100 Wh: chỉ cặp A (37 Wh) và B (99 Wh) đạt.', 'Max 2 packs without approval requires each ≤ 100 Wh: only A (37 Wh) and B (99 Wh) qualify.')
          },
          {
            id: 'p9pb-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Cục sạc ghi 10 000 mAh ở lõi 3,7 V (37 Wh). Khi sạc điện thoại qua cổng ra 5 V với hiệu suất chuyển đổi giả sử 80%, điện lượng thực nhận ở mức 5 V gần giá trị nào nhất?',
              'A pack is rated 10,000 mAh at 3.7 V (37 Wh). Charging a phone via a 5 V port at an assumed 80% efficiency delivers roughly how many mAh at 5 V?'
            ),
            options: [
              { text: q('Khoảng 5 900 mAh', 'About 5,900 mAh'), correct: true, feedback: q('Chuẩn! Năng lượng hữu ích = 37 · 0,80 = 29,6 Wh; chia cho 5 V được 5,92 Ah = 5 920 mAh.', 'Spot on! Useful energy = 37 × 0.80 = 29.6 Wh; dividing by 5 V gives 5.92 Ah = 5,920 mAh.') },
              { text: q('Đúng 10 000 mAh', 'Exactly 10,000 mAh'), feedback: q('10 000 mAh tính ở 3,7 V; khi nâng lên 5 V và có hao phí nhiệt thì số mAh ở 5 V giảm mạnh.', '10,000 mAh is at 3.7 V; stepping up to 5 V plus heat loss lowers delivered mAh.') },
              { text: q('Khoảng 8 000 mAh', 'About 8,000 mAh'), feedback: q('Bạn mới nhân 80% nhưng chưa đổi từ hiệu điện thế 3,7 V sang cổng ra 5 V.', 'You applied 80% but forgot the step-up from 3.7 V to 5 V.') },
              { text: q('Khoảng 13 500 mAh', 'About 13,500 mAh'), feedback: q('Nâng điện áp từ 3,7 V lên 5 V làm điện lượng giảm chứ không tăng.', 'Stepping voltage up from 3.7 V to 5 V reduces charge capacity, not increases it.') }
            ],
            explain: q('W_ích = 37 · 0,80 = 29,6 Wh ⇒ Q_5V = 29,6 / 5 = 5,92 Ah = 5 920 mAh ≈ 5 900 mAh.', 'Useful energy = 37 × 0.80 = 29.6 Wh ⇒ Q_5V = 29.6 / 5 = 5.92 Ah = 5,920 mAh ≈ 5,900 mAh.')
          },
          {
            id: 'p9pb-a4',
            type: 'open',
            kind: 'real-world',
            prompt: q(
              'Trước khi ra sân bay, em hãy nêu quy trình 3 bước kiểm tra một cục sạc dự phòng để chắc chắn hợp lệ và an toàn theo quy định hiện hành.',
              'Before heading to the airport, outline a 3-step checklist to verify a power bank is compliant and safe under current rules.'
            ),
            points: [
              q('Đọc nhãn Wh rõ ràng; nếu chỉ có V và mAh thì tính W = U · Q / 1 000', 'Read clear Wh label; if only V and mAh appear, compute W = U · Q / 1,000'),
              q('So sánh ngưỡng: ≤ 100 Wh xách tay, 100–160 Wh xin hãng (tối đa 2), > 160 Wh cấm', 'Check limits: ≤ 100 Wh carry-on, 100–160 Wh approval (max 2), > 160 Wh banned'),
              q('Chỉ mang xách tay, bọc riêng chống đoản mạch, đặt dễ thấy và không dùng trên bay', 'Carry-on only, protect terminals, keep visible, and do not use during flight')
            ],
            model: q(
              'Bước 1: Kiểm tra nhãn vỏ còn rõ Wh (hoặc tính W = U · Q / 1 000) và vỏ không phồng nứt. Bước 2: Đối chiếu bất phương trình (≤ 100 Wh xách tay, 100–160 Wh xin hãng, > 160 Wh cấm). Bước 3: Mang tối đa 2 cục trong hành lý xách tay, để nơi dễ quan sát và không dùng trên máy bay.',
              'Step 1: Confirm clear Wh markings (or compute W = U · Q / 1,000) and an undamaged casing. Step 2: Check limits (≤ 100 Wh carry-on, 100–160 Wh airline approval, > 160 Wh banned). Step 3: Pack at most 2 in carry-on, keep visible, and do not use in flight.'
            ),
            explain: q('Kiểm tra đủ nhãn năng lượng, bất phương trình ngưỡng Wh và quy tắc xách tay theo Chỉ thị 3557/CT-CHK.', 'Verify energy markings, Wh thresholds, and carry-on safety rules under Directive 3557/CT-CHK.')
          }
        ],
        mission: q(
          'Tìm một cục sạc dự phòng ở nhà, đọc thông số V, mAh, Wh in trên thân máy rồi tự nhân U · Q / 1 000 xem có khớp con số Wh nhà sản xuất ghi không.',
          'Check a power bank at home: read its printed V, mAh, and Wh ratings, then compute U · Q / 1,000 to verify it matches the printed Wh.'
        )
      },
      review: {
        cards: [
          { id: 'p9pb-r1', front: q('Công thức đổi từ mAh sang Wh?', 'Formula to convert mAh to Wh?'), back: q('W (Wh) = U (V) · Q (mAh) / 1 000 (suy từ W = U · I · t).', 'W (Wh) = U (V) · Q (mAh) / 1,000 (from W = U · I · t).') },
          { id: 'p9pb-r2', front: q('Ba ngưỡng năng lượng pin lithium khi đi máy bay (IATA DGR 2026, ấn bản 67)?', 'Three lithium battery flight thresholds (IATA DGR 2026, 67th ed.)?'), back: q('≤ 100 Wh xách tay; > 100 đến ≤ 160 Wh cần hãng bay chấp thuận (tối đa 2); > 160 Wh cấm.', '≤ 100 Wh carry-on; > 100 to ≤ 160 Wh needs airline approval (max 2); > 160 Wh banned.') },
          { id: 'p9pb-r3', front: q('Quy định mới tại Việt Nam theo Chỉ thị 3557/CT-CHK (từ 01/07/2026)?', 'Vietnam rule under Directive 3557/CT-CHK (from 01/07/2026)?'), back: q('Tối đa 2 cục, chỉ mang hành lý xách tay, đặt nơi dễ quan sát và không dùng sạc thiết bị trên máy bay.', 'Max 2 packs, carry-on only, kept in plain sight, and no charging devices during flight.') },
          { id: 'p9pb-r4', front: q('Vì sao cục sạc bị trầy mất dòng V và Wh có thể bị từ chối ở sân bay?', 'Why can a pack with scratched-off V and Wh be refused at security?'), back: q('Nhãn chỉ cung cấp phần đọc được; thiếu V và Wh thì không đủ căn cứ tính năng lượng Wh.', 'Labels only prove what is legible; without V and Wh, energy cannot be verified.') },
          { id: 'p9pb-r5', front: q('Với pin lõi 3,7 V, dung lượng tối đa để W ≤ 100 Wh gần bằng bao nhiêu?', 'For a 3.7 V cell, roughly what max mAh satisfies W ≤ 100 Wh?'), back: q('Q ≤ 100 / 0,0037 ≈ 27 027 mAh (thực tế thường chọn tối đa 27 000 mAh).', 'Q ≤ 100 / 0.0037 ≈ 27,027 mAh (in practice capped at 27,000 mAh).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
