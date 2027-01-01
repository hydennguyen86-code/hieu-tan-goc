/*
 * b8-passion-carpenter-bee v1 — Hoa chanh dây: ong mật bu đầy mà sao trái vẫn ít?
 * Bài mở rộng KHTN 8 (Sinh học), nối từ b8-populations-communities và b8-ecological-factors.
 *
 * Nguồn đã kiểm (đọc 2026-12-31, dùng trích dẫn / số liệu làm tròn, không sao chép nguyên văn):
 * - Yamamoto et al. 2012, Apidologie: doi.org/10.1007/s13592-012-0120-6 [trích] — thụ phấn tự nhiên ~23,3% (~23/100), thụ phấn bằng tay ~69,8% (~70/100); kích thước ngực ong chở phấn hiệu quả 0,8–1,1 cm, ong nhỏ <0,5 cm.
 * - Morton 1987, Purdue University: www.hort.purdue.edu/newcrop/morton/passionfruit.html [trích] — giống chanh dây vỏ vàng tự bất hợp, cần phấn từ cây khác; nở giữa trưa.
 * - Barrera et al. 2020, Journal of Apicultural Research: www.tandfonline.com/doi/full/10.1080/00218839.2020.1842580 [trích] — vai trò ong bầu và ong mật ở hoa chanh dây.
 * - An toàn ong đốt: NHS www.nhs.uk/conditions/insect-bites-and-stings/ (đọc 2026-12-31); số cấp cứu 115, 113 theo QĐ 1166/QĐ-TTg.
 * - Ghi chú: các tình huống trong bài dùng từ "giả sử" cho số liệu minh hoạ bài tập.
 * - Video YouTube kiểm chứng ngày 2027-01-02: Nicky Tran USA (TanZ6-d7LPQ), Freedom Grows (_vk8FWHjCFw).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  var t = KL.svg.t;
  function card(w, h, inner) { return KL.svg.card(inner, h); }

  /* ===== Helper SVGs (Rule 91 compliant, width <= 400, >= 21px VI / 18px EN, vi !== en) ===== */

  function figHook() {
    var b = '';
    b += '<rect x="12" y="14" width="182" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="206" y="14" width="182" height="196" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="2"/>';
    b += '<circle cx="103" cy="84" r="28" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>';
    b += '<circle cx="103" cy="84" r="8" fill="#7c3aed"/>';
    [[70, 70], [134, 72], [86, 112], [122, 110]].forEach(function (p) {
      b += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="8" ry="4.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>';
    });
    b += t(103, 166, 'Đầy ong mật', 'Honeybees', { size: 22, weight: 700, fill: '#0f172a' });
    b += '<path d="M226 56 Q297 82 368 56" fill="none" stroke="#15803d" stroke-width="3.5"/>';
    b += '<circle cx="268" cy="98" r="16" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>';
    b += t(332, 112, '?', '?', { size: 38, weight: 800, fill: '#b45309' });
    b += t(297, 166, 'Sao ít trái?', 'Few fruits?', { size: 22, weight: 700, fill: '#92400e' });
    return card(400, 224, b);
  }

  function figFlowerArch() {
    var b = '';
    b += '<rect x="14" y="14" width="372" height="198" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="76" y="138" width="248" height="16" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
    b += '<rect x="193" y="68" width="14" height="70" rx="4" fill="#65a30d"/>';
    b += '<line x1="200" y1="74" x2="144" y2="86" stroke="#4d7c0f" stroke-width="3.5"/>';
    b += '<line x1="200" y1="74" x2="256" y2="86" stroke="#4d7c0f" stroke-width="3.5"/>';
    b += '<circle cx="138" cy="88" r="8" fill="#16a34a"/>';
    b += '<circle cx="262" cy="88" r="8" fill="#eab308"/>';
    b += t(86, 48, 'Đầu nhuỵ', 'Stigma', { size: 22, weight: 700, fill: '#166534' });
    b += t(312, 48, 'Bao phấn', 'Anther', { size: 22, weight: 700, fill: '#a16207' });
    b += t(200, 180, 'Vòng mật thấp', 'Low nectar ring', { size: 22, fill: '#334155' });
    return card(400, 226, b);
  }

  function figCarpenterFit() {
    var b = '';
    b += '<rect x="14" y="14" width="372" height="198" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>';
    b += t(200, 44, 'Ngực 0,8–1,1 cm', '0.8–1.1 cm tall', { size: 22, weight: 700, fill: '#14532d' });
    b += '<rect x="76" y="142" width="248" height="14" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
    b += '<line x1="120" y1="88" x2="280" y2="88" stroke="#16a34a" stroke-width="3.5" stroke-dasharray="8 4"/>';
    b += '<ellipse cx="200" cy="116" rx="38" ry="24" fill="#0f172a"/>';
    b += '<ellipse cx="200" cy="92" rx="18" ry="6" fill="#fde047"/>';
    b += t(200, 182, 'Lưng cọ phấn', 'Back hits pollen', { size: 22, weight: 700, fill: '#166534' });
    return card(400, 226, b);
  }

  function figSmallBeeGap() {
    var b = '';
    b += '<rect x="14" y="14" width="372" height="198" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="2"/>';
    b += t(200, 44, 'Ngực dưới 0,5 cm', 'Under 0.5 cm', { size: 22, weight: 700, fill: '#92400e' });
    b += '<rect x="76" y="142" width="248" height="14" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
    b += '<line x1="120" y1="84" x2="280" y2="84" stroke="#16a34a" stroke-width="3.5" stroke-dasharray="8 4"/>';
    b += '<ellipse cx="200" cy="130" rx="15" ry="9" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>';
    b += '<line x1="195" y1="122" x2="195" y2="138" stroke="#0f172a" stroke-width="2"/>';
    b += '<line x1="205" y1="122" x2="205" y2="138" stroke="#0f172a" stroke-width="2"/>';
    b += t(200, 182, 'Hở xa nhuỵ', 'Misses stigma', { size: 22, weight: 700, fill: '#b45309' });
    return card(400, 226, b);
  }

  function figMutualism() {
    var b = '';
    b += '<rect x="12" y="20" width="140" height="168" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>';
    b += '<rect x="248" y="20" width="140" height="168" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="2"/>';
    b += '<ellipse cx="82" cy="76" rx="22" ry="13" fill="#0f172a"/>';
    b += '<circle cx="82" cy="64" r="5" fill="#fde047"/>';
    b += t(82, 134, 'Ong bầu', 'Big bee', { size: 22, weight: 700, fill: '#1e3a8a' });
    b += '<circle cx="318" cy="76" r="20" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>';
    b += '<circle cx="318" cy="76" r="7" fill="#7c3aed"/>';
    b += t(318, 134, 'Chanh dây', 'Vine', { size: 22, weight: 700, fill: '#14532d' });
    b += '<line x1="160" y1="84" x2="240" y2="84" stroke="#16a34a" stroke-width="3.5"/>';
    b += '<polygon points="240,84 228,77 228,91" fill="#16a34a"/>';
    b += '<line x1="240" y1="126" x2="160" y2="126" stroke="#2563eb" stroke-width="3.5"/>';
    b += '<polygon points="160,126 172,119 172,133" fill="#2563eb"/>';
    b += t(200, 48, 'Phấn', 'Pollen', { size: 22, weight: 700, fill: '#15803d' });
    b += t(200, 158, 'Mật', 'Nectar', { size: 22, weight: 700, fill: '#1d4ed8' });
    return card(400, 208, b);
  }

  function figRealNum() {
    var b = '';
    b += t(200, 26, 'Nghiên cứu ở Brazil', 'Brazil field study', { size: 22, weight: 700, fill: '#0f172a' });
    /* Box 1: y=62 h=58 text y=86 */
    b += '<rect x="16" y="62" width="368" height="58" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
    b += t(200, 86, 'Tự nhiên: ~23/100', 'Natural: ~23/100', { size: 22, weight: 700, fill: '#78350f' });
    /* Box 2: y=132 h=58 text y=154 */
    b += '<rect x="16" y="132" width="368" height="58" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>';
    b += t(200, 154, 'Quẹt tay: ~70/100', 'By hand: ~70/100', { size: 22, weight: 700, fill: '#14532d' });
    return card(400, 208, b);
  }

  function figCommunityRoles() {
    var b = '';
    var cols = [
      { x: 10, fill: '#dcfce7', st: '#16a34a', vi: 'Ong bầu', en: 'Big bee', subVi: 'Cọ phấn', subEn: 'Pollen' },
      { x: 140, fill: '#fef3c7', st: '#d97706', vi: 'Ong mật', en: 'Honeybee', subVi: 'Lấy mật', subEn: 'Forages' },
      { x: 270, fill: '#f1f5f9', st: '#64748b', vi: 'Nhện', en: 'Spider', subVi: 'Săn mồi', subEn: 'Hunts' }
    ];
    cols.forEach(function (c) {
      b += '<rect x="' + c.x + '" y="18" width="120" height="176" rx="10" fill="' + c.fill + '" stroke="' + c.st + '" stroke-width="2"/>';
      b += t(c.x + 60, 68, c.vi, c.en, { size: 22, weight: 700, fill: '#0f172a' });
      b += t(c.x + 60, 138, c.subVi, c.subEn, { size: 22, fill: '#334155' });
    });
    return card(400, 212, b);
  }

  function figSummaryMap() {
    var b = '';
    b += '<rect x="10" y="18" width="120" height="176" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>';
    b += t(70, 74, 'Ong to', 'Big bee', { size: 22, weight: 700, fill: '#14532d' });
    b += t(70, 140, 'Cọ nhuỵ', 'Hits top', { size: 22, fill: '#166534' });
    b += '<rect x="140" y="18" width="120" height="176" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>';
    b += t(200, 74, '2 cây', '2 plants', { size: 22, weight: 700, fill: '#1e3a8a' });
    b += t(200, 140, 'Có trái', 'Fruit set', { size: 22, fill: '#1d4ed8' });
    b += '<rect x="270" y="18" width="120" height="176" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
    b += t(330, 74, 'Có lợi', 'Mutual', { size: 22, weight: 700, fill: '#78350f' });
    b += t(330, 140, 'An toàn', 'Be safe', { size: 22, fill: '#92400e' });
    return card(400, 212, b);
  }

  function figCrossPlant() {
    var b = '';
    b += '<rect x="12" y="20" width="136" height="164" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>';
    b += '<rect x="252" y="20" width="136" height="164" rx="10" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>';
    b += '<circle cx="80" cy="76" r="20" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>';
    b += t(80, 134, 'Cây A', 'Plant A', { size: 22, weight: 700, fill: '#14532d' });
    b += '<circle cx="320" cy="76" r="20" fill="#fef08a" stroke="#a16207" stroke-width="2"/>';
    b += t(320, 134, 'Cây B', 'Plant B', { size: 22, weight: 700, fill: '#854d0e' });
    b += '<line x1="158" y1="102" x2="242" y2="102" stroke="#0f172a" stroke-width="3.5"/>';
    b += '<polygon points="242,102 230,95 230,109" fill="#0f172a"/>';
    b += t(200, 56, 'Phấn', 'Pollen', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 204, b);
  }

  function figSafetyMini() {
    var b = '';
    b += '<rect x="14" y="18" width="372" height="172" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5"/>';
    b += t(200, 68, 'Không bắt hay chọc ong', 'Do not grab or poke', { size: 22, weight: 700, fill: '#991b1b' });
    b += t(200, 134, 'Khó thở: gọi 115 hoặc 113', 'Trouble breathing: 115 or 113', { size: 22, fill: '#7f1d1d' });
    return card(400, 208, b);
  }

  /* ===== Question figures (all neutral, one ? each, no answer leak, width 400) ===== */

  function figC1() {
    var b = '';
    b += '<rect x="14" y="16" width="372" height="186" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<circle cx="72" cy="80" r="20" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>';
    b += t(72, 146, '1 gốc', '1 plant', { size: 22, weight: 700, fill: '#14532d' });
    b += '<line x1="102" y1="80" x2="152" y2="80" stroke="#475569" stroke-width="3.5"/>';
    b += '<polygon points="152,80 140,73 140,87" fill="#475569"/>';
    [182, 222, 262].forEach(function (x) {
      b += '<circle cx="' + x + '" cy="80" r="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>';
    });
    b += t(222, 146, '12 gốc', '12 vines', { size: 22, fill: '#0f172a' });
    b += t(338, 108, '?', '?', { size: 38, weight: 800, fill: '#475569' });
    return card(400, 218, b);
  }

  function figC2() {
    var b = '';
    b += '<rect x="12" y="16" width="166" height="182" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>';
    b += '<rect x="222" y="16" width="166" height="182" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += t(95, 68, '30 trùm', '30 bagged', { size: 22, weight: 700, fill: '#0f172a' });
    b += t(95, 138, 'Kín lưới', 'Netted', { size: 22, fill: '#475569' });
    b += t(305, 68, '30 để mở', '30 open', { size: 22, weight: 700, fill: '#0f172a' });
    b += t(305, 138, 'Ong ghé', 'Bees in', { size: 22, fill: '#475569' });
    b += t(200, 114, '?', '?', { size: 32, weight: 800, fill: '#334155' });
    return card(400, 214, b);
  }

  function figP1() {
    var b = '';
    b += '<rect x="14" y="16" width="372" height="184" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="36" y="76" width="124" height="44" rx="12" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>';
    b += '<circle cx="98" cy="60" r="12" fill="#334155"/>';
    b += t(106, 152, 'Sáo & trâu', 'Myna & ox', { size: 22, weight: 700, fill: '#0f172a' });
    b += '<line x1="176" y1="96" x2="236" y2="96" stroke="#475569" stroke-width="3.5"/>';
    b += '<rect x="252" y="48" width="114" height="96" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>';
    b += t(309, 108, '?', '?', { size: 38, weight: 800, fill: '#334155' });
    return card(400, 216, b);
  }

  function figP2() {
    var b = '';
    b += '<rect x="14" y="16" width="372" height="184" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="20" y="34" width="194" height="148" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>';
    b += t(117, 74, 'Đuổi ong bầu', 'No big bees', { size: 22, weight: 700, fill: '#0f172a' });
    b += t(117, 134, 'Giữ ong mật', 'Honeybees', { size: 22, fill: '#334155' });
    b += '<rect x="232" y="34" width="144" height="148" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>';
    b += t(304, 118, '?', '?', { size: 38, weight: 800, fill: '#334155' });
    return card(400, 216, b);
  }

  function figP3() {
    var b = '';
    b += '<rect x="14" y="16" width="372" height="184" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<circle cx="104" cy="100" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
    [76, 94, 112, 130].forEach(function (rx) {
      b += '<line x1="' + rx + '" y1="36" x2="' + (rx - 8) + '" y2="62" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>';
    });
    b += t(104, 152, 'Mưa lớn', 'Heavy rain', { size: 22, weight: 700, fill: '#0f172a' });
    b += '<line x1="170" y1="100" x2="226" y2="100" stroke="#475569" stroke-width="3.5"/>';
    b += '<polygon points="226,100 214,93 214,107" fill="#475569"/>';
    b += '<rect x="242" y="48" width="124" height="104" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>';
    b += t(304, 112, '?', '?', { size: 38, weight: 800, fill: '#334155' });
    return card(400, 216, b);
  }

  function figP4() {
    var b = '';
    var tiles = [
      { x: 14, y: 14, vi: '240 hoa', en: '240 blooms' },
      { x: 206, y: 14, vi: '5 ong bầu', en: '5 big bees' },
      { x: 14, y: 112, vi: '8 hoa/giờ', en: '8 per hour' },
      { x: 206, y: 112, vi: '4 giờ · ?', en: '4 h · ?' }
    ];
    tiles.forEach(function (ti) {
      b += '<rect class="p4-tile" x="' + ti.x + '" y="' + ti.y + '" width="180" height="84" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>';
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
    b += '<rect x="12" y="14" width="376" height="232" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<line x1="12" y1="74" x2="388" y2="74" stroke="#cbd5e1" stroke-width="2"/>';
    b += t(58, 40, 'Cách', 'Plan', { size: 22, weight: 700, fill: '#0f172a' });
    b += t(186, 40, 'Đậu trái', 'Set', { size: 22, weight: 700, fill: '#0f172a' });
    b += t(320, 40, 'Giờ', 'Hrs', { size: 22, weight: 700, fill: '#0f172a' });
    var rows = [
      { y: 112, k: 'A', pct: '72%', hr: '14' },
      { y: 152, k: 'B', pct: '18%', hr: '1' },
      { y: 192, k: 'C', pct: '46%', hr: '3' },
      { y: 232, k: 'D', pct: '35%', hr: '9' }
    ];
    rows.forEach(function (r) {
      b += t(58, r.y, r.k, r.k, { size: 22, weight: 700, fill: '#334155' });
      b += t(186, r.y, r.pct, r.pct, { size: 22, fill: '#334155' });
      b += t(320, r.y, r.hr, r.hr, { size: 22, fill: '#334155' });
    });
    b += t(200, 274, 'Cách nào hợp cả hai mức?', 'Which plan meets both?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 314, b);
  }

  function figA1() {
    var b = '';
    b += '<rect x="12" y="16" width="180" height="182" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="208" y="16" width="180" height="182" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>';
    b += t(102, 70, 'Nhiều hoa', 'Many blooms', { size: 22, weight: 700, fill: '#0f172a' });
    b += t(102, 138, 'Ít trái', 'Few fruits', { size: 22, fill: '#475569' });
    b += t(298, 86, '?', '?', { size: 36, weight: 800, fill: '#334155' });
    b += t(298, 146, 'Nghi gì?', 'Suspect?', { size: 22, fill: '#334155' });
    return card(400, 214, b);
  }

  function figA2() {
    var b = '';
    b += '<rect x="12" y="16" width="166" height="182" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<rect x="222" y="16" width="166" height="182" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<line x1="60" y1="84" x2="130" y2="84" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>';
    b += '<circle cx="56" cy="84" r="8" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>';
    b += '<circle cx="134" cy="84" r="8" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>';
    b += t(95, 146, 'Tăm bông', 'Cotton bud', { size: 22, weight: 700, fill: '#0f172a' });
    b += '<line x1="258" y1="84" x2="322" y2="84" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>';
    b += '<polygon points="322,76 348,84 322,92" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>';
    b += t(305, 146, 'Cọ mềm', 'Soft brush', { size: 22, weight: 700, fill: '#0f172a' });
    b += t(200, 108, '?', '?', { size: 32, weight: 800, fill: '#334155' });
    return card(400, 214, b);
  }

  function figA3() {
    var b = '';
    b += '<rect x="14" y="16" width="372" height="184" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    b += '<circle cx="112" cy="86" r="28" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
    b += '<ellipse cx="112" cy="86" rx="15" ry="9" fill="#0f172a"/>';
    b += t(112, 150, 'Ong bầu', 'Big bee', { size: 22, weight: 700, fill: '#0f172a' });
    b += '<rect x="218" y="34" width="150" height="148" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>';
    b += t(293, 86, '?', '?', { size: 34, weight: 800, fill: '#334155' });
    b += t(293, 138, 'Làm gì?', 'Do what?', { size: 22, fill: '#334155' });
    return card(400, 216, b);
  }

  /* ===== Lesson registration ===== */

  KL.registerLesson({
    id: 'b8-passion-carpenter-bee',
    version: 1,
    subject: 'biology',
    grade: 8,
    title: {
      vi: 'Hoa chanh dây: ong mật bu đầy mà sao trái vẫn ít?',
      en: 'Passion flowers full of honeybees: so why are there still so few fruits?'
    },
    summary: {
      vi: 'Bài mở rộng về thụ phấn ở chanh dây giống vỏ vàng: vì sao cần ong bầu thân to và cây khác, cùng vai trò các loài quanh hoa.',
      en: 'An extension on yellow passion fruit pollination: why large carpenter bees and another plant matter, and how visitors differ.'
    },
    terms: [
      { vi: 'quần xã', en: 'community' },
      { vi: 'loài', en: 'species' },
      { vi: 'quan hệ hỗ trợ', en: 'supportive relationship' },
      { vi: 'cùng có lợi', en: 'mutualism' },
      { vi: 'thụ phấn', en: 'pollination' },
      { vi: 'bao phấn', en: 'anther' },
      { vi: 'đầu nhuỵ', en: 'stigma' },
      { vi: 'đậu trái', en: 'fruit set' }
    ],
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'Nicky Tran USA',
        title: {
          vi: 'Quẹt phấn cho hoa chanh dây bằng tăm bông',
          en: 'Hand pollinating passion fruit flowers with a cotton bud (in Vietnamese)'
        },
        url: 'https://www.youtube.com/watch?v=TanZ6-d7LPQ',
        verified: '2027-01-02'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'Freedom Grows',
        title: {
          vi: 'Quẹt phấn chanh dây: giống tự đậu và giống cần cây khác (tiếng Anh)',
          en: 'Hand pollinating passion fruit: self-fertile or cross-pollinating?'
        },
        url: 'https://www.youtube.com/watch?v=_vk8FWHjCFw',
        verified: '2027-01-02'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Giàn chanh dây giống vỏ vàng nhà ngoại nở rộ giữa trưa, ong mật bu đầy trên cánh hoa. Vậy mà cuối tháng trên giàn chỉ đậu lác đác vài trái.',
          en: 'Grandma’s yellow passion fruit trellis blooms thickly at midday, crowded with honeybees. Yet by month’s end only a few fruits form.'
        },
        figure: {
          svg: figHook(),
          alt: {
            vi: 'Bên trái là bông chanh dây có bốn con ong mật nhỏ bay quanh; bên phải là dây leo chỉ đậu một trái kèm dấu hỏi.',
            en: 'Left: a passion flower with four small honeybees; right: a vine with only one fruit and a question mark.'
          }
        },
        prompt: {
          vi: 'Vì sao ong mật bu đầy hoa chanh dây giống vỏ vàng mà trái vẫn ít?',
          en: 'Why are there still so few fruits even when honeybees crowd the yellow passion flowers?'
        },
        options: [
          {
            text: {
              vi: 'Ong mật đậu quá đông làm hoa nặng nên cánh rụng sớm trước lúc tạo trái',
              en: 'Too many honeybees weigh down the blooms so petals fall before fruit forms'
            }
          },
          {
            text: {
              vi: 'Ong mật thân nhỏ, lưng ít chạm đầu nhuỵ treo cao nên khó chở phấn',
              en: 'Honeybees are too small to brush the high stigma and move pollen well'
            }
          },
          {
            text: {
              vi: 'Giống chanh dây vỏ vàng vốn chỉ nở hoa giữa trưa chứ ít khi đậu trái',
              en: 'Yellow passion vines bloom at midday for show and seldom make fruit'
            }
          },
          {
            text: {
              vi: 'Hoa chanh dây không có mật nên mọi loài ong chỉ đậu tạm rồi bay đi',
              en: 'Passion flowers hold no nectar, so bees only rest briefly and leave'
            }
          }
        ],
        answer: 1,
        reveal: {
          vi: 'Hoa chanh dây có bao phấn và đầu nhuỵ treo cao hơn vòng mật. Ong mật thân nhỏ thường luồn bên dưới lấy phấn, mật mà lưng không chạm đầu nhuỵ. Loài ong bầu to hơn mới dễ cọ lưng qua cả hai bộ phận này để giúp hoa đậu trái.',
          en: 'Passion flowers hold their anthers and stigma high above the nectar ring. Small honeybees slip underneath to collect food without brushing the stigma. Larger carpenter bees rub their backs across both parts and help the flowers set fruit.'
        }
      },

      explore: {
        intro: {
          vi: 'Con thử hai trò chơi dựa trên các tình huống giả sử quanh giàn chanh dây giống vỏ vàng. Đoán trước rồi mới thấy kết quả; mỗi câu chỉ tính lần đoán đầu.',
          en: 'Try two games based on supposed cases around a yellow passion fruit trellis. Predict first before seeing the result; only the first guess counts.'
        },
        widget: 'b8-passion-carpenter-bee/lab',
        tasks: [
          {
            id: 'b8lk-t1', auto: true,
            text: {
              vi: 'Ở trò “Giàn đậu trái ít hơn hay nhiều hơn?”, đoán đúng ngay lần đầu ở 4 câu.',
              en: 'In “Fewer fruits or more on the trellis?”, get 4 cases right on the first guess.'
            }
          },
          {
            id: 'b8lk-t2', auto: true,
            text: {
              vi: 'Ở trò “Ai làm gì ở hoa này?”, đoán đúng ngay lần đầu ở 4 câu.',
              en: 'In “Who does what at this flower?”, get 4 cases right on the first guess.'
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
                  vi: 'Hoa chanh dây giống vỏ vàng nở vào trưa nắng, có **bao phấn** và **đầu nhuỵ** treo cao hơn vòng mật.',
                  en: 'Yellow passion flowers open at midday with **anthers** and **stigma** held high above the nectar ring.'
                },
                svg: figFlowerArch(),
                alt: {
                  vi: 'Sơ đồ hoa chanh dây cắt ngang cho thấy đầu nhuỵ và bao phấn treo cao phía trên vòng mật thấp.',
                  en: 'Cross-section of a passion flower showing the stigma and anthers suspended above the low nectar ring.'
                }
              },
              {
                text: {
                  vi: 'Ong bầu thân to (ngực cao 0,8–1,1 cm) chui vào hút mật, lưng cọ trúng cả bao phấn lẫn đầu nhuỵ.',
                  en: 'Large carpenter bees (thorax 0.8–1.1 cm tall) crawl in for nectar and brush both anthers and stigma.'
                },
                svg: figCarpenterFit(),
                alt: {
                  vi: 'Con ong bầu đen to có phần ngực cao từ 0,8 đến 1,1 xăng-ti-mét, lưng chạm sát vạch phấn vàng phía trên.',
                  en: 'A large black carpenter bee with a 0.8 to 1.1 cm thorax rubbing its back against yellow pollen above.'
                }
              },
              {
                text: {
                  vi: 'Ong nhỏ (ngực dưới 0,5 cm) như ong mật luồn dưới lấy phấn, mật mà lưng ít chạm đầu nhuỵ.',
                  en: 'Small bees (thorax under 0.5 cm) like honeybees slip beneath for food without brushing the high stigma.'
                },
                svg: figSmallBeeGap(),
                alt: {
                  vi: 'Con ong mật nhỏ có phần ngực dưới 0,5 xăng-ti-mét nằm thấp bên dưới, còn khoảng hở lớn tới đầu nhuỵ.',
                  en: 'A small honeybee under 0.5 cm tall sits low underneath, leaving a wide gap below the stigma.'
                }
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b8lk-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Giả sử bác Năm trồng 12 gốc chanh dây giống vỏ vàng giâm cành từ một gốc mẹ, ong bầu ghé đều mà trái vẫn ít. Vì sao?',
                en: 'Suppose Uncle Nam grows 12 yellow passion plants from cuttings of one mother plant, and carpenter bees visit regularly yet fruit is scarce. Why?'
              },
              figure: {
                svg: figC1(),
                alt: {
                  vi: 'Một gốc mẹ nối mũi tên sang 12 gốc giâm cành giống hệt nhau, bên cạnh là dấu hỏi.',
                  en: 'One mother plant with an arrow to 12 identical cuttings, beside a question mark.'
                }
              },
              options: [
                {
                  text: {
                    vi: 'Cây giâm cành thì hoa nở vẫn đẹp nhưng không làm ra được hạt phấn nào cả', en: 'Plants grown from cuttings bloom nicely, yet their flowers make no pollen grains at all'
                  },
                  feedback: {
                    vi: 'Con nhìn bao phấn của hoa trên cây giâm cành: có bột vàng không?', en: 'Look at the anthers on a plant grown from a cutting: is there yellow dust?'
                  }
                },
                {
                  text: {
                    vi: 'Ong bầu hút hết mật nên mấy bông hoa không còn sức để nuôi trái non lớn lên', en: 'Carpenter bees drink all the nectar, leaving the flowers too weak to feed young fruits'
                  },
                  feedback: {
                    vi: 'Ở vườn khác ong bầu cũng hút mật, trái có đậu không?', en: 'In other gardens carpenter bees drink nectar too. Do fruits set there?'
                  }
                },
                {
                  text: {
                    vi: 'Cả 12 gốc cùng một gốc mẹ nên phấn giống nhau, giống vỏ vàng khó đậu trái',
                    en: 'All 12 share one mother plant, so their pollen matches and rarely sets fruit'
                  },
                  correct: true,
                  feedback: {
                    vi: 'Giống vỏ vàng cần phấn từ một cây khác gốc mới dễ đậu trái; 12 gốc giâm từ một mẹ có phấn như của chính nó.',
                    en: 'Yellow passion fruit needs pollen from a different plant; 12 cuttings from one mother share the same pollen.'
                  }
                },
                {
                  text: {
                    vi: 'Các gốc trồng chung một giàn nên giành nhau nước, hoa nào cũng héo sớm', en: 'The plants share one trellis and compete for water, so every flower wilts early'
                  },
                  feedback: {
                    vi: 'Đề có nói cây thiếu nước không? 12 gốc này từ đâu mà có?', en: 'Does the question mention a lack of water? Where did these 12 plants come from?'
                  }
                }
              ],
              explain: {
                vi: 'Giống chanh dây vỏ vàng thường cần phấn từ một cây khác gốc mới đậu trái tốt. Mười hai gốc giâm cành từ cùng một gốc mẹ có phấn giống hệt nhau nên dù có ong bầu vẫn khó đậu trái.',
                en: 'Yellow passion fruit usually needs pollen from another genetically distinct plant to set fruit well. Twelve cuttings from one mother share identical pollen, so fruit stays scarce.'
              }
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Giữa ong bầu và cây chanh dây vỏ vàng là **quan hệ hỗ trợ** **cùng có lợi** trong **quần xã** vườn.',
                  en: 'Carpenter bees and yellow passion vines share a **supportive**, **mutualistic** link in the garden **community**.'
                },
                svg: figMutualism(),
                alt: {
                  vi: 'Hai mũi tên qua lại giữa ong bầu và hoa chanh dây: ong chở phấn cho hoa, hoa cho ong mật và phấn.',
                  en: 'Two arrows between a carpenter bee and a passion flower: the bee moves pollen and the flower provides nectar.'
                }
              },
              {
                text: {
                  vi: 'Nghiên cứu ở Brazil: tự nhiên chừng 23/100 hoa **đậu trái**; quẹt phấn bằng tay đạt chừng 70/100.',
                  en: 'In a Brazil study, natural pollination set ~23/100 fruits; hand pollination reached ~70/100.'
                },
                svg: figRealNum(),
                alt: {
                  vi: 'Hai khung so sánh nghiên cứu ở Brazil: tự nhiên khoảng 23 trên 100 hoa đậu trái, quẹt tay khoảng 70 trên 100.',
                  en: 'Two comparison bars from a Brazil study: about 23 per 100 flowers set naturally versus 70 per 100 by hand.'
                }
              },
              {
                text: {
                  vi: 'Quanh hoa, mỗi **loài** làm một việc: ong bầu chở phấn, ong mật lấy mật, nhện rình mồi.',
                  en: 'In the flower community, each **species** plays a different role: carpenter bees pollinate, honeybees forage, spiders hunt.'
                },
                svg: figCommunityRoles(),
                alt: {
                  vi: 'Ba thẻ nêu vai trò ba loài quanh hoa: ong bầu chở phấn, ong mật lấy mật, nhện hoa rình mồi.',
                  en: 'Three cards showing roles around the bloom: carpenter bee pollinates, honeybee takes nectar, spider ambushes prey.'
                }
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b8lk-c2',
              type: 'mcq',
              kind: 'real-world',
              prompt: {
                vi: 'Giả sử chọn 60 hoa cùng giàn nở cùng trưa: 30 hoa trùm túi lưới, 30 hoa để ong bầu ghé rồi đếm trái. Cách này kiểm tra gì?',
                en: 'Suppose 60 midday blooms on one trellis are split: 30 bagged, 30 open to carpenter bees, then fruits are counted. What does this test?'
              },
              figure: {
                svg: figC2(),
                alt: {
                  vi: 'Bên trái là 30 hoa trùm lưới không có ong ghé; bên phải là 30 hoa để mở cho ong bầu ghé, ở giữa có dấu hỏi.',
                  en: 'Left: 30 bagged flowers with no bees; right: 30 open flowers visited by carpenter bees, with a question mark between.'
                }
              },
              options: [
                {
                  text: {
                    vi: 'Vai trò của ong bầu đối với tỉ lệ đậu trái trên giàn chanh dây',
                    en: 'The role of carpenter bees in fruit set on the passion trellis'
                  },
                  correct: true,
                  feedback: {
                    vi: 'Giữ nguyên cùng giàn và cùng buổi trưa, chỉ thay đổi việc ong bầu có vào hoa được hay không để so tỉ lệ đậu trái.',
                    en: 'Keeping the same trellis and midday bloom while changing only bee access tests how much carpenter bees boost fruit set.'
                  }
                },
                {
                  text: {
                    vi: 'Hoa nở buổi trưa có đậu trái nhiều hơn hoa nở buổi sáng hay không', en: 'Whether midday blooms set more fruit than blooms that open in the morning'
                  },
                  feedback: {
                    vi: 'Trong 60 hoa này có bông nào nở buổi sáng không?', en: 'Did any of these 60 flowers open in the morning?'
                  }
                },
                {
                  text: {
                    vi: 'Phấn từ cây khác có giúp đậu trái hơn phấn của cùng một cây hay không', en: 'Whether pollen from another plant works better than pollen from the same plant'
                  },
                  feedback: {
                    vi: 'Cách làm này có chọn phấn của cây nào cho hoa không?', en: 'Does this test choose which plant the pollen comes from?'
                  }
                },
                {
                  text: {
                    vi: 'Ong bầu có ghé nhiều hoa hơn ong mật trong một buổi trưa hay không', en: 'Whether carpenter bees visit more flowers than honeybees in one midday'
                  },
                  feedback: {
                    vi: 'Ở đây người ta đếm số lần ong ghé hay đếm trái?', en: 'Does this test count bee visits or count fruits?'
                  }
                }
              ],
              explain: {
                vi: 'Hai nhóm hoa cùng giàn, nở cùng trưa, chỉ khác nhau ở việc có ong bầu ghé hay không. So số trái đậu giúp thấy rõ vai trò **thụ phấn** của ong bầu.',
                en: 'Both groups share the same trellis and bloom time, differing only in carpenter bee access. Comparing fruit counts isolates their **pollination** role.'
              }
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**“Ong nào ghé hoa cũng giúp thụ phấn như nhau.”** Chưa đúng. Thân ong phải đủ cao mới cọ được phấn sang đầu nhuỵ hoa chanh dây.',
              en: '**“Every bee visiting a flower pollinates equally.”** Not true. A bee must be tall enough to brush pollen onto the passion flower stigma.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**“Ong tới hoa là để giúp cây đậu trái.”** Không phải. Ong chỉ đi tìm mật và phấn làm thức ăn; việc chở phấn cho hoa xảy ra tình cờ.',
              en: '**“Bees visit flowers to help plants fruit.”** Not so. Bees only seek nectar and pollen for food; carrying pollen happens by chance.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Đừng bắt hay chọc ong. Bị chích thì kêu người lớn liền. Thấy khó thở hay sưng mặt, sưng lưỡi: gọi 115 hoặc 113 ngay.',
              en: 'Never grab or poke bees. Tell an adult right away if stung. For trouble breathing or face/tongue swelling, call 115 or 113 at once.'
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: {
            vi: 'Ba thẻ tóm tắt: ong bầu to chạm nhuỵ, cần hai cây khác gốc để đậu trái tốt, quan hệ cùng có lợi và giữ an toàn.',
            en: 'Three summary cards: large carpenter bees hit the stigma, two distinct plants aid fruit set, mutualism and safety.'
          }
        },
        keyPoints: [
          {
            text: {
              vi: 'Ong bầu thân to dễ chạm bao phấn và đầu nhuỵ hoa chanh dây.',
              en: 'Large carpenter bees easily brush passion flower anthers and stigma.'
            },
            svg: figCarpenterFit(),
            alt: {
              vi: 'Ong bầu đen to có lưng chạm sát bao phấn và đầu nhuỵ treo cao.',
              en: 'A large black carpenter bee brushing the high anthers and stigma.'
            }
          },
          {
            text: {
              vi: 'Giống vỏ vàng cần phấn từ cây khác gốc mới dễ đậu trái.',
              en: 'Yellow passion fruit needs pollen from another plant to set well.'
            },
            svg: figCrossPlant(),
            alt: {
              vi: 'Mũi tên đưa hạt phấn từ cây chanh dây A sang cây chanh dây B.',
              en: 'An arrow carrying pollen from passion plant A to plant B.'
            }
          },
          {
            text: {
              vi: 'Ong bầu và cây chanh dây vỏ vàng có quan hệ cùng có lợi.',
              en: 'Carpenter bees and yellow passion vines share a mutualistic link.'
            },
            svg: figMutualism(),
            alt: {
              vi: 'Mũi tên hai chiều giữa ong bầu và hoa chanh dây: chở phấn và cho mật.',
              en: 'Two-way arrows between carpenter bee and passion flower: pollen and nectar.'
            }
          },
          {
            text: {
              vi: 'Không bắt hay chọc ong; bị chích cần báo ngay cho người lớn.',
              en: 'Never grab or poke bees; tell an adult right away if stung.'
            },
            svg: figSafetyMini(),
            alt: {
              vi: 'Khung nhắc an toàn: không bắt hay chọc ong, khó thở hay sưng mặt gọi 115 hoặc 113.', en: 'Safety box: never grab or poke bees; call 115 or 113 for trouble breathing or swelling.'
            }
          }
        ],
        links: [
          {
            lesson: 'b8-populations-communities',
            note: {
              vi: 'Ôn lại khái niệm quần xã sinh vật và mối quan hệ giữa các loài cùng sống.',
              en: 'Review biological communities and how coexisting species interact.'
            }
          },
          {
            lesson: 'b8-ecological-factors',
            note: {
              vi: 'Xem lại nhân tố vô sinh như nắng gió và nhân tố hữu sinh tác động tới cây trồng.',
              en: 'Review how abiotic factors like sunlight and biotic factors affect crops.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b8lk-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Trong quần xã đồng cỏ, chim sáo hay đậu trên lưng trâu bắt ve để ăn còn trâu đỡ bị ve hút máu. Quan hệ này giống cặp nào?',
              en: 'In a grassland community, mynas perch on buffaloes to eat ticks while buffaloes lose blood-sucking pests. Which pair matches this?'
            },
            figure: {
              svg: figP1(),
              alt: {
                vi: 'Con chim sáo đậu trên lưng trâu, nối sang khung có dấu hỏi.',
                en: 'A myna perched on a buffalo’s back, linked to a question-mark box.'
              }
            },
            options: [
              {
                text: {
                  vi: 'Nhện nằm chờ dưới cánh hoa để rình bắt ruồi nhỏ bay qua',
                  en: 'A spider waiting under a petal to ambush passing small flies'
                },
                feedback: {
                  vi: 'Con ruồi được lợi gì từ con nhện?', en: 'What does the fly gain from the spider?'
                }
              },
              {
                text: {
                  vi: 'Ong bầu lấy mật, phấn và giúp hoa chanh dây vỏ vàng thụ phấn',
                  en: 'A carpenter bee taking nectar while pollinating yellow passion flowers'
                },
                correct: true,
                feedback: {
                  vi: 'Cả hai cặp đều là quan hệ hỗ trợ cùng có lợi: hai loài đều nhận được lợi ích.',
                  en: 'Both pairs show mutualism, where each species gains a clear benefit.'
                }
              },
              {
                text: {
                  vi: 'Bọ ngựa bám sát cuống hoa giơ càng chờ bắt những con ong tới',
                  en: 'A mantis clinging to a flower stalk to catch arriving bees'
                },
                feedback: {
                  vi: 'Con ong được lợi hay bị hại?', en: 'Does the bee gain or get harmed?'
                }
              },
              {
                text: {
                  vi: 'Ong nhỏ cắn thủng hông hoa hút mật mà không hề chạm đầu nhuỵ',
                  en: 'A tiny bee biting the flower side for nectar without touching the stigma'
                },
                feedback: {
                  vi: 'Bông hoa nhận lại được gì từ con ong nhỏ này?', en: 'What does the flower get back from this small bee?'
                }
              }
            ],
            explain: {
              vi: 'Chim sáo có thức ăn còn trâu sạch ve là quan hệ hỗ trợ cùng có lợi, giống ong bầu được mật phấn còn cây chanh dây vỏ vàng được thụ phấn.',
              en: 'Mynas get food and buffaloes lose ticks—mutualism, just like carpenter bees getting nectar while yellow passion flowers get pollinated.'
            }
          },
          {
            id: 'b8lk-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Khoa bảo nên đuổi hết ong bầu khỏi cột gỗ cạnh giàn chanh dây vỏ vàng vì đã có ong mật lo thụ phấn. Khoa nhầm ở đâu?',
              en: 'Khoa says to chase all carpenter bees off the wooden posts by the yellow passion trellis because honeybees will pollinate it. Where is Khoa wrong?'
            },
            figure: {
              svg: figP2(),
              alt: {
                vi: 'Khung trái ghi đuổi ong bầu và giữ ong mật; khung phải có dấu hỏi.',
                en: 'Left box says chase big bees and keep honeybees; right box shows a question mark.'
              }
            },
            options: [
              {
                text: {
                  vi: 'Ong mật luôn đốt người dữ hơn ong bầu nên cần đuổi ong mật đi',
                  en: 'Honeybees always sting harder than carpenter bees so chase them instead'
                },
                feedback: {
                  vi: 'Khoa đang nói chuyện ong chích hay chuyện thụ phấn?', en: 'Is Khoa talking about stings or about pollination?'
                }
              },
              {
                text: {
                  vi: 'Ong mật chỉ bay lúc sáng sớm nên trưa giàn không có con nào', en: 'Honeybees fly only at dawn so the vines have none at midday'
                },
                feedback: {
                  vi: 'Buổi trưa nhà ngoại, con gì bu đầy trên hoa?', en: 'At midday at Grandma’s, which insect crowds the flowers?'
                }
              },
              {
                text: {
                  vi: 'Ong bầu ăn hết sâu bọ trên lá nên đuổi đi thì giàn sẽ bị sâu ăn trụi',
                  en: 'Carpenter bees eat all leaf pests so chasing them leaves vines bare'
                },
                feedback: {
                  vi: 'Ong bầu tới hoa để tìm thức ăn gì?', en: 'What food does a carpenter bee look for at a flower?'
                }
              },
              {
                text: {
                  vi: 'Ong mật quá nhỏ, ít chạm đầu nhuỵ nên không thay được ong bầu',
                  en: 'Honeybees are too small to hit the stigma and cannot replace big bees'
                },
                correct: true,
                feedback: {
                  vi: 'Ong mật vẫn có ích ở nhiều loài hoa khác, nhưng ở hoa chanh dây thì lưng nó quá thấp nên cần ong bầu.',
                  en: 'Honeybees help many other flowers, yet on passion flowers their backs are too low to replace carpenter bees.'
                }
              }
            ],
            explain: {
              vi: 'Ong mật không có hại, nhưng thân quá nhỏ nên lưng ít chạm đầu nhuỵ treo cao của hoa chanh dây. Đuổi hết ong bầu đi thì giàn chanh dây vỏ vàng sẽ ít đậu trái.',
              en: 'Honeybees are not harmful, but their small bodies rarely touch the high passion flower stigma. Chasing away carpenter bees leaves far fewer fruits.'
            }
          },
          {
            id: 'b8lk-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Giả sử ong bầu vừa ghé hết các hoa chanh dây vỏ vàng đang nở, nửa giờ sau trời đổ mưa xối xả. Khả năng đậu trái thường đổi ra sao?',
              en: 'Suppose carpenter bees just visited all open yellow passion flowers, and half an hour later heavy rain pours down. How does fruit set usually change?'
            },
            figure: {
              svg: figP3(),
              alt: {
                vi: 'Bông chanh dây dưới cơn mưa xối xả, mũi tên chỉ sang khung dấu hỏi.',
                en: 'A passion flower under heavy rain, with an arrow pointing to a question-mark box.'
              }
            },
            options: [
              {
                text: {
                  vi: 'Giảm đi, vì nước mưa dễ rửa trôi hoặc làm hỏng hạt phấn trên đầu nhuỵ',
                  en: 'It drops, because rain can wash away or spoil pollen on the stigma'
                },
                correct: true,
                feedback: {
                  vi: 'Mưa lớn ngay sau lúc thụ phấn dễ cuốn trôi hạt phấn khỏi đầu nhuỵ trước khi hoa kịp tạo trái.',
                  en: 'Heavy rain right after pollination can wash off or damage pollen on the stigma before fruit set begins.'
                }
              },
              {
                text: {
                  vi: 'Tăng vọt lên, vì nước mưa đẩy thêm nhiều hạt phấn mới từ lá xuống hoa',
                  en: 'It surges, because raindrops push fresh pollen from leaves onto blooms'
                },
                feedback: {
                  vi: 'Hạt phấn nằm ở bộ phận nào của hoa, hay nằm ở lá?', en: 'Which part of the flower holds pollen, or is it on the leaves?'
                }
              },
              {
                text: {
                  vi: 'Giữ nguyên hoàn toàn, vì hạt phấn bám trên đầu nhuỵ không hề sợ nước mưa',
                  en: 'It stays totally unchanged, since pollen on the stigma resists any rain'
                },
                feedback: {
                  vi: 'Bột phấn gặp nước xối mạnh thì có còn nằm yên không?', en: 'Does pollen dust stay put under a strong stream of water?'
                }
              },
              {
                text: {
                  vi: 'Hoa đóng cánh lại ngay rồi chờ tới trưa hôm sau nở tiếp lần thứ hai',
                  en: 'Flowers close at once and reopen a second time the next midday'
                },
                feedback: {
                  vi: 'Bông chanh dây nở mấy ngày thì héo?', en: 'How many days does a passion flower stay open?'
                }
              }
            ],
            explain: {
              vi: 'Mưa xối xả ngay sau khi ong bầu ghé dễ rửa trôi hoặc làm hỏng hạt phấn trên đầu nhuỵ, nên tỉ lệ đậu trái thường giảm.',
              en: 'Heavy rain right after carpenter bees visit easily washes away or spoils pollen on the stigma, lowering fruit set.'
            }
          },
          {
            id: 'b8lk-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: {
              vi: 'Giả sử giàn có 240 hoa nở cùng trưa và 5 con ong bầu, mỗi con ghé 8 hoa mỗi giờ suốt 4 giờ, không lặp lại hoa nào. Còn bao nhiêu hoa chưa có ong bầu ghé?',
              en: 'Suppose a trellis has 240 midday blooms and 5 carpenter bees, each visiting 8 flowers per hour for 4 hours with no repeats. How many blooms are left unvisited?'
            },
            figure: {
              svg: figP4(),
              alt: {
                vi: 'Bốn ô dữ liệu: 240 hoa, 5 ong bầu, 8 hoa mỗi giờ, 4 giờ và hỏi số hoa còn lại.',
                en: 'Four data tiles: 240 flowers, 5 big bees, 8 per hour, 4 hours, and asking how many are left.'
              }
            },
            answer: 80,
            tolerance: 0,
            unit: { vi: 'hoa', en: 'flowers' },
            commonErrors: [
              {
                value: 160,
                feedback: {
                  vi: 'Con số này là hoa đã có ong ghé hay hoa chưa có ong ghé?', en: 'Is this the number of flowers visited, or not yet visited?'
                }
              },
              {
                value: 200,
                feedback: {
                  vi: 'Ong bay mấy giờ trong buổi trưa đó?', en: 'For how many hours did the bees fly that midday?'
                }
              },
              {
                value: 208,
                feedback: {
                  vi: 'Trên giàn có mấy con ong bầu?', en: 'How many carpenter bees are on the trellis?'
                }
              }
            ],
            hint: {
              vi: 'Cả đàn ong ghé được bao nhiêu hoa trong suốt buổi đó?', en: 'How many flowers did all the bees visit over the whole time?'
            },
            wrongFeedback: {
              vi: 'Con đã dùng hết các con số trong đề chưa, và đề đang hỏi nhóm hoa nào?', en: 'Have you used every number given, and which group of flowers is being asked about?'
            },
            explain: {
              vi: 'Số hoa có ong bầu ghé là 5 × 8 × 4 = 160 hoa. Số hoa chưa có ong bầu ghé là 240 − 160 = 80 hoa.',
              en: 'Visited flowers: 5 × 8 × 4 = 160. Unvisited flowers left: 240 − 160 = 80 flowers.'
            }
          },
          {
            id: 'b8lk-p5',
            type: 'order',
            kind: 'explain',
            prompt: {
              vi: 'Xếp đúng thứ tự 5 chặng từ lúc hoa chanh dây giống vỏ vàng mở cánh tới khi có trái chín vàng.',
              en: 'Put the 5 stages in order from when a yellow passion flower opens to when the ripe yellow fruit forms.'
            },
            figure: {
              svg: figP5(),
              alt: {
                vi: 'Năm ô vuông trống đánh số từ 1 đến 5 để xếp đúng trình tự đậu trái.',
                en: 'Five empty numbered boxes from 1 to 5 for ordering the fruit-set stages.'
              }
            },
            items: [
              {
                text: {
                  vi: 'Hoa chanh dây mở cánh rộng vào giữa trưa nắng',
                  en: 'The passion flower opens its petals wide at sunny midday'
                }
              },
              {
                text: {
                  vi: 'Ong bầu chui vào hút mật làm lưng dính đầy phấn vàng',
                  en: 'A carpenter bee crawls in for nectar and coats its back with pollen'
                }
              },
              {
                text: {
                  vi: 'Ong bay sang hoa cây khác rồi quẹt phấn vào đầu nhuỵ',
                  en: 'The bee flies to another plant and brushes pollen onto its stigma'
                }
              },
              {
                text: {
                  vi: 'Cánh hoa héo dần và phần bầu giữa hoa bắt đầu phình lên',
                  en: 'Petals wilt and the ovary at the flower’s centre begins to swell'
                }
              },
              {
                text: {
                  vi: 'Trái non lớn dần lên rồi lớp vỏ chuyển sang màu vàng',
                  en: 'The young fruit grows larger and its skin turns yellow'
                }
              }
            ],
            wrongFeedback: {
              vi: 'Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', en: 'Not the right order yet. Which stage must happen before another can begin?'
            },
            explain: {
              vi: 'Hoa phải mở cánh thì ong bầu mới vào lấy phấn và chuyển sang đầu nhuỵ cây khác; sau khi thụ phấn thành công, bầu hoa mới phình lên thành trái rồi ngả vàng.',
              en: 'Flowers must open before carpenter bees collect and transfer pollen to another plant; only after pollination does the ovary swell into a ripe yellow fruit.'
            }
          },
          {
            id: 'b8lk-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử một vườn cần ít nhất 40% hoa đậu trái và tốn không quá 5 giờ chăm mỗi tuần. Nhìn bảng 4 cách (đậu trái 18 tới 72%; công làm 1 tới 14 giờ), chọn cách nào?',
              en: 'Suppose a garden needs at least 40% fruit set and at most 5 hours of work per week. From the 4 options (18 to 72% set; 1 to 14 hours), which fits?'
            },
            figure: {
              svg: figP6(),
              alt: {
                vi: 'Bảng bốn cách A, B, C, D với tỉ lệ đậu trái lần lượt 72%, 18%, 46%, 35% và số giờ mỗi tuần 14, 1, 3, 9.',
                en: 'Table of options A, B, C, D with fruit set 72%, 18%, 46%, 35% and weekly hours 14, 1, 3, 9.'
              }
            },
            options: [
              {
                text: {
                  vi: 'Cách A, vì tỉ lệ đậu trái đạt 72% là cao nhất trong bảng',
                  en: 'Option A, because 72% fruit set is the highest rate in the table'
                },
                feedback: {
                  vi: 'Cách A tốn mấy giờ mỗi tuần? Vườn cho phép mấy giờ?', en: 'How many hours a week does option A take? How many are allowed?'
                }
              },
              {
                text: {
                  vi: 'Cách B, vì chỉ tốn 1 giờ mỗi tuần là nhẹ công chăm sóc nhất',
                  en: 'Option B, because taking only 1 hour per week is the least work'
                },
                feedback: {
                  vi: 'Cách B đậu trái được bao nhiêu phần trăm? Vườn cần bao nhiêu?', en: 'What fruit set does option B reach? What does the garden need?'
                }
              },
              {
                text: {
                  vi: 'Cách C, vì đậu 46% hoa và chỉ tốn 3 giờ chăm sóc mỗi tuần',
                  en: 'Option C, because it reaches 46% fruit set in just 3 hours weekly'
                },
                correct: true,
                feedback: {
                  vi: '46% đạt yêu cầu từ 40% trở lên, còn 3 giờ mỗi tuần nằm trong giới hạn không quá 5 giờ.',
                  en: '46% meets the 40% minimum, and 3 hours per week stays within the 5-hour limit.'
                }
              },
              {
                text: {
                  vi: 'Cách D, vì tỉ lệ đậu trái 35% và công làm 9 giờ nằm ở mức giữa',
                  en: 'Option D, because 35% fruit set and 9 hours sit in the middle'
                },
                feedback: {
                  vi: 'Con so từng số của cách D với hai mức: có đạt không?', en: 'Compare each number of option D with the two targets: does it pass?'
                }
              }
            ],
            explain: {
              vi: 'Chỉ cách C đạt cả hai mức: 46% cao hơn mức 40%, còn 3 giờ thì ít hơn mức 5 giờ mỗi tuần.', en: 'Only option C meets both targets: 46% is above 40%, and 3 hours is below 5 hours a week.'
            }
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Con vận dụng kiến thức về thụ phấn và an toàn vào ba tình huống giả sử ngoài vườn chanh dây.',
          en: 'Apply what you learned about pollination and safety to three supposed situations in a passion fruit garden.'
        },
        questions: [
          {
            id: 'b8lk-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử giàn cô Tư vẫn đủ nước, đủ phân, hoa vẫn nhiều mà trái thưa hẳn từ bữa cô dọn mấy khúc gỗ mục. Nghi điều gì, kiểm sao?', en: 'Suppose Aunt Tu’s vines still get enough water and fertiliser and bloom well, yet fruits dropped after she cleared some rotting logs. What to suspect, and how to check?'
            },
            figure: {
              svg: figA1(),
              alt: {
                vi: 'Khung trái ghi hoa vẫn nhiều mà ít trái; khung phải có dấu hỏi, hỏi con nghi điều gì.', en: 'Left box: many blooms but few fruits; right box has a question mark asking what you suspect.'
              }
            },
            options: [
              {
                text: {
                  vi: 'Đất thiếu nước: tưới gấp đôi mỗi sáng suốt hai tuần, rồi xem giàn có ra thêm nhiều lá non không', en: 'Dry soil: double the watering each morning for two weeks, then see whether many new leaves grow'
                },
                feedback: {
                  vi: 'Đề nói năm nay cây có thiếu nước không?', en: 'Does the question say the vines lack water this year?'
                }
              },
              {
                text: {
                  vi: 'Cây thiếu phân: bón thêm một lần ở gốc, rồi sang tháng sau đếm xem giàn có thêm hoa mới không', en: 'Poor soil: add fertiliser once at the roots, then count next month whether more new flowers open'
                },
                feedback: {
                  vi: 'Hoa năm nay ít đi hay vẫn nhiều?', en: 'Are there fewer flowers this year, or still many?'
                }
              },
              {
                text: {
                  vi: 'Cây đã già: cắt bớt nửa số cành trên giàn, rồi chờ xem mấy cành còn lại có mập và xanh hơn không', en: 'Old vines: prune half the stems on the trellis, then wait to see whether the rest grow thicker'
                },
                feedback: {
                  vi: 'Trái thưa từ từ qua nhiều năm hay thưa hẳn từ một bữa?', en: 'Did fruits drop slowly over years, or suddenly after one day?'
                }
              },
              {
                text: {
                  vi: 'Ong bầu mất chỗ làm tổ: 3 trưa đếm ong bầu ghé, rồi so 20 hoa quẹt tay với 20 hoa tự nhiên', en: 'Bees lost nest sites: count them for 3 middays, then compare 20 hand-brushed and 20 natural blooms'
                },
                correct: true,
                feedback: {
                  vi: 'Ong bầu hay đục gỗ làm tổ. Đếm ong cho biết ong có vắng không; so hai nhóm hoa cho biết có thiếu thụ phấn không.', en: 'Carpenter bees nest in wood. Counting shows whether bees are missing; comparing the two groups shows whether pollination is short.'
                }
              }
            ],
            explain: {
              vi: 'Dọn gỗ mục làm ong bầu mất chỗ làm tổ. Nếu ong ghé ít và 20 hoa quẹt tay đậu trái nhiều hơn 20 hoa tự nhiên thì điều nghi là có cơ sở.', en: 'Clearing the logs removed nest sites. If few bees visit and 20 hand-brushed blooms set more fruit than 20 natural ones, the suspicion is supported.'
            }
          },
          {
            id: 'b8lk-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử con muốn so xem quẹt phấn bằng tăm bông hay cọ mềm cho tỉ lệ đậu trái cao hơn. Cách thử nào công bằng nhất?', en: 'Suppose you want to compare whether a cotton bud or a soft brush gives higher fruit set. Which test is fairest?'
            },
            figure: {
              svg: figA2(),
              alt: {
                vi: 'Bên trái là que tăm bông, bên phải là đầu cọ mềm, ở giữa có dấu hỏi.',
                en: 'Left: a cotton bud; right: a soft brush, with a question mark between them.'
              }
            },
            options: [
              {
                text: {
                  vi: 'Dùng tăm bông quẹt 20 hoa buổi sáng ở giàn nắng, dùng cọ mềm quẹt 5 hoa buổi chiều ở giàn râm',
                  en: 'Use a cotton bud on 20 sunny morning blooms and a soft brush on 5 shady afternoon blooms'
                },
                feedback: {
                  vi: 'Khác giờ, khác số hoa và khác cả giàn nắng râm thì không biết kết quả do dụng cụ hay do điều kiện khác.',
                  en: 'Different times, counts, and trellises make it impossible to tell if the tool caused the difference.'
                }
              },
              {
                text: {
                  vi: 'Quẹt 20 hoa mỗi cách cùng trưa, cùng giàn, cùng phấn cây khác, cùng người làm, 2 tuần sau đếm trái',
                  en: 'Brush 20 blooms each, same midday, trellis, pollen source and person, then count fruits in 2 weeks'
                },
                correct: true,
                feedback: {
                  vi: 'Giữ giống nhau mọi yếu tố khác và chỉ thay đổi dụng cụ quẹt (tăm bông hay cọ mềm) mới so sánh công bằng được.',
                  en: 'Holding every other factor constant and changing only the tool (cotton bud vs soft brush) makes a fair test.'
                }
              },
              {
                text: {
                  vi: 'Quẹt 1 hoa bằng tăm bông và 1 hoa bằng cọ mềm rồi lấy phấn từ chính hai bông hoa đó để khỏi đi xa',
                  en: 'Brush 1 bloom with a cotton bud and 1 with a soft brush using each bloom’s own pollen to save time'
                },
                feedback: {
                  vi: 'Chỉ thử 1 hoa mỗi cách quá ít để kết luận, và giống vỏ vàng lại cần phấn từ cây khác.',
                  en: 'Testing just 1 flower per tool is too small a sample, and yellow passion fruit needs pollen from another plant.'
                }
              },
              {
                text: {
                  vi: 'Chỉ quẹt phấn bằng tăm bông trong tuần này, còn cọ mềm để sang tháng sau trời mưa mát mới thử tiếp',
                  en: 'Test only the cotton bud this week and wait until a cooler rainy month to test the soft brush'
                },
                feedback: {
                  vi: 'Thử cách nhau cả tháng với thời tiết khác nhau sẽ làm sai lệch kết quả so sánh hai dụng cụ.',
                  en: 'Testing a month apart in different weather biases the comparison between the two tools.'
                }
              }
            ],
            explain: {
              vi: 'Thí nghiệm công bằng phải giữ nguyên giàn, giờ nở, số hoa (20 hoa mỗi cách), nguồn phấn từ cùng một cây khác và người quẹt, chỉ thay đổi đúng dụng cụ.',
              en: 'A fair test keeps trellis, bloom time, flower count (20 each), pollen source from the same other plant, and person identical, varying only the tool.'
            }
          },
          {
            id: 'b8lk-a3',
            type: 'open',
            kind: 'explain',
            prompt: {
              vi: 'Em nhỏ thấy con ong bầu đen to chui trong hoa chanh dây, định lấy tay chụp lại xem. Con làm gì và nói gì với em?', en: 'A younger child sees a big black carpenter bee in a passion flower and reaches out to catch it. What do you do and say?'
            },
            figure: {
              svg: figA3(),
              alt: {
                vi: 'Một con ong bầu đen đang ở trong bông hoa chanh dây, bên cạnh là khung hỏi nên làm gì.',
                en: 'A black carpenter bee inside a passion flower, beside a box asking what to do.'
              }
            },
            points: [
              {
                vi: 'Ngăn em nhỏ lại ngay, lùi ra đứng xa nhìn, không bắt hay chọc ong.',
                en: 'Stop the child right away, step back to watch, and never grab or poke bees.'
              },
              {
                vi: 'Giải thích ong bầu đang giúp hoa chanh dây thụ phấn để giàn có nhiều trái.',
                en: 'Explain the carpenter bee is helping pollinate the passion flowers to make fruit.'
              },
              {
                vi: 'Nhắc: bị chích thì kêu người lớn; khó thở hay sưng mặt thì gọi 115 hoặc 113.', en: 'Add: if stung, tell an adult; for trouble breathing or a swollen face, call 115 or 113.'
              }
            ],
            model: {
              vi: 'Mình kêu em rút tay lại, lùi ra xa đứng coi. Ong bầu đang giúp hoa đậu trái, chụp nó thì nó chích đau. Lỡ bị chích thì kêu người lớn; khó thở hay sưng mặt thì gọi 115 hoặc 113.', en: 'I ask the child to pull back and watch from a distance. The bee helps fruits set and may sting if grabbed. If stung, tell an adult; for trouble breathing or a swollen face, call 115 or 113.'
            },
            explain: {
              vi: 'Vừa bảo vệ an toàn cho em nhỏ tránh bị ong chích, vừa giữ cho ong bầu tiếp tục thụ phấn giúp giàn chanh dây.',
              en: 'This keeps the child safe from stings while letting the carpenter bee keep pollinating the passion flowers.'
            }
          }
        ],
        mission: {
          vi: 'Kê hai chồng sách cao khoảng 3 cm làm khe hở, gác tờ giấy có bôi ít phấn màu ở mặt dưới. Cho cục gôm thấp rồi viên giấy vo cao chui qua khe 10 lần mỗi vật, kẻ bảng ghi số lần dính phấn và viết 2 câu so với ong mật và ong bầu.',
          en: 'Stack two piles of books about 3 cm high to make a gap, and bridge them with paper dusted with coloured chalk underneath. Push a low eraser and a taller paper ball through 10 times each, make a table of chalk touches, and write 2 sentences comparing honeybees and carpenter bees.'
        }
      },

      review: {
        cards: [
          {
            id: 'b8lk-r1',
            front: {
              vi: 'Vì sao ong mật bu đầy hoa chanh dây giống vỏ vàng mà trái vẫn ít?',
              en: 'Why are fruits still scarce when honeybees crowd yellow passion flowers?'
            },
            back: {
              vi: 'Vì ong mật thân nhỏ (ngực dưới 0,5 cm), luồn dưới lấy phấn mật mà lưng ít chạm đầu nhuỵ treo cao; cần ong bầu thân to (ngực 0,8–1,1 cm).',
              en: 'Honeybees are small (thorax under 0.5 cm) and forage underneath without touching the high stigma; large carpenter bees (0.8–1.1 cm) reach it.'
            },
            svg: figSmallBeeGap(),
            alt: {
              vi: 'Con ong mật nhỏ có phần ngực dưới 0,5 xăng-ti-mét nằm thấp bên dưới, còn khoảng hở tới đầu nhuỵ.',
              en: 'A small honeybee under 0.5 cm tall sits low below the stigma.'
            }
          },
          {
            id: 'b8lk-r2',
            front: {
              vi: 'Vì sao giàn chỉ trồng một cây chanh dây vỏ vàng (hoặc các cây giâm từ một gốc) vẫn khó đậu trái?',
              en: 'Why does a trellis with only one yellow passion vine (or cuttings from one mother) struggle to fruit?'
            },
            back: {
              vi: 'Vì giống chanh dây vỏ vàng cần phấn từ một cây khác gốc mới dễ đậu trái; các cây giâm từ một gốc có phấn giống nhau.',
              en: 'Yellow passion fruit needs pollen from a different plant; cuttings from one mother share identical pollen.'
            },
            svg: figCrossPlant(),
            alt: {
              vi: 'Mũi tên chuyển phấn từ cây chanh dây A sang cây chanh dây B.',
              en: 'An arrow moving pollen from passion plant A to plant B.'
            }
          },
          {
            id: 'b8lk-r3',
            front: {
              vi: 'Giữa ong bầu và cây chanh dây vỏ vàng là mối quan hệ gì trong quần xã?',
              en: 'What relationship do carpenter bees and yellow passion vines share in the community?'
            },
            back: {
              vi: 'Quan hệ hỗ trợ cùng có lợi: ong bầu lấy mật và phấn làm thức ăn, còn hoa được chở phấn giúp đậu trái.',
              en: 'A supportive mutualistic relationship: carpenter bees get nectar and pollen while flowers get pollinated to set fruit.'
            },
            svg: figMutualism(),
            alt: {
              vi: 'Hai mũi tên qua lại giữa ong bầu và hoa chanh dây thể hiện quan hệ cùng có lợi.',
              en: 'Two-way arrows between a carpenter bee and passion flower showing mutualism.'
            }
          },
          {
            id: 'b8lk-r4',
            front: {
              vi: 'Ong mật nhỏ hay nhện đậu ở hoa có vai trò giống ong bầu không?',
              en: 'Do small honeybees or spiders on the flower play the same role as carpenter bees?'
            },
            back: {
              vi: 'Không. Ong mật chủ yếu lấy phấn, mật mà ít chạm đầu nhuỵ; nhện và bọ ngựa tới rình bắt mồi chứ không chở phấn.',
              en: 'No. Honeybees mostly take food without brushing the stigma; spiders and mantises wait to ambush prey rather than pollinating.'
            }
          },
          {
            id: 'b8lk-r5',
            front: {
              vi: 'Gặp ong gần giàn hoa, cần nhớ quy tắc an toàn nào?',
              en: 'What safety rule should you remember around bees near a flower trellis?'
            },
            back: {
              vi: 'Đừng bắt hay chọc ong. Bị chích thì kêu người lớn liền. Thấy khó thở hay sưng mặt, sưng lưỡi: gọi 115 hoặc 113 ngay.',
              en: 'Never grab or poke bees. Tell an adult right away if stung. For trouble breathing or face/tongue swelling, call 115 or 113 at once.'
            }
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
