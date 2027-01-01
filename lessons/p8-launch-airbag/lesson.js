/*
 * p8-launch-airbag v1 — Sà lan thép lăn ra sông trên túi hơi: sao túi cao su không nổ?
 * Bài mở rộng KHTN 8 (Vật lí — Áp suất), nối từ p8-pressure và p8-fluid-pressure.
 *
 * Nguồn đã kiểm (đọc 2026-12-31, dùng trích dẫn / số liệu làm tròn, không sao chép nguyên văn):
 * - ISO 14409:2011: cdn.standards.iteh.ai/samples/54715/fa085cfe87a64306ad19a58efb57b776/ISO-14409-2011.pdf [trích] — áp suất làm việc 60 tới 245 kPa; mỗi mét chiều dài túi đỡ 110 tới 219 kN (~11 tới 22 tấn); sức đỡ mỗi mét bằng bề rộng phần chạm nhân áp suất trong túi.
 * - ISO 17682:2013: cdn.standards.iteh.ai/samples/60260/0444f6e041284ac990b8a229d3f45679/ISO-17682-2013.pdf [trích] — tàu có đáy phẳng đủ rộng cho túi chạm; dọn mẩu hàn, cạnh sắc dưới đáy; dùng tời và cáp thép giữ tàu.
 * - An toàn: Borneo Post 2014, www.theborneopost.com/2014/08/21/dockyard-worker-killed-when-ship-launching-airbag-burst/ [trích] — túi khí từng bung gây tai nạn cho người đứng gần (trong bài chỉ nhắc đứng ngoài rào). Số cấp cứu 114, 115 hoặc 113 theo QĐ 1166/QĐ-TTg.
 * - Ghi chú: các con số bài tập trong bài ghi rõ "giả sử".
 * - Video YouTube kiểm chứng ngày 2027-01-02: Thầy Nguyễn Chí Sơn (IUxH9sINqRc), SEA & SHIP (lMhVCwjZMCQ).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  var t = KL.svg.t;
  function card(w, h, inner) { return KL.svg.card(inner, h); }

  /* ===== Helper SVGs (Rule 91: width 400, size >= 22, padding >= 6px) ===== */

  function figHook() {
    var b = '';
    b += '<rect x="12" y="14" width="376" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="20" y="138" width="230" height="22" rx="3" fill="#d6b88c"/>';
    b += '<rect x="250" y="138" width="130" height="22" rx="3" fill="#7dd3fc"/>';
    b += '<polygon points="36,70 210,70 236,96 36,96" fill="#475569" stroke="#1e293b" stroke-width="2"/>';
    [72, 134, 196].forEach(function (cx) {
      b += '<ellipse cx="' + cx + '" cy="118" rx="22" ry="15" fill="#bae6fd" stroke="#0f172a" stroke-width="3"/>';
      b += '<line x1="' + (cx - 14) + '" y1="101" x2="' + (cx + 14) + '" y2="101" stroke="#dc2626" stroke-width="3.5"/>';
    });
    b += t(315, 92, '?', '?', { size: 38, weight: 800, fill: '#dc2626' });
    b += t(200, 180, 'Sao túi không nổ?', 'Why not burst?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 224, b);
  }

  function figAirPush() {
    var b = '';
    b += '<rect x="14" y="14" width="372" height="198" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<circle cx="200" cy="94" r="46" fill="#bae6fd" stroke="#0f172a" stroke-width="3.5"/>';
    [[200, 94, 200, 56], [200, 94, 200, 132], [200, 94, 162, 94], [200, 94, 238, 94]].forEach(function (a) {
      b += KL.svg.arrow(a[0], a[1], a[2], a[3], '#16a34a', 3);
    });
    b += t(200, 174, 'Khí ép ra mọi phía', 'Air pushes all ways', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 226, b);
  }

  function figFlatWide() {
    var b = '';
    b += '<rect x="14" y="14" width="372" height="198" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="44" y="48" width="312" height="26" rx="4" fill="#475569" stroke="#1e293b" stroke-width="2"/>';
    b += '<ellipse cx="200" cy="108" rx="92" ry="28" fill="#bae6fd" stroke="#0f172a" stroke-width="3.5"/>';
    b += '<line x1="128" y1="80" x2="272" y2="80" stroke="#dc2626" stroke-width="4.5"/>';
    b += KL.svg.arrow(200, 128, 200, 86, '#16a34a', 4);
    b += t(200, 174, 'Bẹp ra: S rộng lên', 'Flattens: wider S', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 226, b);
  }

  function figBalance() {
    var b = '';
    b += '<rect x="14" y="14" width="372" height="198" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>';
    b += '<rect x="64" y="64" width="272" height="26" rx="4" fill="#475569" stroke="#1e293b" stroke-width="2"/>';
    b += '<ellipse cx="200" cy="118" rx="82" ry="22" fill="#bae6fd" stroke="#0f172a" stroke-width="3.5"/>';
    b += '<line x1="138" y1="96" x2="262" y2="96" stroke="#dc2626" stroke-width="4"/>';
    b += KL.svg.arrow(160, 28, 160, 62, '#dc2626', 4);
    b += KL.svg.arrow(240, 134, 240, 100, '#16a34a', 4);
    b += t(200, 176, 'Lực nâng = trọng lượng', 'Lift = weight', { size: 22, weight: 700, fill: '#14532d' });
    return card(400, 226, b);
  }

  function figRealNum() {
    var b = '';
    b += t(200, 26, 'Tiêu chuẩn quốc tế', 'International standard', { size: 22, weight: 700, fill: '#0f172a' });
    b += '<rect x="16" y="62" width="368" height="58" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>';
    b += t(200, 86, '1 m túi: 11–22 tấn', '1 m bag: 11–22 t', { size: 22, weight: 700, fill: '#14532d' });
    b += '<rect x="16" y="132" width="368" height="58" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>';
    b += t(200, 154, 'Áp suất: 60–245 kPa', 'Pressure: 60–245 kPa', { size: 22, weight: 700, fill: '#1e3a8a' });
    return card(400, 208, b);
  }

  function figMultiPly() {
    var b = '';
    b += '<rect x="14" y="14" width="372" height="198" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="64" y="48" width="272" height="22" rx="4" fill="#0f172a"/>';
    b += '<rect x="64" y="74" width="272" height="16" rx="3" fill="#f59e0b"/>';
    b += '<rect x="64" y="94" width="272" height="16" rx="3" fill="#f59e0b"/>';
    b += '<rect x="64" y="114" width="272" height="22" rx="4" fill="#0f172a"/>';
    b += t(200, 174, 'Nhiều lớp sợi bền', 'Many tough cord plies', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 226, b);
  }

  function figSafeLimit() {
    var b = '';
    b += '<rect x="14" y="18" width="372" height="172" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5"/>';
    b += t(200, 68, 'Luôn đứng ngoài rào', 'Stay outside the fence', { size: 22, weight: 700, fill: '#991b1b' });
    b += t(200, 134, 'Gọi 114, 115 hoặc 113', 'Call 114, 115 or 113', { size: 22, fill: '#7f1d1d' });
    return card(400, 208, b);
  }

  function figSummaryMap() {
    var b = '';
    b += '<rect x="10" y="18" width="120" height="176" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>';
    b += t(70, 74, 'F=p×S', 'F=p×S', { size: 22, weight: 700, fill: '#1e3a8a' });
    b += t(70, 140, 'S rộng', 'Wide S', { size: 22, fill: '#1d4ed8' });
    b += '<rect x="140" y="18" width="120" height="176" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>';
    b += t(200, 74, 'Túi bẹp', 'Bag flat', { size: 22, weight: 700, fill: '#14532d' });
    b += t(200, 140, 'Đủ nâng', 'Holds up', { size: 22, fill: '#166534' });
    b += '<rect x="270" y="18" width="120" height="176" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>';
    b += t(330, 74, 'An toàn', 'Be safe', { size: 22, weight: 700, fill: '#991b1b' });
    b += t(330, 140, 'Đứng xa', 'Stay back', { size: 22, fill: '#7f1d1d' });
    return card(400, 212, b);
  }

  /* ===== Question figures (neutral, one ? each, no answer leaks) ===== */

  function figC1() {
    var b = '';
    b += '<rect x="12" y="16" width="166" height="182" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="222" y="16" width="166" height="182" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="26" y="48" width="138" height="20" rx="3" fill="#475569"/>';
    [48, 78, 108, 138].forEach(function (x) {
      b += '<ellipse cx="' + x + '" cy="84" rx="12" ry="12" fill="#bae6fd" stroke="#0f172a" stroke-width="2.5"/>';
    });
    b += t(95, 144, '10 túi', '10 bags', { size: 22, weight: 700, fill: '#0f172a' });
    b += '<rect x="236" y="54" width="138" height="20" rx="3" fill="#475569"/>';
    [262, 305, 348].forEach(function (x) {
      b += '<ellipse cx="' + x + '" cy="88" rx="16" ry="8" fill="#bae6fd" stroke="#0f172a" stroke-width="2.5"/>';
    });
    b += t(305, 144, '8 túi', '8 bags', { size: 22, weight: 700, fill: '#0f172a' });
    b += t(200, 114, '?', '?', { size: 32, weight: 800, fill: '#334155' });
    return card(400, 214, b);
  }

  function figC2() {
    var b = '';
    b += '<rect x="14" y="16" width="372" height="184" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="44" y="54" width="132" height="22" rx="3" fill="#475569"/>';
    b += '<ellipse cx="110" cy="100" rx="44" ry="18" fill="#bae6fd" stroke="#0f172a" stroke-width="3"/>';
    b += '<line x1="78" y1="80" x2="142" y2="80" stroke="#dc2626" stroke-width="3.5"/>';
    b += t(110, 152, 'Bơm thêm', 'More air', { size: 22, weight: 700, fill: '#0f172a' });
    b += '<rect x="220" y="36" width="146" height="144" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>';
    b += t(293, 96, '?', '?', { size: 34, weight: 800, fill: '#334155' });
    b += t(293, 146, 'Đo sao?', 'How test?', { size: 22, fill: '#334155' });
    return card(400, 216, b);
  }

  function figP1() {
    var b = '';
    b += '<rect x="14" y="16" width="372" height="184" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="20" y="36" width="192" height="144" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>';
    b += t(116, 76, 'S rất rộng', 'Very wide S', { size: 22, weight: 700, fill: '#0f172a' });
    b += t(116, 136, 'Lực F lớn', 'Large force F', { size: 22, fill: '#334155' });
    b += '<rect x="226" y="36" width="144" height="144" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>';
    b += t(298, 118, '?', '?', { size: 38, weight: 800, fill: '#334155' });
    return card(400, 216, b);
  }

  function figP2() {
    var b = '';
    b += '<rect x="14" y="16" width="372" height="184" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="24" y="36" width="184" height="144" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>';
    b += t(116, 76, 'Khí nhẹ kéo', 'Light air pulls', { size: 22, weight: 700, fill: '#0f172a' });
    b += t(116, 136, 'tàu bay lên?', 'ship up?', { size: 22, fill: '#334155' });
    b += '<rect x="228" y="36" width="142" height="144" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>';
    b += t(299, 118, '?', '?', { size: 38, weight: 800, fill: '#334155' });
    return card(400, 216, b);
  }

  function figP3() {
    var b = '';
    b += '<rect x="14" y="16" width="372" height="184" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="34" y="54" width="160" height="24" rx="3" fill="#475569"/>';
    b += '<polygon points="106,78 122,78 114,96" fill="#0f172a"/>';
    b += '<ellipse cx="114" cy="122" rx="48" ry="20" fill="#bae6fd" stroke="#0f172a" stroke-width="3"/>';
    b += t(114, 168, 'Mẩu nhọn', 'Sharp burr', { size: 22, weight: 700, fill: '#0f172a' });
    b += '<rect x="226" y="36" width="144" height="144" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>';
    b += t(298, 118, '?', '?', { size: 38, weight: 800, fill: '#334155' });
    return card(400, 216, b);
  }

  function figP4() {
    var b = '';
    var tiles = [
      { x: 14, y: 14, vi: '1 800 000 N', en: '1,800,000 N' },
      { x: 206, y: 14, vi: '100 000 Pa', en: '100,000 Pa' },
      { x: 14, y: 112, vi: '3 m² / túi', en: '3 m² / bag' },
      { x: 206, y: 112, vi: '? túi', en: '? bags' }
    ];
    tiles.forEach(function (ti) {
      b += '<rect x="' + ti.x + '" y="' + ti.y + '" width="180" height="84" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>';
      b += t(ti.x + 90, ti.y + 38, ti.vi, ti.en, { size: 22, weight: 700, fill: '#0f172a' });
    });
    return card(400, 210, b);
  }

  function figP5() {
    var b = '';
    [15, 91, 167, 243, 319].forEach(function (x, i) {
      b += '<rect x="' + x + '" y="56" width="66" height="68" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>';
      b += t(x + 33, 98, String(i + 1), String(i + 1), { size: 26, weight: 800, fill: '#334155' });
    });
    return card(400, 180, b);
  }

  function figP6() {
    var b = '';
    b += '<rect x="12" y="14" width="376" height="246" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<line x1="12" y1="74" x2="388" y2="74" stroke="#cbd5e1" stroke-width="2"/>';
    b += t(56, 40, 'Loại', 'Type', { size: 22, weight: 700, fill: '#0f172a' });
    b += t(184, 40, 'Đỡ (tấn)', 'Load (t)', { size: 22, weight: 700, fill: '#0f172a' });
    b += t(314, 40, 'Thuê', 'Cost', { size: 22, weight: 700, fill: '#0f172a' });
    var rows = [
      { y: 86, k: 'A', load: 74, cost: 5 },
      { y: 128, k: 'B', load: 128, cost: 14 },
      { y: 170, k: 'C', load: 96, cost: 7 },
      { y: 212, k: 'D', load: 81, cost: 11 }
    ];
    rows.forEach(function (r) {
      b += '<rect class="trow" data-way="' + r.k + '" data-load="' + r.load + '" data-cost="' + r.cost + '" x="20" y="' + r.y + '" width="360" height="36" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>';
      b += t(56, r.y + 24, r.k, r.k, { size: 22, weight: 700, fill: '#334155' });
      b += t(184, r.y + 24, String(r.load), String(r.load), { size: 22, fill: '#334155' });
      b += t(320, r.y + 24, String(r.cost), String(r.cost), { size: 22, fill: '#334155' });
    });
    b += t(200, 286, 'Loại nào hợp cả hai mức?', 'Which type meets both?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 326, b);
  }

  function figA1() {
    var b = '';
    b += '<rect x="14" y="16" width="372" height="184" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="26" y="48" width="164" height="22" rx="3" fill="#475569"/>';
    b += '<ellipse cx="64" cy="92" rx="18" ry="14" fill="#bae6fd" stroke="#0f172a" stroke-width="2.5"/>';
    b += '<ellipse cx="108" cy="96" rx="22" ry="8" fill="#bae6fd" stroke="#0f172a" stroke-width="2.5"/>';
    b += '<ellipse cx="152" cy="92" rx="18" ry="14" fill="#bae6fd" stroke="#0f172a" stroke-width="2.5"/>';
    b += t(108, 150, 'Túi số 4 bẹp', 'Bag 4 flattens', { size: 22, weight: 700, fill: '#0f172a' });
    b += '<rect x="220" y="34" width="150" height="148" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>';
    b += t(295, 92, '?', '?', { size: 34, weight: 800, fill: '#334155' });
    b += t(295, 146, 'Kiểm sao?', 'How check?', { size: 22, fill: '#334155' });
    return card(400, 216, b);
  }

  function figA2() {
    var b = '';
    b += '<rect x="12" y="16" width="166" height="182" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="222" y="16" width="166" height="182" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<ellipse cx="95" cy="82" rx="34" ry="20" fill="#bae6fd" stroke="#0f172a" stroke-width="3"/>';
    b += t(95, 148, '4 lớp sợi', '4-ply bag', { size: 22, weight: 700, fill: '#0f172a' });
    b += '<ellipse cx="305" cy="82" rx="34" ry="20" fill="#bae6fd" stroke="#0f172a" stroke-width="4.5"/>';
    b += t(305, 148, '6 lớp sợi', '6-ply bag', { size: 22, weight: 700, fill: '#0f172a' });
    b += t(200, 108, '?', '?', { size: 32, weight: 800, fill: '#334155' });
    return card(400, 214, b);
  }

  function figA3() {
    var b = '';
    b += '<rect x="14" y="16" width="372" height="184" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="26" y="30" width="174" height="156" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>';
    b += '<line x1="42" y1="108" x2="184" y2="108" stroke="#475569" stroke-width="3" stroke-dasharray="6 4"/>';
    b += t(113, 62, 'Dây rào', 'Fence rope', { size: 22, weight: 700, fill: '#0f172a' });
    b += t(113, 144, 'Sắp thả tàu', 'Launch time', { size: 22, fill: '#334155' });
    b += '<rect x="220" y="42" width="150" height="132" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>';
    b += t(295, 92, '?', '?', { size: 34, weight: 800, fill: '#334155' });
    b += t(295, 142, 'Làm gì?', 'Do what?', { size: 22, fill: '#334155' });
    return card(400, 216, b);
  }

  /* ===== Lesson registration ===== */

  KL.registerLesson({
    id: 'p8-launch-airbag',
    version: 1,
    subject: 'physics',
    grade: 8,
    title: {
      vi: 'Sà lan thép lăn ra sông trên túi hơi: sao túi cao su không nổ?',
      en: 'A steel barge rolls to the river on air bags: why do the rubber bags not burst?'
    },
    summary: {
      vi: 'Bài mở rộng về áp suất: vì sao túi cao su đầy hơi đỡ nổi sà lan thép mà không nổ?',
      en: 'A pressure extension: how do rubber air bags hold up a heavy steel barge without bursting?'
    },
    terms: [
      { vi: 'áp lực', en: 'pressing force' },
      { vi: 'áp suất', en: 'pressure' },
      { vi: 'diện tích bị ép', en: 'area pressed' },
      { vi: 'trọng lượng', en: 'weight' },
      { vi: 'Pa', en: 'Pa' },
      { vi: 'N', en: 'N' },
      { vi: 'm²', en: 'm²' }
    ],
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'Thầy Nguyễn Chí Sơn',
        verified: '2027-01-02',
        title: {
          vi: 'Áp suất lớp 8: công thức và bài tập mẫu',
          en: 'Grade 8 pressure: the formula and worked examples (in Vietnamese)'
        },
        url: 'https://www.youtube.com/watch?v=IUxH9sINqRc'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'SEA & SHIP',
        verified: '2027-01-02',
        title: {
          vi: 'Túi khí đỡ và thả tàu lớn ra sao? (tiếng Anh)',
          en: 'How can airbags hold and launch a huge ship?'
        },
        url: 'https://www.youtube.com/watch?v=lMhVCwjZMCQ'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Ở xưởng đóng tàu ven sông, chiếc sà lan thép nặng mấy trăm tấn nằm trên bờ. Thợ luồn mấy túi cao su dài xuống dưới đáy, bơm hơi nâng tàu lên rồi cho lăn xuống sông.',
          en: 'At a riverside shipyard, a steel barge weighing hundreds of tonnes sits on land. Workers slide long rubber bags under the hull, inflate them, and roll the barge into the river.'
        },
        figure: {
          svg: figHook(),
          alt: {
            vi: 'Sà lan thép xám đậm nằm trên ba túi cao su xanh nhạt viền đen, phần chạm vạch đỏ, lăn trên bến dốc ra sông kèm dấu hỏi.',
            en: 'A dark grey steel barge resting on three light blue black-rimmed air bags with red contact patches on a slipway beside a river and a question mark.'
          }
        },
        prompt: {
          vi: 'Túi chỉ bơm đầy hơi, sao lại đỡ nổi cả sà lan thép mà không nổ?',
          en: 'The bags are filled only with air, so why do they hold a steel barge without bursting?'
        },
        options: [
          {
            text: {
              vi: 'Bên trong túi có lõi thép đặc ẩn sẵn, còn hơi chỉ để tạo dáng tròn bên ngoài',
              en: 'Each bag hides a solid steel core inside while air only shapes the outer wall'
            }
          },
          {
            text: {
              vi: 'Túi bẹp ra tạo diện tích chạm rất rộng nên áp suất vừa phải vẫn sinh lực nâng lớn',
              en: 'Flattening widens the contact area so moderate air pressure creates huge lifting force'
            }
          },
          {
            text: {
              vi: 'Nước sông hút sà lan xuống nên túi cao su hầu như không chịu trọng lượng nào',
              en: 'River water pulls the barge down so the rubber bags carry almost no weight at all'
            }
          },
          {
            text: {
              vi: 'Thợ bơm áp suất nhỏ hơn không khí bên ngoài để túi hút chặt vào đáy sà lan',
              en: 'Workers keep air pressure lower than outside air so bags stick to the barge bottom'
            }
          }
        ],
        answer: 1,
        reveal: {
          vi: 'Khi sà lan đè xuống, túi bẹp ra làm diện tích chạm S rất rộng. Lực nâng F = p × S trở nên rất lớn ngay cả khi áp suất khí p chỉ ở mức vừa phải, nên vỏ túi nhiều lớp sợi vẫn chịu nổi.',
          en: 'When the barge presses down, the bags flatten and widen the contact area S. Lifting force F = p × S becomes huge even at moderate air pressure p, which the multi-ply rubber walls handle safely.'
        }
      },

      explore: {
        intro: {
          vi: 'Con thử hai trò chơi với các tình huống giả sử quanh túi hơi đỡ tàu. Đoán trước rồi mới thấy kết quả; mỗi câu chỉ tính lần đoán đầu.',
          en: 'Try two games using supposed cases around ship-launching air bags. Predict first before seeing the result; only the first guess counts.'
        },
        widget: 'p8-launch-airbag/lab',
        tasks: [
          {
            id: 'p8pb-t1', auto: true,
            text: {
              vi: 'Ở trò “Mỗi túi bẹp ít hơn hay nhiều hơn?”, đoán đúng ngay lần đầu ở 4 câu.',
              en: 'In “Does each bag flatten less or more?”, get 4 cases right on the first guess.'
            }
          },
          {
            id: 'p8pb-t2', auto: true,
            text: {
              vi: 'Ở trò “Cái gì đang đỡ vật?”, đoán đúng ngay lần đầu ở 4 câu.',
              en: 'In “What is holding the object up?”, get 4 cases right on the first guess.'
            }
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
                  vi: 'Khí bị nén trong túi ép ra mọi phía với **áp suất** p, đo bằng **Pa**.',
                  en: 'Compressed air inside the bag pushes outward in all directions with **pressure** p, in **Pa**.'
                },
                svg: figAirPush(),
                alt: {
                  vi: 'Mặt cắt tròn của túi hơi viền đen, ruột xanh nhạt với bốn mũi tên xanh lá chỉ đều ra mọi phía.',
                  en: 'Round cross-section of a black-rimmed light blue air bag with four green arrows pushing outward.'
                }
              },
              {
                text: {
                  vi: 'Chỗ túi chạm đáy tàu, khí ép lên **áp lực** F = p × S trên **diện tích bị ép** S (**m²**).',
                  en: 'Where the bag meets the hull, air pushes up with **force** F = p × S over **contact area** S (**m²**).'
                },
                svg: figFlatWide(),
                alt: {
                  vi: 'Túi hơi bẹp dưới đáy sà lan xám đậm, phần chạm vạch đỏ rộng, mũi tên xanh lá hướng lên.',
                  en: 'A flattened air bag under a dark grey hull with a wide red contact line and green upward arrow.'
                }
              },
              {
                text: {
                  vi: 'Túi bẹp dần cho tới khi tổng lực nâng bằng **trọng lượng** sà lan (đo bằng **N**) thì ngừng.',
                  en: 'The bag flattens until total lifting force equals the barge’s **weight** (in **N**), then stops.'
                },
                svg: figBalance(),
                alt: {
                  vi: 'Sà lan nằm cân bằng trên túi bẹp: mũi tên đỏ trọng lượng chỉ xuống bằng mũi tên xanh lá lực nâng chỉ lên.',
                  en: 'Balanced barge on a flattened bag: red downward weight arrow matches green upward lift arrow.'
                }
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'p8pb-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Giả sử sà lan nằm yên trên 10 túi giống nhau. Thợ rút bớt 2 túi, sà lan không chạm đất nhưng 8 túi còn lại đều bẹp hơn trước. Vì sao?',
                en: 'Suppose a barge rests on 10 identical bags. Workers remove 2 bags; the hull stays off the ground, but all 8 remaining bags flatten more. Why?'
              },
              figure: {
                svg: figC1(),
                alt: {
                  vi: 'Bên trái là sà lan nằm trên 10 túi tròn hơn; bên phải là cùng sà lan trên 8 túi bẹp hơn, ở giữa có dấu hỏi.',
                  en: 'Left: barge on 10 rounder bags; right: same barge on 8 flatter bags, with a question mark between.'
                }
              },
              options: [
                {
                  text: {
                    vi: 'Rút bớt 2 túi làm chiếc sà lan thép bên trên tự nhiên nặng thêm nhiều tấn',
                    en: 'Removing 2 bags makes the steel barge on top weigh many tonnes more'
                  },
                  feedback: {
                    vi: 'Trọng lượng chiếc sà lan có đổi khi ta chỉ lấy bớt hai túi bên dưới không?',
                    en: 'Does the barge’s own weight change just because two bags underneath are removed?'
                  }
                },
                {
                  text: {
                    vi: 'Mỗi túi phải gánh phần nặng hơn nên bẹp thêm để phần chạm S rộng ra',
                    en: 'Each bag carries more weight, so it flattens further to widen contact area S'
                  },
                  correct: true,
                  feedback: {
                    vi: 'Chỉ còn 8 túi chia nhau cả trọng lượng sà lan, nên từng túi phải mở rộng diện tích chạm để đủ lực nâng.',
                    en: 'Only 8 bags now share the barge’s weight, so each bag widens its contact area to lift more.'
                  }
                },
                {
                  text: {
                    vi: 'Hơi trong cả 8 túi còn lại chạy bớt ra ngoài đúng lúc thợ kéo 2 túi kia ra',
                    en: 'Air leaks out of all 8 remaining bags the moment workers pull out the other 2'
                  },
                  feedback: {
                    vi: 'Mười túi là các túi tách rời nhau; rút hai túi có làm van của tám túi kia mở ra không?',
                    en: 'All ten bags are separate; does removing two bags open the valves of the other eight?'
                  }
                },
                {
                  text: {
                    vi: 'Nền đất bên dưới lún sâu xuống đồng đều nên làm 8 túi bị kéo bẹp theo',
                    en: 'The ground beneath sinks evenly and pulls all 8 remaining bags flatter'
                  },
                  feedback: {
                    vi: 'Nếu mặt đất chỉ hạ thấp xuống đều, khoảng cách giữa đáy tàu và đất có tự hẹp lại không?',
                    en: 'If the ground merely lowered evenly, would the gap between hull and ground shrink on its own?'
                  }
                }
              ],
              explain: {
                vi: 'Trọng lượng sà lan không đổi nhưng chia cho 8 túi thay vì 10 túi. Mỗi túi phải gánh nặng hơn nên bẹp thêm để mở rộng diện tích chạm S, tạo đủ lực nâng F = p × S.',
                en: 'The barge weighs the same, now shared by 8 bags instead of 10. Each bag carries more load and flattens further to widen contact area S for enough lift F = p × S.'
              }
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Theo tiêu chuẩn quốc tế, 1 m dài túi đỡ chừng 110–219 nghìn N (11–22 tấn), áp suất 60–245 kPa.',
                  en: 'By international standards, 1 m of bag lifts ~110–219 kN (11–22 t) at 60–245 kPa.'
                },
                svg: figRealNum(),
                alt: {
                  vi: 'Hai khung số liệu tiêu chuẩn quốc tế: 1 mét túi đỡ 11 đến 22 tấn; áp suất làm việc 60 đến 245 kPa.',
                  en: 'Two boxes of international standard figures: 1 m bag lifts 11–22 tonnes; working pressure 60–245 kPa.'
                }
              },
              {
                text: {
                  vi: 'Vỏ túi có nhiều lớp sợi bền kẹp giữa cao su nên chịu được áp suất đó khi bơm đúng mức.',
                  en: 'Many tough cord layers between rubber sheets hold that pressure when inflated within safe limits.'
                },
                svg: figMultiPly(),
                alt: {
                  vi: 'Mặt cắt vỏ túi khí gồm các lớp sợi bền màu vàng kẹp giữa hai lớp cao su đen dày.',
                  en: 'Cross-section of an air bag wall showing yellow cord layers sandwiched between thick black rubber.'
                }
              },
              {
                text: {
                  vi: 'Bơm quá mức cho phép hoặc dùng túi đã hư thì túi vẫn có thể bung rất nguy hiểm.',
                  en: 'Over-inflating beyond safe limits or using a damaged bag can still cause a dangerous burst.'
                },
                svg: figSafeLimit(),
                alt: {
                  vi: 'Khung cảnh báo an toàn: luôn đứng ngoài rào, nếu có người bị đè gọi 114, 115 hoặc 113.',
                  en: 'Safety warning box: always stay outside the fence; call 114, 115, or 113 if someone is pinned.'
                }
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'p8pb-c2',
              type: 'mcq',
              kind: 'real-world',
              prompt: {
                vi: 'Giả sử muốn biết riêng việc bơm thêm hơi làm phần chạm hẹp lại hay rộng ra. Cách thử nào chắc chắn nhất?',
                en: 'Suppose you want to test whether pumping more air alone narrows or widens the contact patch. Which test is most reliable?'
              },
              figure: {
                svg: figC2(),
                alt: {
                  vi: 'Bên trái là túi hơi bơm thêm dưới khối nặng với phần chạm vạch đỏ; bên phải là khung hỏi cách đo.',
                  en: 'Left: an air bag pumped with more air under a load showing the red contact line; right: a box asking how to test.'
                }
              },
              options: [
                {
                  text: {
                    vi: 'Dùng một túi và một khối nặng như nhau, bơm 5 mức áp suất, mỗi mức đo bề rộng chạm 3 lần',
                    en: 'Use one bag and the same load, pump 5 pressure levels, and measure contact width 3 times each'
                  },
                  correct: true,
                  feedback: {
                    vi: 'Giữ nguyên cùng túi và khối nặng, chỉ thay đổi áp suất và đo lặp lại 3 lần giúp thấy rõ tác động của việc bơm hơi.',
                    en: 'Keeping the same bag and load while varying only pressure with 3 repeated readings isolates the effect cleanly.'
                  }
                },
                {
                  text: {
                    vi: 'Mỗi lần bơm lên một mức áp suất mới lại chất thêm một khối nặng khác lên trên túi',
                    en: 'Each time you pump to a new pressure level, stack a different extra load onto the bag'
                  },
                  feedback: {
                    vi: 'Đổi cùng lúc cả áp suất lẫn khối nặng thì sao biết phần chạm đổi là do yếu tố nào?',
                    en: 'If both pressure and load change together, how can you tell which one changed the contact patch?'
                  }
                },
                {
                  text: {
                    vi: 'Thử 5 mức áp suất khác nhau trên 5 chiếc túi có cỡ to nhỏ khác nhau để tiết kiệm thời gian',
                    en: 'Try 5 different pressure levels on 5 bags of different sizes to finish the test faster'
                  },
                  feedback: {
                    vi: 'Dùng 5 túi to nhỏ khác nhau thì cỡ túi có làm bề rộng phần chạm thay đổi theo không?',
                    en: 'If the 5 bags have different sizes, won’t bag size itself change the contact width?'
                  }
                },
                {
                  text: {
                    vi: 'Bơm một mức áp suất duy nhất rồi nhìn hình dáng túi bên ngoài để đoán mức cao hơn',
                    en: 'Pump just one pressure level and eyeball the bag shape to guess higher pressures'
                  },
                  feedback: {
                    vi: 'Chỉ đo đúng một mức áp suất thì có số liệu để so sánh trước và sau khi bơm thêm không?',
                    en: 'With only one pressure level measured, do you have real data contrasting lower and higher pressures?'
                  }
                }
              ],
              explain: {
                vi: 'Muốn kiểm riêng tác động của việc bơm thêm hơi, phải giữ nguyên cùng một túi và cùng khối nặng, chỉ đổi 5 mức áp suất và đo bề rộng chạm 3 lần ở mỗi mức.',
                en: 'To isolate the effect of pumping more air, keep the same bag and load constant, vary only 5 pressure levels, and measure contact width 3 times at each level.'
              }
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**“Phải bơm thật căng tới sắp nổ mới đỡ nổi tàu.”** Không. Áp suất vừa phải mà phần chạm rộng thì lực nâng vẫn lớn.',
              en: '**“Bags must be pumped near bursting to hold a ship.”** No. Moderate pressure over a wide contact area still gives huge lift.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**“Túi bẹp là túi sắp hư.”** Không phải. Bẹp bớt là cách túi mở rộng diện tích chạm S để đỡ đủ trọng lượng tàu.',
              en: '**“A flattened bag is about to fail.”** Not so. Flattening is how the bag widens contact area S to carry the ship’s weight.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Túi khí bung, cáp đứt là văng rất mạnh: luôn đứng ngoài rào. Thấy người bị đè: la to kêu người lớn, gọi 114, 115 hoặc 113.',
              en: 'A burst bag or snapped cable whips hard: always stay outside the fence. If someone is pinned, shout for an adult and call 114, 115, or 113.'
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: {
            vi: 'Ba thẻ tóm tắt: công thức F = p × S với S rộng, túi bẹp giúp đủ lực nâng, và giữ an toàn đứng ngoài rào.',
            en: 'Three summary cards: F = p × S with wide S, bag flattening gives enough lift, and staying safely outside the fence.'
          }
        },
        keyPoints: [
          {
            text: {
              vi: 'Khí nén tạo lực nâng F = p × S lên đáy sà lan.',
              en: 'Compressed air creates lifting force F = p × S on the hull.'
            },
            svg: figAirPush(),
            alt: {
              vi: 'Khí nén trong túi hơi ép đều ra mọi phía.',
              en: 'Compressed air inside the bag pushing outward in all directions.'
            }
          },
          {
            text: {
              vi: 'Túi bẹp ra làm S rộng, nên áp suất vừa vẫn đỡ tàu nặng.',
              en: 'Flattening widens S, so moderate pressure lifts heavy hulls.'
            },
            svg: figFlatWide(),
            alt: {
              vi: 'Túi hơi bẹp dưới đáy sà lan tạo vạch chạm đỏ rộng.',
              en: 'A flattened air bag under the hull with a wide red contact line.'
            }
          },
          {
            text: {
              vi: 'Vỏ nhiều lớp sợi chịu được áp suất trong mức cho phép.',
              en: 'Multi-ply cord walls handle working pressure within safe limits.'
            },
            svg: figMultiPly(),
            alt: {
              vi: 'Mặt cắt vỏ túi nhiều lớp sợi kẹp giữa cao su dày.',
              en: 'Cross-section of multi-ply cord layers between rubber sheets.'
            }
          },
          {
            text: {
              vi: 'Luôn đứng ngoài rào; thấy người bị đè gọi 114, 115 hoặc 113.', en: 'Stay outside the fence; call 114, 115 or 113 if someone is pinned.'
            },
            svg: figSafeLimit(),
            alt: {
              vi: 'Khung nhắc an toàn luôn đứng ngoài rào khi xưởng thả tàu.',
              en: 'Safety reminder to stay outside the fence during ship launching.'
            }
          }
        ],
        links: [
          {
            lesson: 'p8-pressure',
            note: {
              vi: 'Ôn lại khái niệm áp lực, áp suất p = F : S và cách diện tích bị ép làm đổi lực.',
              en: 'Review pressing force, pressure p = F / S, and how contact area changes force.'
            }
          },
          {
            lesson: 'p8-fluid-pressure',
            note: {
              vi: 'Xem lại cách chất lỏng và chất khí truyền áp suất ra mọi phía.',
              en: 'Review how liquids and gases push with pressure in all directions.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p8pb-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Áp suất không cao mà diện tích bị ép thật rộng nên lực đẩy vẫn rất lớn. Chuyện đời thường nào dùng đúng cách đó?',
              en: 'Pressure is not very high, yet a huge pressed area still makes a large force. Which everyday example works the same way?'
            },
            figure: {
              svg: figP1(),
              alt: {
                vi: 'Khung trái ghi áp suất vừa, S rộng tạo lực F lớn; khung phải có dấu hỏi.',
                en: 'Left box shows moderate p and wide S making large force F; right box shows a question mark.'
              }
            },
            options: [
              {
                text: {
                  vi: 'Mũi kim khâu nhọn đâm xuyên dễ dàng qua mấy lớp vải dày xếp chồng lên nhau', en: 'A sharp sewing needle piercing easily through thick layers of cloth'
                },
                feedback: {
                  vi: 'Đầu mũi kim chạm vải ở một chỗ rộng hay một chỗ nhỏ xíu?', en: 'Does the needle tip touch a wide area or a tiny one?'
                }
              },
              {
                text: {
                  vi: 'Thanh nam châm hút chiếc đinh sắt nhỏ dính chặt vào đầu cực',
                  en: 'A bar magnet pulling a small iron nail tightly onto its pole'
                },
                feedback: {
                  vi: 'Ở đây có chất khí nào ép lên vật không?', en: 'Is any gas pressing on an object here?'
                }
              },
              {
                text: {
                  vi: 'Gió thổi vô cánh buồm thật rộng đẩy cả chiếc ghe chạy trên sông',
                  en: 'Wind blowing on a wide sail pushing an entire boat down the river'
                },
                correct: true,
                feedback: {
                  vi: 'Áp suất gió khá nhẹ, nhưng nhờ diện tích cánh buồm thật rộng nên tổng lực F = p × S đủ lớn để đẩy chiếc ghe.',
                  en: 'Wind pressure is gentle, yet the wide sail area makes total force F = p × S big enough to push the boat.'
                }
              },
              {
                text: {
                  vi: 'Sợi dây thun bị kéo dãn dài ra rồi bật nhanh trở về như cũ',
                  en: 'A rubber band stretched out long and snapping quickly back to shape'
                },
                feedback: {
                  vi: 'Cái gì làm sợi thun co lại như cũ?', en: 'What makes the rubber band return to its shape?'
                }
              }
            ],
            explain: {
              vi: 'Gió có áp suất không lớn, nhưng thổi lên cánh buồm diện tích S rất rộng nên tạo tổng lực F = p × S lớn đủ đẩy cả chiếc ghe, giống cách túi khí nâng sà lan.',
              en: 'Wind pressure is modest, yet acting over a huge sail area S gives a large force F = p × S to push the boat, just like air bags lifting a barge.'
            }
          },
          {
            id: 'p8pb-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Giả sử bạn Phúc nói: “Khí trong túi nhẹ nên nó kéo chiếc tàu bay lên, giống bong bóng bay.” Bạn Phúc nhầm ở đâu?',
              en: 'Suppose Phuc says, “Air in the bag is light so it pulls the ship up like a floating balloon.” Where is Phuc wrong?'
            },
            figure: {
              svg: figP2(),
              alt: {
                vi: 'Khung trái ghi khí nhẹ kéo tàu bay lên kèm dấu hỏi; khung phải có dấu hỏi lớn.',
                en: 'Left box asks if light air pulls the ship up; right box has a big question mark.'
              }
            },
            options: [
              {
                text: {
                  vi: 'Tàu lên được là nhờ khí trong túi nóng hơn bên ngoài, chứ không phải nhờ khí nhẹ', en: 'The ship rises because air in the bag is hotter than outside, not because it is light'
                },
                feedback: {
                  vi: 'Thợ có đốt nóng khí trong túi không, hay chỉ bơm vô?', en: 'Do workers heat the air in the bag, or just pump it in?'
                }
              },
              {
                text: {
                  vi: 'Khí nén nặng hơn không khí ngoài nên đè túi xuống đất, làm tàu phía trên bật lên', en: 'Compressed air is heavier than outside air, so it presses the bag down and the ship pops up'
                },
                feedback: {
                  vi: 'Một vật chỉ nằm đè xuống đất thì có đẩy được vật bên trên lên không?', en: 'Can something that only presses down on the ground push up what is above it?'
                }
              },
              {
                text: {
                  vi: 'Bong bóng bay cũng chỉ nâng vật nhờ vỏ cao su dày giống hệt túi khí',
                  en: 'Toy balloons also lift things solely because of thick rubber walls like air bags'
                },
                feedback: {
                  vi: 'Túi khí lúc đỡ tàu thì nằm lơ lửng hay bị kẹp giữa hai mặt?', en: 'When it holds a ship, does the air bag float or is it squeezed between two surfaces?'
                }
              },
              {
                text: {
                  vi: 'Tàu được đỡ vì khí nén ép lên đáy tàu lực F = p × S, không phải vì khí nhẹ',
                  en: 'The hull is held up by compressed air pushing with F = p × S, not light air'
                },
                correct: true,
                feedback: {
                  vi: 'Khí nén bị kẹp giữa đáy tàu và mặt bến ép lên diện tích rộng tạo lực nâng F = p × S, không phải lực kéo lên của khí nhẹ.',
                  en: 'Compressed air trapped between hull and slipway pushes upward with F = p × S rather than floating like light gas.'
                }
              }
            ],
            explain: {
              vi: 'Khí trong túi là không khí nén, không tự bay lên như bóng bay. Sà lan được đỡ nhờ khí nén ép lên đáy tàu một lực F = p × S trên diện tích chạm rộng.',
              en: 'The bags hold compressed air, not buoyant lifting gas. They support the barge because air pressure pushes upward on the hull with force F = p × S.'
            }
          },
          {
            id: 'p8pb-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Giả sử thợ quên mài một mẩu sắt nhọn nhô ra dưới đáy sà lan, ngay chỗ túi khí lăn qua. Chuyện gì dễ xảy ra?',
              en: 'Suppose workers forget to grind off a sharp steel burr sticking out under the barge right where an air bag rolls. What is likely to happen?'
            },
            figure: {
              svg: figP3(),
              alt: {
                vi: 'Đáy sà lan xám đậm có một mẩu sắt nhọn chĩa xuống túi hơi phía dưới, bên phải có dấu hỏi.',
                en: 'A dark grey hull with a sharp metal burr pointing down onto an air bag below, beside a question mark.'
              }
            },
            options: [
              {
                text: {
                  vi: 'Túi khí tự bơm căng tròn thêm vì mẩu sắt giữ chặt không cho túi lăn đi',
                  en: 'The air bag inflates rounder because the burr holds it from rolling away'
                },
                feedback: {
                  vi: 'Mẩu sắt nhọn có thêm không khí vào trong túi được không?',
                  en: 'Can a sharp metal burr add any air inside the bag?'
                }
              },
              {
                text: {
                  vi: 'Mẩu nhọn ép lên diện tích rất nhỏ làm áp suất ở đó rất lớn, túi dễ bị thủng',
                  en: 'The sharp tip presses a tiny area, creating huge local pressure that can puncture the bag'
                },
                correct: true,
                feedback: {
                  vi: 'Cùng một lực ép nhưng dồn vào đầu nhọn có diện tích S cực nhỏ làm áp suất tăng vọt, dễ làm rách vỏ túi.',
                  en: 'Concentrating force on a tiny tip area S spikes local pressure and can puncture the bag wall.'
                }
              },
              {
                text: {
                  vi: 'Sà lan lăn nhanh gấp đôi xuống sông vì mẩu sắt giúp túi bám nền dốc tốt hơn',
                  en: 'The barge rolls twice as fast to the river because the burr grips the slipway better'
                },
                feedback: {
                  vi: 'Cao su đang căng hơi mà gặp đầu nhọn thì dễ bị gì?', en: 'What may happen when tight rubber meets a sharp tip?'
                }
              },
              {
                text: {
                  vi: 'Áp suất tại mẩu sắt giảm gần bằng không vì mẩu sắt chỉ chạm một điểm rất nhỏ',
                  en: 'Pressure at the burr drops near zero because it touches only a tiny point'
                },
                feedback: {
                  vi: 'Nhớ công thức p = F : S: khi S rất nhỏ thì p nhỏ đi hay lớn lên?',
                  en: 'Recall p = F / S: when S is tiny, does pressure p shrink or shoot up?'
                }
              }
            ],
            explain: {
              vi: 'Theo p = F : S, mẩu sắt nhọn có diện tích chạm cực nhỏ nên tạo áp suất cực lớn lên một điểm của vỏ cao su, khiến túi dễ bị thủng hoặc bung.',
              en: 'By p = F / S, a sharp burr has a tiny contact area, creating huge local pressure on one spot of the rubber wall so the bag can puncture.'
            }
          },
          {
            id: 'p8pb-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: {
              vi: 'Giả sử một sà lan có trọng lượng 1 800 000 N. Khí trong mỗi túi có áp suất 100 000 Pa, mỗi túi chạm đáy sà lan 3 m². Cần ít nhất bao nhiêu túi để đỡ?',
              en: 'Suppose a barge weighs 1,800,000 N. Air in each bag has a pressure of 100,000 Pa, and each bag touches 3 m² of the hull. At least how many bags are needed?'
            },
            figure: {
              svg: figP4(),
              alt: {
                vi: 'Bốn ô dữ liệu: trọng lượng 1 800 000 N, áp suất 100 000 Pa, phần chạm 3 m² mỗi túi, và hỏi số túi cần dùng.',
                en: 'Four data tiles: weight 1,800,000 N, pressure 100,000 Pa, 3 m² per bag, and asking how many bags.'
              }
            },
            answer: 6,
            tolerance: 0,
            unit: { vi: 'túi', en: 'bags' },
            commonErrors: [
              {
                value: 18,
                feedback: {
                  vi: 'Con số này đã tính tới phần chạm của mỗi túi chưa?', en: 'Does this number take each bag’s contact area into account?'
                }
              },
              {
                value: 54,
                feedback: {
                  vi: 'Mỗi túi chạm rộng hơn thì cần ít túi hơn hay nhiều túi hơn?', en: 'If each bag touches more area, do you need fewer bags or more?'
                }
              },
              {
                value: 3,
                feedback: {
                  vi: 'Con số này là số túi hay là mét vuông?', en: 'Is this a number of bags or of square metres?'
                }
              }
            ],
            hint: {
              vi: 'Một túi nâng được một lực bao nhiêu niutơn?', en: 'How many newtons can one bag lift?'
            },
            wrongFeedback: {
              vi: 'Con đã dùng đủ ba con số trong đề chưa, và con số con tìm ra có đơn vị gì?', en: 'Have you used all three given numbers, and what unit does your result have?'
            },
            explain: {
              vi: 'Lực nâng một túi: F = 100 000 × 3 = 300 000 N. Số túi ít nhất cần dùng: 1 800 000 : 300 000 = 6 túi.',
              en: 'Lift of one bag: F = 100,000 × 3 = 300,000 N. Minimum bags needed: 1,800,000 / 300,000 = 6 bags.'
            }
          },
          {
            id: 'p8pb-p5',
            type: 'order',
            kind: 'explain',
            prompt: {
              vi: 'Xếp đúng thứ tự 5 chặng khi xưởng dùng túi khí đưa một chiếc sà lan từ trên bờ xuống sông.',
              en: 'Put the 5 stages in order for launching a barge from shore into the river on air bags.'
            },
            figure: {
              svg: figP5(),
              alt: {
                vi: 'Năm ô vuông trống đánh số từ 1 đến 5 để xếp đúng trình tự thả sà lan.',
                en: 'Five empty numbered boxes from 1 to 5 for ordering the barge launch stages.'
              }
            },
            items: [
              {
                text: {
                  vi: 'Luồn các túi cao su còn xẹp vô dưới đáy sà lan',
                  en: 'Slide the deflated rubber bags underneath the barge hull'
                }
              },
              {
                text: {
                  vi: 'Bơm hơi cho túi phồng lên, nâng đáy sà lan khỏi các khối kê',
                  en: 'Pump air so the bags inflate and lift the hull off the blocks'
                }
              },
              {
                text: {
                  vi: 'Thợ dời hết các khối kê dưới đáy sà lan ra ngoài',
                  en: 'Workers clear all support blocks out from under the hull'
                }
              },
              {
                text: {
                  vi: 'Nới dây cáp giữ, sà lan lăn trên các túi xuống bến dốc',
                  en: 'Ease the holding cables so the barge rolls down the slipway on bags'
                }
              },
              {
                text: {
                  vi: 'Sà lan lăn xuống tới mặt nước sông và tự nổi lên',
                  en: 'The barge reaches the river water and floats freely'
                }
              }
            ],
            wrongFeedback: {
              vi: 'Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', en: 'Not the right order yet. Which stage must happen before another can begin?'
            },
            explain: {
              vi: 'Túi xẹp phải luồn xuống trước rồi mới bơm nâng sà lan lên; chỉ khi tàu nhấc khỏi khối kê thì thợ mới rút khối kê, nới cáp cho tàu lăn xuống sông và nổi.',
              en: 'Deflated bags slide under first, then inflate to lift the hull off the blocks; once blocks are removed, easing the cables rolls the barge into the river to float.'
            }
          },
          {
            id: 'p8pb-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử xưởng cần mỗi túi đỡ ít nhất 90 tấn và thuê nhiều nhất 8 triệu đồng mỗi ngày. Nhìn bảng 4 loại (đỡ 74 tới 128 tấn; thuê 5 tới 14 triệu đồng), chọn loại nào?',
              en: 'Suppose the yard needs each bag to hold at least 90 tonnes and cost at most 8 million VND per day. From the 4 types (74 to 128 tonnes; 5 to 14 million), which fits?'
            },
            figure: {
              svg: figP6(),
              alt: {
                vi: 'Bảng bốn loại túi A, B, C, D với sức đỡ lần lượt 74, 128, 96, 81 tấn và tiền thuê 5, 14, 7, 11 triệu đồng mỗi ngày.',
                en: 'Table of bag types A, B, C, D holding 74, 128, 96, 81 tonnes and costing 5, 14, 7, 11 million per day.'
              }
            },
            options: [
              {
                text: {
                  vi: 'Loại A, vì tiền thuê 5 triệu đồng mỗi ngày là thấp nhất trong bảng',
                  en: 'Type A, because renting at 5 million per day is the lowest cost shown'
                },
                feedback: {
                  vi: 'Loại A chỉ đỡ được 74 tấn, có đạt yêu cầu ít nhất 90 tấn mỗi túi không?',
                  en: 'Type A holds only 74 tonnes—does that meet the 90-tonne minimum?'
                }
              },
              {
                text: {
                  vi: 'Loại B, vì sức đỡ 128 tấn mỗi túi là khoẻ nhất trong bốn loại',
                  en: 'Type B, because holding 128 tonnes per bag is the strongest of all four'
                },
                feedback: {
                  vi: 'Loại B thuê tới 14 triệu đồng mỗi ngày, có vượt mức tối đa 8 triệu đồng không?',
                  en: 'Type B costs 14 million per day—does that stay within the 8-million limit?'
                }
              },
              {
                text: {
                  vi: 'Loại C, vì đỡ được 96 tấn mỗi túi và tiền thuê chỉ 7 triệu đồng mỗi ngày',
                  en: 'Type C, because it holds 96 tonnes per bag for just 7 million per day'
                },
                correct: true,
                feedback: {
                  vi: 'Loại C đạt cả hai điều kiện: 96 tấn từ 90 tấn trở lên và 7 triệu đồng không vượt quá 8 triệu đồng.',
                  en: 'Type C meets both targets: 96 tonnes is at least 90 tonnes and 7 million is at most 8 million.'
                }
              },
              {
                text: {
                  vi: 'Loại D, vì cả sức đỡ 81 tấn lẫn tiền thuê 11 triệu đồng đều ở mức giữa',
                  en: 'Type D, because both its 81-tonne load and 11-million cost sit in the middle'
                },
                feedback: {
                  vi: 'Con so từng số của loại D với hai mức 90 tấn và 8 triệu đồng xem có đạt mức nào không?',
                  en: 'Check Type D’s 81 tonnes and 11 million against the 90-tonne and 8-million limits.'
                }
              }
            ],
            explain: {
              vi: 'Chỉ loại C đạt cả hai mức: 96 tấn cao hơn mức 90 tấn, còn 7 triệu đồng thấp hơn mức 8 triệu đồng mỗi ngày.', en: 'Only type C meets both limits: 96 tonnes is above 90 tonnes, and 7 million is below 8 million per day.'
            }
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Con vận dụng kiến thức về áp suất và an toàn vào ba tình huống giả sử ở xưởng đóng tàu.',
          en: 'Apply what you learned about pressure and safety to three supposed shipyard situations.'
        },
        questions: [
          {
            id: 'p8pb-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử sà lan nằm yên trên 10 túi bơm như nhau. Cứ mỗi giờ đo lại, riêng túi số 4 bẹp thêm một chút, 9 túi kia gần như vẫn vậy. Nghi gì và kiểm ra sao?',
              en: 'Suppose a barge rests on 10 equally pumped bags. Checked every hour, only bag 4 flattens a bit more while the other 9 stay the same. What should workers suspect and check?'
            },
            figure: {
              svg: figA1(),
              alt: {
                vi: 'Ba túi khí dưới đáy sà lan, túi số 4 ở giữa bẹp hơn rõ rệt; bên phải là khung hỏi cách kiểm tra.',
                en: 'Three air bags under a hull with bag 4 in the middle noticeably flatter; right box asks how to check.'
              }
            },
            options: [
              {
                text: {
                  vi: 'Nghi túi số 4 rò hơi; đo áp suất túi số 4 và 2 túi kế bên mỗi 15 phút, 4 lần',
                  en: 'Suspect bag 4 is leaking; record pressure in bag 4 and 2 neighbours every 15 minutes, 4 times'
                },
                correct: true,
                feedback: {
                  vi: 'Ghi áp suất túi số 4 cùng hai túi kế bên theo từng mốc 15 phút giúp xác nhận ngay túi số 4 có đang tụt áp suất hay không.',
                  en: 'Logging bag 4 alongside two neighbours every 15 minutes quickly confirms whether bag 4 is losing pressure.'
                }
              },
              {
                text: {
                  vi: 'Nghi sà lan nặng dần lên theo từng giờ; cân lại hàng trên boong tàu mỗi buổi sáng', en: 'Suspect the barge is getting heavier each hour; weigh all the cargo on its deck again every morning'
                },
                feedback: {
                  vi: 'Nếu cả sà lan nặng thêm thì chỉ riêng túi số 4 bẹp xuống hay cả mười túi cùng bẹp?',
                  en: 'If the whole barge got heavier, would only bag 4 flatten or all ten bags?'
                }
              },
              {
                text: {
                  vi: 'Nghi nắng làm cao su mềm ra; đo nhiệt độ không khí ngoài sân xưởng hai lần một ngày', en: 'Suspect the sun is softening the rubber; record the air temperature in the yard twice each day'
                },
                feedback: {
                  vi: 'Cả mười túi cùng nằm dưới một chiếc sà lan; vì sao chỉ một mình túi số 4 bẹp dần?',
                  en: 'All ten bags lie under the same barge; why would only bag 4 keep flattening?'
                }
              },
              {
                text: {
                  vi: 'Nghi nền dưới túi số 4 lún xuống; đo lại độ cao của nền quanh đó vào cuối tuần', en: 'Suspect the ground under bag 4 has sunk; measure the ground level around it at the weekend'
                },
                feedback: {
                  vi: 'Nền chỗ đó thấp xuống thì túi bị ép mạnh hơn hay bớt bị ép?', en: 'If the ground there drops, is the bag squeezed harder or less?'
                }
              }
            ],
            explain: {
              vi: 'Chỉ riêng túi số 4 bẹp dần trong khi chín túi kia giữ nguyên là dấu hiệu túi số 4 bị rò hơi. Thợ cần đo áp suất túi số 4 cùng 2 túi kế bên mỗi 15 phút, 4 lần liên tiếp để kiểm chứng.',
              en: 'Only bag 4 flattening while nine neighbours hold steady points to an air leak. Measuring pressure in bag 4 and 2 neighbouring bags every 15 minutes for 4 readings tests this directly.'
            }
          },
          {
            id: 'p8pb-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử xưởng muốn biết túi 4 lớp sợi hay túi 6 lớp sợi ít bẹp hơn khi đỡ tải. Cách so nào công bằng nhất?',
              en: 'Suppose a yard wants to know whether 4-ply or 6-ply bags flatten less under load. Which test is fairest?'
            },
            figure: {
              svg: figA2(),
              alt: {
                vi: 'Bên trái là túi khí 4 lớp sợi, bên phải là túi khí 6 lớp sợi, ở giữa có dấu hỏi.',
                en: 'Left: a 4-ply air bag; right: a 6-ply air bag, with a question mark between them.'
              }
            },
            options: [
              {
                text: {
                  vi: 'Bơm túi 6 lớp căng hơn hẳn túi 4 lớp rồi đè cùng khối nặng và đo chiều cao ngay',
                  en: 'Pump the 6-ply bag much harder than the 4-ply bag, add the same load, and measure height'
                },
                feedback: {
                  vi: 'Bơm hai loại ở hai mức áp suất khác nhau thì kết quả do số lớp sợi hay do áp suất?',
                  en: 'If both types have different pressures, is the difference from ply count or pressure?'
                }
              },
              {
                text: {
                  vi: 'Dùng túi 4 lớp cỡ nhỏ đè khối nhẹ và túi 6 lớp cỡ lớn đè khối nặng để giống thực tế',
                  en: 'Test a small 4-ply bag under a light load and a large 6-ply bag under a heavy load'
                },
                feedback: {
                  vi: 'Đổi cả cỡ túi lẫn khối nặng thì còn so sánh công bằng hai loại vỏ túi được không?',
                  en: 'When both bag size and load differ, can you still judge the two wall types fairly?'
                }
              },
              {
                text: {
                  vi: 'Thử duy nhất 1 túi mỗi loại trong 1 phút rồi nhìn bằng mắt xem túi nào tròn hơn',
                  en: 'Test just 1 bag of each type for 1 minute and eyeball which one looks rounder'
                },
                feedback: {
                  vi: 'Chỉ thử một túi mỗi loại và nhìn bằng mắt mà không đo thì kết quả có chắc chắn không?',
                  en: 'Is testing only one bag each and judging by eye reliable enough?'
                }
              },
              {
                text: {
                  vi: 'Thử mỗi loại 5 túi cùng cỡ, bơm cùng áp suất, đè cùng khối nặng, sau 1 giờ đo chiều cao',
                  en: 'Test 5 equal-sized bags of each type at the same pressure and load, measuring height after 1 hour'
                },
                correct: true,
                feedback: {
                  vi: 'Giữ giống nhau số lượng túi, cỡ túi, áp suất bơm, khối nặng và thời gian giúp chỉ còn số lớp sợi khác nhau.',
                  en: 'Holding count, size, pressure, load, and time identical isolates the ply count cleanly.'
                }
              }
            ],
            explain: {
              vi: 'Phép so công bằng phải giữ nguyên cỡ túi, áp suất bơm, khối nặng, thời gian 1 giờ và thử 5 túi mỗi loại, chỉ thay đổi đúng số lớp sợi (4 lớp so với 6 lớp).',
              en: 'A fair test keeps bag size, inflation pressure, load, 1-hour duration, and 5 bags per type identical, varying only ply count (4 vs 6 plies).'
            }
          },
          {
            id: 'p8pb-a3',
            type: 'open',
            kind: 'explain',
            prompt: {
              vi: 'Xưởng sắp thả sà lan xuống sông, em nhỏ định chui qua dây rào vô sờ túi khí căng tròn. Con sẽ nói gì và làm gì?',
              en: 'The yard is about to launch a barge and a younger child starts ducking under the fence rope to touch an air bag. What will you say and do?'
            },
            figure: {
              svg: figA3(),
              alt: {
                vi: 'Khung trái vẽ dây rào ngăn khu vực sắp thả tàu; khung phải có dấu hỏi cần làm gì.',
                en: 'Left box shows the fence rope for barge launch; right box asks what to do.'
              }
            },
            points: [
              {
                vi: 'Kêu em đứng lại ngay, dẫn em ra sau dây rào an toàn.',
                en: 'Tell the child to stop at once and guide them back outside the rope.'
              },
              {
                vi: 'Giải thích túi bung hay cáp đứt văng rất mạnh, sà lan cũng đang lăn.',
                en: 'Explain a burst bag or snapped cable whips hard and the barge is rolling.'
              },
              {
                vi: 'Rủ em đứng thật xa xem thả tàu cùng người lớn.',
                en: 'Invite the child to watch the launch from far back with an adult.'
              }
            ],
            model: {
              vi: 'Mình kêu em đứng lại ngay, dắt em ra sau dây rào. Mình nói túi bung hay cáp đứt là văng rất mạnh, sà lan cũng sắp lăn. Hai đứa đứng thật xa, xem cùng người lớn.', en: 'I tell the child to stop at once and lead them behind the fence rope. I say a burst bag or snapped cable whips very hard and the barge is about to roll. We watch from far away with an adult.'
            },
            explain: {
              vi: 'Kịp thời giữ em nhỏ đứng ngoài dây rào, nêu rõ nguy cơ túi bung, cáp đứt và sà lan lăn, rồi rủ em xem từ xa cùng người lớn.',
              en: 'Keeping the child behind the rope, naming the burst-bag, snapped-cable, and rolling-barge hazards, and watching far back with an adult keeps everyone safe.'
            }
          }
        ],
        mission: {
          vi: 'Lấy một bịch có khoá miết cỡ lớn và một bịch cỡ nhỏ; cắm ống hút vô góc, miết kín phần còn lại. Đặt bịch sát mép bàn, để chồng sách lên, thổi từ từ cho tới khi sách nhấc lên; thêm từng quyển coi mỗi bịch nâng được mấy quyển. Làm 3 lần, kẻ bảng; viết 2 câu: bịch nào nâng được nhiều hơn, và vì sao. Làm cùng người lớn; không chụp bịch lên mặt, xong cất bịch xa em nhỏ.',
          en: 'Take one large and one small zip-lock bag; slip a straw into a corner and seal the rest tight. Lay the bag at the table edge, stack books on it, blow gently until they lift, and add books one by one. Do 3 trials, make a table, and write 2 sentences on which bag lifts more and why. Work with an adult; never put bags over faces, and store them away from small children.'
        }
      },

      review: {
        cards: [
          {
            id: 'p8pb-r1',
            front: {
              vi: 'Vì sao túi cao su bơm hơi đỡ nổi sà lan thép mà không nổ?',
              en: 'Why can rubber air bags hold up a heavy steel barge without bursting?'
            },
            back: {
              vi: 'Túi bẹp ra làm diện tích chạm S rất rộng, nên áp suất khí p vừa phải vẫn tạo lực nâng F = p × S rất lớn; vỏ nhiều lớp sợi chịu được mức áp suất đó.',
              en: 'Flattening makes contact area S very wide, so moderate air pressure p gives huge lift F = p × S, which multi-ply walls handle safely.'
            },
            svg: figFlatWide(),
            alt: {
              vi: 'Túi hơi bẹp dưới đáy sà lan với phần chạm vạch đỏ rộng và lực nâng hướng lên.',
              en: 'A flattened air bag under the hull with a wide red contact patch and upward lift.'
            }
          },
          {
            id: 'p8pb-r2',
            front: {
              vi: 'Khi nào túi hơi bẹp tới mức ổn định và ngừng bẹp thêm?',
              en: 'When does an air bag stop flattening further under a barge?'
            },
            back: {
              vi: 'Khi tổng lực nâng F = p × S của các túi bằng đúng trọng lượng của sà lan.',
              en: 'When the total lifting force F = p × S from all bags equals the barge’s weight.'
            },
            svg: figBalance(),
            alt: {
              vi: 'Lực nâng hướng lên cân bằng với trọng lượng sà lan hướng xuống.',
              en: 'Upward lifting force balancing the barge’s downward weight.'
            }
          },
          {
            id: 'p8pb-r3',
            front: {
              vi: 'Theo tiêu chuẩn quốc tế, mỗi mét dài túi khí thả tàu đỡ được khoảng bao nhiêu và làm việc ở áp suất nào?',
              en: 'By international standards, how much does 1 m of ship-launching bag hold and at what pressure?'
            },
            back: {
              vi: 'Mỗi mét chiều dài túi đỡ chừng 110 tới 219 nghìn N (11 tới 22 tấn), ở áp suất làm việc chừng 60 tới 245 kPa.',
              en: 'Each metre of bag length lifts about 110 to 219 kN (11 to 22 tonnes) at working pressures of 60 to 245 kPa.'
            },
            svg: figRealNum(),
            alt: {
              vi: 'Số liệu tiêu chuẩn quốc tế: 1 mét túi đỡ 11–22 tấn, áp suất 60–245 kPa.',
              en: 'International standard figures: 1 m bag lifts 11–22 t, pressure 60–245 kPa.'
            }
          },
          {
            id: 'p8pb-r4',
            front: {
              vi: 'Túi khí hơi bẹp dưới đáy tàu có phải là dấu hiệu túi sắp hư không?',
              en: 'Does a flattened air bag under a hull mean the bag is about to fail?'
            },
            back: {
              vi: 'Không. Bẹp bớt là cách túi tăng diện tích chạm S để tạo đủ lực nâng, miễn là áp suất nằm trong mức cho phép.',
              en: 'No. Flattening is how the bag widens contact area S for enough lift, as long as pressure stays within safe limits.'
            }
          },
          {
            id: 'p8pb-r5',
            front: {
              vi: 'Khi xem xưởng thả tàu bằng túi khí, cần nhớ quy tắc an toàn nào?',
              en: 'What safety rule must you remember when watching a shipyard launch on air bags?'
            },
            back: {
              vi: 'Túi khí bung, cáp đứt là văng rất mạnh: luôn đứng ngoài rào. Thấy người bị đè: la to kêu người lớn, gọi 114, 115 hoặc 113.',
              en: 'A burst bag or snapped cable whips hard: always stay outside the fence. If someone is pinned, shout for an adult and call 114, 115, or 113.'
            }
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
