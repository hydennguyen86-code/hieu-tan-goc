/*
 * c8-aircrete-block — v1 — Gạch nhẹ nổi trên nước: hàng triệu cái lỗ nhỏ ở đâu ra?
 * Nguồn đã đọc (2026-12-31, liên kết ngoài YouTube bỏ tiền tố theo quy tắc công cụ):
 *   - Hiệp hội bê tông khí châu Âu (EAACA), eaaca.org/netzero/how-aac-is-made/ [trích]:
 *     bột nhôm phản ứng trong hồ có tính base sinh hàng triệu bọt hydrogen; sau đó hydrogen thoát ra, không khí vô thay; khí chiếm 60 tới 85% thể tích; hấp hơi nước 6 tới 12 giờ.
 *   - Carroll 1996, luận án Đại học Loughborough, dspace.lboro.ac.uk/2134/7321 [trích]:
 *     phương trình 2Al + Ca(OH)₂ + 2H₂O → Ca(AlO₂)₂ + 3H₂; bột nhôm 0,05 tới 0,1%; hồ nở trong 15 tới 25 phút.
 *   - Viện tiêu chuẩn Hoa Kỳ (NBS) 1988, nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir87-3670.pdf [trích]:
 *     khối lượng riêng thường 300 tới 1 000 kg/m³; phần rắn không lỗ chừng 2 500 kg/m³.
 *   - An toàn: medlineplus.gov/ency/article/002492.htm (hoá chất dính da, mắt rửa nước sạch ít nhất 15 phút); QĐ 1166/QĐ-TTg (115, 113).
 *   - Video kiểm tra 2027-01-02:
 *     1) HTV - Đài Hà Nội (https://www.youtube.com/watch?v=P7UVanCe6XU)
 *     2) Aircrete Europe (https://www.youtube.com/watch?v=FS3BTDBMt7I)
 * Các tình huống thí nghiệm, bảng số liệu và bài tính trong bài đều là giả sử phục vụ học tập.
 */
