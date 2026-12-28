/* [Gemini] s2-floods-landslides · Mưa lớn, lũ và sạt lở đất (grade 2, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Trái Đất và bầu trời"
 * (một số thiên tai). Chưa đối chiếu tên bài, số bài và thuật ngữ cụ thể trong SGK TN&XH 2 (Kết nối tri thức).
 * Nguồn ý tưởng khoa học tham khảo: docs/LOP1-LOP2.md §3.6 và CK-12 2nd Grade for Utah SEEd, mục 2.1.2 Slow and Fast
 * Changes và 2.1.3 Prevention (CC BY-NC 3.0 — chỉ lấy ý, không sao chép chữ hay hình).
 * An toàn bắt buộc: giọng bình tĩnh, không vẽ người bị nạn, không ghi số điện thoại khẩn cấp, không dạy tự lội nước,
 * tự bơi hay tự cứu người; luôn làm theo người lớn, lên chỗ cao, tránh xa bờ sông và chân đồi.
 * Không nói quá: cây giúp giảm sạt lở đất, không phải có cây là không bao giờ sạt.
 * Mọi lời văn và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['s2-floods-landslides/hill'].art;
  var INK = '#1e293b', GREY = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function sun(cx, cy, r) {
    var o = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      o += '<line x1="' + (cx + Math.cos(a) * (r + 4)).toFixed(1) + '" y1="' + (cy + Math.sin(a) * (r + 4)).toFixed(1) + '" x2="' + (cx + Math.cos(a) * (r + 10)).toFixed(1) + '" y2="' + (cy + Math.sin(a) * (r + 10)).toFixed(1) + '" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>';
    }
    return o + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fbbf24" stroke="#d97706" stroke-width="2.5"/>';
  }
  function house(x, y, s, fill) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<rect x="-20" y="-22" width="40" height="22" fill="' + (fill || '#fef3c7') + '" stroke="#78350f" stroke-width="2.5"/>' +
      '<polygon points="-25,-22 0,-42 25,-22" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="-6" y="-14" width="12" height="14" fill="#92400e"/></g>';
  }
  function person(x, y, s, shirt) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<circle cx="0" cy="-42" r="9" fill="#fcd9b6" stroke="#9a3412" stroke-width="2"/>' +
      '<rect x="-8" y="-32" width="16" height="20" rx="5" fill="' + (shirt || '#2563eb') + '"/>' +
      '<line x1="-4" y1="-12" x2="-4" y2="0" stroke="#334155" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="4" y1="-12" x2="4" y2="0" stroke="#334155" stroke-width="4" stroke-linecap="round"/></g>';
  }
  function mark(x, y, r, kind) {
    if (kind === 'tick') return '<path d="M' + (x - r) + ',' + y + ' L' + (x - r * 0.3) + ',' + (y + r * 0.7) + ' L' + (x + r) + ',' + (y - r * 0.8) + '" stroke="' + GREY + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    return '<path d="M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r) + '" stroke="' + GREY + '" stroke-width="7" stroke-linecap="round"/>';
  }
  function speaker(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<rect x="-4" y="0" width="8" height="44" fill="#475569"/>' +
      '<polygon points="-12,-14 16,-24 16,6 -12,-4" fill="#cbd5e1" stroke="#334155" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M22,-16 Q30,-9 22,-2 M28,-22 Q40,-9 28,4" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/></g>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  var figHook = card(
    '<rect x="0" y="0" width="200" height="220" rx="16" fill="#cbd5e1"/>' +
    '<rect x="200" y="0" width="200" height="220" rx="16" fill="#e0f2fe"/>' +
    A.cloud(86, 40, 0.85, '#64748b') + A.rainDrops(32, 152, 58, 120, 'heavy') +
    sun(328, 44, 18) +
    '<polygon points="0,196 64,96 146,196" fill="#64748b" stroke="#334155" stroke-width="2.5"/>' +
    '<polygon points="74,196 132,118 196,196" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>' +
    '<rect x="0" y="176" width="400" height="44" fill="#86efac"/>' +
    '<path d="M126,176 Q210,168 396,184 V212 Q210,196 126,204 Z" fill="#3b82f6"/>' +
    house(330, 174, 0.95, '#fef3c7') +
    T(250, 150, '?', '?', { size: 42, weight: 800, fill: '#1e3a8a' }), 220);

  var figRainMountain = card(
    '<rect width="400" height="220" rx="16" fill="#cbd5e1"/>' +
    A.cloud(110, 42, 0.95, '#64748b') + A.cloud(240, 38, 0.85, '#64748b') +
    A.rainDrops(44, 290, 62, 130, 'heavy') +
    '<polygon points="0,204 94,96 206,204" fill="#64748b" stroke="#334155" stroke-width="2.5"/>' +
    '<path d="M150,154 Q230,178 396,184 V216 H140 Z" fill="#2563eb"/>' +
    arrow(176, 156, 268, 174, '#eff6ff', 4), 220);

  var figRiverRise = card(
    '<rect width="400" height="220" rx="16" fill="#dbeafe"/>' +
    '<rect x="0" y="156" width="400" height="64" fill="#86efac"/>' +
    '<rect x="30" y="138" width="340" height="72" rx="12" fill="#2563eb"/>' +
    '<path d="M56,162 q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0" stroke="#93c5fd" stroke-width="4" fill="none"/>' +
    arrow(120, 132, 120, 92, '#1d4ed8', 5) +
    arrow(280, 132, 280, 92, '#1d4ed8', 5) +
    T(200, 62, 'Nước sông dâng', 'River rises', { size: 26, weight: 800, fill: '#1e3a8a' }), 220);

  var figRootsHold = card(A.hillScene('medium', true, true), 220);
  var figBareSlide = card(A.hillScene('heavy', false, true), 220);

  var figCheckRoots = card(
    '<rect x="10" y="10" width="184" height="200" rx="12" fill="#e0f2fe" stroke="#94a3b8" stroke-width="2"/>' +
    '<path d="M12,120 Q80,118 140,162 L192,184 V208 H12 Z" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>' +
    A.treeWithRoots(56, 120, 0.78) + A.treeWithRoots(106, 136, 0.72) +
    T(102, 46, 'Đồi A', 'Hill A', { size: 24, weight: 800, fill: '#1e3a8a' }) +
    '<rect x="206" y="10" width="184" height="200" rx="12" fill="#e0f2fe" stroke="#94a3b8" stroke-width="2"/>' +
    '<path d="M208,120 Q276,118 336,162 L388,184 V208 H208 Z" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>' +
    T(298, 46, 'Đồi B', 'Hill B', { size: 24, weight: 800, fill: '#1e3a8a' }), 220);

  var figFollowAdults = card(
    '<rect width="400" height="220" rx="16" fill="#ecfdf5"/>' +
    speaker(96, 122, 1.1) +
    person(246, 186, 1.4, '#1d4ed8') +
    person(292, 186, 1.0, '#ea580c') +
    '<line x1="258" y1="146" x2="282" y2="154" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round"/>', 220);

  var figHighGround = card(
    '<rect width="400" height="220" rx="16" fill="#e0f2fe"/>' +
    '<path d="M0,180 Q130,174 220,104 Q284,74 400,74 V220 H0 Z" fill="#86efac" stroke="#15803d" stroke-width="3"/>' +
    '<rect x="0" y="182" width="170" height="38" fill="#2563eb"/>' +
    house(316, 74, 1.05, '#fef3c7') +
    person(246, 102, 1.0, '#1d4ed8') + person(272, 102, 0.75, '#ea580c') +
    arrow(160, 152, 214, 114, '#15803d', 5), 220);

  var figStayAway = card(
    '<rect width="400" height="220" rx="16" fill="#e0f2fe"/>' +
    '<path d="M0,156 H400 V220 H0 Z" fill="#86efac"/>' +
    '<rect x="0" y="168" width="160" height="52" fill="#2563eb"/>' +
    '<path d="M18,192 q18,-6 36,0 t36,0 t36,0" stroke="#93c5fd" stroke-width="4" fill="none"/>' +
    arrow(194, 134, 280, 134, '#334155', 5) +
    person(316, 162, 1.2, '#1d4ed8') + person(348, 162, 0.9, '#ea580c'), 220);

  var figAfterRain = card(
    '<rect width="400" height="220" rx="16" fill="#e0f2fe"/>' +
    sun(328, 44, 18) + A.cloud(106, 46, 0.8, '#cbd5e1') +
    '<rect x="0" y="148" width="400" height="72" fill="#86efac"/>' +
    '<rect x="0" y="162" width="400" height="58" fill="#92400e"/>' +
    '<path d="M22,182 q26,-8 52,0 t52,0 t52,0 t52,0 t52,0 t52,0" stroke="#fde68a" stroke-width="4" fill="none"/>' +
    '<path d="M40,202 q26,-8 52,0 t52,0 t52,0 t52,0 t52,0 t52,0" stroke="#fde68a" stroke-width="4" fill="none"/>' +
    arrow(90, 134, 200, 134, '#b45309', 5), 220);

  var figSummary = (function () {
    var box = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var o = '';
    o += box(14, 14) + A.cloud(104, 52, 0.65, '#64748b') + A.rainDrops(64, 144, 68, 98, 'medium') + T(104, 148, 'Mưa núi gây lũ', 'Hill rain: flood', { size: 22, weight: 800, fill: INK });
    o += box(206, 14) + A.treeWithRoots(296, 98, 0.8) + T(296, 148, 'Rễ giữ đất', 'Roots hold soil', { size: 22, weight: 800, fill: INK });
    o += box(14, 204) + '<path d="M30,300 Q80,296 104,264 H178 V300 Z" fill="#86efac" stroke="#15803d" stroke-width="2.5"/>' + house(142, 263, 0.9, '#fef3c7') + T(104, 338, 'Lên chỗ cao', 'Go high up', { size: 22, weight: 800, fill: INK });
    o += box(206, 204) + person(280, 294, 0.95, '#1d4ed8') + person(312, 294, 0.7, '#ea580c') + T(296, 338, 'Theo người lớn', 'Follow adults', { size: 22, weight: 800, fill: INK });
    return card(o, 396);
  })();

  var kpFlood = card(A.cloud(120, 52, 0.85, '#64748b') + A.rainDrops(72, 168, 70, 114, 'heavy') + arrow(186, 94, 238, 94, '#2563eb', 5) + '<rect x="252" y="84" width="116" height="52" rx="10" fill="#2563eb"/><path d="M262,104 q12,-7 24,0 t24,0 t24,0 t24,0" stroke="#bfdbfe" stroke-width="4" fill="none"/>' + arrow(310, 78, 310, 42, '#1d4ed8', 5), 180);
  var kpRoots = card(A.treeWithRoots(200, 128, 1.3), 180);
  var kpAway = card('<rect x="30" y="106" width="140" height="44" rx="10" fill="#2563eb"/><path d="M52,130 q12,-7 24,0 t24,0 t24,0 t24,0" stroke="#bfdbfe" stroke-width="4" fill="none"/>' + arrow(190, 116, 260, 116, '#334155', 5) + person(300, 148, 1.25, '#1d4ed8'), 180);
  var kpAdults = card(person(174, 152, 1.35, '#1d4ed8') + person(222, 152, 0.95, '#ea580c') + '<line x1="186" y1="114" x2="212" y2="122" stroke="#9a3412" stroke-width="4" stroke-linecap="round"/>', 180);

  var figPracticeWade = card(
    '<rect width="400" height="220" rx="16" fill="#e0f2fe"/>' +
    '<rect x="0" y="160" width="400" height="60" fill="#3b82f6"/><rect x="0" y="160" width="128" height="60" fill="#86efac"/>' +
    '<path d="M146,190 q22,-6 44,0 t44,0 t44,0 t44,0 t44,0 t44,0" stroke="#93c5fd" stroke-width="4" fill="none"/>' +
    person(88, 168, 1.15, '#ea580c') +
    '<path d="M148,30 H376 Q388,30 388,42 V120 Q388,132 376,132 H178 L146,150 L158,132 Q148,132 148,120 Z" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
    T(268, 76, 'Nước nông lắm!', 'So shallow!', { size: 26, weight: 800, fill: GREY }), 220);

  var figPracticeCut = card(A.compareScene(false), 220);

  var figPracticeFar = card(
    '<rect width="400" height="220" rx="16" fill="#e0f2fe"/>' +
    A.cloud(86, 40, 0.8, '#64748b') + A.rainDrops(40, 134, 58, 110, 'heavy') +
    '<polygon points="10,192 84,96 158,192" fill="#64748b" stroke="#334155" stroke-width="2.5"/>' +
    sun(324, 44, 18) +
    '<path d="M132,174 Q210,164 388,180 V206 H120 Z" fill="#2563eb"/>' +
    arrow(168, 164, 246, 164, '#1d4ed8', 5) +
    house(326, 172, 0.9, '#fef3c7'), 220);

  var figPracticeTrees = card(A.hillScene('heavy', true, false), 220);

  var figApplyAlert = card(
    '<rect width="400" height="220" rx="16" fill="#e0f2fe"/>' + A.cloud(300, 44, 0.9, '#64748b') +
    '<rect x="0" y="164" width="400" height="56" fill="#86efac"/><rect x="0" y="182" width="400" height="38" fill="#2563eb"/>' +
    speaker(120, 92, 1.7) + house(300, 166, 1.1, '#fef3c7'), 220);

  var figApplyCrack = card(
    '<rect width="400" height="220" rx="16" fill="#cbd5e1"/>' +
    '<path d="M0,84 Q120,84 214,164 L400,172 V220 H0 Z" fill="#b45309" stroke="#78350f" stroke-width="3"/>' +
    '<path d="M78,108 L92,132 L82,152 M136,124 L152,148 L142,166" fill="none" stroke="#451a03" stroke-width="4" stroke-linecap="round"/>' +
    house(316, 170, 1.0, '#fef3c7'), 220);

  /* ---------- Option Pictures (160 x 120) ---------- */
  var picSunOnly = pic(sun(80, 56, 22) + '<rect x="16" y="88" width="128" height="18" rx="6" fill="#86efac"/>');
  var picRiverFlow = pic('<polygon points="10,96 42,40 76,96" fill="#64748b"/>' + '<path d="M58,84 Q102,78 148,88 V104 H50 Z" fill="#2563eb"/>' + arrow(74, 72, 128, 72, '#1d4ed8', 4));
  var picRainTown = pic(A.cloud(80, 34, 0.55, '#64748b') + A.rainDrops(46, 114, 48, 78, 'medium') + house(80, 108, 0.7, '#fef3c7'));
  var picRoots = pic('<rect x="10" y="76" width="140" height="34" rx="8" fill="#b45309"/>' + A.treeWithRoots(80, 76, 0.85));
  var picSunClear = pic(sun(80, 52, 22) + A.cloud(40, 42, 0.4, '#cbd5e1'));
  var picSlide = pic('<path d="M12,48 Q64,46 112,88 L148,96 V108 H12 Z" fill="#b45309"/>' + A.soilClumps(78, 90, 3, 0.8));
  var picFastWater = pic('<rect x="12" y="54" width="136" height="46" rx="8" fill="#92400e"/>' + '<path d="M24,72 q16,-6 32,0 t32,0 t32,0" stroke="#fde68a" stroke-width="3.5" fill="none"/>' + arrow(40, 34, 120, 34, '#b45309', 4));
  var picBoots = pic('<path d="M30,30 h22 v38 h12 q10,0 10,12 v10 h-44 z" fill="#facc15" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/><path d="M86,30 h22 v38 h12 q10,0 10,12 v10 h-44 z" fill="#facc15" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/>');
  var picTick = pic(mark(80, 60, 26, 'tick'));
  var picCross = pic(mark(80, 60, 24, 'cross'));
  var picDryHill = pic('<path d="M12,56 Q72,56 148,96 V108 H12 Z" fill="#d6a77a" stroke="#92400e" stroke-width="2.5"/>' + sun(122, 30, 14));
  var picSameHill = pic('<path d="M12,62 Q72,62 148,96 V108 H12 Z" fill="#b45309"/>' + '<line x1="56" y1="34" x2="104" y2="34" stroke="#475569" stroke-width="5"/><line x1="56" y1="46" x2="104" y2="46" stroke="#475569" stroke-width="5"/>');
  var picHighHouse = pic('<path d="M10,104 Q70,100 100,66 H150 V108 H10 Z" fill="#86efac"/>' + house(118, 66, 0.72, '#fef3c7') + person(72, 92, 0.65, '#1d4ed8'));
  var picWatchRiver = pic('<rect x="12" y="74" width="136" height="34" rx="8" fill="#86efac"/><rect x="12" y="74" width="84" height="34" rx="8" fill="#2563eb"/>' + person(120, 76, 0.85, '#ea580c'));
  var picFootHill = pic('<path d="M10,34 Q60,36 106,96 H150 V108 H10 Z" fill="#b45309"/>' + person(124, 96, 0.75, '#ea580c'));
  var picTellAdult = pic(person(62, 102, 1.0, '#1d4ed8') + person(100, 102, 0.72, '#ea580c') + arrow(118, 62, 146, 62, '#15803d', 4));
  var picCamera = pic('<rect x="44" y="42" width="72" height="48" rx="10" fill="#475569"/><circle cx="80" cy="66" r="14" fill="#e2e8f0" stroke="#1e293b" stroke-width="3"/><rect x="64" y="32" width="24" height="12" rx="4" fill="#475569"/>');
  var picShovel = pic('<line x1="80" y1="22" x2="80" y2="74" stroke="#78350f" stroke-width="6" stroke-linecap="round"/><path d="M62,72 H98 L92,102 Q80,108 68,102 Z" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>');

  var lesson = {
    id: 's2-floods-landslides',
    version: 1,
    minutes: 15,
    summary: q('Vì sao mưa lớn gây lũ, sạt lở đất và cách giữ an toàn.', 'Why heavy rain causes floods and landslides, and how to stay safe.'),
    terms: [
      { vi: 'lũ', en: 'flood', note: q('Nước sông suối dâng cao, chảy mạnh và tràn lên bờ.', 'River water rising high, flowing fast and overflowing.') },
      { vi: 'sạt lở đất', en: 'landslide', note: q('Đất đá trên sườn đồi trượt xuống khi ngấm nhiều nước.', 'Soil and rocks sliding down a wet hillside.') },
      { vi: 'đồi trọc', en: 'bare hill', note: q('Đồi ít hoặc không có cây che phủ.', 'A hill with few or no trees.') },
      { vi: 'rễ cây', en: 'tree roots', note: q('Phần cây bám sâu trong đất, giúp giữ đất lại.', 'Parts underground that help hold the soil.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Phòng tránh lũ và sạt lở đất cho học sinh', 'Flood and landslide safety for kids (Vietnamese)'), url: searchUrl('tự nhiên xã hội lớp 2 phòng tránh thiên tai lũ lụt sạt lở') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm hiểu về lũ và sạt lở đất bằng tiếng Anh', 'Floods and landslides explained for kids'), url: searchUrl('floods and landslides for kids science') }
    ],
    steps: {
      hook: {
        scenario: q('Làng An đang nắng, nhưng trên núi xa mưa rất lớn.', "An's village is sunny, yet heavy rain falls in the mountains."),
        figure: { svg: figHook, alt: q('Núi xa có mưa lớn, sông chảy xuống làng đang nắng có dấu hỏi.', 'Rainy mountains feeding a river toward a sunny village with a question mark.') },
        prompt: q('Nước sông qua làng An có thể dâng thành lũ không?', "Can the river by An's village still rise into a flood?"),
        options: [
          { text: q('Không, làng không mưa', 'No, no rain here'), svg: picSunOnly, alt: q('Trời nắng trên bãi cỏ.', 'Sun shining over green grass.') },
          { text: q('Có, nước từ núi đổ về', 'Yes, water flows down'), svg: picRiverFlow, alt: q('Nước từ núi chảy theo sông về phía làng.', 'Water flowing from mountains down the river.') },
          { text: q('Chờ làng mưa mới có lũ', 'Only when rain falls here'), svg: picRainTown, alt: q('Mây mưa ngay trên ngôi nhà.', 'Rain clouds right over a house.') }
        ],
        answer: 1,
        reveal: q('Có thể. Nước mưa lớn trên núi đổ xuống sông, chảy về làm sông ở làng phía dưới dâng cao thành lũ.', 'Yes. Heavy mountain rain pours into rivers and can flood villages further down.')
      },
      explore: {
        intro: q('Con thử đổi mức mưa và cây trên đồi rồi quan sát đất trôi.', 'Try changing rain and trees on the hill, then watch the soil.'),
        widget: 's2-floods-landslides/hill',
        tasks: [
          { id: 'compare-trees', text: q('Mục 1: chọn Mưa lớn cho đồi có cây rồi đồi trọc, bấm Cho mưa.', 'Tab 1: test Heavy rain on wooded then bare hill, tap Make it rain.'), auto: true },
          { id: 'compare-rain', text: q('Mục 1: giữ đồi trọc, thử Mưa nhỏ rồi Mưa lớn và bấm Cho mưa.', 'Tab 1: keep Bare hill, test Light then Heavy rain.'), auto: true },
          { id: 'predict-hill', text: q('Mục 2: đoán đồi nào trôi đất nhiều hơn rồi bấm Cho mưa để xem.', 'Tab 2: predict which hill loses more soil, then tap Rain and check.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Mưa lớn, lũ và sạt lở đất', 'Heavy rain, floods and landslides'), items: [
            { text: q('Mưa lớn trên núi làm nước đổ xuống sông.', 'Heavy mountain rain pours into rivers.'), svg: figRainMountain, alt: q('Mây mưa lớn trên núi, nước chảy xuống sông.', 'Heavy rain over mountains flowing into a river.') },
            { text: q('Nước sông dâng nhanh gây lũ ở vùng thấp.', 'Rising rivers cause floods in low areas.'), svg: figRiverRise, alt: q('Mực nước sông dâng cao có mũi tên đi lên.', 'River water rising with upward arrows.') },
            { text: q('Rễ cây bám sâu giúp giữ đất trên đồi.', 'Deep tree roots help hold soil on hills.'), svg: figRootsHold, alt: q('Đồi có cây và rễ bám đất khi trời mưa.', 'Wooded hill with roots holding soil in rain.') },
            { text: q('Đồi trọc thiếu rễ cây nên đất dễ trôi.', 'Bare hills lack roots, so soil washes away easily.'), svg: figBareSlide, alt: q('Đồi trọc gặp mưa lớn làm nhiều đất trôi xuống.', 'Bare hill in heavy rain with soil washing down.') }
          ] },
          { type: 'check', question: {
            id: 'w-roots', type: 'mcq',
            prompt: q('Rễ cây trên sườn đồi giúp ích gì khi mưa lớn?', 'How do tree roots help a hillside in heavy rain?'),
            figure: { svg: figCheckRoots, alt: q('Hai sườn đồi cạnh nhau: đồi A có cây và rễ, đồi B là đồi trọc.', 'Two hills side by side: Hill A has trees and roots, Hill B is bare.') },
            options: [
              { text: q('Giữ chặt đất đỡ trôi', 'Hold soil in place'), svg: picRoots, alt: q('Cây có bộ rễ bám trong đất.', 'A tree with roots gripping soil.'), correct: true, feedback: q('Đúng rồi. Rễ cây đan vào đất giúp giữ đất đỡ bị nước mưa cuốn trôi.', 'Right. Tree roots grip the soil and help stop rain from washing it away.') },
              { text: q('Làm tạnh mưa ngay', 'Stop the rain'), svg: picSunClear, alt: q('Mặt Trời xua mây.', 'Sun clearing clouds.'), feedback: q('Cây cối không làm trời ngừng mưa được. Con nhìn phần rễ cây bám vào đâu nhé.', 'Trees cannot stop the rain. Look closely at what the roots hold onto.') },
              { text: q('Đẩy đất trượt nhanh hơn', 'Push soil down fast'), svg: picSlide, alt: q('Đất trôi xuống chân đồi.', 'Soil sliding downhill.'), feedback: q('Rễ cây bám sâu vào đất như bàn tay giữ lại, không đẩy đất xuống. Con chọn lại nhé.', 'Roots grip the soil tightly rather than pushing it down. Try again.') }
            ],
            explain: q('Rễ cây bám sâu giúp giữ đất trên sườn đồi, làm giảm sạt lở khi mưa lớn.', 'Deep tree roots hold hillside soil and help reduce landslides in heavy rain.')
          } },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ nước lũ nông thì lội qua được. Nước lũ chảy rất xiết, dù nông vẫn dễ làm ngã.', 'Some think shallow flood water is safe to wade. Fast flood currents can still knock you down.') },
          { type: 'chain', title: q('Giữ an toàn khi có lũ', 'Staying safe during floods'), items: [
            { text: q('Nghe theo người lớn và loa thông báo.', 'Follow adults and official announcements.'), svg: figFollowAdults, alt: q('Loa thông báo và người lớn nắm tay bạn nhỏ.', 'Loudspeaker and an adult holding a child by the hand.') },
            { text: q('Di chuyển lên chỗ cao cùng người lớn.', 'Move to high ground with adults.'), svg: figHighGround, alt: q('Người lớn dắt bạn nhỏ lên ngôi nhà trên đồi cao.', 'An adult leading a child to a house on high ground.') },
            { text: q('Tránh xa bờ sông, suối và chân đồi.', 'Stay away from riverbanks, streams and the foot of hills.'), svg: figStayAway, alt: q('Người lớn và bạn nhỏ đi xa khỏi bờ sông.', 'Adult and child moving away from the riverbank.') }
          ] },
          { type: 'check', question: {
            id: 'w-after-rain', type: 'mcq',
            prompt: q('Mưa lớn vừa tạnh, bờ sông có an toàn ngay không?', 'Heavy rain just stopped. Is the riverbank safe right away?'),
            figure: { svg: figAfterRain, alt: q('Trời vừa hửng nắng sau mưa nhưng nước sông vẫn đục và chảy mạnh.', 'Sun breaking through after rain while the muddy river still rushes fast.') },
            options: [
              { text: q('An toàn, ra chơi ngay', 'Safe to play now'), svg: picSunClear, alt: q('Trời nắng sáng.', 'Bright sunshine.'), feedback: q('Trời tạnh mưa nhưng nước từ trên núi vẫn còn đổ về. Con nhìn màu và dòng nước sông nhé.', 'Rain stopped, yet water still rushes down from the hills. Look at the river.') },
              { text: q('Chưa, nước vẫn chảy xiết', 'No, water still rushes'), svg: picFastWater, alt: q('Dòng nước đục chảy mạnh có mũi tên.', 'Fast muddy river water with flow arrow.'), correct: true, feedback: q('Đúng rồi. Sau mưa lớn, nước sông vẫn còn dâng và chảy xiết nên cần tránh xa.', 'Right. After heavy rain, the river stays high and fast, so keep away.') },
              { text: q('Chơi gần bờ sông không sao', 'Fine right by the river'), svg: picWatchRiver, alt: q('Bạn nhỏ đứng gần bờ sông.', 'A child standing near a riverbank.'), feedback: q('Bờ sông sau mưa lớn rất trơn và nước chảy mạnh. Con nên đợi người lớn báo an toàn nhé.', 'Wet riverbanks are slippery and water rushes fast. Wait until adults say it is safe.') }
            ],
            explain: q('Mưa vừa tạnh chưa an toàn ngay vì nước từ trên cao vẫn đổ về làm sông chảy xiết.', 'Stopping rain does not mean instant safety; runoff still keeps rivers high and fast.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô tóm tắt: mưa núi gây lũ, rễ giữ đất, lên chỗ cao, nghe theo người lớn.', 'Four summary boxes: mountain rain floods, roots hold soil, go high, follow adults.') },
        keyPoints: [
          { text: q('Mưa lớn trên núi gây lũ.', 'Heavy mountain rain causes floods.'), svg: kpFlood, alt: q('Mây mưa lớn mũi tên sang dòng nước dâng.', 'Heavy rain cloud with arrow to rising water.') },
          { text: q('Rễ cây giúp đất đỡ sạt.', 'Tree roots help lessen slides.'), svg: kpRoots, alt: q('Cây xanh có rễ bám sâu.', 'Green tree with deep roots.') },
          { text: q('Tránh xa bờ sông, chân đồi.', 'Avoid riverbanks and steep hills.'), svg: kpAway, alt: q('Mũi tên đi xa khỏi dòng nước.', 'Arrow moving away from water.') },
          { text: q('Luôn nghe theo người lớn.', 'Always follow trusted adults.'), svg: kpAdults, alt: q('Người lớn nắm tay bạn nhỏ.', 'Adult holding a child by the hand.') }
        ],
        links: [
          { lesson: 's2-seasons', note: q('Ôn bài Các mùa để biết khi nào hay có mưa lớn.', 'Review Seasons to see when heavy rain comes.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-wade', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Minh định lội qua chỗ nước lũ nông. Đúng không?', 'Minh plans to wade through shallow flood water. Is that safe?'),
            figure: { svg: figPracticeWade, alt: q('Bạn nhỏ đứng trước dòng nước lũ và bóng nói ghi Nước nông lắm.', 'A child beside flowing flood water with a speech bubble saying So shallow.') },
            options: [
              { text: q('Đúng, nước nông lắm', 'Safe, it is shallow'), svg: picTick, alt: q('Dấu tích màu xám.', 'Grey tick mark.'), feedback: q('Nước lũ chảy rất mạnh. Dù nước chỉ ngang mắt cá chân, con có dễ bị cuốn ngã không?', 'Flood water flows fast. Even ankle-deep rushing water can knock you over.') },
              { text: q('Đúng, đi chậm là qua được', 'Safe if walking very slow'), svg: picBoots, alt: q('Đôi ủng đi mưa.', 'A pair of rain boots.'), feedback: q('Đi chậm hay mang ủng cũng không cản được dòng nước lũ chảy xiết. Con chọn lại nhé.', 'Walking slowly or wearing boots cannot stop fast flood water. Try again.') },
              { text: q('Sai, nước chảy dễ ngã', 'No, you could fall over'), svg: picCross, alt: q('Dấu chéo màu xám.', 'Grey cross mark.'), correct: true, feedback: q('Đúng rồi. Không bao giờ tự lội qua nước lũ vì dòng nước chảy xiết rất dễ làm ngã.', 'Right. Never wade in flood water; even shallow rushing water can knock you down.') }
            ],
            explain: q('Không tự lội qua chỗ nước lũ chảy, dù thấy nước nông.', 'Never wade through moving flood water, even if it looks shallow.') },
          { id: 'p-cut', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu chặt hết cây trên sườn đồi rồi gặp mưa lớn thì sao?', 'If all trees on a hill are cut before heavy rain, what happens?'),
            figure: { svg: figPracticeCut, alt: q('Hai sườn đồi: một bên có cây xanh, một bên là đồi trọc dưới mây mưa.', 'Two hills under dark clouds: one wooded, one bare.') },
            options: [
              { text: q('Đất dễ bị sạt lở hơn', 'Soil slides more easily'), svg: picSlide, alt: q('Đất trượt xuống chân đồi.', 'Soil sliding down the hill.'), correct: true, feedback: q('Đúng rồi. Không còn rễ cây giữ chặt, đất trên đồi trọc rất dễ bị mưa cuốn trôi.', 'Right. Without tree roots gripping it, soil on a bare hill slides much more easily.') },
              { text: q('Đất cứng và khô nhanh', 'Soil gets hard and dry'), svg: picDryHill, alt: q('Sườn đồi khô dưới nắng.', 'A dry hill under the sun.'), feedback: q('Khi gặp mưa lớn, đất ngấm nhiều nước chứ không khô cứng lại. Con nghĩ xem thiếu rễ cây thì đất thế nào?', 'In heavy rain, soil soaks up water rather than drying hard. What happens without roots?') },
              { text: q('Đồi không thay đổi', 'The hill stays the same'), svg: picSameHill, alt: q('Sườn đồi và dấu bằng.', 'Hillside with an equals sign.'), feedback: q('Con nhớ lại thí nghiệm ở bước Khám phá: đồi trọc và đồi có cây có trôi đất giống nhau không?', 'Think back to the Explore test: did the bare and wooded hills lose the same soil?') }
            ],
            explain: q('Chặt hết cây làm mất rễ giữ đất, nên gặp mưa lớn đồi rất dễ sạt lở.', 'Cutting all trees removes the roots that hold soil, making landslides more likely in heavy rain.') },
          { id: 'p-far', type: 'mcq', kind: 'connect',
            prompt: q('Làng đang nắng, trên núi mưa lớn. Dấu hiệu nào báo lũ sắp về?', 'The village is sunny, but it pours in the hills. Which sign warns of a flood?'),
            figure: { svg: figPracticeFar, alt: q('Núi xa mưa lớn, sông chảy về phía làng đang nắng.', 'Heavy rain on far mountains, a river flowing to a sunny village.') },
            options: [
              { text: q('Trời nắng, gió nhẹ', 'Sunny, light breeze'), svg: picSunOnly, alt: q('Trời nắng trên bãi cỏ.', 'Sun over green grass.'), feedback: q('Nắng ở làng không cho biết trên núi đang mưa. Con nhìn dòng sông xem có gì lạ nhé.', 'Sunshine here tells you nothing about the hills. Look at what the river is doing.') },
              { text: q('Nước sông đục, dâng nhanh', 'Muddy river, rising fast'), svg: picFastWater, alt: q('Nước sông đục, chảy mạnh.', 'Muddy river water flowing fast.'), correct: true, feedback: q('Đúng rồi. Nước mưa từ núi đang đổ về. Con lên bờ, tránh xa sông và báo người lớn ngay.', 'Right. Rain water from the hills is arriving. Get away from the river and tell an adult at once.') },
              { text: q('Cây trên đồi vẫn xanh tốt', 'Green trees on the hills'), svg: picRoots, alt: q('Cây xanh có rễ bám đất.', 'A green tree with roots in the soil.'), feedback: q('Cây xanh tốt giúp giữ đất, không phải dấu hiệu có lũ. Con xem nước sông thay đổi thế nào?', 'Green trees help hold soil; they are not a flood sign. How does the river change?') }
            ],
            explain: q('Nước sông bỗng đục và dâng nhanh là dấu hiệu lũ có thể sắp về, dù ở đó trời đang nắng.', 'A river that suddenly turns muddy and rises fast warns of a flood, even on a sunny day.') },
          { id: 'p-trees', type: 'mcq', kind: 'explain',
            prompt: q('Đồi có nhiều cây mà mưa rất lớn. Đất có thể sạt không?', 'A hill has many trees, but the rain is very heavy. Can soil still slide?'),
            figure: { svg: figPracticeTrees, alt: q('Sườn đồi nhiều cây dưới mây đen sắp mưa lớn.', 'A wooded hill under dark clouds before heavy rain.') },
            options: [
              { text: q('Không bao giờ', 'No, never'), svg: picSameHill, alt: q('Sườn đồi giữ nguyên.', 'An unchanged hillside.'), feedback: q('Cây giữ đất rất tốt, nhưng con nhớ lại trò Khám phá: mưa lớn ở đồi có cây, đất có trôi chút nào không?', 'Trees hold soil well, but think back to Explore: in heavy rain, did the wooded hill lose any soil?') },
              { text: q('Sạt nhiều hơn cả đồi trọc', 'Yes, more than a bare hill'), svg: picSlide, alt: q('Nhiều đất trôi xuống chân đồi.', 'Lots of soil sliding downhill.'), feedback: q('Đồi trọc không có rễ cây giữ đất. Con so lại xem đồi nào giữ đất tốt hơn?', 'A bare hill has no roots to hold soil. Which hill holds its soil better?') },
              { text: q('Vẫn có thể, nhưng ít hơn', 'It can, but less often'), svg: picRoots, alt: q('Cây có bộ rễ giữ đất.', 'A tree with roots holding soil.'), correct: true, feedback: q('Đúng rồi. Rễ cây giúp giảm sạt lở, nhưng mưa rất lớn vẫn nguy hiểm nên con vẫn phải tránh xa chân đồi.', 'Right. Roots make slides less likely, but very heavy rain is still dangerous, so keep away from the foot of the hill.') }
            ],
            explain: q('Cây giúp giảm sạt lở chứ không chặn được hết. Mưa rất lớn thì vẫn cần tránh xa chân đồi.', 'Trees reduce landslides but cannot stop them all. In very heavy rain, still keep away from the foot of the hill.') }
        ]
      },
      apply: {
        intro: q('Thực hành chọn cách ứng xử an toàn khi có lũ và sạt lở.', 'Practise choosing safe actions during floods and landslides.'),
        questions: [
          { id: 'a-alert', type: 'mcq', kind: 'real-world',
            prompt: q('Loa báo sắp có lũ. Con nên làm gì ngay?', 'The speaker warns of a flood. What should you do?'),
            figure: { svg: figApplyAlert, alt: q('Loa thông báo cạnh con sông và ngôi nhà, trời nhiều mây đen.', 'A loudspeaker near a river and a house under dark clouds.') },
            options: [
              { text: q('Lên chỗ cao với bố mẹ', 'Go high with parents'), svg: picHighHouse, alt: q('Ngôi nhà trên đồi cao và người lớn.', 'House on high ground with an adult.'), correct: true, feedback: q('Đúng rồi. Nghe theo bố mẹ và di chuyển lên chỗ cao là cách an toàn nhất.', 'Right. Following parents to high ground is the safest choice.') },
              { text: q('Ra bờ sông xem nước', 'Watch by the river'), svg: picWatchRiver, alt: q('Bạn nhỏ đứng gần bờ sông.', 'A child standing near the river.'), feedback: q('Ra bờ sông xem lũ rất nguy hiểm vì nước dâng nhanh và bờ dễ sạt. Con chọn nơi an toàn hơn nhé.', 'Watching by the river is unsafe; water rises fast and banks can slip. Pick a safer choice.') },
              { text: q('Ở lại chơi gần chân đồi', 'Stay near the hill foot'), svg: picFootHill, alt: q('Bạn nhỏ đứng sát chân đồi.', 'A child near the foot of a hill.'), feedback: q('Khi mưa lớn, chân đồi có thể bị đất trượt xuống. Con nên đi cùng người lớn tới đâu?', 'In heavy rain, soil can slide to the foot of a hill. Where should you go with adults?') }
            ],
            explain: q('Khi có thông báo lũ, cần nghe theo người lớn và lên chỗ cao an toàn.', 'When a flood alert sounds, follow adults and move to safe high ground.') },
          { id: 'a-crack', type: 'mcq', kind: 'real-world',
            prompt: q('Sau mưa lớn, đất sau đồi nứt và chảy bùn. Con làm gì?', 'After heavy rain, hill soil cracks and mud trickles. What do you do?'),
            figure: { svg: figApplyCrack, alt: q('Sườn đồi sau nhà có vết nứt đất sau cơn mưa lớn.', 'Hillside behind a house showing soil cracks after heavy rain.') },
            options: [
              { text: q('Tự ra đắp lại vết nứt', 'Fix the crack alone'), svg: picShovel, alt: q('Chiếc xẻng xúc đất.', 'A shovel.'), feedback: q('Đất đang nứt có thể trượt xuống bất ngờ. Con tuyệt đối không tự tới gần mà hãy gọi ai giúp?', 'Cracked wet soil can slide suddenly. Keep away and who should you tell?') },
              { text: q('Báo người lớn và tránh xa', 'Tell adults, stay away'), svg: picTellAdult, alt: q('Bạn nhỏ báo người lớn và đi tránh xa.', 'Child telling an adult and moving away.'), correct: true, feedback: q('Đúng rồi. Thấy dấu hiệu sạt lở, con tránh xa ngay và báo cho người lớn biết.', 'Right. When you spot signs of a landslide, stay away and tell adults at once.') },
              { text: q('Đứng gần chụp ảnh vết nứt', 'Stand close for a photo'), svg: picCamera, alt: q('Chiếc máy ảnh.', 'A camera.'), feedback: q('Đứng gần chỗ đất nứt rất nguy hiểm. Việc quan trọng nhất là tránh xa và báo người lớn.', 'Standing near cracked soil is unsafe. Moving away and telling adults comes first.') }
            ],
            explain: q('Khi thấy đất nứt, chảy bùn trên đồi, cần tránh xa ngay và báo cho người lớn.', 'When hill soil cracks or mud trickles, move away at once and tell adults.') }
        ],
        mission: q('Con hỏi bố mẹ xem nơi cao an toàn gần nhà mình ở đâu nhé.', 'Ask your parents where a safe high place is near your home.')
      },
      review: {
        cards: [
          { id: 'c-flood', front: q('Vì sao mưa lớn trên núi có thể gây lũ ở làng xa?', 'Why can heavy mountain rain flood a distant village?'), back: q('Nước mưa đổ xuống sông rồi chảy về làm sông dâng cao.', 'Mountain rain pours into rivers and raises water downstream.'), figure: { svg: kpFlood, alt: q('Mây mưa lớn và dòng sông dâng.', 'Heavy rain cloud and rising river.') } },
          { id: 'c-roots', front: q('Vì sao đồi có cây ít bị sạt lở hơn đồi trọc?', 'Why do wooded hills slide less than bare hills?'), back: q('Rễ cây bám sâu giúp giữ đất lại khi mưa lớn.', 'Deep tree roots grip the soil in heavy rain.'), figure: { svg: kpRoots, alt: q('Cây xanh có bộ rễ bám sâu.', 'Tree with deep roots.') } },
          { id: 'c-wade', front: q('Có nên lội qua chỗ nước lũ nông không?', 'Should you wade through shallow flood water?'), back: q('Không. Nước lũ chảy xiết vẫn có thể làm ngã.', 'No. Fast flood water can still knock you down.') },
          { id: 'c-after', front: q('Mưa lớn vừa tạnh, bờ sông đã an toàn ngay chưa?', 'Once heavy rain stops, is the riverbank safe right away?'), back: q('Chưa. Nước sông vẫn còn dâng và chảy xiết.', 'No. The river stays high and fast.') },
          { id: 'c-safe', front: q('Khi có thông báo lũ, con cần làm gì?', 'What should you do when there is a flood alert?'), back: q('Nghe theo người lớn, lên chỗ cao, tránh xa sông và chân đồi.', 'Follow adults, go to high ground, keep away from rivers and hills.'), figure: { svg: kpAdults, alt: q('Người lớn nắm tay bạn nhỏ.', 'Adult holding a child by the hand.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
