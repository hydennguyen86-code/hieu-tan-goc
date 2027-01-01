/*
 * b8-dodder-vine — v1 — Dây tơ hồng vàng hoe: không lá xanh, sao chỉ có vài ngày để tìm chỗ bám?
 * Nguồn đã đọc (2026-12-31, liên kết ngoài YouTube bỏ tiền tố theo quy tắc công cụ):
 *   - Đại học California, UC IPM, Dodder (ipm.ucanr.edu/home-and-landscape/dodder/ [trích]):
 *     cây non không gặp cây chủ trong 5 tới 10 ngày thì chết; giác mút cắm vô cành, phần nối đất khô đi;
 *     chừng 5% hạt nảy mầm năm sau, hạt còn lại sống trong đất hơn 20 năm; chỗ râm quấn kém;
 *     giác mút còn trong cành thì mọc lại; đoạn dây mới giật đụng cây khoẻ có khi bám lại; cỏ và nhiều cây một lá mầm không phải cây chủ.
 *   - Runyon và cộng sự 2006, Science (science.org/doi/10.1126/science.1131371 [trích]):
 *     cây non tơ hồng vươn về phía cây cà chua và về phía mùi cà chua.
 *   - An toàn: NHS Poisoning (nhs.uk/conditions/poisoning/); Quyết định 1166/QĐ-TTg (115, 113).
 *   - Video kiểm tra 2027-01-01:
 *     1) BLV Hải Thanh Plus (https://www.youtube.com/watch?v=uxoPVxqBjGY)
 *     2) Nature's Hijackers (https://www.youtube.com/watch?v=U0tYW-NvjW4)
 * Các tình huống thí nghiệm, bảng số liệu và bài tính trong phần thực hành đều là giả sử phục vụ học tập.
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

  function figCard(h, inner) {
    return KL.svg.card(inner, h);
  }

  function hostBush(cx, cy, r) {
    return (
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>' +
      '<ellipse cx="' + (cx - r * 0.45) + '" cy="' + (cy - r * 0.2) + '" rx="14" ry="8" fill="#16a34a"/>' +
      '<ellipse cx="' + (cx + r * 0.4) + '" cy="' + (cy + r * 0.15) + '" rx="14" ry="8" fill="#16a34a"/>'
    );
  }

  const figHook = figCard(230,
    '<rect x="20" y="186" width="180" height="24" rx="6" fill="#d6c3a5"/>' +
    hostBush(78, 134, 42) +
    hostBush(146, 134, 42) +
    '<path d="M 46 116 Q 78 86 114 118 Q 146 90 178 122 Q 142 150 106 132 Q 74 152 50 132" fill="none" stroke="#f59e0b" stroke-width="4.5"/>' +
    '<rect x="216" y="34" width="170" height="66" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    tx(301, 58, 'Không lá: ?', 'No leaves: ?', { bold: true, fill: '#92400e' }) +
    '<rect x="216" y="128" width="170" height="66" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    tx(301, 152, 'Ăn gì?', 'Eats what?', { bold: true, fill: '#166534' })
  );

  const figStep1 = figCard(210,
    '<rect x="24" y="160" width="180" height="26" rx="6" fill="#d6c3a5"/>' +
    '<circle cx="90" cy="164" r="7" fill="#92400e"/>' +
    '<path d="M 90 160 Q 92 120 110 92" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>' +
    '<path d="M 98 76 A 14 14 0 1 1 124 88" fill="none" stroke="#64748b" stroke-width="2.5"/>' +
    '<polygon points="124,88 118,80 128,82" fill="#64748b"/>' +
    tx(290, 74, 'Hạt nảy mầm', 'Seed sprouts', { bold: true, fill: '#92400e' }) +
    tx(290, 134, 'Ngọn xoay', 'Tip circles', { bold: true, fill: '#475569' })
  );

  const figStep2 = figCard(210,
    '<rect x="24" y="162" width="184" height="24" rx="6" fill="#d6c3a5"/>' +
    '<path d="M 64 162 Q 76 124 114 106" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>' +
    '<line x1="118" y1="104" x2="140" y2="100" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4 4"/>' +
    hostBush(168, 118, 34) +
    '<line x1="168" y1="152" x2="168" y2="162" stroke="#78350f" stroke-width="5"/>' +
    tx(302, 74, 'Hướng về mùi', 'Toward scent', { bold: true, fill: '#b45309' }) +
    tx(302, 134, 'Tìm cây chủ', 'Finds host', { bold: true, fill: '#15803d' })
  );

  const figStep3 = figCard(210,
    '<line x1="108" y1="190" x2="108" y2="40" stroke="#15803d" stroke-width="14" stroke-linecap="round"/>' +
    '<path d="M 86 154 Q 108 134 132 140 Q 108 106 86 112 Q 108 78 132 84" fill="none" stroke="#f59e0b" stroke-width="5"/>' +
    '<circle cx="108" cy="142" r="6" fill="#c2410c"/>' +
    '<circle cx="108" cy="110" r="6" fill="#c2410c"/>' +
    '<circle cx="108" cy="82" r="6" fill="#c2410c"/>' +
    '<line x1="116" y1="110" x2="164" y2="110" stroke="#2563eb" stroke-width="3.5"/>' +
    '<polygon points="168,110 158,104 158,116" fill="#2563eb"/>' +
    tx(284, 74, 'Giác mút', 'Drives pegs', { bold: true, fill: '#c2410c' }) +
    tx(284, 134, 'Hút nhựa', 'Takes sap', { bold: true, fill: '#1d4ed8' })
  );

  const figStep4 = figCard(210,
    '<rect x="20" y="166" width="184" height="22" rx="6" fill="#d6c3a5"/>' +
    hostBush(72, 126, 36) +
    hostBush(156, 126, 36) +
    '<path d="M 52 114 Q 78 88 114 114 Q 146 92 178 118" fill="none" stroke="#f59e0b" stroke-width="4.5"/>' +
    tx(292, 74, 'Kí sinh', 'Parasitism', { bold: true, fill: '#b45309' }) +
    tx(292, 134, 'Qua cây kế', 'Spreads next', { bold: true, fill: '#15803d' })
  );

  const figRealNum = figCard(208,
    tx(200, 22, 'Hai con số thật có nguồn', 'Two sourced facts', { bold: true, fill: '#0f172a' }) +
    '<rect x="16" y="62" width="368" height="58" rx="10" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>' +
    tx(200, 86, '5–10 ngày không bám: chết', '5–10 days no host: dies', { bold: true, fill: '#991b1b' }) +
    '<rect x="16" y="132" width="368" height="58" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
    tx(200, 154, 'Hạt sống > 20 năm', 'Seeds live > 20 yrs', { bold: true, fill: '#92400e' })
  );

  const figLimit = figCard(210,
    '<rect x="24" y="162" width="176" height="24" rx="6" fill="#d6c3a5"/>' +
    '<path d="M 78 162 Q 86 128 118 118" fill="none" stroke="#f59e0b" stroke-width="4"/>' +
    tx(298, 74, 'Ít diệp lục', 'Low chlorophyll', { bold: true, fill: '#b45309' }) +
    tx(298, 134, 'Cần bám sớm', 'Must hold soon', { bold: true, fill: '#991b1b' })
  );

  const figSummary = figCard(220,
    '<rect x="10" y="24" width="118" height="64" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
    tx(69, 48, 'Cây non', 'Sprout', { bold: true, fill: '#92400e' }) +
    '<line x1="130" y1="56" x2="139" y2="56" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="141" y="24" width="118" height="64" rx="10" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>' +
    tx(200, 48, 'Giác', 'Pegs', { bold: true, fill: '#9a3412' }) +
    '<line x1="261" y1="56" x2="270" y2="56" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="272" y="24" width="118" height="64" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    tx(331, 48, 'Cây chủ', 'Host', { bold: true, fill: '#166534' }) +
    '<rect x="12" y="122" width="376" height="66" rx="12" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
    tx(200, 147, 'Kí sinh · 5–10 ngày', 'Parasite · 5–10 days', { bold: true, fill: '#1e293b' })
  );

  const figC1 = figCard(220,
    '<rect x="24" y="168" width="170" height="24" rx="6" fill="#d6c3a5"/>' +
    hostBush(126, 118, 40) +
    '<line x1="126" y1="158" x2="126" y2="168" stroke="#78350f" stroke-width="5"/>' +
    '<path d="M 96 108 Q 126 84 156 112" fill="none" stroke="#f59e0b" stroke-width="4.5"/>' +
    '<path d="M 80 168 Q 84 146 92 134" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="4 4"/>' +
    '<rect x="212" y="34" width="172" height="152" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(298, 68, 'Gốc khô', 'Dry base', { bold: true, fill: '#475569' }) +
    tx(298, 134, 'Vẫn lớn?', 'Grows on?', { bold: true, fill: '#92400e' })
  );

  const figC2 = figCard(220,
    '<rect x="18" y="30" width="170" height="160" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    tx(103, 66, 'Có mùi', 'With scent', { bold: true, fill: '#1e293b' }) +
    tx(103, 134, 'Ngả đâu?', 'Leans?', { fill: '#475569' }) +
    '<rect x="212" y="30" width="170" height="160" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    tx(297, 66, 'Không mùi', 'No scent', { bold: true, fill: '#1e293b' }) +
    tx(297, 134, 'So: ?', 'Compare: ?', { fill: '#475569' })
  );

  const figP1 = figCard(210,
    '<rect x="24" y="36" width="160" height="138" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(104, 72, 'Bám lấy ăn', 'Takes food', { bold: true, fill: '#1e293b' }) +
    tx(104, 130, 'Chủ thiệt', 'Host loses', { fill: '#475569' }) +
    '<line x1="188" y1="105" x2="212" y2="105" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="216" y="36" width="160" height="138" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(296, 94, 'Ví dụ nào?', 'Which pair?', { bold: true, fill: '#334155' })
  );

  const figP2 = figCard(220,
    '<rect x="24" y="168" width="164" height="22" rx="6" fill="#d6c3a5"/>' +
    '<path d="M 74 166 Q 104 114 146 132" fill="none" stroke="#f59e0b" stroke-width="5"/>' +
    '<circle cx="110" cy="86" r="8" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>' +
    '<rect x="204" y="34" width="180" height="156" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(294, 68, 'Tưới nước', 'Add water', { bold: true, fill: '#0369a1' }) +
    tx(294, 134, 'Xanh lại?', 'Turns green?', { bold: true, fill: '#334155' })
  );

  const figP3 = figCard(220,
    '<line x1="106" y1="190" x2="106" y2="44" stroke="#15803d" stroke-width="14" stroke-linecap="round"/>' +
    '<circle cx="106" cy="96" r="6" fill="#c2410c"/>' +
    '<circle cx="106" cy="134" r="6" fill="#c2410c"/>' +
    '<rect x="196" y="34" width="188" height="156" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(290, 68, 'Còn giác mút', 'Pegs remain', { bold: true, fill: '#9a3412' }) +
    tx(290, 134, '2 tuần: ?', '2 weeks: ?', { bold: true, fill: '#334155' })
  );

  const figP4 = figCard(234,
    '<rect x="14" y="18" width="372" height="58" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(200, 40, '3\u00a0000 hạt · 5% nảy', '3\u00a0000 seeds · 5% sprout', { bold: true, fill: '#1e293b' }) +
    '<rect x="14" y="88" width="372" height="58" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(200, 110, '20% bám cây chủ', '20% reach a host', { bold: true, fill: '#1e293b' }) +
    '<rect x="14" y="158" width="372" height="58" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
    tx(200, 180, 'Tìm được: ? cây', 'Found host: ?', { bold: true, fill: '#334155' })
  );

  const figP5 = figCard(120,
    [0, 1, 2, 3, 4].map((i) => {
      const x = 18 + i * 74;
      return '<rect x="' + x + '" y="30" width="60" height="60" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
        '<text x="' + (x + 30) + '" y="68" text-anchor="middle" font-size="24" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>';
    }).join('')
  );

  const figP6 = figCard(348,
    tx(200, 22, 'Cách nào hợp?', 'Which way fits?', { bold: true, fill: '#0f172a' }) +
    '<g class="tbl-row"><rect x="12" y="64" width="376" height="58" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 86, 'A: mọc 82% · bỏ 4%', 'A: 82% · loss 4%', { fill: '#1e293b' }) + '</g>' +
    '<g class="tbl-row"><rect x="12" y="132" width="376" height="58" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 154, 'B: mọc 3% · bỏ 90%', 'B: 3% · loss 90%', { fill: '#1e293b' }) + '</g>' +
    '<g class="tbl-row"><rect x="12" y="200" width="376" height="58" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 222, 'C: mọc 9% · bỏ 18%', 'C: 9% · loss 18%', { fill: '#1e293b' }) + '</g>' +
    '<g class="tbl-row"><rect x="12" y="268" width="376" height="58" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>' +
    tx(200, 290, 'D: mọc 41% · bỏ 35%', 'D: 41% · loss 35%', { fill: '#1e293b' }) + '</g>'
  );

  const figA1 = figCard(220,
    '<rect x="14" y="28" width="166" height="164" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    tx(97, 64, 'Luống cũ', 'Old beds', { bold: true, fill: '#1e293b' }) +
    tx(97, 134, 'Sạch dây', 'Clean', { fill: '#475569' }) +
    '<rect x="220" y="28" width="166" height="164" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    tx(303, 64, 'Luống đông', 'East bed', { bold: true, fill: '#1e293b' }) +
    tx(303, 134, 'Có dây: ?', 'Dodder: ?', { fill: '#475569' })
  );

  const figA2 = figCard(220,
    '<rect x="18" y="28" width="168" height="164" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(102, 64, 'Chậu cúc', 'Daisy pots', { bold: true, fill: '#1e293b' }) +
    tx(102, 134, 'Thử sao?', 'How test?', { fill: '#475569' }) +
    '<rect x="214" y="28" width="168" height="164" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    tx(298, 64, 'Chậu sả', 'Lemongrass', { bold: true, fill: '#1e293b' }) +
    tx(298, 134, '14 ngày: ?', '14 days: ?', { fill: '#475569' })
  );

  const figA3 = figCard(210,
    '<rect x="20" y="156" width="360" height="24" rx="6" fill="#d6c3a5"/>' +
    '<path d="M 64 134 Q 90 108 118 134 Q 92 150 68 142" fill="none" stroke="#f59e0b" stroke-width="4.5"/>' +
    hostBush(304, 122, 34) +
    '<line x1="138" y1="128" x2="246" y2="128" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6 6"/>' +
    tx(200, 32, 'Quăng sang hàng rào: ?', 'Toss on fence: ?', { bold: true, fill: '#334155' })
  );

  KL.registerLesson({
    id: 'b8-dodder-vine',
    version: 1,
    subject: 'biology',
    grade: 8,
    title: bi(
      'Dây tơ hồng vàng hoe: không lá xanh, sao chỉ có vài ngày để tìm chỗ bám?',
      'Golden dodder: no green leaves, so why only days to find a plant to hold?'
    ),
    summary: bi(
      'Bài mở rộng: vì sao dây tơ hồng không lá xanh vẫn sống khoẻ trên hàng rào, mà cây non chỉ có ít ngày tìm cây chủ?',
      'Extension: why can leafless golden dodder thrive on a hedge while its seedling has only days to find a host?'
    ),
    terms: [
      { vi: 'quần xã', en: 'community' },
      { vi: 'quan hệ kí sinh', en: 'parasitism' },
      { vi: 'cây chủ', en: 'host plant' },
      { vi: 'diệp lục', en: 'chlorophyll' },
      { vi: 'quang hợp', en: 'photosynthesis' },
      { vi: 'nảy mầm', en: 'germination' }
    ],
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'BLV Hải Thanh Plus',
        verified: '2027-01-01',
        title: bi('Dây tơ hồng: vì sao nhiều nước phải kiểm soát?', 'Dodder: why do many countries control it? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=uxoPVxqBjGY'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'Nature’s Hijackers',
        verified: '2027-01-01',
        title: bi('Dây tơ hồng tìm cây chủ bằng cách nào? (tiếng Anh)', 'How dodder finds a host plant'),
        url: 'https://www.youtube.com/watch?v=U0tYW-NvjW4'
      }
    ],
    steps: {
      hook: {
        scenario: bi(
          'Hàng rào cây bên đường quê bị phủ kín một lớp dây vàng hoe, rối như nắm mì. Lại gần coi thì dây không có lá xanh, cũng không thấy gốc nào cắm xuống đất.',
          'A country hedge is tangled in bright yellow threads like noodles. Up close, the vine has no green leaves and no root fixed in the soil.'
        ),
        figure: {
          svg: figHook,
          alt: bi('Hàng rào cây xanh bị dây vàng không lá phủ kín, kèm dấu hỏi vì sao dây sống được.', 'Green hedge covered in leafless yellow vine, with a question mark asking how it lives.')
        },
        prompt: bi('Theo con, không có lá xanh mà dây vàng này lấy đồ ăn ở đâu để mọc dày như vậy?', 'With no green leaves, where does this yellow vine get food to grow so thickly?'),
        options: [
          { text: bi('Thân vàng tự quang hợp, làm đủ đồ ăn y như lá xanh của cây khác', 'The yellow stem makes all its own food, just like green leaves do') },
          { text: bi('Nó bám vô cây hàng rào để hút nước và đường nuôi thân', 'It holds the hedge and takes water and sugars from it') },
          { text: bi('Nó là cành non của chính cây hàng rào, tới mùa thì đổi qua màu vàng', 'It is young growth of the hedge itself, turning yellow in season') }
        ],
        answer: 1,
        reveal: bi(
          'Đó là dây tơ hồng. Nó gần như không có diệp lục nên không tự làm đủ đồ ăn. Cây non mọc từ hạt sát đất, vươn tới chạm cành mềm, cắm giác mút lấy nước và đường của cây chủ. Đó là quan hệ kí sinh.',
          'That is golden dodder. It has almost no chlorophyll and cannot make enough food. Its seedling sprouts near soil, reaches a soft stem and drives pegs in to draw water and sugars from the host in parasitism.'
        )
      },
      explore: {
        intro: bi(
          'Hai trò chơi dưới đây dùng tình huống giả sử trên màn hình. Con chọn đáp án trước rồi mới thấy hình kết quả; mỗi câu chỉ tính lần đoán đầu tiên.',
          'Both games below use made-up on-screen cases. Guess first to see the result diagram; only your first try counts.'
        ),
        widget: 'b8-dodder-vine/lab',
        tasks: [
          {
            id: 'b8vv-t1', auto: true,
            text: bi('Trò “Tơ hồng lan chậm hơn hay nhanh hơn?”: đoán đúng ngay lần đầu ở 4 câu.', 'Game “Does dodder spread slower or faster?”: get 4 cases right on the first try.')
          },
          {
            id: 'b8vv-t2', auto: true,
            text: bi('Trò “Nó kiếm đồ ăn kiểu nào?”: đoán đúng ngay lần đầu ở 4 câu.', 'Game “How does it get its food?”: get 4 cases right on the first try.')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: bi('Hạt tơ hồng nảy mầm sát mặt đất thành sợi mảnh vàng, gần như không có diệp lục.', 'A dodder seed sprouts near soil into a thin yellow thread with almost no chlorophyll.'),
                svg: figStep1,
                alt: bi('Hạt nâu sát mặt đất nảy mầm thành sợi vàng đứng lên, ngọn có mũi tên xám chỉ xoay vòng.', 'Brown seed near soil sprouting into a yellow thread with a grey curving arrow at its tip.')
              },
              {
                text: bi('Ngọn cây non xoay vòng chậm chậm, vươn về phía có mùi và ánh sáng của cây khác.', 'The seedling tip circles slowly, reaching toward the scent and light of another plant.'),
                svg: figStep2,
                alt: bi('Cây non sợi vàng nghiêng vươn về phía bụi cây chủ màu xanh lá.', 'Yellow seedling thread leaning toward a green host bush.')
              },
              {
                text: bi('Chạm cành mềm, dây quấn quanh rồi cắm giác mút vô cành để hút nước và đường.', 'Touching a soft stem, it coils and drives haustoria in to take water and sugars.'),
                svg: figStep3,
                alt: bi('Dây vàng cam quấn quanh cành xanh, các núm giác mút cam đậm cắm vô cành, mũi tên xanh dương chỉ dòng nước và đường.', 'Golden-orange vine coiling around a green stem with dark-orange haustoria and a blue water-and-sugar arrow.')
              },
              {
                text: bi('Dây có lợi, cây chủ bị thiệt: đó là quan hệ kí sinh trong quần xã, rồi dây bò sang cây kế.', 'Dodder gains while the host loses: parasitism in a community, and the vine spreads onward.'),
                svg: figStep4,
                alt: bi('Dây tơ hồng phủ từ bụi cây chủ thứ nhất bò nối sang bụi cây kế bên.', 'Dodder vine spreading from one green host bush across to the next bush.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: bi('**Dây tơ hồng mọc ra từ chính cây hàng rào?** Không. Nó là một loài cây khác, nảy mầm từ hạt của riêng nó sát mặt đất.', '**Does dodder grow out of the hedge itself?** No. It is a separate plant species that sprouts from its own seed near the soil.')
          },
          {
            type: 'check',
            question: {
              id: 'b8vv-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: bi(
                'Giả sử một cây non tơ hồng quấn được lên bụi ớt. Hai tuần sau, đoạn gốc dưới đất khô quắt mà dây trên bụi ớt vẫn dài thêm mỗi ngày. Vì sao?',
                'Suppose a dodder seedling coils onto a chilli bush. Two weeks later its soil base shrivels, yet the vine on the bush grows daily. Why?'
              ),
              figure: {
                svg: figC1,
                alt: bi('Dây tơ hồng quấn trên bụi ớt xanh, đoạn nối đất vẽ nét đứt khô quắt, khung ghi dấu hỏi.', 'Dodder coiled on a green chilli bush with a dashed dry lower stem and a question mark.')
              },
              options: [
                {
                  text: bi('Dây hút hơi nước trong gió qua lớp vỏ vàng, thay cho bộ rễ dưới đất', 'The vine takes water vapour from the wind through its yellow skin instead of roots'),
                  feedback: bi('Có nước rồi, còn đường để lớn thì lấy từ đâu?', 'That gives water, but where would the sugar for growth come from?')
                },
                {
                  text: bi('Dây còn đủ đồ ăn dự trữ trong hạt, đủ cho nó lớn suốt cả mùa', 'The vine still has enough food stored from its seed to grow all season'),
                  feedback: bi('Hạt chỉ là một chấm nhỏ. Nó nuôi cây non được bao lâu?', 'The seed is just a tiny dot. How long could it feed a seedling?')
                },
                {
                  text: bi('Giác mút đã lấy nước và đường từ cây ớt nên dây không cần gốc dưới đất', 'Haustoria take water and sugars from the chilli plant, so no soil base is needed'),
                  correct: true,
                  feedback: bi('Khi giác mút đã nối vào cành ớt, dây nhận thẳng nước và đường từ cây chủ mà không cần gốc đất nữa.', 'Once haustoria tap the chilli stem, the vine draws water and sugars straight from the host.')
                },
                {
                  text: bi('Trước lúc khô, gốc đẩy hết nước lên ngọn nên dây đủ xài tới cuối mùa', 'Before drying, the base pushed all its water up, so the vine has enough for the season'),
                  feedback: bi('Nước trong một sợi gốc mảnh có đủ nuôi dây dài thêm mỗi ngày suốt nhiều tuần không?', 'Could one thin stem base hold enough water to keep the vine growing every day for weeks?')
                }
              ],
              explain: bi('Khi giác mút cắm chặt vô cành ớt, dây tơ hồng lấy trực tiếp nước và đường từ cây chủ nên không còn cần đoạn gốc dưới đất.', 'Once haustoria plug into the chilli stem, dodder gets water and sugars directly from its host and no longer needs its soil base.')
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: bi('Cây non không gặp cây chủ trong 5 tới 10 ngày thì chết; hạt trong đất sống hơn 20 năm.', 'A seedling without a host dies in 5 to 10 days, yet seeds in soil can sprout after 20 years.'),
                svg: figRealNum,
                alt: bi('Hai khung số thật: 5 đến 10 ngày không bám sẽ chết; hạt sống trong đất hơn 20 năm.', 'Two real-data cards: 5 to 10 days without a host leads to death; seeds live over 20 years in soil.')
              },
              {
                text: bi('Vì gần như không có diệp lục, đồ ăn trong hạt nhỏ rất mau hết nên cây non phải bám sớm.', 'With almost no chlorophyll, food inside the tiny seed runs out fast, so the seedling must attach early.'),
                svg: figLimit,
                alt: bi('Cây non mảnh màu vàng trên nền đất nâu nhạt, nhấn mạnh ít diệp lục nên cần bám sớm.', 'Thin yellow seedling on light-brown soil showing low chlorophyll and urgency to attach.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: bi('**Dây chỉ quấn lên cây để dựa cho cao như bìm bìm?** Không. Nó cắm giác mút vô cành để hút nước và đường của cây chủ.', '**Does it climb only for support like morning glory?** No. It plugs haustoria into stems to take the host’s water and sugars.')
          },
          {
            type: 'check',
            question: {
              id: 'b8vv-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: bi(
                'Giả sử muốn biết cây non tơ hồng có vươn về phía mùi cà chua không. Cách thí nghiệm nào chắc chắn nhất?',
                'Suppose you want to test whether dodder seedlings grow toward tomato scent. Which experiment is the most reliable?'
              ),
              figure: {
                svg: figC2,
                alt: bi('Hai khung so sánh hộp có mùi và hộp đối chứng không mùi, kèm dấu hỏi cách thử.', 'Two frames comparing scented boxes and unscented control boxes with a question mark.')
              },
              options: [
                {
                  text: bi('20 cây non trong hộp tối: 10 hộp có mùi cà chua một phía, 10 hộp không mùi, rồi đếm cây ngả', '20 seedlings in dark boxes: 10 with tomato scent on one side, 10 without scent, then count the leaners'),
                  correct: true,
                  feedback: bi('Giữ cùng hộp tối và có 10 hộp đối chứng không mùi giúp thấy rõ tác dụng riêng của mùi cà chua.', 'Matching dark boxes with 10 unscented controls isolates the effect of tomato scent cleanly.')
                },
                {
                  text: bi('Đặt cả 20 cây non cạnh mùi cà chua trong hộp tối rồi đếm số cây ngả về phía đó', 'Put all 20 seedlings beside tomato scent in dark boxes and count how many lean that way'),
                  feedback: bi('Không có mùi cà chua thì cây có ngả vậy không? Làm sao biết?', 'Would they lean that way without the scent? How could you tell?')
                },
                {
                  text: bi('Đặt 10 cây non cạnh bụi cà chua ngoài nắng, còn 10 cây không mùi để trong hộp tối', 'Put 10 seedlings beside a tomato bush in the sun and 10 unscented ones in dark boxes'),
                  feedback: bi('Hai nhóm khác nhau mấy thứ? Chỉ có mùi thôi sao?', 'How many things differ between the groups? Only the scent?')
                },
                {
                  text: bi('Đặt 1 cây non trước mùi cà chua, nhìn nó ngả bên nào rồi kết luận', 'Put 1 seedling near tomato scent, see which way it leans and decide'),
                  feedback: bi('Một cây lỡ ngả tình cờ thì sao?', 'What if that one plant leaned by chance?')
                }
              ],
              explain: bi('Cần hai nhóm giống nhau về ánh sáng (cùng hộp tối), đủ nhiều mẫu (10 hộp có mùi và 10 hộp không mùi đối chứng) mới tách riêng được tác dụng của mùi.', 'Keeping light identical in dark boxes with 10 scented and 10 unscented control boxes isolates the effect of scent reliably.')
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: bi(
              'Đừng tự hái, tự nếm hay nấu nước dây tơ hồng. Lỡ nuốt hay khó thở: gọi 115 hoặc 113. Việc phun thuốc là của người lớn.',
              'Never pick, taste or boil dodder vine. If swallowed or breathing is hard, call 115 or 113. Only adults handle sprays.'
            )
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: bi('Sơ đồ tổng kết: cây non xoay tìm cây chủ, cắm giác mút lấy nước và đường trong quan hệ kí sinh, cần bám trong 5 đến 10 ngày.', 'Summary flow: seedling finds host, plugs haustoria in parasitism, must attach within 5 to 10 days.')
        },
        keyPoints: [
          {
            text: bi('Cây non tơ hồng nảy mầm sát đất, gần như không có diệp lục.', 'Dodder seedlings sprout near soil with almost no chlorophyll.'),
            svg: figStep1,
            alt: bi('Hạt tơ hồng nảy mầm sát đất thành cây non mảnh màu vàng.', 'Dodder seed sprouting near soil into a thin yellow seedling.')
          },
          {
            text: bi('Ngọn xoay vòng, vươn về phía mùi và ánh sáng cây khác.', 'The tip circles toward another plant’s scent and light.'),
            svg: figStep2,
            alt: bi('Cây non vươn về phía bụi cây chủ màu xanh.', 'Seedling leaning toward a green host bush.')
          },
          {
            text: bi('Giác mút cắm vô cành lấy nước, đường: quan hệ kí sinh.', 'Haustoria draw water and sugars from the host: parasitism.'),
            svg: figStep3,
            alt: bi('Giác mút cam đậm cắm vào cành xanh hút nước và đường.', 'Dark-orange haustoria plugged into a green stem taking sap.')
          },
          {
            text: bi('Không chạm cây chủ trong 5–10 ngày thì cây non chết.', 'Without a host within 5–10 days, the seedling dies.'),
            svg: figRealNum,
            alt: bi('Khung số thật 5 đến 10 ngày và hạt sống hơn 20 năm.', 'Real numbers card showing 5 to 10 days and seeds living over 20 years.')
          }
        ],
        links: [
          {
            lesson: 'b8-populations-communities',
            note: bi('Quan hệ kí sinh giữa dây tơ hồng và cây chủ là một kiểu tương tác khác loài trong quần xã sinh vật.', 'Parasitism between dodder and its host is an interspecific relationship inside a biological community.')
          },
          {
            lesson: 'b8-ecological-factors',
            note: bi('Cơ thể cây chủ là môi trường sống của tơ hồng; ánh nắng và bóng râm là nhân tố vô sinh ảnh hưởng tới nó.', 'The host plant is dodder’s living habitat, while sunlight and shade act as abiotic factors on it.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8vv-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: bi(
              'Nối với bài Quần thể và quần xã: một loài sống bám lên loài kia, lấy đồ ăn làm loài kia bị thiệt. Chuyện nào cùng kiểu quan hệ đó?',
              'Link to communities: one species lives on another, taking food while harming it. Which example shares this relationship?'
            ),
            figure: {
              svg: figP1,
              alt: bi('Sơ đồ mô tả quan hệ bám lấy ăn làm vật chủ bị thiệt nối sang khung hỏi ví dụ nào.', 'Diagram of taking food while harming a host pointing to a box asking which pair.')
            },
            options: [
              {
                text: bi('Chim sáo đậu trên lưng trâu bắt bớt ve và ruồi bám trên da trâu', 'Mynas perched on a buffalo’s back picking ticks and flies off its skin'),
                feedback: bi('Trâu trong chuyện này được lợi hay bị thiệt?', 'Does the buffalo gain or lose here?')
              },
              {
                text: bi('Con rận cá bám trên da cá, hút dịch của cá làm cá yếu đi', 'A fish louse clings to a fish’s skin and sucks its fluid until it weakens'),
                correct: true,
                feedback: bi('Rận cá sống bám và hút dịch khiến cá bị thiệt, cùng kiểu quan hệ kí sinh như dây tơ hồng.', 'The fish louse clings on and feeds at the fish’s expense — the same parasitism as dodder.')
              },
              {
                text: bi('Hai cây bắp mọc quá sát nhau nên cùng giành ánh nắng và nước đất', 'Two maize plants growing very close together competing for sun and soil water'),
                feedback: bi('Hai cây bắp có cây nào bám vô cây kia để lấy đồ ăn không?', 'Does either maize plant cling to the other to take food?')
              },
              {
                text: bi('Con chim sâu bắt và nuốt trọn con sâu đang bò trên mặt lá rau', 'A tailorbird catching and swallowing a caterpillar crawling on a leaf'),
                feedback: bi('Chim sâu có sống bám trên mình con sâu không?', 'Does the tailorbird live clinging to the caterpillar?')
              }
            ],
            explain: bi('Rận cá bám trên cá lấy dịch cơ thể làm cá yếu đi là quan hệ kí sinh: một bên có lợi, vật chủ bị thiệt.', 'A fish louse clinging to a fish and draining fluids is parasitism: one benefits while the host is harmed.')
          },
          {
            id: 'b8vv-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: bi(
              'Bạn Tú nói: “Dây tơ hồng màu vàng là vì thiếu nước, tưới đủ nước thì nó sẽ xanh lại rồi tự nuôi mình.” Bạn Tú nhầm ở đâu?',
              'Tu says: “Dodder is yellow from lack of water; water it well and it will turn green and feed itself.” Where is Tu wrong?'
            ),
            figure: {
              svg: figP2,
              alt: bi('Dây vàng cam có giọt nước nhỏ phía trên, khung hỏi tưới thêm nước có xanh lại không.', 'Golden-orange vine with a water drop above and a box asking whether it turns green.')
            },
            options: [
              {
                text: bi('Tưới nước thì cây chủ mới xanh lại, còn dây thì phải đợi ra lá mới xanh', 'Watering greens up the host, while the vine must wait until it grows leaves'),
                feedback: bi('Dây tơ hồng có ra lá xanh bao giờ không?', 'Does dodder ever grow green leaves?')
              },
              {
                text: bi('Dây vàng vì đất thiếu phân; bón phân quanh hàng rào thì dây sẽ ra lá xanh', 'It is yellow because the soil is poor; fertiliser would make it grow green leaves'),
                feedback: bi('Cây hàng rào cùng chỗ đất đó, sao lá nó vẫn xanh?', 'The hedge grows in the same soil, so why are its leaves green?')
              },
              {
                text: bi('Dây màu vàng vì mọc ngoài nắng quá gắt, đem vào chỗ mát nó sẽ xanh lại', 'The vine is yellow from harsh sun; moving it into cool shade will turn it green'),
                feedback: bi('Dây tơ hồng mọc trong chỗ mát thì có màu gì?', 'What colour is dodder growing in the shade?')
              },
              {
                text: bi('Nó gần như không có diệp lục nên không xanh lại; đồ ăn lấy từ cây chủ', 'It has almost no chlorophyll, so it stays yellow; its food comes from the host'),
                correct: true,
                feedback: bi('Màu vàng là đặc điểm tự nhiên do gần như không có diệp lục; dây vẫn phải lấy đường và nước từ cây chủ.', 'Yellow is its natural state from having almost no chlorophyll; it must still draw food from its host.')
              }
            ],
            explain: bi('Dây tơ hồng vốn gần như không có diệp lục nên không thể xanh lại để tự quang hợp dù tưới đủ nước; nó lấy nước và đường từ cây chủ.', 'Dodder naturally has almost no chlorophyll, so watering cannot make it green to photosynthesise; it takes water and sugars from its host.')
          },
          {
            id: 'b8vv-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: bi(
              'Giả sử người ta chỉ giật sạch phần dây tơ hồng vàng nhìn thấy bên ngoài, còn các giác mút vẫn nằm trong cành cây chủ. Hai tuần sau dễ thấy gì?',
              'Suppose someone pulls off only the visible yellow dodder threads, leaving haustoria embedded in the host stem. What is likely after two weeks?'
            ),
            figure: {
              svg: figP3,
              alt: bi('Cành xanh đã sạch dây bên ngoài nhưng còn các chấm giác mút cam đậm bên trong, khung hỏi 2 tuần sau.', 'Green stem cleared outside but still holding dark-orange haustoria inside, box asking about 2 weeks later.')
            },
            options: [
              {
                text: bi('Dây tơ hồng mới lại mọc dài ra từ đúng chỗ giác mút còn sót trong cành', 'New dodder threads sprout right back from the haustoria still inside the stem'),
                correct: true,
                feedback: bi('Giác mút còn sống trong cành tiếp tục lấy chất từ cây chủ và đâm chồi dây vàng mới.', 'Living haustoria inside the stem keep drawing sap and send out fresh yellow threads.')
              },
              {
                text: bi('Giác mút khô rồi rụng, vì không còn dây thì nó hết đường sống', 'The pegs dry up and drop off, since they cannot live without the vine'),
                feedback: bi('Giác mút đang cắm ở đâu? Ở đó có nước và đường không?', 'Where are the pegs sitting? Is there water and sugar there?')
              },
              {
                text: bi('Hàng rào sạch luôn, muốn có dây lại thì phải chờ hạt mới nảy mầm', 'The hedge stays clean until a new seed sprouts nearby'),
                feedback: bi('Còn phần nào của dây chưa bị lấy đi?', 'Which part of the vine was not taken away?')
              },
              {
                text: bi('Cành cây chủ lành lại và đẩy giác mút rơi ra, như da mình đẩy cái dằm', 'The stem heals and pushes the pegs out, like skin pushing out a splinter'),
                feedback: bi('Giác mút chỉ dính ngoài vỏ hay đã cắm sâu vô trong cành?', 'Are the pegs just stuck on the bark or set deep inside the stem?')
              }
            ],
            explain: bi('Chỉ giật bỏ phần dây ngoài mà để sót giác mút trong cành thì dây tơ hồng mới vẫn mọc lại từ chính chỗ cũ.', 'Pulling off only the outer threads leaves haustoria inside the stem, allowing fresh dodder to regrow from the same spot.')
          },
          {
            id: 'b8vv-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: bi(
              'Giả sử một bụi tơ hồng rớt 3\u00a0000 hạt. Năm sau 5% số hạt nảy mầm. Trong số cây non đó, 20% chạm được cây chủ. Có bao nhiêu cây non tìm được cây chủ?',
              'Suppose one dodder patch drops 3\u00a0000 seeds. Next year 5% sprout, and 20% of those seedlings reach a host. How many seedlings find a host?'
            ),
            figure: {
              svg: figP4,
              alt: bi('Ba khung số: 3 000 hạt với 5 phần trăm nảy mầm, sang 20 phần trăm bám cây chủ, sang dấu hỏi cây.', 'Three cards: 3 000 seeds with 5 percent sprouting, to 20 percent holding a host, to question mark seedlings.')
            },
            answer: 30,
            tolerance: 0,
            unit: bi('cây', 'seedlings'),
            commonErrors: [
              { value: 150, feedback: bi('Đây là số cây nảy mầm hay số cây tìm được cây chủ?', 'Is this the number that sprouted or the number that found a host?') },
              { value: 120, feedback: bi('Những cây này chạm được hay không chạm được cây chủ?', 'Did these seedlings reach a host or miss it?') },
              { value: 600, feedback: bi('20% là của số hạt rớt xuống hay của số cây non?', 'Is the 20% of the fallen seeds or of the seedlings?') }
            ],
            hint: bi('Trước hết có bao nhiêu hạt nảy mầm? Trong số đó, phần nào chạm được cây chủ?', 'First, how many seeds sprout? Of those, what part reaches a host?'),
            wrongFeedback: bi('Chưa khớp rồi. Con thử hỏi: mỗi số phần trăm trong đề là tính trên nhóm nào?', 'Not quite. Ask yourself: each percentage is a share of which group?'),
            explain: bi('Số cây non nảy mầm là 3\u00a0000 × 5% = 150 cây. Số cây non chạm được cây chủ là 150 × 20% = 30 cây.', 'Sprouted seedlings = 3\u00a0000 × 5% = 150. Seedlings reaching a host = 150 × 20% = 30.')
          },
          {
            id: 'b8vv-p5',
            type: 'order',
            kind: 'explain',
            prompt: bi(
              'Sắp xếp đúng thứ tự năm chặng từ lúc hạt tơ hồng nảy mầm đến khi phủ sang cây kế bên.',
              'Put the five stages from dodder germination to spreading onto the next plant in order.'
            ),
            figure: {
              svg: figP5,
              alt: bi('Năm ô trống đánh số 1, 2, 3, 4, 5 để xếp thứ tự năm chặng.', 'Five empty numbered boxes 1, 2, 3, 4, 5 for ordering the five stages.')
            },
            items: [
              { id: 's1', text: bi('Hạt tơ hồng nảy mầm sát mặt đất thành cây non mảnh', 'A dodder seed sprouts near the soil into a thin seedling') },
              { id: 's2', text: bi('Cây non vươn lên, ngọn xoay vòng tìm cây gần đó', 'The seedling grows up with its tip circling for a nearby plant') },
              { id: 's3', text: bi('Ngọn dây chạm được cành mềm rồi quấn chặt quanh cành', 'The growing tip touches a soft stem and coils tightly round it') },
              { id: 's4', text: bi('Các giác mút mọc ra và cắm thẳng vô trong cành cây chủ', 'Haustoria grow out and plug straight into the host stem') },
              { id: 's5', text: bi('Dây lấy nước và đường rồi dài thêm, bò sang cây kế bên', 'The vine takes water and sugars, lengthens and spreads onward') }
            ],
            wrongFeedback: bi('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: bi('Chuỗi diễn tiến đi từ hạt nảy mầm → ngọn xoay vòng → chạm và quấn cành → cắm giác mút → hút nước, đường rồi bò sang cây kế.', 'The sequence runs from sprouting → circling tip → touching and coiling → plugging haustoria → drawing sap and spreading to the next plant.')
          },
          {
            id: 'b8vv-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi(
              'Giả sử bảng bốn cách dọn tơ hồng có mức mọc lại 3 tới 82% và bỏ 4 tới 90% cây hoa. Cần mọc lại nhiều nhất 15% và bỏ nhiều nhất 25% cây hoa: chọn cách nào?',
              'Suppose a table of four dodder-clearing methods ranges 3 to 82% regrowth and 4 to 90% flower loss. To keep regrowth ≤ 15% and loss ≤ 25%, which fits?'
            ),
            figure: {
              svg: figP6,
              alt: bi('Bảng bốn cách dọn: A mọc 82% bỏ 4%; B mọc 3% bỏ 90%; C mọc 9% bỏ 18%; D mọc 41% bỏ 35%.', 'Table of four methods: A 82% regrow 4% loss; B 3% regrow 90% loss; C 9% regrow 18% loss; D 41% regrow 35% loss.')
            },
            options: [
              {
                text: bi('Cách A vì số cây hoa phải bỏ đi ít nhất trong cả bảng', 'Method A because it requires removing the fewest flower plants'),
                feedback: bi('Cách A giữ được nhiều hoa nhưng tơ hồng mọc lại tới 82%, vượt xa mức 15%.', 'Method A saves flowers, yet 82% regrowth is far above the 15% limit.')
              },
              {
                text: bi('Cách B vì tỉ lệ tơ hồng mọc lại thấp nhất trong bốn cách', 'Method B because it has the lowest dodder regrowth rate of all'),
                feedback: bi('Cách B diệt dây mạnh nhưng phải bỏ tới 90% cây hoa, vượt xa mức 25%.', 'Method B cuts regrowth, yet losing 90% of flowers exceeds the 25% cap.')
              },
              {
                text: bi('Cách C vì mọc lại 9% và bỏ 18% cây hoa đều đạt mức đặt ra', 'Method C because 9% regrowth and 18% loss both meet the caps'),
                correct: true,
                feedback: bi('Mọc lại 9% là dưới 15% và bỏ 18% cây hoa là dưới 25%: đạt cả hai điều.', 'Regrowth of 9% is under 15% and losing 18% of flowers is under 25%: both are met.')
              },
              {
                text: bi('Cách D vì hai tỉ lệ đều nằm ở khoảng giữa của bảng số liệu', 'Method D because both percentages sit near the middle of the table'),
                feedback: bi('Cách D vừa mọc lại trên 15% vừa bỏ quá 25% cây hoa nên trượt cả hai tiêu chí.', 'Method D fails both limits: regrowth exceeds 15% and loss exceeds 25%.')
              }
            ],
            explain: bi('So cả hai điều kiện: A mọc lại quá cao (82%), B bỏ hoa quá nhiều (90%), D trượt cả hai; chỉ cách C (9% và 18%) đạt yêu cầu.', 'Checking both limits: A regrows too much (82%), B loses too many flowers (90%), D fails both; only C (9% and 18%) qualifies.')
          }
        ]
      },
      apply: {
        intro: bi(
          'Vận dụng hiểu biết về hạt, cây chủ và cách lan của dây tơ hồng vào ba tình huống giả sử ngoài vườn.',
          'Apply what you learned about dodder seeds, hosts and spread to three made-up garden cases.'
        ),
        questions: [
          {
            id: 'b8vv-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi(
              'Giả sử vườn hoa ba năm sạch tơ hồng. Một tháng sau khi đổ thêm xe đất mới vô luống phía đông, chỉ luống đó có dây vàng. Nghi điều gì và kiểm thế nào?',
              'Suppose a flower garden stayed dodder-free for three years. A month after adding new soil to the east bed, only that bed has yellow vine. What to suspect and test?'
            ),
            figure: {
              svg: figA1,
              alt: bi('So sánh luống cũ sạch dây với luống phía đông có dây vàng kèm dấu hỏi.', 'Comparison of clean old beds versus the east bed with yellow dodder and a question mark.')
            },
            options: [
              {
                text: bi('Nghi luống đông nhiều nắng hơn nên dây mau mọc; che lưới nửa luống rồi 2 tuần sau so hai nửa', 'Suspect the east bed gets more sun; shade half of it and compare the halves after 2 weeks'),
                feedback: bi('Ba năm trước luống đông cũng nắng vậy, sao không có dây?', 'The east bed was just as sunny for three years, so why no vine then?')
              },
              {
                text: bi('Nghi nước tưới đem hạt tới; lọc nước tưới luống đông qua vải rồi coi có hạt không', 'Suspect the watering brought seeds; strain the east bed water through cloth and look for seeds'),
                feedback: bi('Mấy luống kia tưới cùng nước, sao không có dây?', 'The other beds get the same water, so why do they have no vine?')
              },
              {
                text: bi('Nghi chim đem hạt tới; giăng lưới trên luống đông rồi coi dây có mọc thêm không', 'Suspect birds brought the seeds; net the east bed and see if more vines appear'),
                feedback: bi('Chim đậu khắp vườn, sao chỉ một luống có dây?', 'Birds land all over the garden, so why only one bed?')
              },
              {
                text: bi('Nghi đất mới lẫn hạt tơ hồng; 3 khay đất mới, 3 khay đất cũ, tưới như nhau, đếm cây non', 'Suspect dodder seeds in the new soil; water 3 new-soil and 3 old-soil trays alike, count sprouts'),
                correct: true,
                feedback: bi('So 3 khay đất mới với 3 khay đất cũ cùng nước và chỗ để kiểm chứng đúng nguồn hạt gây mọc dây.', 'Testing 3 new-soil trays against 3 old-soil controls under equal care verifies the seed source.')
              }
            ],
            explain: bi('Chỉ luống vừa thêm đất mới xuất hiện tơ hồng nên cần nghi đất mới có lẫn hạt; đặt 3 khay đất mới và 3 khay đất cũ chăm như nhau để đối chứng.', 'Only the bed with added soil grew dodder, pointing to seeds in the new soil; 3 new-soil trays versus 3 old-soil controls test this fairly.')
          },
          {
            id: 'b8vv-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: bi(
              'Giả sử muốn biết cây cúc hay cây sả ít bị dây tơ hồng bám hơn. Cách so sánh nào công bằng nhất?',
              'Suppose you want to know whether daisy or lemongrass is less likely to be parasitized by dodder. Which comparison is fairest?'
            ),
            figure: {
              svg: figA2,
              alt: bi('Hai khung chậu cúc và chậu sả đặt cạnh nhau, kèm dấu hỏi cách thử trong 14 ngày.', 'Two frames for daisy pots and lemongrass pots side by side, asking how to test over 14 days.')
            },
            options: [
              {
                text: bi('Đặt 10 chậu cúc ngoài nắng và 10 chậu sả trong bóng râm rồi đếm số chậu bị bám sau 14 ngày', 'Put 10 daisy pots in full sun and 10 lemongrass pots in shade, then count attached pots at 14 days'),
                feedback: bi('Cúc có nắng, sả trong râm: ít bị bám là do cây hay do chỗ?', 'Daisies in sun, lemongrass in shade: is the difference the plant or the place?')
              },
              {
                text: bi('Mỗi loại 10 chậu cùng cỡ, đặt 3 cây non tơ hồng cách gốc như nhau cùng chỗ, đếm sau 14 ngày', 'Use 10 matching pots each, place 3 seedlings equally close in one spot, then count at 14 days'),
                correct: true,
                feedback: bi('Giữ cùng cỡ chậu, số cây non, khoảng cách, chỗ để và lặp 10 chậu mỗi loại giúp so sánh công bằng.', 'Matching pot size, seedling count, spacing, light and 10 pots each gives a fair comparison.')
              },
              {
                text: bi('Đặt 10 cây non tơ hồng vào 1 chậu cúc lớn và 1 cây non vào 1 chậu sả nhỏ rồi xem sau 14 ngày', 'Place 10 dodder seedlings in 1 large daisy pot and 1 seedling in 1 small lemongrass pot for 14 days'),
                feedback: bi('Hai bên có cùng số chậu, số cây non không?', 'Do both sides have the same number of pots and seedlings?')
              },
              {
                text: bi('Chỉ đặt 3 cây non vô mỗi chậu cúc, còn chậu sả thì để trống rồi nhìn mà đoán', 'Put 3 seedlings in each daisy pot, leave the lemongrass pots empty and just guess'),
                feedback: bi('Chậu sả không có tơ hồng thì lấy gì mà so?', 'With no dodder near the lemongrass, what would you compare?')
              }
            ],
            explain: bi('So sánh công bằng cần 10 chậu cùng cỡ cho mỗi loài, đặt cùng 3 cây non cách gốc như nhau ở cùng một chỗ và đếm sau 14 ngày.', 'A fair test uses 10 matching pots per species, 3 seedlings at equal distance in the same spot, and counts attached pots after 14 days.')
          },
          {
            id: 'b8vv-a3',
            type: 'open',
            kind: 'explain',
            prompt: bi(
              'Em nhỏ giật một nắm dây tơ hồng, định quăng lên hàng rào cây nhà hàng xóm cho đẹp. Con sẽ nói gì và làm gì?',
              'A younger child pulls off a handful of golden dodder to toss onto a neighbour’s hedge for looks. What will you say and do?'
            ),
            figure: {
              svg: figA3,
              alt: bi('Nắm dây vàng cam hướng nét đứt về phía hàng rào xanh, kèm dấu hỏi xử lí.', 'Handful of yellow-orange vine with a dashed line toward a green hedge and a question mark.')
            },
            points: [
              bi('Kêu em dừng lại ngay, đừng quăng lên hàng rào nhà hàng xóm.', 'Tell the child to stop right away and not toss it onto the hedge.'),
              bi('Giải thích đoạn dây đứt đụng cây khoẻ vẫn có khi bám lại và lan ra.', 'Explain a broken piece touching a healthy plant can still attach and spread.'),
              bi('Bỏ hết vô bịch ni lông cột kín, rửa tay rồi báo người lớn xử lí.', 'Seal all pieces in a plastic bag, wash hands and tell an adult.')
            ],
            model: bi(
              'Đừng quăng lên hàng rào nha em! Đoạn dây tơ hồng đứt mà đụng trúng cành cây khoẻ vẫn có khi bám lại rồi lan khắp vườn nhà người ta đó. Mình bỏ hết vô bịch ni lông cột kín, rồi đi rửa tay và kêu người lớn dọn giùm.', 'Stop, do not toss it on their hedge! Even a broken piece of dodder touching a healthy plant can attach and spread across their garden. Let us seal it all in a plastic bag, wash our hands and tell an adult.'
            ),
            explain: bi('Đoạn dây tơ hồng mới giật vẫn có thể bám lại cây khoẻ; cần ngăn em quăng, gói kín bỏ rác, rửa tay sạch và báo người lớn.', 'Freshly pulled dodder pieces can still attach to healthy plants; stop the toss, bag it tightly, wash hands and tell an adult.')
          }
        ],
        mission: bi(
          'Hoạt động trên giấy tại nhà (không đi hái dây tơ hồng): kẻ bảng 9 × 9 ô, chấm cây non ở ô giữa và tô xanh 8 ô bất kì làm cây chủ. Tung xúc xắc (1 lên, 2 xuống, 3 trái, 4 phải, 5 và 6 đứng yên), mỗi lần tung là 1 ngày, tối đa 10 ngày. Chơi 10 lượt đếm số lượt chạm ô xanh; tô thêm 8 ô xanh nữa rồi chơi lại 10 lượt; viết 2 câu: hàng rào dày hay thưa thì tơ hồng dễ sống hơn, và vì sao.',
          'Paper-only home activity (do not pick dodder): draw a 9 × 9 grid, mark a seedling at the centre and shade 8 random cells green as hosts. Roll a die (1 up, 2 down, 3 left, 4 right, 5–6 stay); each roll is 1 day, max 10 days. Play 10 rounds counting hits; shade 8 more green cells and play 10 rounds again; write 2 sentences on whether a dense or sparse hedge helps dodder survive and why.'
        )
      },
      review: {
        cards: [
          {
            id: 'b8vv-r1',
            front: bi('Vì sao cây non dây tơ hồng chỉ có 5 tới 10 ngày để tìm cây chủ?', 'Why does a dodder seedling have only 5 to 10 days to find a host?'),
            back: bi('Nó gần như không có diệp lục nên không tự quang hợp đủ; đồ ăn ít ỏi trong hạt hết rất nhanh.', 'It has almost no chlorophyll to photosynthesise, so the tiny food store in its seed runs out fast.')
          },
          {
            id: 'b8vv-r2',
            front: bi('Cây non tơ hồng tìm cây chủ và lấy đồ ăn bằng cách nào?', 'How does dodder find a host and take food from it?'),
            back: bi('Ngọn xoay vòng vươn về phía mùi và ánh sáng của cây khác, quấn quanh cành rồi cắm giác mút lấy nước và đường.', 'Its tip circles toward another plant’s scent and light, coils round a stem and plugs haustoria in for water and sugars.')
          },
          {
            id: 'b8vv-r3',
            front: bi('Quan hệ giữa dây tơ hồng và cây chủ gọi là gì?', 'What is the relationship between dodder and its host plant called?'),
            back: bi('Quan hệ kí sinh: dây tơ hồng có lợi vì lấy được nước và đường, còn cây chủ bị thiệt và yếu đi.', 'Parasitism: dodder benefits by taking water and sugars while the host plant is harmed.')
          },
          {
            id: 'b8vv-r4',
            front: bi('Hạt dây tơ hồng có thể nằm chờ trong đất bao lâu?', 'How long can dodder seeds stay alive in soil?'),
            back: bi('Hạt tơ hồng có thể nằm trong đất hơn 20 năm mà vẫn nảy mầm được khi gặp điều kiện thuận lợi.', 'Dodder seeds can stay in soil for over 20 years and still germinate when conditions suit.')
          },
          {
            id: 'b8vv-r5',
            front: bi('Quy tắc an toàn khi gặp dây tơ hồng ngoài vườn là gì?', 'What is the safety rule when you see dodder outdoors?'),
            back: bi('Đừng tự hái, tự nếm hay nấu nước dây tơ hồng. Lỡ nuốt hay khó thở: gọi 115 hoặc 113. Việc phun thuốc là của người lớn.', 'Never pick, taste or boil dodder vine. If swallowed or breathing is hard, call 115 or 113. Only adults handle sprays.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