(function (root) {
  'use strict';
  const KL = root.KL;
  const bi = (vi, en) => ({ vi, en });
  const tx = (x, y, vi, en, opt) => {
    const o = opt || {};
    return KL.svg.t(x, y, vi, en, {
      size: o.size || 22,
      anchor: o.anchor || 'middle',
      fill: o.fill || '#0f172a',
      weight: o.bold ? 700 : 500
    });
  };
  const figCard = (h, inner) => KL.svg.card(inner, h);

  function porousBlock(x, y, w, h) {
    const holes = [
      [0.2, 0.28], [0.45, 0.24], [0.72, 0.3], [0.3, 0.56],
      [0.58, 0.54], [0.82, 0.6], [0.22, 0.78], [0.5, 0.8], [0.76, 0.82]
    ].map(([fx, fy]) => '<circle cx="' + Math.round(x + w * fx) + '" cy="' + Math.round(y + h * fy) + '" r="4" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>').join('');
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>' + holes;
  }

  const figHook = figCard(220,
    '<rect x="20" y="106" width="176" height="86" rx="8" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>' +
    porousBlock(54, 78, 108, 56) +
    '<rect x="212" y="34" width="172" height="66" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(298, 58, 'Gạch nổi', 'Floats', { bold: true, fill: '#1e293b' }) +
    '<rect x="212" y="120" width="172" height="66" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    tx(298, 144, 'Lỗ đâu ra?', 'Holes from?', { bold: true, fill: '#92400e' })
  );

  const figStep1 = figCard(210,
    '<path d="M 32 58 L 32 164 L 172 164 L 172 58" fill="none" stroke="#475569" stroke-width="5"/>' +
    '<rect x="36" y="114" width="132" height="48" fill="#cbd5e1"/>' +
    '<rect x="74" y="68" width="12" height="12" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>' +
    '<rect x="102" y="82" width="12" height="12" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>' +
    '<rect x="128" y="68" width="12" height="12" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>' +
    tx(294, 74, 'Hồ cát, vôi', 'Sand-lime mix', { bold: true, fill: '#1e293b' }) +
    tx(294, 134, 'Thêm bột nhôm', 'Add Al powder', { bold: true, fill: '#475569' })
  );

  const figStep2 = figCard(210,
    '<rect x="20" y="34" width="360" height="62" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(200, 58, 'Nhôm + Ca(OH)₂ + H₂O', 'Al + Ca(OH)₂ + H₂O', { bold: true, fill: '#1e293b' }) +
    '<line x1="200" y1="98" x2="200" y2="122" stroke="#2563eb" stroke-width="3"/>' +
    '<polygon points="200,126 193,115 207,115" fill="#2563eb"/>' +
    '<rect x="20" y="128" width="360" height="62" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    tx(200, 152, 'Ca(AlO₂)₂ + 3H₂ (khí)', 'Ca(AlO₂)₂ + 3H₂ (gas)', { bold: true, fill: '#1d4ed8' })
  );

  const figStep3 = figCard(210,
    '<path d="M 32 52 L 32 166 L 172 166 L 172 52" fill="none" stroke="#475569" stroke-width="5"/>' +
    '<rect x="36" y="72" width="132" height="92" fill="#cbd5e1"/>' +
    '<circle cx="64" cy="96" r="6" fill="none" stroke="#2563eb" stroke-width="2"/>' +
    '<circle cx="102" cy="88" r="6" fill="none" stroke="#2563eb" stroke-width="2"/>' +
    '<circle cx="138" cy="102" r="6" fill="none" stroke="#2563eb" stroke-width="2"/>' +
    '<circle cx="80" cy="130" r="6" fill="none" stroke="#2563eb" stroke-width="2"/>' +
    '<circle cx="122" cy="140" r="6" fill="none" stroke="#2563eb" stroke-width="2"/>' +
    tx(294, 74, 'Bọt khí H₂', 'H₂ bubbles', { bold: true, fill: '#1d4ed8' }) +
    tx(294, 134, 'Hồ phồng cao', 'Slurry rises', { bold: true, fill: '#15803d' })
  );

  const figStep4 = figCard(210,
    porousBlock(30, 56, 144, 96) +
    '<line x1="78" y1="56" x2="78" y2="152" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 5"/>' +
    '<line x1="126" y1="56" x2="126" y2="152" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 5"/>' +
    tx(294, 74, 'Cắt và hấp', 'Cut & steam', { bold: true, fill: '#1e293b' }) +
    tx(294, 134, 'Cứng mà nhẹ', 'Hard yet light', { bold: true, fill: '#15803d' })
  );

  const figRealNum = figCard(208,
    tx(200, 22, 'Hai con số thật có nguồn', 'Two sourced facts', { bold: true, fill: '#0f172a' }) +
    '<rect x="16" y="62" width="368" height="58" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    tx(200, 86, 'Lỗ rỗng: 60–85% thể tích', 'Pores: 60–85% of volume', { bold: true, fill: '#1d4ed8' }) +
    '<rect x="16" y="132" width="368" height="58" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
    tx(200, 154, 'Bột nhôm: 0,05–0,1% mẻ', 'Al powder: 0.05–0.1% mix', { bold: true, fill: '#92400e' })
  );

  const figPorousVsSolid = figCard(210,
    porousBlock(24, 56, 84, 96) +
    '<rect x="122" y="56" width="66" height="96" rx="6" fill="#64748b" stroke="#334155" stroke-width="2.5"/>' +
    tx(296, 74, 'Phần rắn ít', 'Less solid', { bold: true, fill: '#1d4ed8' }) +
    tx(296, 134, 'D nhỏ hơn nước', 'D below water', { bold: true, fill: '#15803d' })
  );

  const figSummary = figCard(220,
    '<rect x="10" y="24" width="118" height="64" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(69, 48, 'Nhôm', 'Al mix', { bold: true, fill: '#1e293b' }) +
    '<line x1="130" y1="56" x2="139" y2="56" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="141" y="24" width="118" height="64" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    tx(200, 48, 'Bọt H₂', 'H₂ pores', { bold: true, fill: '#1d4ed8' }) +
    '<line x1="261" y1="56" x2="270" y2="56" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="272" y="24" width="118" height="64" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    tx(331, 48, 'D nhỏ', 'Low D', { bold: true, fill: '#166534' }) +
    '<rect x="12" y="122" width="376" height="66" rx="12" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
    tx(200, 147, '60–85% lỗ · nổi trên nước', '60–85% pores · floats', { bold: true, fill: '#1e293b' })
  );

  const figC1 = figCard(220,
    '<rect x="18" y="114" width="166" height="72" rx="8" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>' +
    porousBlock(56, 86, 90, 46) +
    tx(101, 44, '100 g: nổi', '100 g: floats', { bold: true, fill: '#1e293b' }) +
    '<rect x="216" y="114" width="166" height="72" rx="8" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>' +
    '<rect x="248" y="160" width="102" height="20" rx="6" fill="#64748b"/>' +
    tx(299, 44, 'Bột 100 g: ?', '100 g dust: ?', { bold: true, fill: '#1e293b' })
  );

  const figC2 = figCard(220,
    '<rect x="18" y="28" width="170" height="164" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(103, 62, '10 khuôn', '10 moulds', { bold: true, fill: '#1e293b' }) +
    tx(103, 134, 'Đo 30 phút', 'Check 30 min', { fill: '#475569' }) +
    '<rect x="212" y="28" width="170" height="164" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(297, 62, 'Cách thử?', 'Best test?', { bold: true, fill: '#1e293b' }) +
    tx(297, 134, 'Chia sao?', 'Split how?', { fill: '#475569' })
  );

  const figP1 = figCard(210,
    '<rect x="20" y="34" width="166" height="142" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(103, 70, 'Phản ứng', 'Reaction', { bold: true, fill: '#1e293b' }) +
    tx(103, 130, 'Sinh khí nở', 'Gas puffs up', { fill: '#475569' }) +
    '<line x1="190" y1="105" x2="210" y2="105" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="214" y="34" width="166" height="142" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(297, 94, 'Chuyện nào?', 'Which case?', { bold: true, fill: '#334155' })
  );

  const figP2 = figCard(220,
    porousBlock(24, 62, 152, 96) +
    '<rect x="202" y="34" width="180" height="152" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(292, 70, 'Còn đầy H₂', 'Full of H₂', { bold: true, fill: '#1e293b' }) +
    tx(292, 130, 'Nhầm ở đâu?', 'Where wrong?', { fill: '#475569' })
  );

  const figP3 = figCard(220,
    '<path d="M 30 56 L 30 166 L 174 166 L 174 56" fill="none" stroke="#475569" stroke-width="5"/>' +
    '<rect x="34" y="124" width="136" height="40" fill="#94a3b8"/>' +
    '<circle cx="76" cy="144" r="4" fill="none" stroke="#2563eb" stroke-width="2"/>' +
    '<circle cx="122" cy="146" r="4" fill="none" stroke="#2563eb" stroke-width="2"/>' +
    '<rect x="198" y="34" width="184" height="152" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(290, 70, 'Se cứng sớm', 'Sets early', { bold: true, fill: '#1e293b' }) +
    tx(290, 130, 'Gạch ra sao?', 'Block result?', { fill: '#475569' })
  );

  const figP4 = figCard(234,
    '<rect x="14" y="18" width="372" height="58" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(200, 40, '2Al + … → … + 3H₂', '2Al + … → … + 3H₂', { bold: true, fill: '#1e293b' }) +
    '<rect x="14" y="88" width="372" height="58" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(200, 110, '108 g Al · Al = 27', '108 g Al · M = 27', { bold: true, fill: '#1e293b' }) +
    '<rect x="14" y="158" width="372" height="58" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
    tx(200, 180, 'Khối lượng H₂: ? g', 'Mass of H₂: ? g', { bold: true, fill: '#334155' })
  );

  const figP5 = figCard(120,
    [0, 1, 2, 3, 4].map((i) => {
      const x = 18 + i * 74;
      return '<rect x="' + x + '" y="30" width="60" height="60" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
        '<text x="' + (x + 30) + '" y="68" text-anchor="middle" font-size="24" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>';
    }).join('')
  );

  const figP6 = figCard(348,
    tx(200, 22, 'Loại nào hợp cả hai mức?', 'Which type meets both?', { bold: true, fill: '#0f172a' }) +
    '<rect class="trow" data-way="A" data-d="430" data-s="2.1" x="12" y="64" width="376" height="58" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 86, 'A: 430 kg/m³ · 2,1 N/mm²', 'A: 430 kg/m³ · 2.1 N/mm²', { fill: '#1e293b' }) +
    '<rect class="trow" data-way="B" data-d="880" data-s="7.5" x="12" y="132" width="376" height="58" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 154, 'B: 880 kg/m³ · 7,5 N/mm²', 'B: 880 kg/m³ · 7.5 N/mm²', { fill: '#1e293b' }) +
    '<rect class="trow" data-way="C" data-d="590" data-s="4.3" x="12" y="200" width="376" height="58" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 222, 'C: 590 kg/m³ · 4,3 N/mm²', 'C: 590 kg/m³ · 4.3 N/mm²', { fill: '#1e293b' }) +
    '<rect class="trow" data-way="D" data-d="690" data-s="3.2" x="12" y="268" width="376" height="58" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 290, 'D: 690 kg/m³ · 3,2 N/mm²', 'D: 690 kg/m³ · 3.2 N/mm²', { fill: '#1e293b' })
  );

  const figA1 = figCard(220,
    '<rect x="16" y="28" width="168" height="164" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    tx(100, 64, 'Tuần này', 'This week', { bold: true, fill: '#1e293b' }) +
    tx(100, 134, 'Phồng thấp', 'Low rise', { fill: '#475569' }) +
    '<rect x="216" y="28" width="168" height="164" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    tx(300, 64, 'Nghi do đâu', 'What cause', { bold: true, fill: '#1e293b' }) +
    tx(300, 134, 'Kiểm sao?', 'Test how?', { fill: '#475569' })
  );

  const figA2 = figCard(220,
    '<rect x="16" y="28" width="170" height="164" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(101, 64, 'Cát mịn', 'Fine sand', { bold: true, fill: '#1e293b' }) +
    tx(101, 134, 'So sao đều?', 'Fair compare?', { fill: '#475569' }) +
    '<rect x="214" y="28" width="170" height="164" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(299, 64, 'Tro nhà máy', 'Plant ash', { bold: true, fill: '#1e293b' }) +
    tx(299, 134, 'Cân & đo V', 'Weigh & V', { fill: '#475569' })
  );

  const figA3 = figCard(210,
    '<rect x="34" y="106" width="136" height="66" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="44" y="120" width="116" height="42" rx="6" fill="#94a3b8"/>' +
    '<rect x="196" y="42" width="184" height="126" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(288, 76, 'Chậu hồ ướt', 'Wet mortar', { bold: true, fill: '#1e293b' }) +
    tx(288, 130, 'Xử lí sao?', 'What to do?', { bold: true, fill: '#334155' })
  );

  KL.registerLesson({
    id: 'c8-aircrete-block',
    version: 1,
    subject: 'chemistry',
    grade: 8,
    title: bi(
      'Gạch nhẹ nổi trên nước: hàng triệu cái lỗ nhỏ ở đâu ra?',
      'Concrete blocks that float: where do the millions of tiny holes come from?'
    ),
    summary: bi(
      'Bài mở rộng: làm từ cát, xi măng và vôi mà sao viên gạch bê tông khí vẫn nổi trên mặt nước?',
      'Extension: made from sand, cement and lime, yet why does an aerated concrete block float on water?'
    ),
    terms: [
      { vi: 'phản ứng hoá học', en: 'chemical reaction' },
      { vi: 'chất tham gia', en: 'reactant' },
      { vi: 'chất tạo thành', en: 'product' },
      { vi: 'base', en: 'base' },
      { vi: 'mol', en: 'mole' },
      { vi: 'khối lượng mol', en: 'molar mass' },
      { vi: 'khối lượng riêng', en: 'density' }
    ],
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'HTV - Đài Hà Nội',
        verified: '2027-01-02',
        title: bi('Nhà máy làm gạch bê tông khí ra sao', 'How a factory makes aerated concrete blocks (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=P7UVanCe6XU'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'Aircrete Europe',
        verified: '2027-01-02',
        title: bi('Bê tông khí là gì? (tiếng Anh)', 'What is autoclaved aerated concrete?'),
        url: 'https://www.youtube.com/watch?v=FS3BTDBMt7I'
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Chú thợ xây nhà kế bên thả một mẩu gạch xám vô thùng nước. Nó nổi! Con cầm lên coi: nhẹ hều, mặt gạch đầy lỗ li ti như miếng bọt biển, mà chú nói nó làm từ cát, xi măng và vôi.',
          'A builder next door drops a grey brick scrap into a bucket of water. It floats! It feels feather-light and full of tiny sponge-like pores, yet he says it is made from sand, cement and lime.'
        ),
        figure: {
          svg: figHook,
          alt: bi('Viên gạch xám trắng đầy lỗ nhỏ nổi trên mặt nước xanh nhạt, kèm dấu hỏi các lỗ nhỏ ở đâu ra.', 'Light-grey porous block floating on pale-blue water with a question mark about where the holes come from.')
        },
        prompt: bi('Theo con, hàng triệu cái lỗ nhỏ bên trong viên gạch nhẹ đó ở đâu ra?', 'Where do you think the millions of tiny holes inside that lightweight block come from?'),
        options: [
          { text: bi('Nhà máy lấy mũi khoan siêu nhỏ đục từng lỗ sau khi gạch đã khô cứng', 'The factory drills each tiny hole with micro-drills after the block hardens') },
          { text: bi('Phản ứng hoá học trong hồ ướt sinh khí tạo vô số bọt nhỏ làm hồ phồng lên', 'A chemical reaction in the wet slurry makes gas bubbles that puff it up') },
          { text: bi('Người ta trộn thêm nhiều hạt nhựa xốp nhẹ vào cát và xi măng khi đúc gạch', 'Workers mix lots of lightweight plastic foam beads into the sand and cement') }
        ],
        answer: 1,
        reveal: bi(
          'Nhà máy thêm một nhúm bột nhôm vào hồ có vôi Ca(OH)₂. Nhôm phản ứng với base và nước sinh khí hydrogen tạo vô số bọt nhỏ làm hồ phồng lên rồi se lại thành gạch đầy lỗ.',
          'The factory adds a pinch of aluminium powder to lime-rich slurry. Aluminium reacts with the base and water to release hydrogen bubbles that puff the slurry up before it sets full of pores.'
        )
      },
      explore: {
        intro: bi(
          'Hai trò chơi dưới đây dùng tình huống giả sử trên màn hình. Con đoán đáp án trước rồi mới xem hình kết quả; mỗi câu chỉ tính lần đoán đầu tiên.',
          'Both games below use made-up on-screen cases. Guess first to see the result diagram; only your first try counts.'
        ),
        widget: 'c8-aircrete-block/lab',
        tasks: [
          {
            id: 'c8kt-t1', auto: true,
            text: bi('Trò “Hồ phồng thấp hơn hay cao hơn?”: đoán đúng ngay lần đầu ở 4 câu.', 'Game “Does the slurry rise lower or higher?”: get 4 cases right on the first try.')
          },
          {
            id: 'c8kt-t2', auto: true,
            text: bi('Trò “Trong phản ứng sinh khí, nó là gì?”: đoán đúng ngay lần đầu ở 4 câu.', 'Game “In the gas-making reaction, what is it?”: get 4 cases right on the first try.')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: bi('Nhà máy trộn cát mịn, xi măng, vôi và nước thành hồ sệt, gần cuối thêm nhúm bột nhôm.', 'The factory mixes fine sand, cement, lime and water into slurry, adding a pinch of aluminium powder near the end.'),
                svg: figStep1,
                alt: bi('Khuôn chữ U chứa hồ xám nhạt cùng các chấm vuông bạc bột nhôm rơi vào.', 'U-shaped mould holding pale-grey slurry with small silver aluminium powder squares entering.')
              },
              {
                text: bi('Trong hồ có base Ca(OH)₂; nhôm phản ứng sinh khí H₂: 2Al + Ca(OH)₂ + 2H₂O → Ca(AlO₂)₂ + 3H₂.', 'The slurry holds the base Ca(OH)₂; aluminium reacts to make H₂: 2Al + Ca(OH)₂ + 2H₂O → Ca(AlO₂)₂ + 3H₂.'),
                svg: figStep2,
                alt: bi('Sơ đồ phương trình 2Al + Ca(OH)₂ + 2H₂O mũi tên xanh xuống Ca(AlO₂)₂ + 3H₂ khí.', 'Equation card showing 2Al + Ca(OH)₂ + 2H₂O arrow down to Ca(AlO₂)₂ + 3H₂ gas.')
              },
              {
                text: bi('Khí tạo vô số bọt nhỏ kẹt trong hồ sệt nên cả khối hồ phồng cao lên trong khuôn.', 'The gas forms countless tiny bubbles trapped in the thick slurry, puffing it higher in the mould.'),
                svg: figStep3,
                alt: bi('Hồ xám nhạt phồng cao trong khuôn chữ U với nhiều vòng tròn xanh dương bọt khí.', 'Pale-grey slurry risen high inside the mould filled with small blue gas bubbles.')
              },
              {
                text: bi('Hồ se lại giữ nguyên dáng các bọt; thợ cắt thành viên rồi hấp hơi nước nóng cho cứng hẳn.', 'The set slurry keeps the bubble shapes; workers cut blocks and steam them hot until fully hard.'),
                svg: figStep4,
                alt: bi('Khối gạch xám trắng đầy lỗ nhỏ có hai vạch cắt nét đứt đỏ chia thành viên.', 'Light-grey porous block with two red dashed cut lines dividing it into blocks.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: bi('**Lỗ trong gạch là do nước bốc hơi để lại?** Không. Lỗ có ngay lúc hồ còn ướt, do khí sinh ra từ phản ứng của nhôm.', '**Are the holes left by evaporating water?** No. They form while the slurry is still wet, from gas made by aluminium.')
          },
          {
            type: 'check',
            question: {
              id: 'c8kt-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: bi(
                'Giả sử phòng thử thả cục gạch nhẹ 100 g vô nước thì nổi. Nghiền cục đó thành bột mịn 100 g đổ vô nước lại chìm. Vì sao?',
                'Suppose a lab drops a 100 g lightweight block into water and it floats. Grinding that exact block into 100 g of fine dust makes it sink. Why?'
              ),
              figure: {
                svg: figC1,
                alt: bi('Bên trái cục gạch nhẹ 100 g nổi trên nước; bên phải 100 g bột mịn chìm dưới đáy kèm dấu hỏi.', 'Left: 100 g porous block floating; right: 100 g fine powder sunk at the bottom with a question mark.')
              },
              options: [
                {
                  text: bi('Nghiền làm hạt ép chặt hơn nên chỗ bột nặng hơn hẳn cục gạch lúc đầu', 'Grinding presses the grains tighter, so the powder weighs more than the block did'),
                  feedback: bi('Cân lên thì cục gạch và chỗ bột nặng bao nhiêu?', 'What do the block and the powder each weigh?')
                },
                {
                  text: bi('Hạt càng nhỏ thì nước càng kéo xuống đáy mạnh hơn so với cục nguyên', 'Smaller grains get pulled to the bottom harder than a whole block'),
                  feedback: bi('Mạt cưa nhỏ xíu thả vô nước có chìm liền không?', 'Does fine sawdust sink straight away in water?')
                },
                {
                  text: bi('Các lỗ khí vỡ hết, chỉ còn lại phần rắn có khối lượng riêng lớn hơn nước', 'All the air pores break open, leaving only solid material denser than water'),
                  correct: true,
                  feedback: bi('Vỡ hết lỗ khí thì thể tích nhỏ hẳn lại, phần rắn cát và xi măng đặc hơn nước nên chìm.', 'Breaking the pores cuts volume sharply, leaving solid sand and cement denser than water.')
                },
                {
                  text: bi('Bột mịn gặp nước phản ứng ngay thành chất rắn mới nặng hơn nhiều lần', 'Fine powder reacts right away with water to form a much heavier new solid'),
                  feedback: bi('Viên gạch đã hấp cứng, gặp nước mưa có biến thành chất khác không?', 'Does the finished block turn into something else when rain wets it?')
                }
              ],
              explain: bi('Cục gạch nổi nhờ vô số lỗ khí làm thể tích lớn và khối lượng riêng nhỏ hơn nước. Khi nghiền mịn, các lỗ khí vỡ hết nên chỉ còn phần rắn có khối lượng riêng lớn hơn nước và chìm xuống.', 'The block floats because its many pores give a large volume and density below water. Grinding destroys those pores, leaving only the denser solid material that sinks.')
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: bi('Lỗ rỗng chiếm chừng 60 tới 85 phần trăm thể tích viên gạch nên khối lượng riêng nhỏ hơn nước.', 'Pores take up roughly 60 to 85 percent of the block’s volume, keeping its density below water.'),
                svg: figRealNum,
                alt: bi('Hai khung số thật: lỗ rỗng chiếm 60 đến 85 phần trăm thể tích; bột nhôm chỉ 0,05 đến 0,1 phần trăm mẻ.', 'Two sourced-data cards: pores are 60 to 85 percent of volume; aluminium powder is 0.05 to 0.1 percent of mix.')
              },
              {
                text: bi('Bột nhôm chỉ chiếm 0,05 tới 0,1 phần trăm hỗn hợp nhưng tạo đủ hàng triệu lỗ rỗng.', 'Aluminium powder is only 0.05 to 0.1 percent of the mix yet makes millions of tiny pores.'),
                svg: figPorousVsSolid,
                alt: bi('So sánh viên gạch nhẹ xám trắng nhiều lỗ với viên gạch đặc xám đậm không lỗ: phần rắn ít, D nhỏ hơn nước.', 'Light-grey porous block next to dark-grey solid block showing less solid and density below water.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: bi('**Gạch nhẹ vì làm bằng nhựa hay mốp xốp?** Không. Vẫn là cát, xi măng và vôi, chỉ khác là bên trong có rất nhiều lỗ.', '**Is the block light because it is plastic foam?** No. It is still sand, cement and lime, only packed with tiny holes.')
          },
          {
            type: 'check',
            question: {
              id: 'c8kt-c2',
              type: 'mcq',
              kind: 'real-world',
              prompt: bi(
                'Giả sử phòng thử muốn biết chắc bột nhôm có phải thứ làm hồ phồng lên không. Cách thử nào chắc chắn nhất?',
                'Suppose a lab wants to be sure aluminium powder is what makes the slurry rise. Which test is most reliable?'
              ),
              figure: {
                svg: figC2,
                alt: bi('Khung 5 khuôn có Al đo sau 30 phút và khung hỏi cách thử đối chứng công bằng.', 'Cards showing 5 moulds with Al checked after 30 min and asking for the fairest control test.')
              },
              options: [
                {
                  text: bi('10 khuôn cùng mẻ: 5 có bột nhôm, 5 không, để cùng chỗ ấm rồi đo sau 30 phút', '10 same-batch moulds: 5 with Al powder, 5 without, same warm spot, measure at 30 min'),
                  correct: true,
                  feedback: bi('Cùng mẻ hồ, cùng độ ấm và lặp 5 khuôn mỗi nhóm giúp tách đúng tác dụng của bột nhôm.', 'Same batch, same warmth and 5 moulds per group cleanly isolate the effect of aluminium powder.')
                },
                {
                  text: bi('Cho bột nhôm vô cả 10 khuôn, để cùng chỗ ấm rồi đo sau 30 phút', 'Add aluminium powder to all 10 moulds in one warm spot and measure after 30 min'),
                  feedback: bi('Không có bột nhôm thì hồ có phồng vậy không? Làm sao biết?', 'Would the slurry rise like that without aluminium? How could you tell?')
                },
                {
                  text: bi('Đặt 5 khuôn có bột nhôm ở chỗ ấm và 5 khuôn không có bột nhôm ở chỗ lạnh rồi đo chiều cao', 'Put 5 moulds with aluminium in a warm spot and 5 without aluminium in a cold spot, then measure'),
                  feedback: bi('Hai nhóm khuôn khác nhau mấy thứ?', 'How many things differ between the two groups?')
                },
                {
                  text: bi('Nhìn màu mặt hồ trên các khuôn sau 30 phút xem khuôn nào sáng màu hơn rồi kết luận', 'Look at the slurry surface colour after 30 minutes and pick the brighter moulds'),
                  feedback: bi('Màu mặt hồ có cho biết nó cao thêm bao nhiêu không?', 'Does the surface colour tell you how much it rose?')
                }
              ],
              explain: bi('Muốn chứng minh vai trò của bột nhôm phải có nhóm đối chứng không thêm nhôm trên cùng mẻ hồ, để cùng chỗ ấm và lặp 5 khuôn mỗi nhóm rồi đo chiều cao sau 30 phút.', 'Proving aluminium’s role requires a no-aluminium control from the same batch, kept equally warm with 5 moulds each, measuring height after 30 minutes.')
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: bi(
              'Đừng trộn nhôm với vôi: sinh khí dễ cháy. Vôi, hồ dính da, mắt: rửa nước sạch ít nhất 15 phút, kêu người lớn, gọi 115 hoặc 113.',
              'Do not mix aluminium with lime: it makes flammable gas. Lime or mortar on skin or eyes: rinse with clean water for at least 15 minutes, get an adult, call 115 or 113.'
            )
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: bi('Sơ đồ tổng kết: Al gặp vôi sinh bọt H₂ tạo 60 đến 85 phần trăm lỗ rỗng làm D nhỏ và gạch nổi.', 'Summary diagram: Al plus lime forms H₂ pores making 60 to 85 percent voids so density drops and blocks float.')
        },
        keyPoints: [
          {
            text: bi('Nhôm phản ứng với base Ca(OH)₂ và nước sinh khí H₂.', 'Aluminium reacts with Ca(OH)₂ base and water to make H₂.'),
            svg: figStep2,
            alt: bi('Phương trình 2Al + Ca(OH)₂ + 2H₂O tạo Ca(AlO₂)₂ + 3H₂.', 'Equation 2Al + Ca(OH)₂ + 2H₂O forming Ca(AlO₂)₂ + 3H₂.')
          },
          {
            text: bi('Bọt khí kẹt trong hồ sệt làm cả khối phồng cao.', 'Gas bubbles trapped in thick slurry puff the whole mix up.'),
            svg: figStep3,
            alt: bi('Hồ xám nhạt phồng cao trong khuôn chứa nhiều bọt khí xanh dương.', 'Pale-grey slurry risen high in the mould with blue bubbles.')
          },
          {
            text: bi('Lỗ rỗng chiếm 60–85% thể tích nên gạch nổi trên nước.', 'Pores fill 60–85% of the volume so the block floats.'),
            svg: figRealNum,
            alt: bi('Khung số thật 60 đến 85 phần trăm lỗ rỗng và 0,05 đến 0,1 phần trăm bột nhôm.', 'Sourced numbers card showing 60 to 85 percent pores and 0.05 to 0.1 percent aluminium.')
          },
          {
            text: bi('Bột nhôm chỉ 0,05–0,1% nhưng tạo hàng triệu lỗ nhỏ.', 'Only 0.05–0.1% aluminium powder creates millions of tiny holes.'),
            svg: figPorousVsSolid,
            alt: bi('So sánh gạch nhẹ đầy lỗ và gạch đặc không lỗ.', 'Comparison of porous lightweight block and solid dense block.')
          }
        ],
        links: [
          {
            lesson: 'c8-stoichiometry',
            note: bi('Từ khối lượng bột nhôm Al và phương trình, ta đổi sang mol rồi nhân tỉ lệ hệ số 3 : 2 để tính gam khí H₂.', 'From aluminium mass and the equation, convert to moles and use the 3 : 2 ratio to find grams of H₂.')
          },
          {
            lesson: 'c8-reactions',
            note: bi('Hồ phồng lên nhờ có chất khí mới H₂ sinh ra từ phản ứng hoá học chứ không phải nước bay hơi.', 'The slurry rises because new H₂ gas forms in a chemical reaction rather than water evaporating.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8kt-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: bi(
              'Nối với bài Phản ứng hoá học: chất khí mới sinh ra từ phản ứng làm khối sệt phồng lên. Chuyện nào cũng cùng cách đó?',
              'Link to Chemical reactions: a new gas from a reaction puffs up a soft mix. Which everyday event works the same way?'
            ),
            figure: {
              svg: figP1,
              alt: bi('Khung phản ứng sinh khí nở nối sang khung hỏi chuyện nào cùng cách.', 'Card showing reaction making gas to puff up linked to a card asking which event matches.')
            },
            options: [
              {
                text: bi('Thổi hơi từ miệng vào quả bong bóng cao su làm quả bóng căng tròn hẳn lên', 'Blowing air from your mouth into a rubber balloon so the balloon swells round and tight'),
                feedback: bi('Hơi trong bóng là chất mới sinh ra hay không khí có sẵn?', 'Is the air in the balloon newly made, or was it already there?')
              },
              {
                text: bi('Bột nở trong bột bánh sinh khí carbon dioxide làm ổ bánh phồng xốp lên', 'Baking powder in cake batter reacts to release carbon dioxide gas, so the cake puffs up'),
                correct: true,
                feedback: bi('Bột nở phản ứng sinh khí carbon dioxide ngay trong bột sệt làm bánh phồng đầy lỗ xốp.', 'Baking powder reacts to form carbon dioxide inside the batter, puffing it full of pores.')
              },
              {
                text: bi('Miếng bọt biển khô hút đầy nước trong chậu rồi phình to hơn lúc còn khô', 'A dry kitchen sponge soaks up water from a basin and swells bigger than when dry'),
                feedback: bi('Trong miếng bọt biển có chất khí nào mới sinh ra không?', 'Is any new gas made inside the sponge?')
              },
              {
                text: bi('Nước lỏng đông thành nước đá trong ngăn đá làm mặt khay đá nhô cao hơn', 'Liquid water freezes into ice in a freezer tray so the surface bulges upward'),
                feedback: bi('Nước đá tan ra thì thành gì? Có chất mới không?', 'What does the ice melt back into? Is there a new substance?')
              }
            ],
            explain: bi('Bột nở trong bột bánh xảy ra phản ứng hoá học sinh khí carbon dioxide kẹt trong bột sệt làm bánh phồng xốp, giống cách khí H₂ làm phồng hồ gạch nhẹ.', 'Baking powder reacts chemically to release carbon dioxide trapped in soft batter, puffing it up just as H₂ gas puffs up aerated concrete slurry.')
          },
          {
            id: 'c8kt-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi(
              'Bạn Long nói: “Viên gạch nhẹ này nổi được là vì trong các lỗ nhỏ vẫn còn đầy khí hydrogen.” Bạn Long nhầm ở đâu?',
              'Long says: “This lightweight block floats because its tiny holes are still packed with hydrogen gas.” Where is Long wrong?'
            ),
            figure: {
              svg: figP2,
              alt: bi('Viên gạch xám trắng nhiều lỗ nối sang khung hỏi còn đầy H₂ không và nhầm ở đâu.', 'Light-grey porous block next to a card asking whether it is still full of H₂ and where Long is wrong.')
            },
            options: [
              {
                text: bi('Khí hydrogen nặng hơn không khí nên có giữ lại trong gạch thì gạch vẫn chìm', 'Hydrogen gas is heavier than air so keeping it inside would make the block sink'),
                feedback: bi('Bóng bay bơm hydrogen thì bay lên hay rớt xuống?', 'Does a hydrogen balloon rise or fall?')
              },
              {
                text: bi('Phản ứng của nhôm với vôi chỉ sinh ra hơi nước chứ không hề tạo khí hydrogen', 'The reaction of aluminium with lime only forms steam and never makes hydrogen gas'),
                feedback: bi('Ở vế phải của phương trình có những chất nào?', 'Which substances are on the right side of the equation?')
              },
              {
                text: bi('Viên gạch nhẹ không hề có lỗ rỗng mà chỉ là một khối bê tông đặc mỏng hơn nhiều', 'Lightweight blocks have no pores at all and are simply much thinner solid concrete slabs'),
                feedback: bi('Nhìn mặt viên gạch, con thấy gì?', 'What do you see on the face of the block?')
              },
              {
                text: bi('Hydrogen thoát ra sớm, không khí vô thay; gạch nhẹ nhờ nhiều lỗ, ít phần rắn', 'Hydrogen left early and air replaced it; many pores and little solid make it light'),
                correct: true,
                feedback: bi('Hydrogen thoát ra sớm rồi không khí vô thay; gạch vẫn nhẹ và nổi vì phần rắn chiếm rất ít thể tích.', 'Hydrogen escapes early and air replaces it; the block floats because solid fills very little volume.')
              }
            ],
            explain: bi('Khí hydrogen thoát ra từ sớm và không khí đi vào thay thế. Viên gạch vẫn nổi vì 60–85% thể tích là lỗ rỗng, lượng phần rắn rất ít nên khối lượng riêng nhỏ hơn nước.', 'Hydrogen escapes early and air replaces it. The block still floats because 60–85% of its volume is empty pores, leaving very little solid and density below water.')
          },
          {
            id: 'c8kt-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi(
              'Giả sử một mẻ hồ bị se cứng quá sớm, lúc bột nhôm mới phản ứng được chừng một nửa. Khối gạch ra sao?',
              'Suppose a batch of slurry sets hard too early, when only about half the aluminium powder has reacted. What happens to the block?'
            ),
            figure: {
              svg: figP3,
              alt: bi('Hồ xám đậm se cứng thấp trong khuôn với rất ít bọt khí, kèm khung hỏi gạch ra sao.', 'Dark-grey slurry set hard low in the mould with few bubbles, asking how the block turns out.')
            },
            options: [
              {
                text: bi('Bọt không đẩy phồng thêm được, khối gạch thấp, ít lỗ và nặng hơn cùng thể tích', 'Bubbles cannot lift it further, so the block is shorter, heavier with fewer pores'),
                correct: true,
                feedback: bi('Khi hồ đã cứng, khí sinh thêm không đẩy khối hồ nở cao được nữa nên gạch ít lỗ và nặng hơn.', 'Once the slurry hardens, further gas cannot lift it higher, so the block has fewer pores and higher density.')
              },
              {
                text: bi('Bột nhôm còn lại vẫn đẩy khối hồ cứng phồng cao đúng bằng mẻ bình thường sau khi hấp', 'The remaining aluminium still puffs the hardened block up to normal height during steaming'),
                feedback: bi('Hồ đã cứng thì còn nở cao được nữa không?', 'Once the slurry is hard, can it still rise?')
              },
              {
                text: bi('Gạch có nhiều lỗ hơn bình thường vì hồ cứng giữ chặt toàn bộ khí không cho thoát ra', 'The block ends up with more pores than usual because hard slurry traps every bit of gas'),
                feedback: bi('Nhôm mới phản ứng một nửa thì khí sinh ra nhiều hơn hay ít hơn?', 'With only half the aluminium reacted, is there more gas or less?')
              },
              {
                text: bi('Mẻ gạch nhẹ hơn hẳn vì phần nhôm chưa phản ứng sẽ bốc hơi khỏi khuôn', 'The block becomes far lighter because the unreacted aluminium evaporates away'),
                feedback: bi('Cái nồi nhôm để ngoài có tự bay hơi không?', 'Does an aluminium pot left out evaporate?')
              }
            ],
            explain: bi('Hồ se cứng sớm khiến các bọt khí không đẩy hồ phồng thêm được, nên khối gạch thấp hơn, ít lỗ rỗng hơn và nặng hơn so với cùng thể tích.', 'Early setting stops bubbles from expanding the mix further, leaving a shorter block with fewer pores and greater mass for the same volume.')
          },
          {
            id: 'c8kt-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: bi(
              'Giả sử một khuôn dùng hết 108 g bột nhôm theo 2Al + Ca(OH)₂ + 2H₂O → Ca(AlO₂)₂ + 3H₂. Có bao nhiêu gam H₂ sinh ra? Cho Al = 27 g/mol, H₂ = 2 g/mol.',
              'Suppose a mould uses 108 g of aluminium in 2Al + Ca(OH)₂ + 2H₂O → Ca(AlO₂)₂ + 3H₂. How many grams of H₂ form? Take Al = 27 g/mol, H₂ = 2 g/mol.'
            ),
            figure: {
              svg: figP4,
              alt: bi('Ba khung số: phương trình có 2Al tạo 3H₂; 108 g Al với Al = 27 và H₂ = 2; hỏi khối lượng H₂ theo gam.', 'Three cards: equation 2Al to 3H₂; 108 g Al with Al = 27 and H₂ = 2; asking grams of H₂.')
            },
            answer: 12,
            tolerance: 0,
            unit: bi('g', 'g'),
            commonErrors: [
              { value: 8, feedback: bi('Trong phương trình, hệ số đứng trước Al và H₂ có bằng nhau không?', 'In the equation, are the numbers in front of Al and H₂ equal?') },
              { value: 6, feedback: bi('Con số này là số mol hay số gam?', 'Is this number in moles or in grams?') },
              { value: 108, feedback: bi('Con số này là khối lượng của chất nào?', 'Which substance has this mass?') }
            ],
            hint: bi('Có bao nhiêu mol Al? Phương trình cho biết từ đó sinh ra bao nhiêu mol H₂?', 'How many moles of Al are there? How many moles of H₂ does the equation say they make?'),
            wrongFeedback: bi('Chưa khớp rồi. Con thử hỏi: mình đang có số gam hay số mol, và đề hỏi gì?', 'Not quite. Ask yourself: do I have grams or moles, and what does the question want?'),
            explain: bi('Số mol Al: 108 : 27 = 4 mol. Theo phương trình, số mol H₂: 4 × 3 : 2 = 6 mol. Khối lượng H₂ sinh ra: 6 × 2 = 12 g.', 'Moles of Al: 108 / 27 = 4 mol. From the equation, moles of H₂: 4 × 3 / 2 = 6 mol. Mass of H₂ formed: 6 × 2 = 12 g.')
          },
          {
            id: 'c8kt-p5',
            type: 'order',
            kind: 'explain',
            prompt: bi(
              'Sắp xếp đúng thứ tự năm chặng sản xuất gạch bê tông khí ở nhà máy.',
              'Put the five factory stages of making aerated concrete blocks in the right order.'
            ),
            figure: {
              svg: figP5,
              alt: bi('Năm ô trống đánh số 1, 2, 3, 4, 5 để xếp thứ tự năm chặng làm gạch.', 'Five empty numbered boxes 1, 2, 3, 4, 5 for ordering the five block-making stages.')
            },
            items: [
              { id: 's1', text: bi('Trộn cát mịn, xi măng, vôi với nước thành hồ sệt', 'Mix fine sand, cement, lime and water into slurry') },
              { id: 's2', text: bi('Cho nhúm bột nhôm vào mẻ hồ và khuấy đều', 'Add a pinch of aluminium powder to the slurry and stir') },
              { id: 's3', text: bi('Khí sinh ra tạo bọt làm khối hồ phồng cao trong khuôn', 'Gas bubbles form and puff the slurry high in the mould') },
              { id: 's4', text: bi('Hồ se lại giữ dáng các lỗ rồi đem cắt thành viên', 'The slurry sets holding the pores and is cut into blocks') },
              { id: 's5', text: bi('Hấp hơi nước nóng cho các viên gạch cứng hẳn', 'Steam-cure the cut blocks in hot steam until fully hard') }
            ],
            wrongFeedback: bi('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: bi('Quy trình đi từ trộn hồ → thêm bột nhôm → khí làm phồng hồ trong khuôn → hồ se lại đem cắt viên → hấp hơi nước nóng cho cứng hẳn.', 'The factory flow goes from mixing slurry → adding aluminium powder → gas rising in the mould → setting and cutting → hot steam curing.')
          },
          {
            id: 'c8kt-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi(
              'Giả sử bảng bốn loại gạch có khối lượng riêng 430 tới 880 kg/m³; chịu ép 2,1 tới 7,5 N/mm². Nhà cần nặng nhất 650 kg/m³ và chịu ít nhất 4 N/mm²: chọn loại nào?',
              'Suppose four block types range 430 to 880 kg/m³ and 2.1 to 7.5 N/mm². A house needs at most 650 kg/m³ and at least 4 N/mm²: which type?'
            ),
            figure: {
              svg: figP6,
              alt: bi('Bảng bốn loại gạch: A 430 và 2,1; B 880 và 7,5; C 590 và 4,3; D 690 và 3,2.', 'Table of four block types: A 430 and 2.1; B 880 and 7.5; C 590 and 4.3; D 690 and 3.2.')
            },
            options: [
              {
                text: bi('Loại A vì nhẹ nhất trong bảng với chỉ 430 kg/m³', 'Type A because it is lightest at only 430 kg/m³'),
                feedback: bi('Loại A rất nhẹ nhưng sức chịu ép chỉ 2,1 N/mm², thấp hơn mức 4 N/mm².', 'Type A is very light, yet 2.1 N/mm² is far below the 4 N/mm² minimum.')
              },
              {
                text: bi('Loại B vì chịu ép cao nhất tới 7,5 N/mm² trong cả bốn loại', 'Type B because it reaches the highest strength at 7.5 N/mm²'),
                feedback: bi('Loại B chịu ép khoẻ nhưng 880 kg/m³ vượt quá mức nhẹ tối đa 650 kg/m³.', 'Type B is strong, yet 880 kg/m³ exceeds the 650 kg/m³ density cap.')
              },
              {
                text: bi('Loại C vì đạt 590 kg/m³ và 4,3 N/mm², khớp cả hai mức', 'Type C at 590 kg/m³ and 4.3 N/mm², meeting both limits'),
                correct: true,
                feedback: bi('590 kg/m³ là chưa quá 650 và 4,3 N/mm² là trên 4: đạt cả hai mức.', '590 kg/m³ is within 650 and 4.3 N/mm² is above 4: both are met.')
              },
              {
                text: bi('Loại D vì cả hai con số đều nằm khoảng giữa bảng dữ liệu', 'Type D because both of its numbers sit near the middle of the table'),
                feedback: bi('Loại D vừa nặng hơn 650 kg/m³ (690) vừa chịu ép dưới 4 N/mm² (3,2).', 'Type D is both over 650 kg/m³ (690) and below 4 N/mm² (3.2).')
              }
            ],
            explain: bi('So cả hai mức: A chưa đủ 4 N/mm², B quá 650 kg/m³, D trượt cả hai; chỉ loại C (590 kg/m³ và 4,3 N/mm²) đạt yêu cầu.', 'Checking both limits: A is below 4 N/mm², B exceeds 650 kg/m³, D fails both; only C (590 kg/m³ and 4.3 N/mm²) fits.')
          }
        ]
      },
      apply: {
        intro: bi(
          'Vận dụng kiến thức về phản ứng sinh khí, khối lượng riêng và an toàn vào ba tình huống giả sử.',
          'Apply what you learned about gas-making reactions, density and safety to three made-up cases.'
        ),
        questions: [
          {
            id: 'c8kt-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi(
              'Giả sử xưởng giữ nguyên công thức, hồ vẫn ấm và khuấy như cũ. Từ hôm mở bao bột nhôm cất nhiều tháng ở góc kho ẩm, khuôn nào cũng phồng thấp hơn. Nghi gì và kiểm sao?',
              'Suppose a plant keeps the recipe, warmth and stirring identical, yet after opening a bag of aluminium powder stored months in a damp corner every mould rises lower. What to suspect and test?'
            ),
            figure: {
              svg: figA1,
              alt: bi('Khung bao cũ kho ẩm phồng thấp nối sang khung hỏi nghi điều gì và kiểm ra sao.', 'Card showing old damp bag and low rise next to a card asking what cause and how to test.')
            },
            options: [
              {
                text: bi('Nghi cát kì này lẫn bụi; đem rửa sạch cát rồi đổ thử một khuôn duy nhất để coi', 'Suspect dust in the sand this time; wash the sand and pour one single mould to check'),
                feedback: bi('Trong đề, chuyện phồng thấp bắt đầu từ lúc nào?', 'In the question, when did the low rise begin?')
              },
              {
                text: bi('Nghi bột nhôm cũ biến đổi; chia đôi mẻ hồ cho bao cũ và bao mới, 3 khuôn mỗi loại rồi đo', 'Suspect old Al partly changed; split one batch across old and new bags, 3 moulds each, measure'),
                correct: true,
                feedback: bi('Chia đôi cùng một mẻ hồ cho bao cũ và bao mới, lặp 3 khuôn mỗi nhóm giúp kiểm chứng công bằng.', 'Splitting one slurry batch between old and new bags across 3 moulds each tests the cause fairly.')
              },
              {
                text: bi('Nghi thành khuôn thép bị dính bụi; lau sạch dầu chống dính trên khuôn rồi nhìn mặt hồ bằng mắt', 'Suspect the steel mould wall has dust; wipe the mould lining clean and eyeball the slurry top'),
                feedback: bi('Đề có nói khuôn thay đổi không? Nhìn bằng mắt có đo được chiều cao không?', 'Does the question say the moulds changed? Can eyeballing measure height?')
              },
              {
                text: bi('Nghi máy khuấy chưa đều; tăng gấp đôi thời gian khuấy cả xưởng rồi so với tháng trước', 'Suspect uneven mixing; double the mixing time across the plant and compare with last month'),
                feedback: bi('Đề nói cách khuấy có đổi không? Đổi cả xưởng thì còn gì để so?', 'Did the mixing change in the question? If the whole plant changes, what is left to compare?')
              }
            ],
            explain: bi('Thời điểm phồng thấp khớp đúng lúc mở bao bột nhôm cất lâu ở kho ẩm, nên nghi bột đã biến đổi một phần; chia đôi một mẻ hồ cho bao cũ và bao mới, mỗi loại 3 khuôn rồi đo chiều cao để kiểm chứng.', 'The lower rise started right when the damp-stored aluminium bag was opened, suggesting partial degradation; splitting one batch across 3 old-bag and 3 new-bag moulds tests this fairly.')
          },
          {
            id: 'c8kt-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi(
              'Giả sử phòng thử muốn biết dùng cát mịn hay tro của nhà máy điện thì gạch nhẹ hơn. Cách so nào công bằng nhất?',
              'Suppose a lab wants to know whether fine sand or power-plant ash makes a lighter block. Which comparison is fairest?'
            ),
            figure: {
              svg: figA2,
              alt: bi('Hai khung cát mịn và tro nhà máy đặt cạnh nhau, hỏi cách so công bằng bằng cân và đo thể tích.', 'Two cards for fine sand and plant ash asking how to compare fairly by weighing and measuring volume.')
            },
            options: [
              {
                text: bi('Làm 5 khuôn cát mịn pha thêm nhiều bột nhôm hơn, và 5 khuôn tro pha ít bột nhôm hơn rồi cân', 'Make 5 fine-sand moulds with extra aluminium powder and 5 ash moulds with less powder, then weigh'),
                feedback: bi('Nếu gạch nhẹ hơn thì là nhờ cát, tro hay nhờ bột nhôm?', 'If one is lighter, is it the sand, the ash or the aluminium?')
              },
              {
                text: bi('Làm 1 khuôn cát mịn cỡ lớn và 1 khuôn tro cỡ nhỏ, hấp hai hôm khác nhau rồi cầm tay ước chừng', 'Make 1 large sand mould and 1 small ash mould, steam on different days and feel by hand'),
                feedback: bi('Cầm tay ước chừng có cho con số khối lượng riêng không?', 'Can judging by hand give you a density?')
              },
              {
                text: bi('Làm 5 khuôn tro có hấp hơi nước nóng và 5 khuôn cát mịn để khô ngoài nắng rồi so khối lượng', 'Steam-cure 5 ash moulds in hot steam while sun-drying 5 fine-sand moulds, then compare mass'),
                feedback: bi('Ngoài cát và tro, hai bên còn khác nhau chuyện gì?', 'Besides sand and ash, what else differs?')
              },
              {
                text: bi('5 khuôn cùng cỡ mỗi loại, cùng lượng vật liệu, vôi, xi măng, nước, Al; hấp chung, cân và đo V', '5 equal moulds each, same mass of material, lime, cement, water and Al; steam together, check m, V'),
                correct: true,
                feedback: bi('Giữ mọi yếu tố khác y hệt, lặp 5 khuôn mỗi loại rồi cân và đo V giúp so khối lượng riêng công bằng.', 'Holding every other factor constant across 5 moulds each and measuring mass and V gives a fair density test.')
              }
            ],
            explain: bi('So sánh công bằng cần lặp 5 khuôn cùng cỡ cho mỗi loại, giữ nguyên khối lượng vật liệu, vôi, xi măng, nước và bột nhôm, hấp cùng lúc rồi cân và đo thể tích để tính khối lượng riêng.', 'A fair comparison uses 5 equal-sized moulds per type, identical masses of material, lime, cement, water and aluminium, steamed together, then weighed and measured for volume.')
          },
          {
            id: 'c8kt-a3',
            type: 'open',
            kind: 'explain',
            prompt: bi(
              'Ở chỗ xây nhà có chậu hồ vôi xi măng còn ướt, em nhỏ định thò tay vô bóp chơi như đất nặn. Con sẽ nói gì và làm gì?',
              'Near a building site sits a tub of wet lime-cement mortar, and a younger child reaches in to squish it like clay. What will you say and do?'
            ),
            figure: {
              svg: figA3,
              alt: bi('Chậu hồ vôi xi măng xám còn ướt bên cạnh khung hỏi con xử lí ra sao.', 'Tub of wet grey lime-cement mortar beside a card asking what you will do.')
            },
            points: [
              bi('Kêu em dừng lại ngay, không thò tay chạm vô chậu hồ ướt.', 'Tell the child to stop immediately and not touch the wet mortar.'),
              bi('Giải thích hồ có vôi, dính da hay văng vô mắt sẽ làm rát và phỏng.', 'Explain mortar contains lime that stings and burns skin or eyes.'),
              bi('Rủ em lùi xa chậu hồ và đi kêu người lớn ra coi chừng.', 'Move the child away from the tub and get an adult to watch it.')
            ],
            model: bi(
              'Khoan đã em ơi, đừng thò tay vô đó! Chậu này là hồ vôi xi măng chứ không phải đất nặn, dính da hay văng vô mắt là rát và phỏng liền đó. Mình lùi ra xa rồi đi kêu người lớn coi chừng chậu hồ nha.', 'Wait, do not put your hand in there! This is wet lime and cement mortar, not play dough, and it can burn skin and eyes. Let us step back and get an adult to keep watch over the tub.'
            ),
            explain: bi('Hồ xi măng có vôi là base mạnh gây rát và phỏng da, mắt; cần ngăn em chạm tay ngay, đưa em lùi xa và báo người lớn trông chừng.', 'Wet mortar holds strong alkaline lime that irritates and burns skin and eyes; stop the child right away, step back and alert an adult.')
          }
        ],
        mission: bi(
          'Nhiệm vụ ở nhà (không dùng vôi, xi măng hay bột nhôm): lấy một miếng bọt biển rửa chén còn mới, khô, và nặn một cục đất nặn to bằng nó. Cầm hoặc cân coi món nào nặng hơn rồi thả cả hai vô thau nước, coi món nào nổi lúc mới thả. Bóp miếng bọt biển dưới nước cho ra hết bọt khí, buông tay rồi coi nó còn nổi cao như trước không. Kẻ bảng ghi lại; viết 2 câu: món nào nhẹ hơn, và các lỗ khí giúp nó nổi ra sao.',
          'Home task (no lime, cement or aluminium powder): take a new dry dish sponge and shape a lump of play clay the same size. Hold or weigh them to see which is heavier, then drop both into a basin of water to see which floats at first. Squeeze the sponge underwater until the air bubbles leave, let go and see whether it still floats as high. Record a table and write 2 sentences: which is lighter, and how air holes help it float.'
        )
      },
      review: {
        cards: [
          {
            id: 'c8kt-r1',
            front: bi('Hàng triệu cái lỗ nhỏ trong gạch bê tông khí sinh ra từ phản ứng nào?', 'Which chemical reaction creates the millions of tiny holes in aerated concrete blocks?'),
            back: bi('Bột nhôm phản ứng với base Ca(OH)₂ từ vôi và nước sinh khí hydrogen: 2Al + Ca(OH)₂ + 2H₂O → Ca(AlO₂)₂ + 3H₂.', 'Aluminium powder reacts with lime’s base Ca(OH)₂ and water to make hydrogen gas: 2Al + Ca(OH)₂ + 2H₂O → Ca(AlO₂)₂ + 3H₂.'),
            svg: figStep2,
            alt: bi('Phương trình 2Al + Ca(OH)₂ + 2H₂O tạo Ca(AlO₂)₂ + 3H₂.', 'Equation 2Al + Ca(OH)₂ + 2H₂O forming Ca(AlO₂)₂ + 3H₂.')
          },
          {
            id: 'c8kt-r2',
            front: bi('Vì sao gạch làm từ cát, xi măng và vôi mà vẫn nổi trên nước?', 'Why does a block made from sand, cement and lime still float on water?'),
            back: bi('Lỗ rỗng chiếm chừng 60 tới 85 phần trăm thể tích viên gạch nên phần rắn rất ít, khối lượng riêng nhỏ hơn nước.', 'Pores fill roughly 60 to 85 percent of the block’s volume, leaving so little solid that its density is below water.'),
            svg: figPorousVsSolid,
            alt: bi('So sánh gạch nhẹ đầy lỗ và gạch đặc không lỗ.', 'Comparison of porous lightweight block and solid dense block.')
          },
          {
            id: 'c8kt-r3',
            front: bi('Bột nhôm chiếm bao nhiêu phần trăm hỗn hợp làm gạch bê tông khí?', 'Roughly what percentage of the aerated concrete mix is aluminium powder?'),
            back: bi('Chỉ chừng 0,05 tới 0,1 phần trăm hỗn hợp, nhưng vẫn đủ sinh hàng triệu bọt khí làm hồ phồng cao.', 'Only about 0.05 to 0.1 percent of the mix, yet enough to make millions of bubbles that puff up the slurry.'),
            svg: figRealNum,
            alt: bi('Hai khung số thật 60 đến 85 phần trăm lỗ rỗng và 0,05 đến 0,1 phần trăm bột nhôm.', 'Two sourced-data cards showing 60 to 85 percent pores and 0.05 to 0.1 percent aluminium.')
          },
          {
            id: 'c8kt-r4',
            front: bi('Lỗ trong gạch bê tông khí có phải do nước bốc hơi để lại không?', 'Are the holes in aerated concrete blocks left behind when water evaporates?'),
            back: bi('Không. Lỗ hình thành ngay lúc hồ còn ướt nhờ các bọt khí H₂ sinh ra từ phản ứng của bột nhôm với vôi và nước.', 'No. The holes form while the slurry is still wet, from H₂ gas bubbles produced by aluminium reacting with lime and water.')
          },
          {
            id: 'c8kt-r5',
            front: bi('Quy tắc an toàn với bột nhôm, vôi và hồ xi măng là gì?', 'What is the safety rule around aluminium powder, lime and wet mortar?'),
            back: bi('Đừng trộn nhôm với vôi: sinh khí dễ cháy. Vôi, hồ dính da, mắt: rửa nước sạch ít nhất 15 phút, kêu người lớn, gọi 115 hoặc 113.', 'Do not mix aluminium with lime: it makes flammable gas. Lime or mortar on skin or eyes: rinse with clean water for at least 15 minutes, get an adult, call 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
