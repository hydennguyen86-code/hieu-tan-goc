/* CHỜ ĐỐI CHIẾU SGK
 * s5-new-plants — Cây con mọc ra từ đâu? (Khoa học 5 · Thực vật).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Lưu ý an toàn khoai tây mọc mầm đối chiếu MedlinePlus (14/10/2025) và Báo Sức khỏe & Đời sống (02/04/2015).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', GREEN = '#15803d', BLUE = '#1d4ed8', AMBER = '#b45309', RED = '#b91c1c', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- Hook: Củ nghệ già có mắt chồi ---------- */
  var figHook = (function () {
    var s = '';
    s += '<g class="obj-tuber">';
    s += '<ellipse cx="154" cy="112" rx="46" ry="26" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>';
    s += '<ellipse cx="222" cy="116" rx="42" ry="24" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>';
    s += '<ellipse cx="192" cy="96" rx="22" ry="15" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>';
    s += '<circle class="obj-bud" cx="192" cy="82" r="6" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<circle class="obj-bud" cx="242" cy="96" r="6" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '</g>';
    s += T(200, 174, 'Củ nghệ có các mắt chồi', 'Turmeric tuber with buds', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 214);
  })();

  /* ---------- Chain (4 items): Hạt đậu đỏ, 3 điều kiện nảy mầm, thân/củ/lá, giữ giống tốt ---------- */
  var picChain1 = (function () {
    var s = '';
    s += '<g class="obj-seed">';
    s += '<ellipse cx="122" cy="96" rx="54" ry="38" fill="#fef3c7" stroke="#991b1b" stroke-width="4"/>';
    s += '<path d="M104,88 Q114,72 126,86 Q118,104 104,104 Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '</g>';
    s += T(292, 46, 'Vỏ hạt', 'Seed coat', { size: 22, weight: 800, fill: RED, enSize: 16 });
    s += T(292, 102, 'Phôi', 'Embryo', { size: 22, weight: 800, fill: GREEN, enSize: 16 });
    s += T(292, 158, 'Chất dự trữ', 'Stored food', { size: 22, weight: 800, fill: AMBER, enSize: 16 });
    return card(s, 198);
  })();

  /** Small pictures reused in the chain and the summary; (x, y) is the middle. */
  function icon(kind, x, y) {
    var g = '<g class="ic-' + kind + '" transform="translate(' + x + ' ' + y + ')">';
    if (kind === 'water') g += '<path d="M0,-24 Q20,2 0,20 Q-20,2 0,-24 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.5"/>';
    if (kind === 'air') g += '<path d="M-28,-8 H10 Q24,-8 18,-20 M-28,4 H22 M-28,16 H6 Q20,16 14,26" fill="none" stroke="#0f766e" stroke-width="4" stroke-linecap="round"/>';
    if (kind === 'warm') { g += '<circle r="13" fill="#fbbf24" stroke="#d97706" stroke-width="2.5"/>'; for (var i = 0; i < 8; i++) g += '<line x1="0" y1="-18" x2="0" y2="-25" stroke="#d97706" stroke-width="3" stroke-linecap="round" transform="rotate(' + i * 45 + ')"/>'; }
    if (kind === 'seed') g += '<ellipse rx="28" ry="19" fill="#fef3c7" stroke="#991b1b" stroke-width="3.5"/><path d="M-12,-3 Q-4,-14 4,-4 Q-2,8 -12,7 Z" fill="#4ade80" stroke="#047857" stroke-width="2"/>';
    if (kind === 'stem') g += '<rect x="-38" y="4" width="76" height="15" rx="5" fill="#84cc16" stroke="#3f6212" stroke-width="2.5"/><path d="M0,4 V-14 M0,-10 Q-16,-22 -20,-12 Q-10,-6 0,-8 M0,-12 Q16,-24 20,-14 Q10,-8 0,-10" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>';
    if (kind === 'tuber') g += '<ellipse cy="8" rx="32" ry="17" fill="#d97706" stroke="#92400e" stroke-width="2.5"/><circle cx="-14" cy="8" r="3" fill="#78350f"/><circle cx="14" cy="12" r="3" fill="#78350f"/><path d="M0,-9 V-20" stroke="#15803d" stroke-width="4" stroke-linecap="round"/><ellipse cx="-8" cy="-21" rx="8" ry="4.5" fill="#4ade80" stroke="#15803d" stroke-width="2"/><ellipse cx="8" cy="-21" rx="8" ry="4.5" fill="#4ade80" stroke="#15803d" stroke-width="2"/>';
    if (kind === 'leaf') g += '<ellipse cy="8" rx="36" ry="15" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/><line x1="-30" y1="8" x2="30" y2="8" stroke="#166534" stroke-width="2"/><path d="M-16,-5 V-18 M16,-5 V-18" stroke="#15803d" stroke-width="3"/><circle cx="-16" cy="-20" r="5" fill="#86efac" stroke="#15803d" stroke-width="2"/><circle cx="16" cy="-20" r="5" fill="#86efac" stroke="#15803d" stroke-width="2"/>';
    if (kind === 'wash') g += '<path d="M-26,14 Q-30,-6 -10,-6 L24,-6 Q32,2 22,8 L4,10 Q-6,22 -26,14 Z" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/><path d="M-6,-26 q6,8 0,12 q-6,-4 0,-12 M12,-24 q6,8 0,12 q-6,-4 0,-12" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>';
    return g + '</g>';
  }
  function trio(cls, list, h) {
    return card(list.map(function (b, i) {
      var x = 9 + i * 130;
      return '<g class="' + cls + '"><rect x="' + x + '" y="16" width="122" height="136" rx="12" fill="' + b[0] + '" stroke="' + b[1] + '" stroke-width="2"/>' + icon(b[2], x + 61, 56) +
        T(x + 61, 112, b[3], b[4], { size: 22, weight: 800, fill: b[1], enSize: 17 }) + '</g>';
    }).join(''), h);
  }
  var picChain2 = trio('obj-cond', [['#eff6ff', BLUE, 'water', 'Nước', 'Water'], ['#f0fdf4', GREEN, 'air', 'Không khí', 'Air'], ['#fffbeb', AMBER, 'warm', 'Độ ấm', 'Warmth']], 168);

  var picChain3 = trio('obj-part', [['#ecfdf5', GREEN, 'stem', 'Thân', 'Stem'], ['#fffbeb', AMBER, 'tuber', 'Củ', 'Tuber'], ['#eff6ff', BLUE, 'leaf', 'Lá', 'Leaf']], 168);

  var picChain4 = (function () {
    var s = '<rect x="24" y="16" width="352" height="150" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += icon('stem', 120, 60) + '<path d="M176,64 H222 M212,54 L224,64 L212,74" fill="none" stroke="' + SLATE + '" stroke-width="3.5"/>';
    [264, 296, 328].forEach(function (x) { s += '<path d="M' + x + ',84 V44" stroke="#3f6212" stroke-width="6" stroke-linecap="round"/><path d="M' + x + ',54 q-14,-14 -16,-2 M' + x + ',48 q14,-14 16,-2" fill="none" stroke="#15803d" stroke-width="3.5"/>'; });
    s += T(200, 122, 'Nhanh, dễ, giữ giống tốt', 'Fast, easy, keeps good traits', { size: 22, weight: 800, fill: GREEN, enSize: 18 });
    return card(s, 182);
  })();
  var picSafe = (function () {
    var s = '<rect x="24" y="16" width="352" height="150" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += '<ellipse cx="136" cy="68" rx="42" ry="22" fill="#84cc16" stroke="#3f6212" stroke-width="2.5"/><path d="M122,48 q-6,-14 2,-20 M148,47 q6,-14 0,-22" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>';
    s += '<path d="M106,34 L166,98 M166,34 L106,98" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>' + icon('wash', 270, 66);
    s += T(200, 122, 'Không nếm; rửa tay', 'No tasting; wash hands', { size: 22, weight: 800, fill: RED, enSize: 18 });
    return card(s, 182);
  })();

  /* ---------- Question figures ---------- */
  var figC1 = (function () {
    var s = '';
    s += '<g class="obj-seed">';
    s += '<ellipse cx="144" cy="96" rx="64" ry="42" fill="#fde68a" stroke="#b45309" stroke-width="3.5"/>';
    s += '<path d="M108,92 Q122,74 134,90 Q124,110 108,108 Z" fill="#22c55e" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<line x1="126" y1="88" x2="236" y2="62" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<circle cx="240" cy="62" r="4" fill="' + INK + '"/>';
    s += '</g>';
    s += T(306, 58, 'mọt ăn mất', 'eaten by a weevil', { size: 22, weight: 800, fill: RED, enSize: 17 });
    s += T(200, 168, 'Hạt lạc nhìn bên trong', 'Inside a peanut seed', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 208);
  })();

  var figC2 = (function () {
    var s = '';
    s += '<g class="obj-jar"><rect x="20" y="20" width="170" height="148" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(105, 58, 'Đĩa 1: 4 °C', 'Dish 1: 4 °C', { size: 22, weight: 800, fill: BLUE, enSize: 17 });
    s += T(105, 118, 'bông ẩm', 'damp', { size: 22, weight: 700, fill: SLATE, enSize: 16 }) + '</g>';
    s += '<g class="obj-jar"><rect x="210" y="20" width="170" height="148" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(295, 58, 'Đĩa 2: 26 °C', 'Dish 2: 26 °C', { size: 22, weight: 800, fill: GREEN, enSize: 17 });
    s += T(295, 118, 'bông ẩm', 'damp', { size: 22, weight: 700, fill: SLATE, enSize: 16 }) + '</g>';
    return card(s, 188);
  })();

  var figP1 = (function () {
    var s = '';
    var rows = [
      { y: 16, vi: 'Lúa → Hạt', en: 'Rice → Seed', bg: '#f0fdf4', col: GREEN },
      { y: 74, vi: 'Sắn → Lá', en: 'Cassava → Leaf', bg: '#fffbeb', col: AMBER },
      { y: 132, vi: 'Nghệ → Củ', en: 'Turmeric → Tuber', bg: '#eff6ff', col: BLUE },
      { y: 190, vi: 'Sen đá → Lá', en: 'Succulent → Leaf', bg: '#fdf2f8', col: '#be185d' }
    ];
    rows.forEach(function (r) {
      s += '<g class="obj-row"><rect x="20" y="' + r.y + '" width="360" height="52" rx="10" fill="' + r.bg + '" stroke="' + r.col + '" stroke-width="1.5"/>';
      s += T(200, r.y + 23, r.vi, r.en, { size: 22, weight: 800, fill: INK, enSize: 17 }) + '</g>';
    });
    return card(s, 258);
  })();

  var figP2 = (function () {
    var s = '';
    s += '<rect x="52" y="20" width="296" height="114" rx="14" fill="#1e293b" stroke="#0f172a" stroke-width="2.5"/>';
    s += '<ellipse cx="144" cy="96" rx="22" ry="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>';
    s += '<ellipse cx="200" cy="96" rx="22" ry="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>';
    s += '<ellipse cx="256" cy="96" rx="22" ry="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>';
    s += T(200, 56, 'Hộp tối, bông ẩm, thoáng', 'Dark box, damp, airy', { size: 22, weight: 800, fill: '#f8fafc', enSize: 16 });
    s += T(200, 166, 'Hạt hướng dương', 'Sunflower seeds', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 206);
  })();

  var figP3 = (function () {
    var s = '';
    s += '<rect x="44" y="64" width="312" height="36" rx="8" fill="#84cc16" stroke="#3f6212" stroke-width="2.5"/>';
    s += '<line x1="136" y1="64" x2="136" y2="100" stroke="#3f6212" stroke-width="3"/>';
    s += '<line x1="256" y1="64" x2="256" y2="100" stroke="#3f6212" stroke-width="3"/>';
    s += '<circle class="obj-node" cx="136" cy="64" r="6" fill="#fef08a" stroke="#3f6212" stroke-width="2"/>';
    s += '<circle class="obj-node" cx="256" cy="64" r="6" fill="#fef08a" stroke="#3f6212" stroke-width="2"/>';
    s += T(200, 140, 'Đoạn thân mía có mắt', 'Sugarcane stem with nodes', { size: 22, weight: 800, fill: GREEN, enSize: 18 });
    return card(s, 182);
  })();

  var figP4 = (function () {
    var s = '';
    s += '<g class="obj-stage"><rect x="8" y="34" width="114" height="92" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
    s += T(65, 76, 'Hoa mướp', 'Flower', { size: 20, weight: 800, fill: AMBER, enSize: 16 }) + '</g>';
    s += '<text x="135" y="88" text-anchor="middle" font-size="24" font-weight="800" fill="' + SLATE + '">→</text>';
    s += '<g class="obj-stage"><rect x="148" y="34" width="104" height="92" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(200, 76, 'Quả, hạt', 'Fruit, seed', { size: 20, weight: 800, fill: BLUE, enSize: 16 }) + '</g>';
    s += '<text x="265" y="88" text-anchor="middle" font-size="24" font-weight="800" fill="' + SLATE + '">→</text>';
    s += '<g class="obj-stage"><rect x="278" y="34" width="106" height="92" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(331, 76, 'Cây con', 'Seedling', { size: 20, weight: 800, fill: GREEN, enSize: 16 }) + '</g>';
    return card(s, 154);
  })();

  var figA1 = (function () {
    var s = '';
    s += '<g class="obj-pot"><rect x="22" y="42" width="166" height="114" rx="12" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>';
    s += '<rect x="22" y="70" width="166" height="86" rx="8" fill="#d6b38c"/>';
    s += '<circle cx="105" cy="82" r="6" fill="#15803d"/>';
    s += T(105, 118, 'Vùi nông', 'Shallow', { size: 22, weight: 800, fill: GREEN, enSize: 17 }) + '</g>';
    s += '<g class="obj-pot"><rect x="212" y="42" width="166" height="114" rx="12" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>';
    s += '<rect x="212" y="70" width="166" height="86" rx="8" fill="#a16207"/>';
    s += '<circle cx="295" cy="144" r="6" fill="#1e293b"/>';
    s += T(295, 98, 'Vùi quá sâu', 'Too deep', { size: 22, weight: 800, fill: '#fef3c7', enSize: 17 }) + '</g>';
    return card(s, 178);
  })();

  var figA2 = (function () {
    var s = '';
    s += '<g class="obj-potato">';
    s += '<ellipse cx="200" cy="108" rx="64" ry="36" fill="#84cc16" stroke="#3f6212" stroke-width="2.5"/>';
    s += '<path d="M178,76 Q172,56 184,48" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>';
    s += '<path d="M216,74 Q224,54 214,44" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>';
    s += '</g>';
    s += T(200, 176, 'Khoai tây vỏ xanh mọc mầm', 'Green sprouted potato', { size: 22, weight: 800, fill: RED, enSize: 18 });
    return card(s, 216);
  })();

  /* ---------- Summary 4-box map ---------- */
  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    var boxes = [
      { x: 10, y: 12, col: AMBER, bg: '#fef3c7', vi: '1. Từ hạt', en: '1. From seed', v2: 'vỏ, phôi, chất nuôi', e2: 'coat, embryo, food', ic: 'seed' },
      { x: 204, y: 12, col: BLUE, bg: '#e0f2fe', vi: '2. Nảy mầm', en: '2. Sprout', v2: 'nước, khí, độ ấm', e2: 'water, air, warmth', ic: 'water' },
      { x: 10, y: 214, col: GREEN, bg: '#dcfce7', vi: '3. Bộ phận khác', en: '3. Other parts', v2: 'thân, củ, lá', e2: 'stem, tuber, leaf', ic: 'tuber' },
      { x: 204, y: 214, col: RED, bg: '#fee2e2', vi: '4. An toàn', en: '4. Safety', v2: 'không nếm cây lạ', e2: 'never taste plants', ic: 'wash' }
    ];
    boxes.forEach(function (b) {
      s += '<rect class="sum-box" x="' + b.x + '" y="' + b.y + '" width="186" height="190" rx="14" fill="' + b.bg + '" stroke="' + b.col + '" stroke-width="2.5"/>';
      s += T(b.x + 93, b.y + 32, b.vi, b.en, { size: 22, weight: 800, fill: b.col, enSize: 18 }) + icon(b.ic, b.x + 93, b.y + 96);
      s += T(b.x + 93, b.y + 148, b.v2, b.e2, { size: 20, weight: 700, fill: INK, enSize: 17 });
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's5-new-plants',
    version: 1,
    minutes: 25,
    summary: q('Nhận biết cấu tạo hạt, điều kiện nảy mầm và các bộ phận như thân, củ, lá có thể mọc thành cây con mới cùng lưu ý an toàn khi trồng.',
      'Identify seed parts, germination needs, and how stems, tubers, and leaves grow new plants, plus planting safety.'),

    terms: [
      { vi: 'phôi', en: 'embryo', note: q('phần nhỏ bên trong hạt sẽ lớn lên thành cây con mới', 'the tiny part inside a seed that grows into a new seedling') },
      { vi: 'nảy mầm', en: 'germination', note: q('quá trình hạt hút nước, nứt vỏ và nhú rễ, chồi thành cây con', 'the process when a seed takes in water and sprouts a root and shoot') },
      { vi: 'chồi mắt', en: 'bud eye', note: q('điểm nhỏ trên thân hoặc củ nơi mầm cây con mọc ra', 'a small spot on a stem or tuber where a new shoot grows') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Khoa học 5: Sự sinh sản của thực vật từ hạt và bộ phận khác', 'Grade 5 Science: Growing new plants (Vietnamese)'),
        url: search('Khoa học lớp 5 cây con mọc lên từ hạt và một số bộ phận của cây mẹ') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Hạt nảy mầm và trồng cây từ thân, củ, lá (tiếng Anh)', 'Seed germination and growing plants from stems and tubers (English)'),
        url: search('seed germination and growing plants from stems tubers leaves kids science') }
    ],

    steps: {
      /* 1. HOOK */
      hook: {
        scenario: q('Bà mang ra một củ nghệ già có vài chấm nhỏ nhú lên trên vỏ để trồng vụ mới. Con tự hỏi chồi cây con sẽ mọc ra từ chỗ nào trên củ.',
          'Grandma brings out an old turmeric tuber with small buds on its skin to plant. You wonder where the new shoot grows on the tuber.'),
        figure: { svg: figHook, alt: q('Củ nghệ già có hai chấm xanh nhỏ là mắt chồi mọc trên vỏ củ.', 'Old turmeric tuber showing two small green bud eyes on its skin.') },
        prompt: q('Cây nghệ con mọc lên từ vị trí nào của củ nghệ?', 'Where does the young turmeric plant grow on the tuber?'),
        options: [
          { text: q('Từ các mắt chồi trên củ', 'From the bud eyes on the tuber') },
          { text: q('Từ bất kì lát ruột nào cắt ra', 'From any sliced piece of flesh') },
          { text: q('Từ lớp đất bám quanh củ nghệ', 'From the soil sticking to the tuber') }
        ],
        answer: 0,
        reveal: q('Trên củ nghệ, củ khoai tây hay củ gừng đều có các mắt chồi. Cây con mọc ra từ chính những mắt chồi đó, không phải từ lát ruột không có mắt.',
          'Turmeric, potato, and ginger tubers have bud eyes. New shoots grow from those eyes, not from a slice without eyes.')
      },

      /* 2. EXPLORE */
      explore: {
        intro: q('**Vườn ươm 8 cây:** chọn bộ phận trồng phù hợp cho từng cây rồi bấm **Chờ vài tuần**; sau đó vào **Đoán trước** xem 3 đĩa đậu nảy mầm.',
          '**8-plant nursery:** pick the right planting part for each plant and press **Wait a few weeks**, then open **Predict** for 3 bean dishes.'),
        widget: 's5-new-plants/garden',
        tasks: [
          { id: 't-seed', auto: true, text: q('Trồng thành công ít nhất **hai cây** mọc từ hạt.', 'Successfully grow at least **two plants** from seed.') },
          { id: 't-other', auto: true, text: q('Trồng thành công ít nhất **hai cây** mọc từ thân, củ hoặc lá.', 'Successfully grow at least **two plants** from stem, tuber, or leaf.') },
          { id: 't-predict', auto: true, text: q('Vào mục **Đoán trước**, chọn đĩa dự đoán rồi xem hết cả 4 ngày.', 'Open **Predict**, pick a dish guess, and step through all 4 days.') }
        ]
      },

      /* 3. WHY */
      why: {
        blocks: [
          { type: 'chain', title: q('Cây con mọc từ hạt hay từ bộ phận khác', 'New plants grow from seeds or other parts'), items: [
            { svg: picChain1, alt: q('Hạt đậu đỏ tách đôi gồm vỏ hạt, phôi màu xanh và chất dinh dưỡng dự trữ.', 'Split red bean showing seed coat, green embryo, and stored food.'),
              text: q('Hạt gồm vỏ, phôi và chất dinh dưỡng; phôi lớn thành cây con.', 'A seed has coat, embryo, and food; the embryo becomes the seedling.') },
            { svg: picChain2, alt: q('Ba ô điều kiện nảy mầm: Nước, Không khí, Độ ấm.', 'Three germination needs: Water, Air, and Warmth.'),
              text: q('Hạt nảy mầm cần đủ nước, không khí và độ ấm thích hợp.', 'Seeds need enough water, air, and suitable warmth to sprout.') },
            { svg: picChain3, alt: q('Ba bộ phận khác mọc cây con: Thân, Củ, Lá.', 'Three other parts growing new plants: Stem, Tuber, and Leaf.'),
              text: q('Nhiều cây mọc từ thân, thân củ, rễ củ hoặc từ mép lá.', 'Many plants grow from stems, stem tubers, root tubers, or leaf edges.') },
            { svg: picChain4, alt: q('Từ một đoạn thân mía mọc lên một hàng mía giống nhau.', 'One piece of sugarcane stem grows into a row of matching canes.'),
              text: q('Người trồng chọn cách nhanh, dễ và giữ được giống tốt.', 'Farmers choose methods that are fast, easy, and keep good traits.') }
          ] },

          { type: 'callout', kind: 'myth', text: q('**“Hạt ngập kín nước sẽ mau nảy mầm.”** Sai rồi! Ngập nước làm hạt thiếu không khí nên dễ thối. Còn hạt khô chỉ đang ngủ, chưa chết.',
            '**“Submerged seeds sprout faster.”** Wrong! Deep water blocks air so seeds rot. Dry seeds are resting, not dead.') },

          { type: 'text', text: q('Không nếm hạt lạ, lá lạ hay mầm khoai tây; nhờ người lớn cắt củ, mía và rửa tay sạch.',
            'Never taste unknown seeds, leaves, or potato sprouts; let adults cut tubers and wash hands.') },

          { type: 'text', text: q('Hạt giống mua ở cửa hàng có thể tẩm thuốc, hãy nhờ người lớn cầm giúp.',
            'Store-bought seeds may be treated with chemicals, so ask an adult to handle them.') },

          { type: 'check', question: { id: 's5np-c1', type: 'mcq',
            prompt: q('Mọt ăn mất phần nhỏ mà mũi tên chỉ trong hạt lạc, các phần khác còn nguyên. Gieo hạt này thì sao?', 'A weevil ate the tiny part the arrow points to; the rest of the peanut is whole. What happens if it is planted?'),
            figure: { svg: figC1, alt: q('Hạt lạc nhìn bên trong, mũi tên chỉ phần nhỏ màu xanh, ghi chú: mọt ăn mất.', 'Inside a peanut seed, an arrow points to the small green part, labelled: eaten by a weevil.') },
            options: [
              { text: q('Cây con vẫn mọc, nhưng nhỏ hơn', 'A seedling still grows, only smaller'), feedback: q('Phần bị mất tên là gì? Con xem lại phần ấy lớn lên thành thứ gì.', 'What is the missing part called? Recall what it grows into.') },
              { text: q('Không mọc thành cây con được', 'No seedling can grow from it'), correct: true, feedback: q('Đúng rồi. Phần bị ăn là phôi. Không còn phôi thì không có gì lớn lên thành cây con.', 'Right. The part eaten is the embryo. Without it, there is nothing to grow into a seedling.') },
              { text: q('Mọc như thường, vì còn chất dự trữ', 'It grows as usual, as the food is there'), feedback: q('Chất dự trữ để nuôi phần nào của hạt? Phần ấy còn không?', 'Which part of the seed does the stored food feed? Is that part still there?') }
            ],
            explain: q('Phôi là phần lớn lên thành cây con. Vỏ chỉ che chở, chất dự trữ chỉ nuôi phôi, nên mất phôi thì hạt không mọc được.', 'The embryo is the part that becomes a seedling. The coat only protects and the stored food only feeds it, so without an embryo nothing grows.') } },

          { type: 'check', question: { id: 's5np-c2', type: 'mcq',
            prompt: q('Hai đĩa đậu ẩm: đĩa 1 để ở 4 °C, đĩa 2 để ở 26 °C. Đĩa nào nảy mầm tốt?',
              'Two damp bean dishes: Dish 1 is kept at 4 °C, Dish 2 at 26 °C. Which sprouts well?'),
            figure: { svg: figC2, alt: q('So sánh hai đĩa hạt bông ẩm: Đĩa 1 ở 4 °C, Đĩa 2 ở 26 °C.', 'Comparing two damp dishes: Dish 1 at 4 °C, Dish 2 at 26 °C.') },
            options: [
              { text: q('Đĩa 1 vì tủ lạnh giữ ẩm lâu', 'Dish 1 as fridges stay damp'), feedback: { vi: 'Ngoài nước và không khí, hạt nảy mầm còn cần thêm điều kiện thứ ba nào nữa?', en: 'Besides water and air, what third condition do seeds need to sprout?' } },
              { text: q('Cả hai đĩa nảy mầm nhanh như nhau', 'Both dishes sprout just as fast'), feedback: { vi: 'Hai đĩa ẩm như nhau. Con xem giữa chúng còn khác nhau ở điều gì.', en: 'Both dishes are equally damp. Look for the other difference between them.' } },
              { text: q('Đĩa 2 vì có đủ độ ấm thích hợp', 'Dish 2 because it has enough warmth'), correct: true, feedback: { vi: 'Chính xác. Hạt cần đủ nước, không khí và độ ấm; ở 4 °C thì quá lạnh.', en: 'Exactly. Seeds need water, air and warmth; 4 °C is too cold.' } }
            ],
            explain: q('Cả hai đĩa đều có nước và không khí, nhưng chỉ đĩa 2 ở 26 °C có đủ độ ấm để hạt đậu nảy mầm.',
              'Both dishes have water and air, yet only Dish 2 at 26 °C has the warmth needed to sprout.') } }
        ]
      },

      /* 4. SUMMARY */
      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô: 1. Từ hạt gồm vỏ, phôi, dinh dưỡng; 2. Nảy mầm cần nước, khí, ấm; 3. Mọc từ thân, củ, lá; 4. An toàn: không nếm hạt, lá lạ.',
            '4-box summary: 1. Seed has coat, embryo, food; 2. Sprouting needs water, air, warmth; 3. Stems, tubers, leaves; 4. Safety: never taste unknown seeds or leaves.'),
          caption: q('Bốn điều cần nhớ về cách cây con mọc lên và an toàn khi trồng.', 'Four key ideas on how new plants grow and planting safety.') },
        keyPoints: [
          { svg: picChain1, alt: q('Cấu tạo hạt gồm vỏ, phôi và chất dinh dưỡng.', 'Seed structure: coat, embryo, stored food.'),
            text: q('Hạt có vỏ, phôi và chất dinh dưỡng.', 'Seeds have coat, embryo, and food.') },
          { svg: picChain2, alt: q('Ba điều kiện nảy mầm: nước, không khí, độ ấm.', 'Three sprouting needs: water, air, warmth.'),
            text: q('Nảy mầm cần nước, không khí, độ ấm.', 'Sprouting needs water, air, and warmth.') },
          { svg: picChain3, alt: q('Cây con mọc từ thân, củ hoặc lá.', 'New plants grow from stems, tubers, or leaves.'),
            text: q('Nhiều cây mọc từ thân, củ, lá.', 'Many plants grow from stems, tubers, leaves.') },
          { svg: picSafe, alt: q('Củ khoai tây vỏ xanh mọc mầm bị gạch chéo; bên cạnh là bàn tay đang rửa.', 'A green sprouting potato crossed out, next to a hand being washed.'),
            text: q('Không nếm hạt lạ hay mầm khoai tây.', 'Never taste unknown seeds or potato sprouts.') }
        ],
        links: [
          { lesson: 's5-flowers', note: q('Hoa thụ phấn và thụ tinh tạo thành quả và hạt; từ hạt đó lại mọc lên cây con mới.', 'Pollination and fertilisation in flowers form fruits and seeds that grow into new plants.') }
        ]
      },

      /* 5. PRACTICE (4 MCQ questions) */
      practice: {
        questions: [
          { id: 's5np-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Bảng dưới đây ghép mỗi cây với bộ phận người ta thường dùng để trồng cây con mới. Dòng nào bị xếp nhầm?',
              'The table below pairs each plant with the part commonly planted to grow a new plant. Which row is wrong?'),
            figure: { svg: figP1, alt: q('Bảng bốn dòng: Lúa nối Hạt; Sắn nối Lá; Nghệ nối Củ; Sen đá nối Lá.', 'Four-row table: Rice to Seed; Cassava to Leaf; Turmeric to Tuber; Succulent to Leaf.') },
            options: [
              { text: q('Dòng Lúa → Hạt', 'Row Rice → Seed'), feedback: { vi: 'Cây lúa ngoài đồng được gieo từ hạt thóc. Con kiểm tra lại các dòng còn lại.', en: 'Rice in fields is grown from grain seeds. Check the other rows.' } },
              { text: q('Dòng Sắn → Lá', 'Row Cassava → Leaf'), correct: true, feedback: { vi: 'Đúng rồi. Cây sắn trồng bằng đoạn thân có mắt, không mọc cây con từ lá.', en: 'Right. Cassava is planted from stem cuttings with nodes, not from leaves.' } },
              { text: q('Dòng Sen đá → Lá', 'Row Succulent → Leaf'), feedback: { vi: 'Lá sen đá đặt trên đất ẩm có thể ra rễ và chồi con. Con xem các dòng còn lại.', en: 'A succulent leaf on damp soil can grow roots and a bud. Check the other rows.' } }
            ],
            explain: q('Cây sắn mọc cây con từ đoạn thân cắm xuống đất, không phải từ lá. Ba dòng còn lại đều đúng.',
              'Cassava grows from planted stem pieces, not from leaves. The other three rows are right.') },

          { id: 's5np-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Đặt hạt hướng dương trên bông ẩm, thoáng khí bên trong một hộp tối nhưng đủ ấm. Điều gì sẽ xảy ra?',
              'Sunflower seeds sit on damp, airy cotton inside a dark yet warm box. What will happen?'),
            figure: { svg: figP2, alt: q('Ba hạt hướng dương nằm trên bông ẩm trong chiếc hộp tối và thoáng khí.', 'Three sunflower seeds on damp cotton inside a dark, airy box.') },
            options: [
              { text: q('Hạt không nảy mầm vì thiếu ánh sáng', 'Seeds will not sprout without light'), feedback: { vi: 'Con nhớ lại 3 điều kiện để hạt nảy mầm; đa số hạt có cần ánh sáng ngay khi mới nảy mầm không?', en: 'Recall the 3 sprouting needs; do most seeds need light just to start sprouting?' } },
              { text: q('Hạt vẫn nảy mầm, nhưng cây con cần sáng', 'Seeds sprout, then seedlings need light'), correct: true, feedback: { vi: 'Chính xác. Hạt dùng chất dinh dưỡng dự trữ để nảy mầm trong tối, nhưng cây con cần ánh sáng để lớn tiếp.', en: 'Exactly. Seeds use stored food to sprout in the dark, yet seedlings need light to keep growing.' } },
              { text: q('Hạt mọc thành cây cao khỏe trong tối', 'Seeds grow tall and healthy in darkness'), feedback: { vi: 'Khi hết chất dự trữ trong hạt, cây con cần ánh sáng để tự tạo thức ăn nuôi thân lá.', en: 'Once stored food runs out, seedlings need light to make their own food.' } }
            ],
            explain: q('Phần lớn hạt chưa cần ánh sáng để nảy mầm, chỉ cần đủ nước, không khí và độ ấm. Khi đã thành cây con mới cần ánh sáng.',
              'Most seeds need water, air, and warmth rather than light to sprout, but young seedlings need light to grow on.') },

          { id: 's5np-p3', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao người trồng mía thường đặt đoạn thân có mắt xuống đất chứ không gieo hạt?', 'Why do sugarcane growers usually plant pieces of stem with nodes instead of sowing seeds?'),
            figure: { svg: figP3, alt: q('Đoạn thân mía màu xanh có hai mắt chồi rõ ràng.', 'Green sugarcane stem piece showing two clear nodes.') },
            options: [
              { text: q('Vì cây mía không bao giờ ra hoa và có hạt', 'Because sugarcane never flowers or has seeds'), feedback: q('Mía để lâu vẫn trổ bông. Con nghĩ xem đoạn thân có gì lợi hơn hạt.', 'Old sugarcane does flower. Think what a piece of stem does better than a seed.') },
              { text: q('Vì mọc nhanh và mía con ngọt như cây mẹ', 'It grows fast and is as sweet as the parent'), correct: true, feedback: q('Đúng rồi. Mắt trên thân mọc chồi nhanh, và cây mới giữ được giống tốt.', 'Right. The nodes shoot quickly, and the new plants keep the good traits.') },
              { text: q('Vì đoạn thân có sẵn nước nên khỏi phải tưới', 'Stem pieces hold water, so no watering needed'), feedback: q('Nước trong đoạn thân dùng được bao lâu khi rễ chưa mọc?', 'How long will the water in the stem last before roots grow?') }
            ],
            explain: q('Trồng bằng đoạn thân thì cây mọc nhanh, dễ làm và giữ được giống mía ngọt. Mía cũng có hạt, nhưng gieo hạt chậm và khó hơn nhiều.', 'Planting stem pieces is quick and easy, and keeps the sweet variety. Sugarcane does have seeds, but growing it from them is much slower and harder.') },

          { id: 's5np-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Sinh sản của thực vật có hoa: để có hạt mướp đem gieo, điều gì phải xảy ra trước ở hoa mướp?', 'Connecting to the lesson on flowering plants: what must happen in luffa flowers before there are seeds to sow?'),
            figure: { svg: figP4, alt: q('Sơ đồ mũi tên: Hoa mướp đến Quả và hạt, rồi đến Cây con.', 'Arrow chart from luffa flower to fruit and seed, then to seedling.') },
            options: [
              { text: q('Hoa đực rụng rồi tự biến thành quả có hạt', 'Male flowers drop and turn into fruit with seeds'), feedback: q('Con nhớ lại: quả mọc ra từ phần nào của hoa?', 'Recall: which part of a flower becomes the fruit?') },
              { text: q('Quả lớn lên trước, sau đó hoa mới thụ phấn', 'The fruit grows first, then the flower is pollinated'), feedback: q('Con nhìn chiều mũi tên trong hình: hoa hay quả có trước?', 'Look at the arrows in the picture: which comes first, the flower or the fruit?') },
              { text: q('Hoa được thụ phấn, rồi thụ tinh', 'Flowers are pollinated, then fertilised'), correct: true, feedback: q('Đúng rồi. Sau khi thụ tinh, bầu nhuỵ lớn thành quả, bên trong có hạt mang phôi.', 'Right. After fertilisation, the ovary grows into a fruit, and the seeds inside hold embryos.') }
            ],
            explain: q('Phấn hoa phải tới nhuỵ, rồi mới thụ tinh. Sau đó hoa kết thành quả có hạt; gieo hạt lại mọc cây con mới.', 'Pollen must reach the pistil, and then fertilisation happens. The flower then forms a fruit with seeds, and each seed can grow into a new plant.') }
        ]
      },

      /* 6. APPLY (2 real-world MCQ questions) */
      apply: {
        intro: q('Biết hạt cần gì để nảy mầm và bộ phận nào có chất độc giúp con gieo trồng thành công và an toàn ở nhà.',
          'Knowing what seeds need and which plant parts are toxic helps you garden safely at home.'),
        questions: [
          { id: 's5np-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Khi gieo hạt cải nhỏ xíu vào khay đất ở nhà, con nên đặt hạt thế nào để dễ nảy mầm?', 'You sow tiny mustard-green seeds in a tray of soil at home. How should you place them so they sprout well?'),
            figure: { svg: figA1, alt: q('Hai khay đất: một khay hạt nằm nông gần mặt đất, một khay hạt nằm sâu dưới đáy.', 'Two trays of soil: in one the seed is just under the surface, in the other it is deep at the bottom.') },
            options: [
              { text: q('Phủ một lớp đất mỏng, tơi và ẩm lên hạt', 'Cover them with thin, loose, damp soil'), correct: true, feedback: q('Đúng rồi. Lớp đất mỏng giữ ẩm, thoáng khí, và mầm nhỏ dễ vươn lên.', 'Right. A thin layer keeps them damp and airy, and the tiny shoots can get up easily.') },
              { text: q('Vùi sâu tận đáy khay rồi nén đất thật chặt', 'Push them to the bottom and press the soil hard'), feedback: q('Hạt cải nhỏ, chất dự trữ có nhiều không? Mầm có đủ sức chui lên không?', 'Does a tiny seed hold much stored food? Could its shoot push all the way up?') },
              { text: q('Rắc lên mặt đất khô rồi để ra ngoài nắng gắt', 'Scatter them on dry soil out in the hot sun'), feedback: q('Hạt cần ba thứ để nảy mầm. Ở mặt đất khô thì thiếu thứ nào?', 'A seed needs three things to sprout. Which one is missing on dry soil?') }
            ],
            explain: q('Hạt nhỏ có ít chất dự trữ nên mầm không chui lên từ chỗ sâu được. Lớp đất mỏng, tơi, ẩm cho hạt đủ nước và không khí.', 'Tiny seeds hold little stored food, so their shoots cannot climb up from deep down. A thin, loose, damp layer gives them water and air.') },

          { id: 's5np-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Trong rổ bếp có củ khoai tây đã chuyển vỏ xanh và mọc nhiều mầm dài. Việc nào an toàn nhất?',
              'A potato in the kitchen basket has turned green and grown long sprouts. What is the safest action?'),
            figure: { svg: figA2, alt: q('Củ khoai tây vỏ chuyển màu xanh và mọc hai mầm dài trên vỏ.', 'Potato with green skin and two long sprouts growing from it.') },
            options: [
              { text: q('Rửa sạch rồi luộc nguyên củ để ăn', 'Wash it well and boil whole to eat'), feedback: { vi: 'Khoai tây vỏ xanh và mọc mầm chứa chất độc solanin, luộc chín vẫn gây ngộ độc.', en: 'Green sprouted potatoes contain toxic solanine that stays dangerous even after boiling.' } },
              { text: q('Nếm thử đầu mầm xem có bị đắng không', 'Taste a sprout tip to check bitterness'), feedback: { vi: 'Tuyệt đối không nếm mầm hay lá lạ; mầm khoai tây tập trung lượng chất độc cao nhất.', en: 'Never taste sprouts or unknown parts; potato sprouts hold the highest toxin level.' } },
              { text: q('Không ăn, báo người lớn bỏ đi an toàn', 'Do not eat; tell an adult to discard'), correct: true, feedback: { vi: 'Rất an toàn. Khoai tây mọc mầm, vỏ xanh chứa chất độc solanin nên không được ăn; hãy báo người lớn xử lí.', en: 'Very safe. Green sprouted potatoes contain toxic solanine and must not be eaten; tell an adult.' } }
            ],
            explain: q('Khoai tây vỏ xanh và mọc mầm chứa chất độc solanin gây ngộ độc, luộc chín cũng không hết. Không ăn và báo người lớn xử lí.',
              'Green, sprouting potatoes contain solanine, a poison that boiling does not remove. Never eat them; tell an adult.') }
        ],
        mission: q('**Thử ở nhà (có người lớn cùng làm):** đặt 5 hạt đậu xanh trên giấy ăn ẩm trong đĩa thoáng khí, quan sát 4 ngày và nhớ rửa tay sạch sau khi làm.',
          '**Try at home (with an adult):** place 5 mung beans on damp kitchen paper in an airy dish, observe for 4 days, and wash your hands afterwards.')
      },

      /* 7. REVIEW (5 cards) */
      review: {
        cards: [
          { id: 'r-seed', front: q('Một hạt thường gồm những bộ phận chính nào?', 'What are the main parts of a seed?'),
            back: q('Gồm vỏ hạt, phôi và chất dinh dưỡng dự trữ; phôi lớn thành cây con.', 'Seed coat, embryo, and stored food; the embryo grows into the seedling.') },
          { id: 'r-cond', front: q('Hạt cần ba điều kiện nào để nảy mầm?', 'Which three conditions do seeds need to germinate?'),
            back: q('Cần đủ nước, không khí và độ ấm thích hợp.', 'Enough water, air, and suitable warmth.') },
          { id: 'r-light', front: q('Hạt nảy mầm có nhất thiết cần ánh sáng không? Còn cây con thì sao?', 'Do seeds need light to sprout? What about seedlings?'),
            back: q('Phần lớn hạt chưa cần ánh sáng để nảy mầm, nhưng cây con cần ánh sáng để lớn tiếp.', 'Most seeds do not need light to sprout, but seedlings need light to grow on.') },
          { id: 'r-parts', front: q('Ngoài hạt, cây con có thể mọc từ những bộ phận nào của cây mẹ?', 'Besides seeds, which parent-plant parts can grow new plants?'),
            back: q('Từ thân (mía, sắn, rau muống), thân củ (khoai tây, gừng), rễ củ (khoai lang) và lá (lá bỏng).', 'Stems (sugarcane, cassava, water spinach), stem tubers (potato, ginger), root tubers (sweet potato), and leaves (life plant).') },
          { id: 'r-safe', front: q('Vì sao không được ăn khoai tây vỏ xanh, mọc mầm?', 'Why must we never eat green or sprouted potatoes?'),
            back: q('Vì mầm và vỏ xanh khoai tây chứa chất độc solanin gây ngộ độc.', 'Because green skin and sprouts contain toxic solanine that causes poisoning.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
