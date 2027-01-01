/* b7-leaf-water - Cây thoát bao nhiêu nước qua lá? (KHTN 7 Vận chuyển nước ở thực vật x Toán 7 Tỉ lệ thức).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All mL measurements are assumed illustrative classroom numbers (giả sử); proportionality holds only under identical conditions.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var size = Math.max(18, opts.size || 18);
    var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var a = ' x="' + x + '" text-anchor="' + (opts.anchor || 'middle') + '"' + (opts.fill ? ' fill="' + opts.fill + '"' : '') + (opts.weight ? ' font-weight="' + opts.weight + '"' : '');
    var two = !!en && en !== vi, enSize = Math.max(18, Math.round(size * 0.8));
    var lines = function (s, px) { return Array.isArray(s) ? s.map(function (line, i) { return '<tspan x="' + x + '"' + (i ? ' dy="' + Math.round(px * 1.15) + '"' : '') + '>' + esc(line) + '</tspan>'; }).join('') : esc(s); };
    var below = Array.isArray(vi) ? (vi.length - 1) * Math.round(size * 1.15) : 0;
    var out = '<g class="bi-svg"><text' + (two ? ' class="vi"' : '') + a + ' y="' + y + '" font-size="' + size + '">' + lines(vi, size) + '</text>';
    if (two) out += '<text class="en"' + a + ' y="' + (y + below + Math.round(enSize * 1.18)) + '" font-size="' + enSize + '">' + lines(en, enSize) + '</text>';
    return out + '</g>';
  }
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Two bagged branches (10 leaves sunny = 5 mL vs 20 leaves shade = 4 mL, assumed) */
  var figHook = card(
    '<rect x="12" y="10" width="182" height="224" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(103, 38, 'Cành A (nắng)', 'Branch A (sun)', 18, ORANGE) +
    B(103, 102, '10 lá xanh', '10 leaves', 18, GREEN) +
    F(103, 162, '5 mL', BLUE, 22) +
    B(103, 200, '0,5 mL / lá', '0.5 mL / leaf', 18, MUTED) +
    '<rect x="206" y="10" width="182" height="224" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(297, 38, 'Cành B (râm)', 'Branch B (shade)', 18, BLUE) +
    B(297, 102, '20 lá xanh', '20 leaves', 18, GREEN) +
    F(297, 162, '4 mL', BLUE, 22) +
    B(297, 200, '0,2 mL / lá', '0.2 mL / leaf', 18, MUTED), 246);

  /* Why chain 1: Water transport & transpiration through leaf stomata */
  var picLeaf = card(
    '<rect x="12" y="10" width="376" height="104" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 36, 'Rễ hút → Mạch gỗ → Khí khổng lá', 'Roots → Xylem → Leaf stomata', 18, GREEN) +
    B(200, 86, 'Thoát hơi nước giúp kéo nước lên', 'Transpiration pulls water up', 18, INK) +
    '<rect x="12" y="124" width="376" height="104" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 150, 'Nắng, gió mạnh: thoát nước nhanh', 'Sun & wind: faster water loss', 18, ORANGE) +
    B(200, 200, 'Râm mát, ẩm cao: thoát nước chậm', 'Shade & humidity: slower loss', 18, BLUE), 242);

  /* Why chain 2: Proportions under identical conditions + model limit */
  var picProp = card(
    '<rect x="12" y="10" width="376" height="104" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 36, 'Cùng điều kiện nắng (giả định):', 'Same sunny setup (assumed):', 18, PURPLE) +
    F(200, 92, '5 / 10 = x / 18  ⇒  x = 9 mL', PURPLE, 18) +
    '<rect x="12" y="124" width="376" height="104" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 150, 'Giới hạn tỉ lệ thức:', 'Proportion limit:', 18, RED) +
    B(200, 200, 'Khác nắng, gió thì tỉ số sẽ đổi!', 'Different sun/wind changes ratio!', 18, INK), 242);

  /* Connect figure: Sunny branch table (10 -> 5 mL, 20 -> 10 mL, 30 -> 15 mL, assumed) */
  var picTable = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(140, 12, 140, 234, '#cbd5e1', 1.8) + seg(266, 12, 266, 234, '#cbd5e1', 1.8) +
    B(76, 36, 'Số lá', 'Leaves', 18, GREEN) + B(203, 36, 'Nước (mL)', 'Water (mL)', 18, BLUE) + B(327, 36, 'Tỉ số', 'Ratio', 18, PURPLE) +
    F(76, 104, '10', INK, 20) + F(203, 104, '5', BLUE, 20) + F(327, 104, '0,5', PURPLE, 20) +
    F(76, 158, '20', INK, 20) + F(203, 158, '10', BLUE, 20) + F(327, 158, '0,5', PURPLE, 20) +
    F(76, 212, '30', INK, 20) + F(203, 212, '15', BLUE, 20) + F(327, 212, '0,5', PURPLE, 20), 248);

  /* Apply figure: Bougainvillea sunny trial (assumed: 15 -> 9 mL, 25 -> 15 mL, ratio 0.6) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.purple + '"/>' +
    B(200, 36, 'Thí nghiệm ngoài nắng (giả sử)', 'Sunny leaf trial (assumed)', 18, PURPLE) +
    seg(12, 70, 388, 70, PURPLE, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(220, 70, 220, 234, '#cbd5e1', 1.8) +
    B(116, 92, 'Cành 1: 15 lá', 'Branch 1: 15 leaves', 18, GREEN) + F(304, 105, '9 mL', BLUE, 19) +
    B(116, 146, 'Cành 2: 25 lá', 'Branch 2: 25 leaves', 18, GREEN) + F(304, 159, '15 mL', BLUE, 19) +
    B(116, 200, 'Cành 3 (râm): 35 lá', 'Br. 3 (shade): 35', 18, BLUE) + F(304, 213, '7 mL', ORANGE, 19), 248);

  /* Summary concept map (400 x 650) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 650" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="650" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="188" height="218" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="2.5"/>'; }
    s += '<rect x="10" y="10" width="380" height="72" rx="16" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
      T(200, 38, 'THOÁT HƠI NƯỚC & TỈ LỆ THỨC', 'TRANSPIRATION & PROPORTION', { size: 18, weight: 800, fill: '#14532d' });
    s += cell(8, 94, GREEN) + B(102, 126, 'Đường đi nước', 'Water path', 18, GREEN) +
      B(102, 186, 'Rễ → Thân → Lá', 'Root→Stem→Leaf', 18, INK) +
      B(102, 248, 'Qua khí khổng', 'Via stomata', 18, GREEN);
    s += cell(204, 94, BLUE) + B(298, 126, 'Vai trò lá', 'Leaf role', 18, BLUE) +
      B(298, 186, 'Tạo lực hút', 'Pulls water up', 18, INK) +
      B(298, 248, 'Làm mát lá', 'Cools leaves', 18, BLUE);
    s += cell(8, 324, PURPLE) + B(102, 356, 'Lập tỉ lệ thức', 'Proportion', 18, PURPLE) +
      F(102, 422, 'a/b = c/d', PURPLE, 20) +
      B(102, 474, 'a·d = b·c', 'Cross-multiply', 18, INK);
    s += cell(204, 324, ORANGE) + B(298, 356, 'Môi trường', 'Environment', 18, ORANGE) +
      B(298, 416, 'Nắng, gió: tăng', 'Sun/wind: up', 18, RED) +
      B(298, 478, 'Râm, ẩm: giảm', 'Shade, damp: down', 18, BLUE);
    s += '<rect x="10" y="556" width="380" height="80" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>' +
      cross(22, 588) + B(216, 586, 'Khác nắng/râm: không tỉ lệ!', 'Sun vs shade breaks ratio!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 7: keyPoint <= 10 words) */
  var kpLeaf = card(B(200, 62, 'Nước thoát chủ yếu qua khí khổng lá', 'Water exits mainly via leaf stomata', 18, GREEN) +
    B(200, 134, 'Không phải thoát ra ở rễ cây', 'Not released out of the roots', 18, INK), 210);
  var kpRole = card(B(200, 44, ['Thoát hơi nước kéo nước', 'và làm mát lá'], ['Transpiration pulls water', 'and cools leaves'], 18, BLUE) +
    B(200, 148, 'Cây rất cần quá trình này để sống', 'Plants rely on it to survive', 18, INK), 220);
  var kpProp = card(F(200, 68, 'a / b = c / d  ⇒  a · d = b · c', PURPLE, 19) +
    B(200, 134, 'Dùng khi cùng điều kiện nắng, gió', 'Valid only under identical conditions', 18, INK), 210);
  var kpEnv = card(B(200, 62, 'Nắng, gió mạnh làm thoát nước nhanh', 'Sun and wind speed up water loss', 18, ORANGE) +
    B(200, 134, 'Đưa vào râm làm tỉ số giảm mạnh', 'Shade reduces the loss per leaf', 18, BLUE), 210);

  KL.registerLesson({
    id: 'b7-leaf-water',
    version: 2,
    minutes: 22,
    summary: {
      vi: 'Bọc túi ni lông quanh cành lá đo lượng nước đọng: lập tỉ lệ thức tính thế nào và khi nào tỉ lệ đó không còn đúng?',
      en: 'Bagging leafy branches to collect water: how do you use proportions to predict mL, and when does that ratio break down?'
    },

    terms: [
      { vi: 'thoát hơi nước', en: 'transpiration', note: { vi: 'quá trình hơi nước thoát ra ngoài chủ yếu qua khí khổng ở lá', en: 'loss of water vapour from plants mainly through leaf stomata' } },
      { vi: 'khí khổng', en: 'stomata', note: { vi: 'các lỗ nhỏ trên biểu bì lá giúp trao đổi khí và thoát hơi nước', en: 'tiny pores on leaf surfaces for gas exchange and water vapour release' } },
      { vi: 'tỉ lệ thức', en: 'proportion', note: { vi: 'đẳng thức của hai tỉ số a/b = c/d, có tính chất tích chéo a·d = b·c', en: 'equation of two equal ratios a/b = c/d with cross-product a·d = b·c' } },
      { vi: 'mạch gỗ', en: 'xylem', note: { vi: 'ống dẫn vận chuyển nước và muối khoáng từ rễ lên thân và lá', en: 'vessels carrying water and minerals from roots up to leaves' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Thí nghiệm lá thoát hơi nước (KHTN 7)', en: 'Leaf transpiration experiment (Science 7)' },
        url: 'https://www.youtube.com/watch?v=CUlPj5b7E4Q' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Thực hành bọc túi ni lông chứng minh thoát nước', en: 'Bagging leaves to show transpiration (OLM)' },
        url: 'https://www.youtube.com/watch?v=1gPBZwP52SI' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Quan sát giọt nước đọng quanh cành lá', en: 'Observing water droplets on bagged leaves' },
        url: 'https://www.youtube.com/watch?v=v_evJz6haDQ' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thoát hơi nước qua khí khổng ở lá (tiếng Anh)', en: 'Transpiration in plants stomata bag experiment' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('transpiration in plants plastic bag leaf experiment') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Giải tỉ lệ thức Toán 7 (tiếng Anh)', en: 'Solving proportions cross multiplication grade 7' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('solving proportions cross multiplication word problems grade 7') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Thí nghiệm bọc túi ni lông trong 2 giờ (số giả sử): Cành A có 10 lá đặt ngoài nắng đọng 5 mL nước. Cành B có 20 lá (gấp đôi số lá) nhưng đặt trong bóng râm chỉ đọng 4 mL.',
          en: 'Assumed 2-hour bag trial: Branch A (10 leaves, sunny) collects 5 mL. Branch B (20 leaves, twice as many, in shade) collects only 4 mL.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Cành A (10 lá, ngoài nắng) đọng 5 mL (0,5 mL/lá); Cành B (20 lá, trong râm) đọng 4 mL (0,2 mL/lá).', en: 'Branch A (10 leaves, sun) 5 mL (0.5/leaf); Branch B (20 leaves, shade) 4 mL (0.2/leaf).' }
        },
        prompt: { vi: 'Có bạn nói "cành gấp đôi số lá thì lúc nào cũng thoát gấp đôi lượng nước". Thí nghiệm trên chứng tỏ điều gì?', en: 'A friend says "double the leaves always loses double the water." What does the trial above prove?' },
        options: [
          { text: { vi: 'Sai, nắng hay râm làm đổi tỉ lệ', en: 'False, sun vs shade changes the ratio' } },
          { text: { vi: 'Đúng, cành B chắc chắn đo sai', en: 'True, Branch B must be mismeasured' } },
          { text: { vi: 'Lá không thoát nước mà rễ mới thoát', en: 'Roots lose the water, not leaves' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Sai!** Coi lượng nước tỉ lệ với số lá chỉ là **giả định gần đúng trong cùng điều kiện** (cùng nắng, gió, độ ẩm). Khi đưa vào bóng râm, khí khổng mở nhỏ hơn nên tốc độ thoát hơi nước giảm mạnh (`0,2` thay vì `0,5 mL/lá`).',
          en: '**False!** Proportionality to leaf count only holds **approximately under identical conditions**. In shade, transpiration drops sharply (`0.2` vs `0.5 mL/leaf`).'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn số lá và đổi điều kiện Nắng / Râm (số liệu giả sử cố định) để xem lượng nước đọng trong túi và lập tỉ lệ thức.',
          en: 'Choose leaf count and toggle Sun / Shade (fixed assumed mL) to watch bag condensation and solve proportions.'
        },
        widget: 'b7-leaf-water/leaf-bag',
        tasks: [
          { id: 'try-sunny', auto: true, text: { vi: 'Chọn 20 hoặc 30 lá ở chế độ Ngoài nắng để xem tỉ số 0,5 mL/lá.', en: 'Pick 20 or 30 leaves in Sun mode to see 0.5 mL/leaf.' } },
          { id: 'try-shade', auto: true, text: { vi: 'Chuyển sang Bóng râm để thấy lượng nước giảm mạnh dù số lá không đổi.', en: 'Switch to Shade to see water drop with the same leaf count.' } },
          { id: 'check-prop', auto: true, text: { vi: 'Giải tỉ lệ thức 5/10 = x/24 tìm nước thoát của 24 lá ngoài nắng.', en: 'Solve 5/10 = x/24 for 24 sunny leaves.' } },
          { id: 'check-limit', auto: true, text: { vi: 'Chọn đúng lí do vì sao cành râm 20 lá thoát ít hơn cành nắng 10 lá.', en: 'Pick why 20 shaded leaves lose less than 10 sunny leaves.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Cây thoát hơi nước qua **khí khổng ở lá**; trong cùng điều kiện, ta dùng **tỉ lệ thức** để ước lượng lượng nước.',
            en: 'Plants lose water via **leaf stomata**; under identical conditions, **proportions** estimate water loss.'
          } },
          { type: 'chain', title: { vi: 'Thoát hơi nước ở lá và tỉ lệ thức', en: 'Leaf transpiration & proportions' }, items: [
            { svg: picLeaf, alt: { vi: 'Nước đi từ rễ qua mạch gỗ lên lá rồi thoát qua khí khổng; nắng gió tăng, râm ẩm giảm.', en: 'Water moves roots -> xylem -> leaf stomata; sun/wind speeds it up, shade slows it.' },
              text: { vi: 'Nước được rễ hút, lên theo mạch gỗ và thoát hơi qua **khí khổng ở lá**.', en: 'Roots absorb water, xylem lifts it, and **leaf stomata** release vapour.' } },
            { svg: picProp, alt: { vi: 'Cùng điều kiện nắng: 5/10 = x/18 suy ra x = 9 mL; khác nắng gió thì tỉ số đổi.', en: 'Same sun: 5/10 = x/18 gives 9 mL; changing sun or wind changes the ratio.' },
              text: { vi: 'Cùng điều kiện thì lập `a/b = c/d` (giả định gần đúng); **khác nắng/gió thì tỉ số đổi**.', en: 'Under matching conditions use `a/b = c/d`; **changing sun/wind breaks the ratio**.' } }
          ] },
          { type: 'check', question: { id: 'b7lw-c1', type: 'mcq',
            prompt: { vi: 'Phần lớn lượng nước mà cây hút vào từ đất thoát ra ngoài không khí qua bộ phận nào?', en: 'Through which plant part does most absorbed water escape into the air as vapour?' },
            options: [
              { text: { vi: 'Các lỗ khí khổng nhỏ ở lá cây', en: 'Tiny stomata pores on the leaves' }, correct: true, feedback: { vi: 'Chuẩn! Thoát hơi nước diễn ra chủ yếu qua các khí khổng ở lá.', en: 'Right! Transpiration occurs mainly through leaf stomata.' } },
              { text: { vi: 'Lông hút ở đầu rễ dưới đất', en: 'Root hairs underground in soil' }, feedback: { vi: 'Lông hút ở rễ làm nhiệm vụ hút nước từ đất, không phải nơi thoát hơi nước.', en: 'Root hairs absorb water from soil; they do not transpire it.' } },
              { text: { vi: 'Cây giữ lại 100%, không thoát nước', en: 'Plants keep 100% and lose none' }, feedback: { vi: 'Cây thoát phần lớn nước qua lá để tạo động lực hút nước và làm mát lá.', en: 'Plants release most water as vapour to pull water up and cool leaves.' } },
              { text: { vi: 'Chỉ thoát ra ở phần vỏ rễ già', en: 'Only through thick old root bark' }, feedback: { vi: 'Hơi nước thoát chủ yếu qua khí khổng trên lá.', en: 'Water vapour exits primarily through leaf stomata.' } }
            ],
            explain: { vi: 'Nước hút ở rễ đi lên theo mạch gỗ và thoát hơi nước chủ yếu qua khí khổng ở lá.', en: 'Water enters roots, travels up xylem, and exits mainly via leaf stomata.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Lưu ý mô hình:** Giả định lượng nước tỉ lệ thuận với số lá chỉ gần đúng khi **cùng loài cây, cùng ánh sáng, gió và độ ẩm**. Thay đổi môi trường sẽ làm thay đổi tỉ số.',
            en: '**Model limit:** Proportionality to leaf count is only approximate for the **same plant species, sunlight, wind, and humidity**.'
          } },
          { type: 'check', question: { id: 'b7lw-c2', type: 'mcq',
            prompt: { vi: 'Từ tỉ lệ thức 5 / 10 = x / 16, giá trị của x bằng bao nhiêu?', en: 'In the proportion 5 / 10 = x / 16, what is the value of x?' },
            options: [
              { text: { vi: 'x = 8', en: 'x = 8' }, correct: true, feedback: { vi: 'Đúng! Nhân chéo: 10x = 5 × 16 = 80 → x = 8.', en: 'Right! 10x = 80 → x = 8.' } },
              { text: { vi: 'x = 32', en: 'x = 32' }, feedback: { vi: '5/10 = 1/2 nên x chỉ bằng một nửa của 16, không phải gấp đôi; con chia lại nhé.', en: '5/10 = 1/2, so x is half of 16, not double; divide again.' } },
              { text: { vi: 'x = 11', en: 'x = 11' }, feedback: { vi: 'Tỉ lệ thức giải bằng nhân chéo (a·d = b·c), không trừ 16 − 5.', en: 'Solve proportions by cross-multiplying, not subtracting.' } },
              { text: { vi: 'x = 10', en: 'x = 10' }, feedback: { vi: 'Thử lại: 10/16 ≠ 5/10. Nhân chéo 10x = 5 · 16 rồi tính x.', en: 'Check: 10/16 != 5/10. Cross-multiply 10x = 5 × 16 and solve for x.' } }
            ],
            explain: { vi: '5 · 16 = 10 · x ⇒ x = 80 / 10 = 8.', en: 'x = (5 × 16) / 10 = 8.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đường đi của nước, vai trò thoát hơi nước, lập tỉ lệ thức, yếu tố nắng gió độ ẩm.', en: 'Four-box map: water path, biological role, solving proportions, sunlight/wind/humidity factors.' },
          caption: { vi: 'Tóm tắt quá trình thoát hơi nước ở lá và ứng dụng tỉ lệ thức có điều kiện.', en: 'Summary of leaf transpiration and conditional proportions.' }
        },
        keyPoints: [
          { svg: kpLeaf, alt: { vi: 'Nước thoát chủ yếu qua khí khổng ở lá.', en: 'Water exits mainly via leaf stomata.' },
            text: { vi: 'Nước thoát chủ yếu qua khí khổng ở lá.', en: 'Water exits mainly via leaf stomata.' } },
          { svg: kpRole, alt: { vi: 'Thoát hơi nước tạo lực hút và làm mát lá.', en: 'Transpiration pulls water and cools leaves.' },
            text: { vi: 'Thoát hơi nước kéo nước lên, làm mát lá.', en: 'Transpiration pulls water and cools leaves.' } },
          { svg: kpProp, alt: { vi: 'Tỉ lệ thức a/b = c/d giải bằng a·d = b·c.', en: 'Proportion a/b = c/d solves via a·d = b·c.' },
            text: { vi: 'Tỉ lệ thức a/b = c/d dùng khi cùng điều kiện.', en: 'Use a/b = c/d only under matching conditions.' } },
          { svg: kpEnv, alt: { vi: 'Nắng gió làm tăng, râm ẩm làm giảm thoát nước.', en: 'Sun/wind increases loss; shade/humidity lowers it.' },
            text: { vi: 'Nắng, gió, độ ẩm làm đổi tỉ số thoát nước.', en: 'Sun, wind, and humidity change the ratio.' } }
        ],
        links: [
          { lesson: 'b7-plant-transport', note: { vi: 'Bài Vận chuyển nước ở thực vật giải thích mạch gỗ, khí khổng và vai trò thoát hơi nước.', en: 'Plant transport explains xylem, stomata, and why transpiration matters.' } },
          { lesson: 'm7-proportion', note: { vi: 'Bài Tỉ lệ thức cung cấp tính chất a·d = b·c để tìm số chưa biết và so sánh tỉ số.', en: 'Proportions provides cross-multiplication a·d = b·c to solve unknown values.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'b7lw-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picTable,
              alt: { vi: 'Bảng ngoài nắng giả sử: 10 lá -> 5 mL, 20 lá -> 10 mL, 30 lá -> 15 mL (tỉ số 0,5 mL/lá).' , en: 'Assumed sunny table: 10->5 mL, 20->10 mL, 30->15 mL (ratio 0.5 mL/leaf).' }
            },
            prompt: { vi: 'Nhìn bảng số liệu giả sử ngoài nắng trên. Cặp tỉ số nào lập thành một tỉ lệ thức đúng?', en: 'From the assumed sunny table above, which pair of ratios forms a valid proportion?' },
            options: [
              { text: { vi: '5 / 10 = 15 / 30', en: '5 / 10 = 15 / 30' }, correct: true, feedback: { vi: 'Chuẩn! Cả hai tỉ số đều bằng 0,5 (và tích chéo 5 × 30 = 10 × 15 = 150).', en: 'Right! Both equal 0.5 and cross-products equal 150.' } },
              { text: { vi: '5 / 10 = 30 / 15', en: '5 / 10 = 30 / 15' }, feedback: { vi: '5/10 = 0,5 còn 30/15 = 2, không bằng nhau.', en: '5/10 = 0.5 whereas 30/15 = 2.' } },
              { text: { vi: '10 / 5 = 15 / 30', en: '10 / 5 = 15 / 30' }, feedback: { vi: '10/5 = 2 còn 15/30 = 0,5; phải đặt cùng đơn vị ở tử và mẫu.', en: '10/5 = 2 while 15/30 = 0.5; align matching units.' } },
              { text: { vi: '5 / 20 = 10 / 30', en: '5 / 20 = 10 / 30' }, feedback: { vi: '5 mL là của 10 lá (không phải 20 lá); 5/20 = 0,25 ≠ 10/30.', en: '5 mL belongs to 10 leaves, not 20.' } }
            ],
            explain: { vi: '5 / 10 = 0,5 và 15 / 30 = 0,5 nên 5 / 10 = 15 / 30 là tỉ lệ thức đúng.', en: 'Both 5/10 and 15/30 equal 0.5.' } },

          { id: 'b7lw-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Trong cùng điều kiện nắng (giả sử 10 lá thoát 5 mL), lập tỉ lệ thức 5 / 10 = x / 26 để ước tính lượng nước (mL) của cành 26 lá.', en: 'Under the same sunny setup (10 leaves → 5 mL, assumed), solve 5 / 10 = x / 26 to estimate mL for 26 leaves.' },
            answer: 13, tolerance: 0, unit: { vi: 'mL', en: 'mL' },
            commonErrors: [
              { value: 52, feedback: { vi: 'x = (5 × 26) ÷ 10 = 13 mL, không nhân 26 × 2.', en: 'x = (5 × 26) ÷ 10 = 13 mL, do not double 26.' } }
            ],
            wrongFeedback: { vi: 'Giải 10 · x = 5 · 26 = 130 → x = 130 ÷ 10.', en: 'Solve 10x = 5 × 26 = 130 → x = 130 ÷ 10.' },
            explain: { vi: 'x = (5 × 26) ÷ 10 = 130 ÷ 10 = 13 (mL).', en: 'x = (5 × 26) ÷ 10 = 130 ÷ 10 = 13 mL.' } },

          { id: 'b7lw-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam đo 10 lá ngoài nắng được 5 mL rồi kết luận: "Cành 20 lá đặt trong phòng râm kín gió chắc chắn thoát 10 mL theo tỉ lệ thức." Nam sai ở đâu?', en: 'Nam measures 10 sunny leaves (5 mL) and claims "20 leaves in a shady, still room must lose 10 mL by proportion." What is the mistake?' },
            options: [
              { text: { vi: 'Áp dụng tỉ lệ khi nắng và gió đã đổi', en: 'Used ratio after sun and wind changed' }, correct: true, feedback: { vi: 'Chính xác! Trong râm và kín gió, khí khổng mở hẹp hơn và hơi nước khuếch tán chậm hơn nên lượng nước ít hơn 10 mL nhiều.', en: 'Exact! Shade and still air lower transpiration per leaf, breaking the sunny ratio.' } },
              { text: { vi: 'Nhân sai phép tính 5 × 2 = 10', en: 'Made an error multiplying 5 × 2 = 10' }, feedback: { vi: '5 × 2 = 10 đúng số học, nhưng điều kiện môi trường đã thay đổi.', en: '5 × 2 = 10 is fine arithmetic, but conditions changed.' } },
              { text: { vi: 'Vì 20 lá trong râm sẽ thoát 20 mL', en: 'Because 20 shaded leaves lose 20 mL' }, feedback: { vi: 'Ngược lại, bóng râm làm lượng nước thoát giảm xuống chứ không tăng.', en: 'Shade decreases transpiration rather than increasing it.' } },
              { text: { vi: 'Không sai, cây không chịu ảnh hưởng nắng', en: 'No mistake, sunlight does not affect loss' }, feedback: { vi: 'Ánh sáng, gió và độ ẩm ảnh hưởng rất mạnh đến sự thoát hơi nước.', en: 'Light, wind, and humidity strongly affect transpiration.' } }
            ],
            explain: { vi: 'Tỉ lệ theo số lá chỉ gần đúng khi cùng điều kiện ánh sáng, gió và độ ẩm.', en: 'Leaf-count proportionality only applies under identical light, wind, and humidity.' } },

          { id: 'b7lw-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Theo cùng tỉ lệ giả định ngoài nắng (5 mL cho 10 lá), muốn thu được khoảng 18 mL nước trong 2 giờ cần cành có bao nhiêu lá?', en: 'Under the same assumed sunny ratio (5 mL per 10 leaves), how many leaves are needed for about 18 mL in 2 hours?' },
            answer: 36, tolerance: 0, unit: { vi: 'lá', en: 'leaves' },
            commonErrors: [
              { value: 9, feedback: { vi: 'Lập 5 / 10 = 18 / y ⇒ y = (18 × 10) ÷ 5 = 36 lá, không chia 18 ÷ 2.', en: 'Solve 5 / 10 = 18 / y → y = 36 leaves.' } }
            ],
            wrongFeedback: { vi: 'Giải 5 · y = 10 · 18 → y = 180 ÷ 5.', en: 'Solve 5y = 10 × 18.' },
            explain: { vi: 'y = (10 × 18) ÷ 5 = 36 (lá).', en: 'y = (10 × 18) ÷ 5 = 36 leaves.' } },

          { id: 'b7lw-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Vì sao khi trồng cây non mới bứng rễ, người làm vườn thường tỉa bớt lá và che nắng trong vài ngày đầu?', en: 'Why do gardeners often trim some leaves and shade newly transplanted saplings for a few days?' },
            options: [
              { text: { vi: 'Giảm thoát hơi nước để cây non khỏi héo', en: 'Cut water loss so saplings do not wilt' }, correct: true, feedback: { vi: 'Đúng! Rễ mới bứng hút nước còn yếu; giảm số lá và che nắng giúp hạn chế mất nước qua khí khổng.', en: 'Right! Damaged roots absorb weakly, so fewer leaves and shade prevent wilting.' } },
              { text: { vi: 'Để cây ngừng hẳn việc hút nước bằng bộ rễ', en: 'To stop the roots from absorbing water' }, feedback: { vi: 'Cây vẫn cần rễ hút nước; tỉa lá chỉ để giảm tốc độ mất nước quá nhanh.', en: 'Roots still need to absorb water; trimming prevents excessive water loss.' } },
              { text: { vi: 'Vì lá cây không có ích gì cho cây non', en: 'Because leaves are useless to saplings' }, feedback: { vi: 'Lá quang hợp tạo chất hữu cơ nên chỉ tỉa bớt vừa phải, không vặt sạch.', en: 'Leaves do photosynthesis, so gardeners only trim partly.' } },
              { text: { vi: 'Để túi ni lông bọc quanh thân dễ hơn', en: 'To make bagging the stem much easier' }, feedback: { vi: 'Mục đích sinh học là cân bằng giữa lượng nước rễ hút vào và lá thoát ra.', en: 'The biological reason is balancing water uptake and transpiration.' } }
            ],
            explain: { vi: 'Tỉa bớt lá và che nắng làm giảm thoát hơi nước qua khí khổng khi rễ chưa phục hồi hoàn toàn.', en: 'Trimming leaves and shading lowers transpiration while roots recover.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng thí nghiệm giả sử trên hình: ngoài nắng, cành 15 lá thoát 9 mL và cành 25 lá thoát 15 mL; còn cành 35 lá đặt trong râm chỉ thoát 7 mL. Trả lời 3 câu hỏi.',
          en: 'Read the assumed trial table above: in sun, 15 leaves → 9 mL and 25 leaves → 15 mL; in shade, 35 leaves → 7 mL. Answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng giả sử: ngoài nắng 15 lá -> 9 mL, 25 lá -> 15 mL; trong râm 35 lá -> 7 mL.', en: 'Assumed table: sunny 15->9 mL, 25->15 mL; shaded 35->7 mL.' }
        },
        questions: [
          { id: 'b7lw-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo tỉ lệ của các cành ngoài nắng trên bảng, ước tính cành 35 lá nếu đặt NGOÀI NẮNG sẽ thoát bao nhiêu mL nước?', en: 'Using the ratio of the sunny branches in the table, estimate mL lost by 35 leaves if placed IN THE SUN.' },
            answer: 21, tolerance: 0, unit: { vi: 'mL', en: 'mL' },
            commonErrors: [
              { value: 7, feedback: { vi: '7 mL là khi đặt trong râm; ngoài nắng tính 9 / 15 = x / 35 ⇒ x = 21 mL.', en: '7 mL is in shade; in sun, x = (9 × 35) ÷ 15 = 21 mL.' } }
            ],
            wrongFeedback: { vi: 'Giải tỉ lệ thức 9 / 15 = x / 35 → x = (9 × 35) ÷ 15.', en: 'Solve 9 / 15 = x / 35.' },
            explain: { vi: 'x = (9 × 35) ÷ 15 = 21 (mL).', en: 'x = (9 × 35) ÷ 15 = 21 mL.' } },

          { id: 'b7lw-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Cành 35 lá đặt trong râm chỉ thoát 7 mL, ít hơn mức ước tính ngoài nắng (21 mL) bao nhiêu mL?', en: 'In shade, 35 leaves lose only 7 mL — how many mL less than the sunny estimate (21 mL)?' },
            answer: 14, tolerance: 0, unit: { vi: 'mL', en: 'mL' },
            commonErrors: [
              { value: 28, feedback: { vi: 'Hỏi ít hơn bao nhiêu thì trừ: 21 − 7 = 14 mL.', en: 'Subtract 21 − 7 = 14 mL.' } }
            ],
            wrongFeedback: { vi: 'Lấy 21 trừ 7.', en: 'Subtract 7 from 21.' },
            explain: { vi: '21 − 7 = 14 (mL).', en: '21 − 7 = 14 mL.' } },

          { id: 'b7lw-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Từ bảng thí nghiệm trên, hai cành nào có tỉ số nước/lá bằng nhau (0,6 mL/lá)?', en: 'From the table above, which two branches share the same water-per-leaf ratio (0.6 mL/leaf)?' },
            options: [
              { text: { vi: 'Cành 1 và Cành 2 (15 lá và 25 lá)', en: 'Branch 1 and Branch 2 (15 and 25 leaves)' }, correct: true, feedback: { vi: 'Chuẩn! 9/15 = 15/25 = 0,6 mL/lá vì cùng điều kiện nắng; Cành 3 trong râm chỉ 7/35 = 0,2 mL/lá.', en: 'Right! 9/15 = 15/25 = 0.6 mL/leaf in sun; shaded Branch 3 is only 0.2.' } },
              { text: { vi: 'Cành 1 và Cành 3 (15 lá và 35 lá)', en: 'Branch 1 and Branch 3 (15 and 35 leaves)' }, feedback: { vi: '9/15 = 0,6 còn 7/35 = 0,2, không bằng nhau.', en: '9/15 = 0.6 whereas 7/35 = 0.2.' } },
              { text: { vi: 'Cành 2 và Cành 3 (25 lá và 35 lá)', en: 'Branch 2 and Branch 3 (25 and 35 leaves)' }, feedback: { vi: '15/25 = 0,6 còn 7/35 = 0,2, khác nhau rõ rệt.', en: '15/25 = 0.6 whereas 7/35 = 0.2.' } },
              { text: { vi: 'Cả ba cành đều có cùng tỉ số 0,6 mL/lá', en: 'All three share the ratio 0.6 mL/leaf' }, feedback: { vi: 'Cành 3 đặt trong râm nên tỉ số giảm xuống 0,2 mL/lá.', en: 'Branch 3 is in shade so its ratio drops to 0.2 mL/leaf.' } }
            ],
            explain: { vi: 'Cành 1 (9/15 = 0,6) và Cành 2 (15/25 = 0,6) cùng đặt ngoài nắng nên lập thành tỉ lệ thức.', en: 'Branch 1 (9/15) and Branch 2 (15/25) both equal 0.6 mL/leaf.' } }
        ],
        mission: {
          vi: 'Ở nhà, con có thể bọc nhẹ một túi ni lông trong suốt quanh một cành lá nhỏ ngoài nắng trong 1 giờ rồi tháo ra ngay (không làm gãy cành) để quan sát các giọt nước đọng bên trong túi.',
          en: 'At home, gently tie a clear bag around a small sunlit leafy twig for 1 hour (then remove it carefully) to observe condensed droplets inside.'
        }
      },

      review: {
        cards: [
          { id: 'b7lw-r1', front: { vi: 'Nước trong cây thoát ra môi trường chủ yếu qua bộ phận nào?', en: 'Through which structure does a plant lose most water vapour?' },
            back: { vi: 'Chủ yếu qua các khí khổng ở lá cây.', en: 'Mainly through stomata on the leaves.' } },
          { id: 'b7lw-r2', front: { vi: 'Thoát hơi nước có vai trò gì đối với cây?', en: 'Why is transpiration important for a plant?' },
            back: { vi: 'Tạo lực hút nước từ rễ lên lá và giúp điều hoà nhiệt độ (làm mát lá).', en: 'It pulls water up from roots and cools the leaves.' } },
          { id: 'b7lw-r3', front: { vi: 'Tính chất cơ bản của tỉ lệ thức a/b = c/d là gì?', en: 'What is the cross-product property of proportion a/b = c/d?' },
            back: { vi: 'a · d = b · c (tích ngoại tỉ bằng tích trung tỉ).', en: 'a · d = b · c (cross products are equal).' } },
          { id: 'b7lw-r4', front: { vi: 'Vì sao không thể luôn dùng tỉ lệ thức theo số lá khi so cành ngoài nắng với cành trong râm?', en: 'Why can\'t you use leaf-count proportions between a sunny branch and a shaded branch?' },
            back: { vi: 'Vì ánh sáng, gió và độ ẩm khác nhau làm thay đổi lượng nước thoát trên mỗi lá.', en: 'Different sunlight, wind, and humidity change the water lost per leaf.' } },
          { id: 'b7lw-r5', front: { vi: 'Giải nhanh tỉ lệ thức 6 / 10 = x / 25.', en: 'Quickly solve the proportion 6 / 10 = x / 25.' },
            back: { vi: 'x = (6 × 25) ÷ 10 = 15.', en: 'x = (6 × 25) ÷ 10 = 15.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
