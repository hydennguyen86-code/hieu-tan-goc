/* m9-arc-length — Độ dài cung tròn, diện tích hình quạt và hình vành khuyên
 * (Toán 9 tập một, Chương V Bài 15, Kết nối tri thức; trang 92–99).
 * Uses π and explicit rounding rules matching SGK Toán 9.
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', PURPLE = '#7c3aed', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r2(v) { return Math.round(v * 100) / 100; }

  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 17;
    var enSz = Math.max(15, Math.round(sz * 0.88));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r2(x) + '" y="' + r2(y + Math.round(sz * 1.05)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* 1. HOOK figure (distinct from all why figures): 35% pie chart slice */
  function picHook() {
    var cx = 132, cy = 128, R = 58;
    var deg = 126; /* 35% of 360 */
    var rad = (-90 + deg) * Math.PI / 180;
    var x2 = r2(cx + R * Math.cos(rad)), y2 = r2(cy + R * Math.sin(rad));
    var s = T(180, 24, 'Vẽ hình quạt biểu diễn 35% dữ liệu', 'Draw a 35% pie-chart sector', { size: 16, weight: 800 });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>';
    s += '<path d="M' + cx + ',' + cy + ' L' + cx + ',' + (cy - R) + ' A' + R + ',' + R + ' 0 0,1 ' + x2 + ',' + y2 + ' Z" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<text x="158" y="114" text-anchor="middle" font-size="17" font-weight="800" fill="' + BLUE + '">35%</text>';
    s += T(276, 114, 'Góc n = ?', 'Angle n = ?', { size: 17, fill: ORANGE });
    s += '<text x="276" y="160" text-anchor="middle" font-size="16" font-weight="700" fill="' + MUTED + '">35% × 360°</text>';
    return svgWrap(360, 206, s);
  }

  /* Why step 1: Độ dài cung n° */
  function picArc() {
    var cx = 104, cy = 132, R = 54;
    var rad = (-90 + 120) * Math.PI / 180;
    var x2 = r2(cx + R * Math.cos(rad)), y2 = r2(cy + R * Math.sin(rad));
    var s = T(180, 24, 'Độ dài cung n° trên (O; R)', 'Length of an n° arc on (O; R)', { size: 16, weight: 800 });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>';
    s += '<path d="M' + cx + ',' + (cy - R) + ' A' + R + ',' + R + ' 0 0,1 ' + x2 + ',' + y2 + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>';
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - R) + '" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="122" y="122" text-anchor="start" font-size="16" font-weight="800" fill="' + BLUE + '">n°</text>';
    s += '<text x="166" y="102" text-anchor="start" font-size="17" font-weight="800" fill="' + ORANGE + '">l</text>';
    s += '<rect x="190" y="76" width="154" height="106" rx="10" fill="#ffffff" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<text x="267" y="108" text-anchor="middle" font-size="17" font-weight="800" fill="' + ORANGE + '">l = π·R·n / 180</text>';
    s += T(267, 138, 'bằng n/360 chu vi', 'n/360 of 2πR', { size: 15, fill: MUTED });
    return svgWrap(360, 206, s);
  }

  /* Why step 2: Diện tích hình quạt tròn */
  function picSector() {
    var cx = 104, cy = 132, R = 54;
    var rad = (-90 + 90) * Math.PI / 180;
    var x2 = r2(cx + R * Math.cos(rad)), y2 = r2(cy + R * Math.sin(rad));
    var s = T(180, 24, 'Diện tích hình quạt tròn', 'Area of a circular sector', { size: 17, weight: 800 });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#cbd5e1" stroke-width="2"/>';
    s += '<path d="M' + cx + ',' + cy + ' L' + cx + ',' + (cy - R) + ' A' + R + ',' + R + ' 0 0,1 ' + x2 + ',' + y2 + ' Z" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<text x="124" y="118" text-anchor="middle" font-size="16" font-weight="800" fill="' + GREEN + '">S_q</text>';
    s += '<rect x="184" y="74" width="162" height="114" rx="10" fill="#ffffff" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<text x="265" y="106" text-anchor="middle" font-size="16" font-weight="800" fill="' + GREEN + '">S_q = πR²n / 360</text>';
    s += '<text x="265" y="138" text-anchor="middle" font-size="17" font-weight="800" fill="' + BLUE + '">= l · R / 2</text>';
    s += T(265, 162, 'như ½ đáy × cao', 'like ½ base × R', { size: 15, fill: MUTED });
    return svgWrap(360, 206, s);
  }

  /* Why step 3: Hình vành khuyên */
  function picAnnulus() {
    var cx = 104, cy = 132, big = 56, small = 32;
    var s = T(180, 24, 'Hình vành khuyên (đồng tâm)', 'Annulus (concentric circles)', { size: 17, weight: 800 });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + big + '" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + small + '" fill="' + PAPER + '" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="' + INK + '"/>';
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + small) + '" y2="' + cy + '" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="' + (cx + 15) + '" y="' + (cy - 6) + '" text-anchor="middle" font-size="15" font-weight="800" fill="' + BLUE + '">r</text>';
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - big) + '" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<text x="' + (cx - 10) + '" y="' + (cy - 32) + '" text-anchor="end" font-size="15" font-weight="800" fill="' + ORANGE + '">R</text>';

    s += '<rect x="182" y="76" width="164" height="110" rx="10" fill="#ffffff" stroke="' + PURPLE + '" stroke-width="2"/>';
    s += '<text x="264" y="108" text-anchor="middle" font-size="17" font-weight="800" fill="' + PURPLE + '">S_v = π(R² − r²)</text>';
    s += T(264, 140, 'KHÔNG phải π(R−r)²', 'NOT π(R − r)²!', { size: 15, fill: RED });
    return svgWrap(360, 206, s);
  }

  /* Connect figure: m9-circle-intro & m9-inscribed-angles -> arc length */
  function picConnectCircle() {
    var s = T(180, 24, 'Góc ở tâm n° → Tỉ lệ n/360', 'Central angle n° → Fraction n/360', { size: 16, weight: 800 });
    s += '<rect x="16" y="64" width="144" height="106" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(88, 92, 'Cả đường tròn', 'Full circle', { size: 15, fill: BLUE });
    s += '<text x="88" y="136" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">C = 2πR</text>';
    s += '<text x="88" y="160" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">S = πR²</text>';

    s += '<path d="M166,118 H194" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<path d="M187,111 L196,118 L187,125" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';

    s += '<rect x="200" y="64" width="144" height="106" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(272, 92, 'Cung / quạt n°', 'n° arc / sector', { size: 15, fill: GREEN });
    s += '<text x="272" y="136" text-anchor="middle" font-size="16" font-weight="800" fill="' + GREEN + '">× n/360</text>';
    s += '<text x="272" y="160" text-anchor="middle" font-size="15" font-weight="700" fill="' + MUTED + '">l, S_q</text>';
    return svgWrap(360, 190, s);
  }

  /* Apply figure: circular garden + 1 m path (r = 4 m, R = 5 m) */
  function picGarden() {
    var cx = 114, cy = 132;
    var s = T(180, 24, 'Lối đi rộng 1 m quanh bồn hoa r = 4 m', '1 m path around a 4 m flowerbed', { size: 15, weight: 800 });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="60" fill="#fde68a" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="48" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="' + INK + '"/>';
    s += '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" font-size="15" font-weight="800" fill="' + GREEN + '">r = 4 m</text>';
    s += T(268, 108, 'Ngoài: R = 5 m', 'Outer: R = 5 m', { size: 16, fill: ORANGE });
    s += '<text x="268" y="156" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">S = π(5² − 4²)</text>';
    return svgWrap(360, 206, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Độ dài cung', 'Arc length'), n: q('l = πRn / 180', 'l = πRn / 180'), c: ORANGE },
      { t: q('Hình quạt', 'Sector area'), n: q('S = πR²n/360 = lR/2', 'S = πR²n/360 = lR/2'), c: GREEN },
      { t: q('Vành khuyên', 'Annulus'), n: q('S = π(R² − r²)', 'S = π(R² − r²)'), c: PURPLE }
    ];
    var s = T(180, 24, '3 công thức cung, quạt & vành khuyên', 'Arc, sector & annulus formulas', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 60 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(84, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(246, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 250, s);
  }

  KL.registerLesson({
    id: 'm9-arc-length',
    version: 1,
    minutes: 35,
    summary: q(
      'Vì sao độ dài cung chia cho 180, diện tích quạt chia cho 360, còn hình vành khuyên lại không phải π(R − r)²?',
      'Why does arc length divide by 180, sector area by 360, and why is an annulus NOT π(R − r)²?'
    ),

    terms: [
      { vi: 'độ dài cung tròn', en: 'arc length', note: q('l = πRn/180 với R là bán kính và n° là số đo cung', 'l = πRn/180 for radius R and arc angle n°') },
      { vi: 'hình quạt tròn', en: 'circular sector', note: q('phần hình tròn giới hạn bởi một cung tròn và hai bán kính qua hai đầu mút cung', 'region bounded by an arc and the two radii to its endpoints') },
      { vi: 'diện tích hình quạt tròn', en: 'sector area', note: q('S_q = πR²n/360 = l·R/2', 'S_q = πR²n/360 = l·R/2') },
      { vi: 'hình vành khuyên', en: 'annulus (ring)', note: q('phần nằm giữa hai đường tròn đồng tâm bán kính R > r; diện tích S_v = π(R² − r²)', 'region between two concentric circles of radii R > r; area S_v = π(R² − r²)') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Độ dài cung, hình quạt', en: 'Arc length and sectors' }, url: 'https://www.youtube.com/watch?v=Ev7lfL_mvsg' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Phan Tiến', verified: '2026-12-17', title: { vi: 'Quạt tròn, vành khuyên', en: 'Sectors and annuli' }, url: 'https://www.youtube.com/watch?v=wmOyuB6MKdM' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 15 Chương V', en: 'Lesson 15, Chapter V' }, url: 'https://www.youtube.com/watch?v=9Bx13Jm5Yxs' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Arc length and area of a sector (tiếng Anh)', 'Arc length and area of a sector (English)'), url: search('arc length and area of a sector geometry') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Area of an annulus / concentric circles (tiếng Anh)', 'Area of an annulus / concentric circles (English)'), url: search('area of annulus concentric circles geometry') }
    ],

    steps: {
      hook: {
        scenario: q('Để vẽ biểu đồ hình quạt tròn thể hiện tỉ lệ 35% học sinh chọn CLB Tin học, ta cần xác định góc ở tâm n° của hình quạt.',
          'To draw a pie-chart sector representing 35% of students choosing the Coding Club, you need its central angle n°.'),
        figure: { svg: picHook(), alt: q('Hình tròn có một hình quạt màu xanh ghi 35% và câu hỏi góc n = 35% × 360°.', 'A circle with a blue 35% sector and the question n = 35% × 360°.') },
        text: q('Cả hình tròn ứng với 100% và góc 360°. Hình quạt 35% có góc ở tâm bằng bao nhiêu độ?', 'The full circle is 100% and 360°. What central angle corresponds to 35%?'),
        prompt: q('Tính góc ở tâm n cho 35%:', 'Find central angle n for 35%:'),
        options: [
          { text: q('63°', '63°') },
          { text: q('126°', '126°') },
          { text: q('140°', '140°') }
        ],
        answer: 1,
        reveal: q('n = 35% × 360° = 0,35 × 360° = 126° — mọi phần cung tròn hay hình quạt đều tỉ lệ thuận với n/360!',
          'n = 0.35 × 360° = 126° — both arc length and sector area are simply the fraction n/360 of the full circle!')
      },

      explore: {
        intro: q('Điều chỉnh góc n và bán kính R của chiếc quạt giấy để quan sát l = πRn/180 và S = πR²n/360 = lR/2 thay đổi ra sao.',
          'Adjust central angle n and radius R on the paper fan to see how l = πRn/180 and S = πR²n/360 = lR/2 behave.'),
        widget: 'm9-arc-length/paper-fan',
        tasks: [
          { id: 'set-120', auto: true, text: q('Chọn góc n = 120° (đúng 1/3 hình tròn) và quan sát tỉ lệ n/360.', 'Choose n = 120° (exact 1/3 of a circle) and inspect n/360.') },
          { id: 'change-r', auto: true, text: q('Đổi bán kính R sang 4 cm hoặc 9 cm để xem S thay đổi mạnh hơn l.', 'Change radius R to 4 cm or 9 cm to see S scale faster than l.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba công thức cốt lõi của cung, quạt và vành khuyên', 'Three core formulas: arc, sector, and annulus'),
            items: [
              {
                svg: picArc(),
                alt: q('Cung n° màu cam trên (O; R) kèm công thức l = πRn/180 bằng n/360 chu vi 2πR.', 'Orange n° arc on (O; R) with formula l = πRn/180 = (n/360)·2πR.'),
                text: q('Chu vi cả vòng là 2πR nên cung n° có độ dài l = (n/360)·2πR = πRn/180.', 'Full circumference is 2πR, so an n° arc has length l = (n/360)·2πR = πRn/180.')
              },
              {
                svg: picSector(),
                alt: q('Hình quạt tròn màu xanh kèm hai công thức S_q = πR²n/360 = l·R/2.', 'Green circular sector with formulas S_q = πR²n/360 = l·R/2.'),
                text: q('Diện tích hình quạt n° là S_q = πR²n/360 = l·R/2 (giống nửa đáy cong × bán kính).', 'Sector area is S_q = πR²n/360 = l·R/2 (like half the curved base times radius).')
              },
              {
                svg: picAnnulus(),
                alt: q('Hình vành khuyên giữa hai đường tròn đồng tâm bán kính R và r kèm công thức S_v = π(R² − r²).', 'Annulus between concentric circles of radii R and r with S_v = π(R² − r²).'),
                text: q('Hình vành khuyên lấy hình tròn lớn trừ hình tròn nhỏ: S_v = πR² − πr² = π(R² − r²).', 'An annulus is outer disc minus inner disc: S_v = πR² − πr² = π(R² − r²).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Ba lỗi dễ vấp: viết nhầm mẫu 360 cho độ dài cung l, quên bình phương R ở diện tích quạt, và viết sai π(R − r)² thay vì π(R² − r²) ở vành khuyên.',
              'Three common errors: dividing arc length by 360, forgetting R² in sector area, and writing π(R − r)² instead of π(R² − r²) for an annulus.')
          },
          {
            type: 'check',
            question: {
              id: 'm9al-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Tính độ dài cung 60° của đường tròn bán kính R = 6 cm (giữ nguyên π).',
                'Find the arc length of a 60° arc on a circle of radius R = 6 cm (in terms of π).'),
              options: [
                { text: q('2π cm', '2π cm'), correct: true, feedback: q('Đúng: l = π · 6 · 60 / 180 = 2π cm.', 'Right: l = π · 6 · 60 / 180 = 2π cm.') },
                { text: q('π cm', 'π cm'), feedback: q('Con chia nhầm cho 360 thay vì 180 (l = πRn/180).', 'You divided by 360 instead of 180 (l = πRn/180).') },
                { text: q('6π cm', '6π cm'), feedback: q('6π cm² là diện tích hình quạt, không phải độ dài cung.', '6π cm² is the sector area, not the arc length.') },
                { text: q('12π cm', '12π cm'), feedback: q('12π cm là chu vi cả đường tròn 360°.', '12π cm is the full 360° circumference.') }
              ],
              explain: q('Áp dụng l = πRn/180 = π · 6 · 60 / 180 = 2π cm.', 'Using l = πRn/180 = π · 6 · 60 / 180 = 2π cm.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ 3 công thức: độ dài cung, diện tích hình quạt, diện tích hình vành khuyên.', 'Overview map of arc length, sector area, and annulus area.') },
        keyPoints: [
          { svg: picArc(), alt: q('Độ dài cung.', 'Arc length.'), text: q('Độ dài cung n°: l = πRn / 180.', 'Arc length of n°: l = πRn / 180.') },
          { svg: picSector(), alt: q('Diện tích quạt.', 'Sector area.'), text: q('Diện tích quạt: S = πR²n / 360 = lR / 2.', 'Sector area: S = πR²n / 360 = lR / 2.') },
          { svg: picAnnulus(), alt: q('Hình vành khuyên.', 'Annulus area.'), text: q('Vành khuyên: S = π(R² − r²) với R > r.', 'Annulus: S = π(R² − r²) for R > r.') }
        ],
        links: [
          { lesson: 'm9-circle-intro', note: q('Dùng bán kính R và tâm O từ bài Mở đầu về đường tròn.', 'Builds directly on center O and radius R from Introduction to circles.') },
          { lesson: 'm9-inscribed-angles', note: q('Số đo cung n° chính bằng số đo góc ở tâm chắn cung đó.', 'Arc measure n° equals the central angle subtending it.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9al-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Một hình quạt tròn có bán kính R = 8 cm và độ dài cung tương ứng là l = 3π cm. Tính diện tích hình quạt đó không cần tìm góc n.',
              'A sector has radius R = 8 cm and arc length l = 3π cm. Find its area without computing angle n.'),
            options: [
              { text: q('12π cm²', '12π cm²'), correct: true, feedback: q('Đúng: S = l · R / 2 = 3π · 8 / 2 = 12π cm².', 'Right: S = l · R / 2 = 3π · 8 / 2 = 12π cm².') },
              { text: q('24π cm²', '24π cm²'), feedback: q('Con quên chia cho 2 trong công thức S = l · R / 2.', 'You forgot to divide by 2 in S = l · R / 2.') },
              { text: q('6π cm²', '6π cm²'), feedback: q('Tính lại: (3π × 8) / 2 = 12π cm².', 'Recalculate: (3π × 8) / 2 = 12π cm².') },
              { text: q('16π cm²', '16π cm²'), feedback: q('Thay trực tiếp l = 3π và R = 8 vào l · R / 2 được 12π.', 'Plug l = 3π and R = 8 into l · R / 2 to get 12π.') }
            ],
            explain: q('Dùng công thức liên hệ trực tiếp S_q = l · R / 2 = 3π · 8 / 2 = 12π cm².', 'Direct formula: S_q = l · R / 2 = 3π · 8 / 2 = 12π cm².')
          },
          {
            id: 'm9al-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Tính diện tích hình quạt tròn bán kính R = 6 cm ứng với cung 90° (giữ nguyên π).',
              'Find the area of a 90° sector with radius R = 6 cm (in terms of π).'),
            options: [
              { text: q('9π cm²', '9π cm²'), correct: true, feedback: q('Đúng: S = π · 6² · 90 / 360 = 36π / 4 = 9π cm².', 'Right: S = π · 36 · 90 / 360 = 9π cm².') },
              { text: q('3π cm²', '3π cm²'), feedback: q('3π cm là độ dài cung l (quên bình phương R = 6).', '3π cm is arc length l (you forgot to square R = 6).') },
              { text: q('18π cm²', '18π cm²'), feedback: q('18π cm² là nửa hình tròn (180°), còn 90° chỉ bằng 1/4 hình tròn.', '18π cm² is a 180° semicircle; 90° is 1/4 of the disc.') },
              { text: q('36π cm²', '36π cm²'), feedback: q('36π cm² là diện tích cả hình tròn 360°.', '36π cm² is the full 360° disc area.') }
            ],
            explain: q('S = πR²n/360 = π · 36 · 90 / 360 = 9π cm².', 'S = πR²n/360 = π · 36 · 90 / 360 = 9π cm².')
          },
          {
            id: 'm9al-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Tính diện tích hình vành khuyên nằm giữa hai đường tròn đồng tâm có bán kính R = 7 cm và r = 4 cm (giữ nguyên π).',
              'Find the area of the annulus between concentric circles of radii R = 7 cm and r = 4 cm (in terms of π).'),
            options: [
              { text: q('33π cm²', '33π cm²'), correct: true, feedback: q('Đúng: S = π(7² − 4²) = π(49 − 16) = 33π cm².', 'Right: S = π(49 − 16) = 33π cm².') },
              { text: q('9π cm²', '9π cm²'), feedback: q('9π là π(7 − 4)² — không được trừ trước rồi mới bình phương!', '9π is π(7 − 4)² — never subtract before squaring!') },
              { text: q('65π cm²', '65π cm²'), feedback: q('65π là π(7² + 4²); hình vành khuyên phải lấy hiệu, không lấy tổng.', '65π adds the squares; an annulus subtracts inner from outer.') },
              { text: q('3π cm²', '3π cm²'), feedback: q('Con quên bình phương cả R và r.', 'You forgot to square both R and r.') }
            ],
            explain: q('S_v = π(R² − r²) = π(49 − 16) = 33π cm².', 'S_v = π(7² − 4²) = 33π cm².')
          },
          {
            id: 'm9al-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Lan tính diện tích hình vành khuyên (R = 5 cm, r = 3 cm) như sau: S = π(5 − 3)² = 4π cm². Lan mắc lỗi gì?',
              'Lan computes the annulus area (R = 5 cm, r = 3 cm) as S = π(5 − 3)² = 4π cm². What is her mistake?'),
            options: [
              { text: q('Lấy hiệu bán kính rồi mới bình phương; đúng phải là π(5² − 3²) = 16π cm²', 'Subtracted radii before squaring; should be π(5² − 3²) = 16π cm²'), correct: true, feedback: q('Đúng: diện tích vành khuyên là hiệu hai diện tích hình tròn πR² − πr² = 16π cm².', 'Right: annulus area is outer area minus inner area: π(25 − 9) = 16π cm².') },
              { text: q('Quên chia cho 2 nên đáng lẽ phải là 2π cm²', 'Forgot to divide by 2, so it should be 2π cm²'), feedback: q('Diện tích hình tròn không chia 2; lỗi ở chỗ bình phương sai hiệu bán kính.', 'Disc area does not divide by 2; the error is squaring R − r.') },
              { text: q('Phải cộng hai bán kính thành π(5 + 3)² = 64π cm²', 'Should add radii to get 64π cm²'), feedback: q('Hình vành khuyên nằm gọn trong hình tròn bán kính 5 cm nên không thể lớn hơn 25π cm².', 'The annulus fits inside the 25π cm² outer disc.') }
            ],
            explain: q('S_v = πR² − πr² = π(R² − r²) = π(25 − 9) = 16π cm², lớn gấp 4 lần kết quả sai 4π.', 'S_v = π(25 − 9) = 16π cm², not π(5 − 3)² = 4π cm².')
          },
          {
            id: 'm9al-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Giữ nguyên góc ở tâm n° nhưng tăng bán kính R lên gấp đôi (2R). Độ dài cung l và diện tích hình quạt S thay đổi thế nào?',
              'Keep angle n° fixed and double the radius (2R). How do arc length l and sector area S change?'),
            options: [
              { text: q('l tăng gấp 2 lần, còn S tăng gấp 4 lần', 'l doubles (2×), while S quadruples (4×)'), correct: true, feedback: q('Đúng: l tỉ lệ theo R (×2) còn S tỉ lệ theo R² (×2² = ×4).', 'Right: l scales with R (2×) while S scales with R² (4×).') },
              { text: q('Cả l và S đều tăng gấp 2 lần', 'Both l and S double'), feedback: q('S chứa R² nên khi R tăng 2 lần thì R² tăng 4 lần.', 'S contains R², so doubling R multiplies S by 4.') },
              { text: q('Cả l và S đều tăng gấp 4 lần', 'Both l and S quadruple'), feedback: q('l = πRn/180 chỉ chứa R bậc nhất nên chỉ tăng 2 lần.', 'l = πRn/180 is linear in R, so it only doubles.') }
            ],
            explain: q('l tỉ lệ thuận với R (×2); S tỉ lệ thuận với R² (×4).', 'l is proportional to R (2×); S is proportional to R² (4×).')
          },
          {
            id: 'm9al-p6',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectCircle(), alt: q('Sơ đồ nối cả đường tròn (C = 2πR, S = πR²) nhân tỉ lệ n/360 sang cung và quạt n°.', 'Diagram multiplying full circle (C = 2πR, S = πR²) by n/360 to get arc length and sector area.') },
            prompt: q('Nhìn sơ đồ liên hệ: nếu một cung có số đo n° = 120° thì tỉ số giữa độ dài cung với chu vi, và tỉ số giữa diện tích quạt với diện tích hình tròn bằng bao nhiêu?',
              'From the diagram: for a 120° arc, what is the ratio of arc length to circumference, and of sector area to disc area?'),
            options: [
              { text: q('Cả hai tỉ số đều bằng 1/3', 'Both ratios equal 1/3'), correct: true, feedback: q('Đúng: l/C = S_q/S = 120/360 = 1/3.', 'Right: l/C = S_q/S = 120/360 = 1/3.') },
              { text: q('Tỉ số độ dài là 1/3, còn tỉ số diện tích là 1/9', 'Length ratio is 1/3, area ratio is 1/9'), feedback: q('Bán kính không đổi, chỉ cắt hình tròn thành 3 phần bằng nhau nên cả hai đều là 1/3.', 'Radius is fixed; cutting the disc into 3 equal slices makes both ratios 1/3.') },
              { text: q('Cả hai tỉ số đều bằng 2/3', 'Both ratios equal 2/3'), feedback: q('2/3 ứng với cung lớn 240°, còn cung 120° chiếm 120/360 = 1/3.', '2/3 is the 240° major arc; 120° is 1/3.') }
            ],
            explain: q('Trên cùng một đường tròn, l/C = S_q/S = n/360 = 120/360 = 1/3.', 'On the same circle, l/C = S_q/S = 120/360 = 1/3.')
          }
        ]
      },

      apply: {
        intro: q('Tính diện tích lối đi lát gạch hình vành khuyên quanh bồn hoa và quãng đường bánh xe lăn (dùng π ≈ 3,14 và ghi rõ mức làm tròn).',
          'Calculate circular garden paths and bicycle roll distances using π ≈ 3.14 with explicit rounding.'),
        figure: { svg: picGarden(), alt: q('Bồn hoa tròn bán kính r = 4 m bao quanh bởi lối đi rộng 1 m (bán kính ngoài R = 5 m).', 'Circular flowerbed of radius 4 m surrounded by a 1 m path (outer radius 5 m).') },
        mission: q('Đo đường kính một chiếc đĩa ăn tròn ở nhà, tính chu vi và diện tích 1/4 chiếc đĩa đó.',
          'Measure the diameter of a round plate at home and compute its circumference and quarter-plate area.'),
        questions: [
          {
            id: 'm9al-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picGarden(), alt: q('Bồn hoa bán kính 4 m và lối đi rộng 1 m tạo hình vành khuyên R = 5 m, r = 4 m.', 'Flowerbed r = 4 m with 1 m path giving annulus R = 5 m, r = 4 m.') },
            prompt: q('Quanh một bồn hoa hình tròn bán kính 4 m, người ta làm lối đi rộng 1 m đồng tâm. Lấy π ≈ 3,14, tính diện tích lối đi đó (làm tròn đến chữ số thập phân thứ hai).',
              'A 1 m-wide concentric path surrounds a circular flowerbed of radius 4 m. Using π ≈ 3.14, find the path area (to 2 decimal places).'),
            options: [
              { text: q('28,26 m²', '28.26 m²'), correct: true, feedback: q('Đúng: R = 4 + 1 = 5 m ⇒ S = 3,14 · (5² − 4²) = 3,14 · 9 = 28,26 m².', 'Right: R = 5 m ⇒ S = 3.14 · (25 − 16) = 28.26 m².') },
              { text: q('3,14 m²', '3.14 m²'), feedback: q('3,14 m² là 3,14 · 1² — con lấy nhầm π(R − r)².', '3.14 m² comes from the wrong formula π(R − r)².') },
              { text: q('50,24 m²', '50.24 m²'), feedback: q('50,24 m² là diện tích bồn hoa bên trong (3,14 · 4²).', '50.24 m² is the flowerbed inside (3.14 · 4²).') },
              { text: q('78,50 m²', '78.50 m²'), feedback: q('78,50 m² là tổng diện tích cả bồn hoa lẫn lối đi (3,14 · 5²).', '78.50 m² is the entire outer circle (3.14 · 5²).') }
            ],
            explain: q('Bán kính ngoài R = 4 + 1 = 5 m; diện tích lối đi S = π(5² − 4²) = 9π ≈ 9 · 3,14 = 28,26 m².', 'Outer radius R = 5 m; path area S = 9π ≈ 28.26 m².')
          },
          {
            id: 'm9al-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Bánh xe đạp có đường kính d = 0,6 m. Khi bánh xe lăn không trượt đúng 25 vòng, xe đi được quãng đường bao nhiêu mét (lấy π ≈ 3,14, làm tròn đến chữ số thập phân thứ nhất)?',
              'A bicycle wheel has diameter d = 0.6 m. How far does the bike travel in 25 full rotations (π ≈ 3.14, rounded to 1 decimal place)?'),
            options: [
              { text: q('47,1 m', '47.1 m'), correct: true, feedback: q('Đúng: 1 vòng dài C = 3,14 · 0,6 = 1,884 m; 25 vòng dài 25 · 1,884 = 47,1 m.', 'Right: 1 turn is 1.884 m; 25 turns = 47.1 m.') },
              { text: q('94,2 m', '94.2 m'), feedback: q('Con dùng nhầm d = 0,6 m làm bán kính R trong 2πR.', 'You plugged diameter 0.6 m as radius R into 2πR.') },
              { text: q('23,6 m', '23.6 m'), feedback: q('Con bị thiếu một nửa (nhân 0,3 thay vì đường kính 0,6).', 'That is half the distance (using radius 0.3 instead of diameter 0.6).') },
              { text: q('15,0 m', '15.0 m'), feedback: q('Con quên nhân với π ≈ 3,14 khi tính chu vi bánh xe.', 'You forgot to multiply by π ≈ 3.14.') }
            ],
            explain: q('Chu vi 1 vòng C = πd ≈ 3,14 · 0,6 = 1,884 m ⇒ 25 vòng: 25 · 1,884 = 47,1 m.', 'One turn C = πd ≈ 1.884 m ⇒ 25 turns = 47.1 m.')
          },
          {
            id: 'm9al-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Một chiếc quạt giấy mở rộng góc 150°, nan quạt dài R = 20 cm, phần dán giấy chỉ phủ từ bán kính r = 10 cm đến R = 20 cm. Nêu cách tính diện tích phần giấy (một mặt) theo π.',
              'A paper fan opens to 150° with rib length R = 20 cm, and paper covers only from r = 10 cm to R = 20 cm. Explain how to find the paper area (one side) in terms of π.'),
            points: [
              q('Phần giấy là một phần 150/360 của hình vành khuyên (R = 20, r = 10)', 'The paper is 150/360 of the annulus (R = 20, r = 10)'),
              q('Diện tích hình vành khuyên đầy: π(20² − 10²) = 300π cm²', 'Full annulus area: π(20² − 10²) = 300π cm²'),
              q('Nhân 150/360 = 5/12 được diện tích giấy S = 300π · 5/12 = 125π cm²', 'Multiply by 150/360 = 5/12 to get S = 125π cm²')
            ],
            model: q('Phần giấy bằng quạt lớn (R = 20 cm, 150°) trừ quạt nhỏ (r = 10 cm, 150°), tức bằng 150/360 = 5/12 diện tích hình vành khuyên: S = (5/12) · π(20² − 10²) = (5/12) · 300π = 125π cm² (≈ 392,5 cm² với π ≈ 3,14).',
              'The paper equals the outer 150° sector minus the inner 150° sector, i.e. (150/360) · π(20² − 10²) = (5/12) · 300π = 125π cm² (≈ 392.5 cm²).'),
            explain: q('Kết hợp hai công thức quạt tròn và vành khuyên giúp giải gọn bài toán quạt giấy thực tế.', 'Combining sector and annulus formulas solves real paper-fan problems cleanly.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-al-arc', front: q('Viết công thức tính độ dài cung n° của đường tròn bán kính R.', 'Write the arc-length formula for an n° arc of radius R.'), back: q('l = πRn / 180 (rút gọn từ (n/360) · 2πR).', 'l = πRn / 180 (simplified from (n/360) · 2πR).'), figure: { svg: picArc(), alt: q('Độ dài cung tròn.', 'Arc length.') } },
          { id: 'r-al-sec', front: q('Viết hai công thức tính diện tích hình quạt tròn bán kính R, cung n°.', 'Write both formulas for the area of an n° sector of radius R.'), back: q('S_q = πR²n / 360 = l · R / 2.', 'S_q = πR²n / 360 = l · R / 2.'), figure: { svg: picSector(), alt: q('Diện tích hình quạt.', 'Sector area.') } },
          { id: 'r-al-ann', front: q('Viết công thức tính diện tích hình vành khuyên giới hạn bởi hai đường tròn đồng tâm bán kính R > r.', 'Write the area formula for an annulus with radii R > r.'), back: q('S_v = π(R² − r²), lưu ý bình phương từng bán kính trước rồi mới trừ.', 'S_v = π(R² − r²); square each radius first before subtracting.'), figure: { svg: picAnnulus(), alt: q('Diện tích hình vành khuyên.', 'Annulus area.') } },
          { id: 'r-al-ratio', front: q('Trên cùng đường tròn, tỉ số l / C và S_q / S bằng gì?', 'On the same circle, what do l / C and S_q / S equal?'), back: q('Cả hai đều bằng đúng n / 360.', 'Both equal exactly n / 360.'), figure: { svg: picConnectCircle(), alt: q('Tỉ lệ n/360.', 'n/360 proportion.') } },
          { id: 'r-al-scale', front: q('Nếu giữ nguyên góc n° và nhân đôi bán kính R thì l và S_q tăng mấy lần?', 'If angle n° stays fixed and radius R doubles, how do l and S_q scale?'), back: q('Độ dài cung l tăng gấp 2 lần; diện tích hình quạt S_q tăng gấp 4 lần.', 'Arc length l doubles (2×); sector area S_q quadruples (4×).'), figure: { svg: picMap(), alt: q('Tóm tắt 3 công thức.', 'Summary of 3 formulas.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
