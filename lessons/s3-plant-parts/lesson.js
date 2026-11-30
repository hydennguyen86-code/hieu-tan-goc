/* [rewrite-r2] s3-plant-parts - Cây cần gì? Các bộ phận của cây làm việc gì? (lớp 3, Tự nhiên và Xã hội).
 * Rewritten 30/11/2026 for an 8-9 year old: short sentences, Mekong Delta examples, a virtual two-plant test.
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', GREEN = '#15803d', MUTED = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }

  /* ---------- small SVG string helpers ---------- */
  var LEAF = 'M0,0 C-26,-28 -66,-30 -92,-10 C-68,16 -26,18 0,0 Z';
  function leafAt(x, y, side, s, fill, line) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (side * -14) + ') scale(' + (-side * s) + ' ' + s + ')"><path d="' + LEAF + '" fill="' + (fill || '#4ade80') + '" stroke="' + (line || '#15803d') + '" stroke-width="' + (3 / s).toFixed(1) + '" stroke-linejoin="round"/></g>';
  }
  function flowerAt(x, y, r) {
    var out = '';
    for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3; out += '<circle cx="' + (x + Math.cos(a) * r * 1.4).toFixed(1) + '" cy="' + (y + Math.sin(a) * r * 1.4).toFixed(1) + '" r="' + r + '" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/>'; }
    return out + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.8) + '" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>';
  }
  /** young bean plant standing at (x, y) = soil level, stem height h px */
  function seedling(x, y, h, opts) {
    opts = opts || {};
    var sw = opts.thin ? 4 : 8, fill = opts.fill || '#4ade80', line = opts.line || '#15803d', s = opts.leaf || 0.7;
    var out = '<path d="M' + x + ',' + y + ' L' + x + ',' + (y - h) + '" stroke="' + (opts.stem || '#4d7c0f') + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
    out += leafAt(x, y - h, -1, s, fill, line) + leafAt(x, y - h, 1, s, fill, line);
    if (opts.pairs > 1) out += leafAt(x, y - h * 0.55, -1, s * 0.9, fill, line) + leafAt(x, y - h * 0.55, 1, s * 0.9, fill, line);
    return out;
  }
  function clearCup(x, y, soil) {   // y = soil level
    return '<path d="M' + (x - 54) + ',' + (y - 14) + ' L' + (x + 54) + ',' + (y - 14) + ' L' + (x + 42) + ',' + (y + 70) + ' L' + (x - 42) + ',' + (y + 70) + ' Z" fill="#e0f2fe" fill-opacity="0.6" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M' + (x - 51) + ',' + y + ' L' + (x + 51) + ',' + y + ' L' + (x + 41) + ',' + (y + 68) + ' L' + (x - 41) + ',' + (y + 68) + ' Z" fill="' + (soil || '#7c4a1d') + '"/>';
  }
  function arrowDef(id, color) {
    return '<marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker>';
  }
  function sunAt(x, y, r) {
    var out = '';
    for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5; out += '<line x1="' + (x + Math.cos(a) * (r + 6)).toFixed(1) + '" y1="' + (y + Math.sin(a) * (r + 6)).toFixed(1) + '" x2="' + (x + Math.cos(a) * (r + 16)).toFixed(1) + '" y2="' + (y + Math.sin(a) * (r + 16)).toFixed(1) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>'; }
    return out + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>';
  }
  function seeds(x, y) { return '<ellipse cx="' + (x - 14) + '" cy="' + (y + 8) + '" rx="7" ry="5" fill="#65a30d" stroke="#365314" stroke-width="2"/><ellipse cx="' + (x + 12) + '" cy="' + (y + 10) + '" rx="7" ry="5" fill="#65a30d" stroke="#365314" stroke-width="2"/><ellipse cx="' + x + '" cy="' + (y + 20) + '" rx="7" ry="5" fill="#65a30d" stroke="#365314" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }

  /* Figure (hook): day 0 - two cups of mung beans, one by the window, one inside a dark box */
  var figHook = '<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="320" fill="#f8fafc"/>' +
    T(170, 30, 'Cốc A: cạnh cửa sổ', 'Cup A: by the window', { size: 18, weight: 800, fill: INK }) +
    T(470, 30, 'Cốc B: trong thùng tối', 'Cup B: in a dark box', { size: 18, weight: 800, fill: INK }) +
    '<rect x="70" y="62" width="200" height="130" rx="6" fill="#dbeafe" stroke="#64748b" stroke-width="4"/><line x1="170" y1="62" x2="170" y2="192" stroke="#64748b" stroke-width="4"/><line x1="70" y1="127" x2="270" y2="127" stroke="#64748b" stroke-width="4"/>' +
    sunAt(120, 96, 18) +
    clearCup(170, 216) + seeds(170, 216) +
    '<path d="M360,72 L580,72 L580,268 L360,268 Z" fill="#a16207" stroke="#713f12" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M352,72 L588,72 L570,56 L370,56 Z" fill="#ca8a04" stroke="#713f12" stroke-width="4" stroke-linejoin="round"/>' +
    '<rect x="384" y="96" width="172" height="162" rx="6" fill="#1e293b"/>' +
    clearCup(470, 176) + seeds(470, 176) +
    T(470, 136, '?', '', { size: 34, weight: 800, fill: '#fde68a' }) +
    T(320, 298, 'Tưới nước như nhau', 'Same water for both', { size: 16, weight: 800, fill: '#0369a1' }) +
    '</svg>';

  /* Figure (why): after one week */
  var figWeek = '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="360" fill="#f8fafc"/>' +
    T(170, 28, 'A, sau 1 tuần', 'A, after 1 week', { size: 18, weight: 800, fill: '#14532d' }) +
    T(470, 28, 'B, sau 1 tuần', 'B, after 1 week', { size: 18, weight: 800, fill: '#7c2d12' }) +
    clearCup(170, 240) + seedling(170, 240, 116, { pairs: 2, leaf: 0.75 }) +
    clearCup(470, 240) + seedling(470, 240, 162, { thin: true, leaf: 0.42, fill: '#fde047', line: '#a16207', stem: '#d9d36a' }) +
    '<line x1="320" y1="70" x2="320" y2="300" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
    T(170, 334, 'Thấp hơn, lá xanh, thân chắc', 'Shorter, green, strong stem', { size: 15, weight: 800, fill: GREEN }) +
    T(470, 334, 'Cao hơn, lá vàng, thân mảnh', 'Taller, yellow, thin stem', { size: 15, weight: 800, fill: '#b45309' }) +
    '</svg>';

  /* Figure (why): where water goes and what the leaf does. Labels stay in the side columns, away from the plant. */
  var figPath = '<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg"><defs>' + arrowDef('pp-a-blue', '#0284c7') + arrowDef('pp-a-grey', '#475569') + arrowDef('pp-a-sun', '#d97706') + '</defs>' +
    '<rect width="640" height="290" fill="#f0f9ff"/><rect y="290" width="640" height="110" fill="#a9784a"/><line x1="0" y1="290" x2="640" y2="290" stroke="#4d7c0f" stroke-width="5"/>' +
    '<g fill="none" stroke="#7c2d12" stroke-width="6" stroke-linecap="round"><path d="M320,290 C320,318 304,336 278,356"/><path d="M320,290 C322,322 338,340 364,360"/><path d="M320,290 C320,326 320,346 322,372"/></g>' +
    '<path d="M320,290 L320,96" stroke="#4d7c0f" stroke-width="18" stroke-linecap="round"/>' +
    leafAt(320, 210, -1, 1.05) + leafAt(320, 210, 1, 1.05) + leafAt(320, 150, -1, 0.85) + leafAt(320, 150, 1, 0.85) + flowerAt(320, 84, 10) +
    '<line x1="320" y1="350" x2="320" y2="112" stroke="#7dd3fc" stroke-width="6" stroke-linecap="round" stroke-dasharray="12 8" marker-end="url(#pp-a-blue)"/>' +
    '<line x1="320" y1="210" x2="240" y2="200" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 6" marker-end="url(#pp-a-blue)"/>' +
    sunAt(56, 58, 22) +
    '<line x1="92" y1="86" x2="214" y2="176" stroke="#d97706" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round" marker-end="url(#pp-a-sun)"/>' +
    '<line x1="596" y1="226" x2="436" y2="214" stroke="#475569" stroke-width="4" stroke-dasharray="3 7" stroke-linecap="round" marker-end="url(#pp-a-grey)"/>' +
    '<line x1="420" y1="160" x2="560" y2="104" stroke="#16a34a" stroke-width="4" stroke-dasharray="3 7" stroke-linecap="round" marker-end="url(#pp-a-grey)"/>' +
    T(56, 122, 'Ánh sáng', 'Light', { size: 16, weight: 800, fill: '#b45309' }) +
    T(530, 74, 'Lá nhả khí ô-xi', 'Leaves give off oxygen', { size: 15, weight: 800, fill: GREEN }) +
    T(530, 254, 'Khí từ không khí', 'A gas from the air', { size: 15, weight: 800, fill: '#334155' }) +
    T(16, 238, 'Thân dẫn nước lên', 'The stem carries water up', { size: 15, weight: 800, fill: '#0369a1', anchor: 'start' }) +
    '<rect x="6" y="308" width="190" height="80" rx="10" fill="#fff7ed" fill-opacity="0.92"/>' +
    T(16, 330, 'Rễ hút nước', 'Roots take in water', { size: 15, weight: 800, fill: '#7c2d12', anchor: 'start' }) +
    T(16, 366, 'và chất khoáng', 'and minerals', { size: 15, weight: 800, fill: '#7c2d12', anchor: 'start' }) +
    T(530, 184, 'Lá làm thức ăn', 'Leaves make food', { size: 15, weight: 800, fill: GREEN }) +
    '</svg>';

  /* Figure (practice): white flower in clear water and in blue water, after about one day */
  var figCup = (function () {
    var s = '<svg viewBox="0 0 640 334" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="334" fill="#f8fafc"/>' +
      T(170, 28, 'Cốc 1: nước lã', 'Cup 1: plain water', { size: 18, weight: 800, fill: INK }) +
      T(470, 28, 'Cốc 2: nước pha màu xanh', 'Cup 2: blue water', { size: 18, weight: 800, fill: INK });
    [170, 470].forEach(function (cx, i) {
      var petal = i ? '#93c5fd' : '#ffffff';
      s += '<path d="M' + cx + ',262 L' + cx + ',116" stroke="#4d7c0f" stroke-width="9" stroke-linecap="round"/>' + leafAt(cx, 196, -1, 0.5) + leafAt(cx, 196, 1, 0.5);
      for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3; s += '<circle cx="' + (cx + Math.cos(a) * 24).toFixed(1) + '" cy="' + (96 + Math.sin(a) * 24).toFixed(1) + '" r="17" fill="' + petal + '" stroke="' + (i ? '#1d4ed8' : '#64748b') + '" stroke-width="3"/>'; }
      s += '<circle cx="' + cx + '" cy="96" r="12" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>';
      s += '<path d="M' + (cx - 44) + ',206 L' + (cx + 44) + ',206 L' + (cx + 36) + ',286 L' + (cx - 36) + ',286 Z" fill="#e0f2fe" fill-opacity="0.75" stroke="#0369a1" stroke-width="3"/>';
      s += '<path d="M' + (cx - 42) + ',222 L' + (cx + 42) + ',222 L' + (cx + 36) + ',284 L' + (cx - 36) + ',284 Z" fill="' + (i ? '#2563eb' : '#bae6fd') + '" fill-opacity="' + (i ? 0.7 : 0.5) + '"/>';
    });
    return s + T(320, 304, 'Sau khoảng một ngày', 'After about a day', { size: 15, weight: 800, fill: MUTED }) + '</svg>';
  })();

  /* Figure (summary): the whole lesson. Part boxes left and right, the four needs along the bottom. */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 760 530" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="530" fill="#f8fafc"/>';
    s += '<rect x="270" y="262" width="220" height="74" fill="#a9784a"/><line x1="270" y1="262" x2="490" y2="262" stroke="#4d7c0f" stroke-width="4"/>';
    s += '<g fill="none" stroke="#7c2d12" stroke-width="5" stroke-linecap="round"><path d="M380,262 C380,286 366,302 344,318"/><path d="M380,262 C382,290 396,306 418,322"/><path d="M380,262 C380,294 380,312 382,330"/></g>';
    s += '<path d="M380,262 L380,80" stroke="#4d7c0f" stroke-width="12" stroke-linecap="round"/><path d="M380,128 L424,110" stroke="#4d7c0f" stroke-width="5" stroke-linecap="round"/>';
    s += leafAt(380, 210, -1, 0.95) + leafAt(380, 210, 1, 0.95) + leafAt(380, 164, -1, 0.75) + leafAt(380, 164, 1, 0.75) + flowerAt(380, 66, 9);
    s += '<circle cx="432" cy="134" r="15" fill="#f97316" stroke="#9a3412" stroke-width="3"/>';
    s += '<g stroke="#94a3b8" stroke-width="2.5" fill="none" stroke-dasharray="5 5"><path d="M230,65 L300,200"/><path d="M230,170 L372,240"/><path d="M230,285 L350,305"/><path d="M530,65 L396,66"/><path d="M530,170 L446,138"/></g>';
    function partBox(x, y, fill, stroke, title, titleEn, line, lineEn, tc) {
      return box(x, y, 210, 96, fill, stroke) + T(x + 105, y + 30, title, titleEn, { size: 19, weight: 800, fill: tc }) + T(x + 105, y + 72, line, lineEn, { size: 13.5, fill: INK });
    }
    s += partBox(20, 18, '#dcfce7', GREEN, 'LÁ', 'LEAF', 'Làm ra thức ăn nhờ nắng', 'Makes food with light', '#14532d');
    s += partBox(20, 124, '#ffffff', MUTED, 'THÂN', 'STEM', 'Nâng cây, dẫn nước lên', 'Holds up, carries water', INK);
    s += partBox(20, 230, '#fff7ed', '#b45309', 'RỄ', 'ROOT', 'Bám đất, hút nước, khoáng', 'Grips soil, takes in water', '#7c2d12');
    s += partBox(530, 18, '#fce7f3', '#be185d', 'HOA', 'FLOWER', 'Sau này thành quả', 'Later turns into fruit', '#831843');
    s += partBox(530, 124, '#ffedd5', '#c2410c', 'QUẢ VÀ HẠT', 'FRUIT AND SEED', 'Hạt mọc thành cây mới', 'Seeds grow new plants', '#7c2d12');
    s += partBox(530, 230, '#fee2e2', '#dc2626', 'KHÔNG ĂN ĐẤT', 'DOES NOT EAT SOIL', 'Lá tự làm thức ăn', 'Leaves make the food', '#7f1d1d');
    s += T(380, 372, 'CÂY CẦN ĐỦ 4 THỨ', 'A PLANT NEEDS 4 THINGS', { size: 19, weight: 800, fill: '#14532d' });
    [['NƯỚC', 'WATER', 'vừa đủ, không úng', 'not too much', '#e0f2fe', '#0284c7'],
      ['ÁNH SÁNG', 'LIGHT', 'để lá làm thức ăn', 'so leaves make food', '#fef9c3', '#ca8a04'],
      ['KHÔNG KHÍ', 'AIR', 'cho lá và cho rễ', 'for leaves and roots', '#f1f5f9', '#64748b'],
      ['CHẤT KHOÁNG', 'MINERALS', 'đủ, bón phân đúng', 'enough, right fertiliser', '#fae8ff', '#a21caf']].forEach(function (n, i) {
      var x = 20 + i * 182;
      s += box(x, 406, 172, 110, n[4], n[5]) + T(x + 86, 440, n[0], n[1], { size: 18, weight: 800, fill: INK }) + T(x + 86, 484, n[2], n[3], { size: 13.5, fill: INK });
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's3-plant-parts',
    version: 2,
    minutes: 22,
    summary: q('Cốc đậu trong tối lại cao hơn cốc ngoài nắng. Vậy nó có khoẻ hơn không? Cây cần gì để sống?', 'The beans in the dark grow taller than the ones in the sun. Are they healthier? What does a plant need to live?'),

    terms: [
      { vi: 'rễ', en: 'root', note: q('bám đất, hút nước và chất khoáng', 'grips the soil, takes in water and minerals') },
      { vi: 'thân', en: 'stem', note: q('nâng cây, dẫn nước lên lá', 'holds the plant up, carries water to the leaves') },
      { vi: 'lá', en: 'leaf', note: q('làm ra thức ăn cho cây', 'makes food for the plant') },
      { vi: 'hoa', en: 'flower' },
      { vi: 'quả', en: 'fruit' },
      { vi: 'hạt', en: 'seed' },
      { vi: 'chất khoáng', en: 'minerals', note: q('chất rất nhỏ tan trong nước ở đất, cây cần đủ', 'tiny things dissolved in soil water; plants need enough') },
      { vi: 'phân bón', en: 'fertiliser', note: q('thêm chất khoáng cho đất', 'adds minerals to the soil') },
      { vi: 'khí ô-xi (oxygen)', en: 'oxygen', note: q('khí trong không khí mà người và vật cần để thở', 'the gas in the air that people and animals breathe') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Chức năng của rễ, thân, lá (Tự nhiên và Xã hội 3)', 'Jobs of roots, stems and leaves (Vietnamese, grade 3)'),
        url: searchUrl('chức năng một số bộ phận của thực vật tự nhiên và xã hội lớp 3') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Thí nghiệm hoa trắng đổi màu trong nước màu', 'White flower changing colour in coloured water (Vietnamese)'),
        url: searchUrl('thí nghiệm hoa trắng đổi màu nước màu thân cây dẫn nước') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cây cần gì để sống? (tiếng Anh)', 'What do plants need to grow? (English)'),
        url: searchUrl('what do plants need to grow for kids experiment light water') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Hạt đậu nảy mầm trong tối và ngoài sáng (tiếng Anh)', 'Bean seedlings grown in the dark and in the light (English)'),
        url: searchUrl('bean plant grown in dark vs light time lapse') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Con gieo hạt đậu xanh vào hai cốc giống nhau. Cốc A để cạnh cửa sổ. Cốc B để trong thùng giấy tối. Ngày nào cũng tưới như nhau.',
          'You sow mung beans in two identical cups. Cup A sits by the window. Cup B sits in a dark cardboard box. Both get the same water every day.'),
        figure: { svg: figHook,
          alt: q('Hai cốc nhựa trong có hạt đậu xanh. Cốc A cạnh cửa sổ có nắng. Cốc B nằm trong một thùng giấy tối.', 'Two clear cups with mung beans. Cup A is by a sunny window. Cup B is inside a dark cardboard box.') },
        prompt: q('Một tuần sau, cây ở cốc nào cao hơn?', 'One week later, which cup has the taller plants?'),
        options: [
          { text: q('Cốc A, ngoài nắng', 'Cup A, in the sun') },
          { text: q('Cốc B, trong tối', 'Cup B, in the dark') },
          { text: q('Cao bằng nhau', 'The same height') }
        ],
        answer: 1,
        reveal: q('Cây trong tối cao hơn! Nhưng thân mảnh, lá vàng nhạt, rất yếu. Cây đang vươn đi tìm ánh sáng. Cao chưa chắc là khoẻ. Hôm nay con sẽ hiểu vì sao.',
          'The plants in the dark are taller! But their stems are thin and their leaves are pale yellow and weak. They are stretching to find light. Taller is not always healthier. Today you will see why.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Có hai trò chơi. **Trò 1:** ghép 5 bộ phận vào đúng chỗ trên cây. **Trò 2:** thí nghiệm hai cây đậu. Cây A luôn được đủ mọi thứ. Con đổi **một thứ** cho cây B, rồi cho qua từng ngày.',
          'There are two games. **Game 1:** put the 5 parts in the right places. **Game 2:** a test with two bean plants. Plant A always gets everything. You change **one thing** for plant B, then skip day by day.'),
        widget: 's3-plant-parts/plant-lab',
        tasks: [
          { id: 'build', auto: true, text: q('Trò 1: ghép đủ rễ, thân, lá, hoa, quả. Đọc việc của từng bộ phận.', 'Game 1: place the root, stem, leaf, flower and fruit. Read what each part does.') },
          { id: 'dry', auto: true, text: q('Trò 2: chọn “Không tưới” cho cây B. Qua 3 ngày trở lên. Cây B thế nào?', 'Game 2: choose “No water” for plant B. Go to day 3 or later. What happens to B?') },
          { id: 'dark', auto: true, text: q('Cho B nước lại, rồi chọn “Trong tối”. Qua 7 ngày. Cây nào cao hơn? Lá màu gì?', 'Give B water again, then choose “Dark”. Go to day 7. Which plant is taller? What colour are the leaves?') },
          { id: 'minerals', auto: true, text: q('Cho B nắng lại, rồi chọn “Cát thiếu khoáng”. Ngày 3 có khác không? Ngày 10 thì sao?', 'Give B light again, then choose “Poor sand”. Is it different on day 3? And on day 10?') },
          { id: 'too-much', auto: true, text: q('Thử “Ngập úng” hoặc “Quá nhiều phân”. Qua 5 ngày. Nhiều quá có tốt không?', 'Try “Flooded” or “Too much fertiliser”. Go to day 5. Is more always better?') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Ở trò 2, cây A luôn khoẻ. Cây B thiếu một thứ là yếu đi. Vậy cây cần **nước, ánh sáng, không khí và chất khoáng**. Mỗi lần chỉ đổi **một thứ**, ta mới biết thứ nào làm cây yếu.',
            'In game 2, plant A stayed healthy. When B missed one thing, it got weak. So a plant needs **water, light, air and minerals**. Change only **one thing** at a time, so you know which one made the plant weak.') },
          { type: 'figure', svg: figWeek,
            alt: q('Sau một tuần. Cây A thấp hơn, lá xanh, thân chắc. Cây B trong tối cao hơn, thân mảnh, lá nhỏ màu vàng.', 'After one week. Plant A is shorter, green, with a strong stem. Plant B from the dark is taller, thin, with small yellow leaves.'),
            caption: q('Cao hơn chưa chắc khoẻ hơn.', 'Taller is not always healthier.') },
          { type: 'chain', title: q('Vì sao cây trong tối lại cao hơn?', 'Why does the plant in the dark grow taller?'), items: [
            q('Hạt đậu có sẵn một ít thức ăn để dành.', 'A bean seed holds a little stored food.'),
            q('Trong tối, cây dùng thức ăn đó để vươn thật nhanh. Nó đang tìm ánh sáng.', 'In the dark, the plant uses that food to stretch up fast. It is looking for light.'),
            q('Không có ánh sáng, lá không làm được thức ăn mới. Lá cũng không xanh được.', 'With no light, the leaves cannot make new food. They cannot turn green either.'),
            q('Hết thức ăn để dành, cây yếu dần rồi chết. Vậy cây cần ánh sáng.', 'When the stored food runs out, the plant gets weak and dies. So plants need light.')
          ] },
          { type: 'callout', kind: 'real', text: q('Giá đỗ con ăn được ủ trong chỗ tối. Vì thế giá dài, trắng, mềm. Đó là cây đậu xanh còn non.',
            'The bean sprouts you eat are grown in the dark. That is why they are long, white and soft. They are young mung bean plants.') },
          { type: 'figure', svg: figPath,
            alt: q('Một cây. Mũi tên xanh dương đi từ rễ, lên thân, tới lá. Nắng chiếu vào lá. Một loại khí từ không khí đi vào lá. Lá nhả khí ô-xi ra.', 'A plant. A blue arrow goes from the roots, up the stem, to the leaves. Light shines on a leaf. A gas from the air goes into the leaf. The leaf gives off oxygen.'),
            caption: q('Nước đi từ rễ lên lá. Lá làm thức ăn.', 'Water goes from the roots to the leaves. Leaves make food.') },
          { type: 'chain', title: q('Mỗi bộ phận làm việc gì?', 'What does each part do?'), items: [
            q('**Rễ** bám chặt vào đất. Rễ hút nước và chất khoáng.', '**Roots** grip the soil. They take in water and minerals.'),
            q('**Thân** nâng lá lên cao. Thân dẫn nước từ rễ lên lá.', 'The **stem** lifts the leaves up high. It carries water from the roots to the leaves.'),
            q('**Lá** đón ánh sáng. Lá lấy một loại khí từ không khí.', '**Leaves** catch light. They take in a gas from the air.'),
            q('Có ánh sáng, lá dùng nước và khí đó làm ra thức ăn. Lá nhả ra khí ô-xi (oxygen).', 'With light, leaves use water and that gas to make food. They give off oxygen.'),
            q('Thức ăn đi khắp cây, nuôi rễ, thân, hoa, quả. **Hoa** sau này thành **quả**. Trong quả có **hạt**.', 'The food travels to feed the roots, stem, flowers and fruit. A **flower** later becomes a **fruit**. Inside the fruit are **seeds**.')
          ] },
          { type: 'check', question: { id: 'c-roots', type: 'mcq',
            prompt: q('Nhổ cây rau lên, rễ đứt hết. Đất vẫn ướt. Vì sao rau héo?', 'You pull up a vegetable and all its roots break. The soil is still wet. Why does it wilt?'),
            options: [
              { text: q('Không còn rễ để hút nước', 'No roots left to take in water'), correct: true, feedback: q('Đúng. Nước vào cây qua rễ. Mất rễ thì nước trong đất không vào được.', 'Yes. Water gets into the plant through the roots. Without roots, the water in the soil cannot get in.') },
              { text: q('Lá bị mất hết ánh sáng nên héo', 'The leaves lost all their light'), feedback: q('Nắng vẫn chiếu vào lá. Cây héo vì thiếu nước, không phải vì thiếu nắng.', 'The sun still shines on the leaves. The plant wilts from lack of water, not lack of light.') },
              { text: q('Đất ướt quá làm thân bị úng', 'The wet soil drowned the stem'), feedback: q('Thân đã được nhổ khỏi đất rồi. Vấn đề là nước không vào được cây.', 'The stem is out of the soil now. The problem is that water cannot get into the plant.') }
            ],
            explain: q('Rễ là cửa cho nước đi vào cây.', 'Roots are the door that lets water into the plant.') } },
          { type: 'callout', kind: 'myth', text: q('**“Ban đêm cây cũng nhả khí ô-xi.”** Chưa đúng. Lá chỉ làm thức ăn và nhả ô-xi khi có ánh sáng. Cây thì thở cả ngày lẫn đêm, giống con.',
            '**“Plants give off oxygen at night too.”** Not true. Leaves make food and give off oxygen only when there is light. But plants breathe day and night, like you.') },
          { type: 'callout', kind: 'myth', text: q('**“Cây ăn đất.”** Chưa đúng. Cây lớn lên rất nhiều mà đất trong chậu gần như không vơi. Thức ăn do lá làm ra. Đất giữ cây và cho nước, chất khoáng.',
            '**“Plants eat soil.”** Not true. A plant grows a lot, but the soil in its pot hardly goes down. The food is made by the leaves. Soil holds the plant and gives water and minerals.') },
          { type: 'chain', title: q('Vì sao người trồng lúa phải bón phân?', 'Why do rice farmers use fertiliser?'), items: [
            q('Chất khoáng là những chất rất nhỏ trong đất. Chúng tan trong nước.', 'Minerals are tiny things in the soil. They dissolve in water.'),
            q('Rễ hút chất khoáng vào cùng với nước. Cây cần **đủ** chất khoáng để lớn.', 'Roots take in minerals with the water. A plant needs **enough** minerals to grow.'),
            q('Thiếu chất khoáng, cây còi, lá vàng, ít hạt. Dù có đủ nắng và nước.', 'Without enough minerals, a plant stays small, turns yellow and gives little grain. Even with enough sun and water.'),
            q('Mỗi vụ lúa lấy đi chất khoáng của ruộng. Người trồng bón phân để bổ sung chất khoáng cho đất.', 'Every rice crop takes minerals out of the field. Farmers add fertiliser to put minerals back into the soil.'),
            q('Bón **vừa đủ, đúng loại** cây cần. Bón quá nhiều sẽ hại rễ, như trong trò 2.', 'Use **just enough, of the right kind**. Too much hurts the roots, as in game 2.')
          ] },
          { type: 'check', question: { id: 'c-minerals', type: 'mcq',
            prompt: q('Cây B trồng trong cát thiếu khoáng. Đủ nước, đủ nắng. Sau 10 ngày, cây thế nào?', 'Plant B grows in poor sand, with enough water and sun. What is it like after 10 days?'),
            options: [
              { text: q('Còi hơn, lá vàng nhạt', 'Smaller, with pale yellow leaves'), correct: true, feedback: q('Đúng. Đủ nước và nắng vẫn chưa đủ. Cây còn cần chất khoáng.', 'Yes. Water and sun are not enough. A plant also needs minerals.') },
              { text: q('Khoẻ như cây A, vì đủ nước và nắng', 'As healthy as A, with water and sun'), feedback: q('Mấy ngày đầu thì giống. Nhưng ở trò 2, đến ngày 10 cây B còi và vàng. Cây còn cần chất khoáng.', 'For the first days, yes. But in game 2, by day 10 plant B was small and yellow. It needs minerals too.') },
              { text: q('Héo khô ngay hôm sau', 'Wilts and dries out the next day'), feedback: q('Cây vẫn có nước nên không héo ngay. Thiếu chất khoáng làm cây lớn chậm, lá vàng dần.', 'The plant still has water, so it does not wilt at once. Few minerals make it grow slowly and turn yellow.') }
            ],
            explain: q('Cây cần đủ cả nước, ánh sáng, không khí và chất khoáng.', 'A plant needs enough water, light, air and minerals, all together.') } },
          { type: 'callout', kind: 'myth', text: q('**“Rễ chỉ để giữ cây. Tưới càng nhiều càng tốt.”** Chưa đúng. Rễ còn hút nước, và rễ cũng cần không khí. Chậu ngập nước lâu, rễ thiếu không khí sẽ thối. Lúa, rau muống thì có cách riêng để sống trong nước.',
            '**“Roots only hold the plant. More water is always better.”** Not true. Roots also take in water, and they need air too. In a pot that stays flooded, roots lack air and rot. Rice and water spinach have their own ways to live in water.') },
          { type: 'text', text: q('Rễ có hai kiểu. **Rễ cọc** có một rễ to, mọc nhiều rễ con, như cây xoài, cây đậu. **Rễ chùm** có nhiều rễ nhỏ dài gần bằng nhau, như cây lúa, cây hành.',
            'Roots come in two kinds. A **taproot** has one big root with many small ones, like a mango tree or a bean. **Fibrous roots** are many thin roots of about the same size, like rice or spring onion.') },
          { type: 'callout', kind: 'model', text: q('Trò chơi là hình vẽ đơn giản. Số ngày và số cm chỉ để so sánh. Cây thật lớn nhanh hay chậm còn tuỳ loại cây và thời tiết.',
            'The games are simple drawings. The days and centimetres are only for comparing. Real plants grow faster or slower depending on the kind of plant and the weather.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ cả bài. Giữa là cái cây. Bên trái: lá làm thức ăn, thân nâng cây và dẫn nước, rễ bám đất và hút nước. Bên phải: hoa thành quả, hạt mọc cây mới, cây không ăn đất. Dưới cùng: cây cần nước vừa đủ, ánh sáng, không khí, chất khoáng.',
            'Map of the lesson. A plant in the middle. Left: leaves make food, the stem holds up and carries water, roots grip the soil and take in water. Right: flowers become fruit, seeds grow new plants, plants do not eat soil. Bottom: a plant needs the right amount of water, light, air and minerals.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          q('Rễ bám đất, hút nước và chất khoáng. Thân nâng cây, dẫn nước lên lá.', 'Roots grip the soil and take in water and minerals. The stem holds the plant up and carries water to the leaves.'),
          q('Lá đón ánh sáng, làm ra thức ăn cho cây và nhả khí ô-xi.', 'Leaves catch light, make the plant’s food and give off oxygen.'),
          q('Hoa sau này thành quả. Hạt trong quả mọc thành cây mới.', 'A flower later becomes a fruit. The seeds inside grow into new plants.'),
          q('Cây cần nước, ánh sáng, không khí và chất khoáng. Thiếu một thứ, cây yếu đi.', 'A plant needs water, light, air and minerals. Without one of them, it gets weak.'),
          q('Nước và phân bón đều phải vừa đủ. Thiếu hay thừa đều hại cây.', 'Water and fertiliser must both be just right. Too little or too much both hurt.'),
          q('Thử cho công bằng: mỗi lần chỉ đổi một thứ.', 'For a fair test, change only one thing at a time.')
        ],
        links: [
          { lesson: 's3-day-night', note: q('Lá chỉ làm thức ăn khi có ánh sáng. Bài ngày và đêm giải thích vì sao có lúc sáng, lúc tối.', 'Leaves make food only when there is light. The day and night lesson explains why it is sometimes light and sometimes dark.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-jobs', type: 'classify', kind: 'explain',
            prompt: q('Việc này là của bộ phận nào?', 'Which part does this job?'),
            buckets: [{ id: 'root', label: q('Rễ', 'Root') }, { id: 'stem', label: q('Thân', 'Stem') }, { id: 'leaf', label: q('Lá', 'Leaf') }, { id: 'flower', label: q('Hoa và quả', 'Flower and fruit') }],
            items: [
              { text: q('Hút nước từ đất', 'Takes in water from the soil'), bucket: 'root', feedback: q('Rễ nằm trong đất nên hút được nước ở đó.', 'Roots are in the soil, so they take in the water there.') },
              { text: q('Bám chặt đất cho cây khỏi đổ', 'Grips the soil so the plant does not fall'), bucket: 'root', feedback: q('Rễ bám đất như cái neo giữ thuyền.', 'Roots hold the soil like an anchor holds a boat.') },
              { text: q('Dẫn nước lên cao', 'Carries water up high'), bucket: 'stem', feedback: q('Thân nối rễ với lá. Nước đi theo thân lên lá.', 'The stem joins roots to leaves. Water travels up it to the leaves.') },
              { text: q('Nâng lá lên đón nắng', 'Lifts the leaves up to the sun'), bucket: 'stem', feedback: q('Thân đưa lá lên cao, chỗ có nhiều nắng.', 'The stem raises the leaves high, where there is more sun.') },
              { text: q('Làm ra thức ăn cho cây', 'Makes food for the plant'), bucket: 'leaf', feedback: q('Lá dùng ánh sáng để làm thức ăn.', 'Leaves use light to make food.') },
              { text: q('Nhả khí ô-xi khi có nắng', 'Gives off oxygen in sunlight'), bucket: 'leaf', feedback: q('Khi làm thức ăn, lá nhả khí ô-xi ra không khí.', 'While making food, leaves give off oxygen into the air.') },
              { text: q('Chứa hạt để mọc cây mới', 'Holds seeds for new plants'), bucket: 'flower', feedback: q('Hoa thành quả. Trong quả có hạt.', 'The flower becomes a fruit, with seeds inside.') }
            ],
            explain: q('Mỗi bộ phận có việc riêng. Cây cần tất cả cùng làm việc.', 'Each part has its own job. The plant needs them all working together.') },

          { id: 'p-water-path', type: 'order', kind: 'explain',
            prompt: q('Nước đi qua cây theo thứ tự nào? Xếp từ đầu đến cuối.', 'In what order does water travel through a plant? Put it from start to end.'),
            items: [
              { text: q('Nước ở trong đất', 'Water is in the soil') },
              { text: q('Rễ hút nước vào', 'Roots take the water in') },
              { text: q('Thân dẫn nước lên', 'The stem carries it up') },
              { text: q('Lá dùng nước làm thức ăn', 'Leaves use it to make food') }
            ],
            wrongFeedback: q('Nghĩ xem: nước bắt đầu ở đâu? Ai hút nó vào? Ai đưa nó lên?', 'Think: where does the water start? Who takes it in? Who carries it up?'),
            explain: q('Đất, rễ, thân, lá. Nước luôn vào cây qua rễ trước.', 'Soil, root, stem, leaf. Water enters the plant through the roots first.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Tí nói: “Cây trong tối cao hơn. Vậy cây không cần ánh sáng.” Tí sai ở đâu?', 'Ti says: “The plant in the dark is taller. So plants do not need light.” What is wrong?'),
            options: [
              { text: q('Cao hơn nhưng yếu, rồi sẽ chết', 'Taller but weak, and it will die'), correct: true, feedback: q('Đúng. Cây vươn dài để tìm ánh sáng. Lá vàng, không làm được thức ăn.', 'Yes. The plant stretches to find light. Its leaves are yellow and cannot make food.') },
              { text: q('Tí đúng, cây cao hơn là khoẻ hơn', 'Ti is right, taller means healthier'), feedback: q('Nhìn lại cây B ở trò 2: cao nhưng thân mảnh, lá vàng. Đến ngày 14 nó rũ xuống.', 'Look again at plant B in game 2: tall, but thin with yellow leaves. By day 14 it flops over.') },
              { text: q('Cây trong tối thật ra thấp hơn', 'The plant in the dark is really shorter'), feedback: q('Cây trong tối đúng là cao hơn. Thước đo ở trò 2 cho thấy điều đó. Cái sai nằm ở chỗ khác.', 'The plant in the dark really is taller. The ruler in game 2 shows it. The mistake is somewhere else.') }
            ],
            explain: q('Phải xem cả màu lá và độ chắc của thân, không chỉ chiều cao.', 'Look at leaf colour and how strong the stem is, not only the height.') },

          { id: 'p-soil', type: 'mcq', kind: 'explain',
            prompt: q('Cây xoài con lớn lên nhiều. Đất trong chậu gần như không vơi. Vì sao?', 'A young mango tree grows a lot, but the soil in its pot hardly goes down. Why?'),
            options: [
              { text: q('Rễ ăn đất rồi mọc thêm đất mới', 'Roots eat soil and new soil grows back'), feedback: q('Đất không tự mọc thêm. Nếu cây ăn đất thì chậu phải vơi đi nhiều.', 'Soil does not grow back. If plants ate soil, the pot would go down a lot.') },
              { text: q('Lá làm thức ăn từ nước và khí', 'Leaves make food from water and a gas'), correct: true, feedback: q('Đúng. Cây không ăn đất. Lá làm thức ăn nhờ ánh sáng.', 'Yes. Plants do not eat soil. Leaves make food using light.') },
              { text: q('Cây chỉ ăn phân bón, không ăn đất', 'It eats only fertiliser, not soil'), feedback: q('Phân bón thêm chất khoáng cho đất. Cây cần chất khoáng, nhưng thức ăn chính vẫn do lá làm.', 'Fertiliser adds minerals to the soil. Plants need minerals, but the food itself is made by the leaves.') }
            ],
            explain: q('Thức ăn của cây do lá làm ra. Đất cho nước và chất khoáng.', 'A plant’s food is made by its leaves. Soil gives water and minerals.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Sâu ăn hết lá của cây rau. Cây vẫn có nắng và nước. Rồi sao?', 'Caterpillars eat all the leaves of a vegetable plant. It still has sun and water. What next?'),
            options: [
              { text: q('Rễ sẽ làm thức ăn thay cho lá', 'The roots will make the food instead'), feedback: q('Rễ nằm dưới đất tối. Rễ hút nước, không làm thức ăn nhờ nắng.', 'Roots are down in the dark soil. They take in water but do not make food with light.') },
              { text: q('Cây yếu dần vì không còn lá', 'It gets weak, because the leaves are gone'), correct: true, feedback: q('Đúng. Lá là nơi làm thức ăn. Mất lá thì cây đói dần.', 'Yes. Leaves are where food is made. Without them the plant slowly starves.') },
              { text: q('Cây lớn nhanh hơn vì đỡ nặng', 'It grows faster, because it is lighter'), feedback: q('Lá không làm cây nặng nề. Lá là nhà bếp, mất lá thì không có thức ăn.', 'Leaves are not a load. They are the kitchen; with no leaves there is no food.') }
            ],
            explain: q('Lá là nhà bếp của cây.', 'Leaves are the plant’s kitchen.') },

          { id: 'p-cup', type: 'mcq', kind: 'predict', figure: { svg: figCup,
              alt: q('Hai bông hoa trắng. Bông ở cốc nước lã vẫn trắng. Bông ở cốc nước pha màu xanh có cánh ngả xanh.', 'Two white flowers. The one in plain water stays white. The one in blue water has bluish petals.') },
            prompt: q('Sau một ngày, chỉ hoa ở cốc 2 ngả xanh. Điều này cho thấy gì?', 'After a day, only the flower in cup 2 turns blue. What does this show?'),
            options: [
              { text: q('Thân dẫn nước lên tới hoa', 'The stem carries water up to the flower'), correct: true, feedback: q('Đúng. Nước màu đi theo thân lên cánh hoa. Màu giúp ta thấy đường đi của nước.', 'Yes. The coloured water climbs the stem to the petals. The colour lets us see where water goes.') },
              { text: q('Nắng làm cánh hoa đổi màu', 'Sunlight changes the petal colour'), feedback: q('Hai cốc cùng nắng, mà hoa ở cốc 1 vẫn trắng. Vậy không phải do nắng.', 'Both cups get the same sun, but the flower in cup 1 stays white. So it is not the sun.') },
              { text: q('Cánh hoa hút màu từ không khí', 'The petals take colour from the air'), feedback: q('Hai cốc cùng không khí, mà chỉ một bông đổi màu. Màu chỉ có trong nước cốc 2.', 'Both cups share the same air, but only one flower changed. The colour is only in cup 2’s water.') }
            ],
            explain: q('Cốc 1 là cốc để so sánh. Chỉ khác nhau ở màu nước.', 'Cup 1 is there to compare. The only difference is the water colour.') },

          { id: 'p-roots', type: 'classify', kind: 'real-world',
            prompt: q('Cây này có rễ cọc hay rễ chùm?', 'Does this plant have a taproot or fibrous roots?'),
            buckets: [{ id: 'tap', label: q('Rễ cọc', 'Taproot') }, { id: 'fib', label: q('Rễ chùm', 'Fibrous roots') }],
            items: [
              { text: q('Cây lúa', 'Rice'), bucket: 'fib', feedback: q('Nhổ cây lúa lên, con thấy một chùm rễ nhỏ như râu.', 'Pull up a rice plant and you see a bunch of thin roots, like a beard.') },
              { text: q('Cây hành', 'Spring onion'), bucket: 'fib', feedback: q('Gốc hành có nhiều rễ trắng nhỏ bằng nhau.', 'The base of a spring onion has many small white roots of the same size.') },
              { text: q('Cây ngô (bắp)', 'Corn'), bucket: 'fib', feedback: q('Cây bắp có nhiều rễ to gần bằng nhau, không có một rễ chính.', 'Corn has many roots of about the same size, with no single main root.') },
              { text: q('Cây xoài', 'Mango tree'), bucket: 'tap', feedback: q('Cây xoài có một rễ cái to cắm sâu xuống đất.', 'A mango tree has one big main root that goes deep.') },
              { text: q('Cây đậu xanh', 'Mung bean'), bucket: 'tap', feedback: q('Cây đậu con có một rễ chính, mọc ra nhiều rễ con.', 'A young bean plant has one main root with many side roots.') },
              { text: q('Cây cải', 'Mustard greens'), bucket: 'tap', feedback: q('Cây cải có một rễ chính ở giữa.', 'Mustard greens have one main root in the middle.') }
            ],
            explain: q('Rễ cọc: một rễ to và nhiều rễ con. Rễ chùm: nhiều rễ nhỏ gần bằng nhau.', 'Taproot: one big root with small ones. Fibrous: many thin roots of about the same size.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Nhà con có vài chậu cây trên ban công. Ngoài đồng, chú Tư đang trồng lúa. Con giúp mọi người nhé.', 'Your home has a few pots on the balcony. Out in the fields, Uncle Tu grows rice. Help everyone out.'),
        questions: [
          { id: 'a-balcony', type: 'mcq', kind: 'real-world',
            prompt: q('Chậu hoa trên ban công tưới ngày ba lần. Đất lúc nào cũng sũng nước. Lá vàng dần. Vì sao?', 'A flower pot on the balcony is watered three times a day. The soil is always soggy. The leaves slowly turn yellow. Why?'),
            options: [
              { text: q('Cây còn thiếu nước, phải tưới thêm', 'It still lacks water, so water it more'), feedback: q('Đất đã sũng nước rồi. Tưới thêm làm rễ càng thiếu không khí.', 'The soil is already soggy. More water leaves the roots even shorter of air.') },
              { text: q('Rễ ngập lâu nên thiếu không khí', 'The roots are flooded and lack air'), correct: true, feedback: q('Đúng. Rễ cũng cần không khí. Tưới ít lại, dùng chậu có lỗ thoát nước.', 'Yes. Roots need air too. Water less and use a pot with a drainage hole.') },
              { text: q('Ban công nhiều nắng quá nên lá vàng', 'The balcony is too sunny, so leaves yellow'), feedback: q('Lá cần ánh sáng để làm thức ăn. Ở đây đất sũng nước mới là điều lạ.', 'Leaves need light to make food. What is wrong here is the soggy soil.') }
            ],
            explain: q('Nước phải vừa đủ. Rễ cần cả nước và không khí.', 'Water must be just right. Roots need both water and air.') },

          { id: 'a-fert', type: 'mcq', kind: 'real-world',
            prompt: q('Ruộng chú Tư trồng nhiều vụ mà không bón phân. Lúa còi, lá vàng, dù đủ nước, đủ nắng. Chú nên làm gì?', 'Uncle Tu has grown many crops without fertiliser. The rice is small and yellow, with enough water and sun. What should he do?'),
            options: [
              { text: q('Bón phân vừa đủ, đúng loại lúa cần', 'Add the right fertiliser, just enough'), correct: true, feedback: q('Đúng. Các vụ lúa trước đã lấy đi chất khoáng. Bón phân đúng cách để bổ sung lại.', 'Yes. Earlier crops took minerals out of the soil. The right fertiliser puts them back.') },
              { text: q('Bón gấp ba lần cho lúa mau xanh', 'Use three times as much so it greens fast'), feedback: q('Nhiều quá sẽ hại rễ, như cây B ở trò 2. Còn phí tiền và làm bẩn nước kênh.', 'Too much hurts the roots, like plant B in game 2. It also wastes money and dirties the canal water.') },
              { text: q('Không cần bón, vì cây tự ăn đất', 'No need, the plants eat the soil'), feedback: q('Cây không ăn đất. Đất ruộng đã nghèo chất khoáng sau nhiều vụ.', 'Plants do not eat soil. After many crops the field is low in minerals.') }
            ],
            explain: q('Cây cần đủ chất khoáng. Bón phân vừa đủ, đúng loại để bổ sung cho đất.', 'Plants need enough minerals. Add the right fertiliser, in the right amount, to refill the soil.') },

          { id: 'a-dark', type: 'mcq', kind: 'real-world',
            prompt: q('Chậu cây để góc phòng tối đã lâu. Thân dài ra, nghiêng về cửa sổ. Lá vàng nhạt. Con làm gì?', 'A pot has stood in a dark corner for a long time. Its stem grows long and leans to the window. The leaves are pale. What do you do?'),
            options: [
              { text: q('Bón thêm thật nhiều phân cho xanh lại', 'Add lots of fertiliser to make it green'), feedback: q('Phân không thay được ánh sáng. Cây nghiêng về cửa sổ vì đang tìm ánh sáng.', 'Fertiliser cannot replace light. The plant leans to the window because it is looking for light.') },
              { text: q('Đưa cây ra chỗ có ánh sáng', 'Move it to a place with light'), correct: true, feedback: q('Đúng. Thân dài, lá nhạt là dấu hiệu thiếu ánh sáng, như cây B trong tối.', 'Yes. A long stem and pale leaves show it lacks light, like plant B in the dark.') },
              { text: q('Tưới thêm nước mỗi ngày hai lần', 'Water it twice a day'), feedback: q('Nước đủ rồi mà cây vẫn vàng. Tưới nhiều còn làm rễ thiếu không khí.', 'It already has water and is still pale. Extra water can leave the roots short of air.') }
            ],
            explain: q('Nhìn dấu hiệu để đoán cây thiếu gì: thân dài, lá nhạt là thiếu ánh sáng.', 'Read the signs to tell what is missing: a long stem and pale leaves mean too little light.') },

          { id: 'a-eat', type: 'classify', kind: 'real-world',
            prompt: q('Ở chợ, món này là bộ phận nào của cây?', 'At the market, which part of the plant is this food?'),
            buckets: [{ id: 'root', label: q('Rễ', 'Root') }, { id: 'stem', label: q('Thân', 'Stem') }, { id: 'leaf', label: q('Lá', 'Leaf') }, { id: 'fruit', label: q('Hoa hoặc quả', 'Flower or fruit') }],
            items: [
              { text: q('Củ cà rốt', 'Carrot'), bucket: 'root', feedback: q('Cà rốt là rễ phình to, chứa thức ăn để dành.', 'A carrot is a swollen root that stores food.') },
              { text: q('Củ khoai lang', 'Sweet potato'), bucket: 'root', feedback: q('Củ khoai lang là rễ phình to.', 'A sweet potato is a swollen root.') },
              { text: q('Cây mía', 'Sugarcane'), bucket: 'stem', feedback: q('Ta ép nước ngọt từ thân mía.', 'We press sweet juice from the cane, which is the stem.') },
              { text: q('Rau cải', 'Mustard greens'), bucket: 'leaf', feedback: q('Ta ăn lá của rau cải.', 'We eat the leaves of mustard greens.') },
              { text: q('Bông điên điển', 'Sesbania flowers'), bucket: 'fruit', feedback: q('Mùa nước nổi, bà con hái hoa điên điển vàng để nấu canh.', 'In the flood season, people pick yellow sesbania flowers for soup.') },
              { text: q('Trái xoài', 'Mango'), bucket: 'fruit', feedback: q('Xoài là quả, bên trong có hạt to.', 'A mango is a fruit with a big seed inside.') }
            ],
            explain: q('Ta ăn đủ các bộ phận của cây: rễ, thân, lá, hoa, quả.', 'We eat every part of plants: roots, stems, leaves, flowers and fruits.') }
        ],
        mission: q('**Thử ở nhà (nhờ người lớn giúp):**\n1. **Thân dẫn nước:** cắm một cọng cần tây (hoặc bông hoa trắng) vào cốc nước pha vài giọt màu thực phẩm. Cắm một cọng khác vào cốc nước lã để so sánh. Sau một ngày, nhìn lá và cánh hoa. Nhờ người lớn cắt ngang cọng để xem các chấm màu.\n2. **Cây cần ánh sáng:** gieo đậu xanh vào hai cốc có bông gòn ẩm. Một cốc để cạnh cửa sổ, một cốc úp thùng giấy cho tối. Tưới như nhau. Mỗi ngày đo chiều cao bằng thước và ghi màu lá.\nMàu thực phẩm có thể dính áo, nhớ rửa tay. Không ăn cây trong thí nghiệm.',
          '**Try at home (ask an adult to help):**\n1. **The stem carries water:** stand a celery stick (or a white flower) in a cup of water with a few drops of food colouring. Put another one in plain water to compare. After a day, look at the leaves and petals. Ask an adult to cut the stick across to see the coloured dots.\n2. **Plants need light:** sow mung beans in two cups with damp cotton wool. Put one by the window and cover the other with a cardboard box. Water them the same. Each day, measure the height with a ruler and note the leaf colour.\nFood colouring can stain clothes, so wash your hands. Do not eat the test plants.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'root-job', front: q('Rễ làm những việc gì?', 'What do roots do?'),
            back: q('Rễ bám đất giữ cây. Rễ hút nước và chất khoáng.', 'Roots grip the soil to hold the plant. They take in water and minerals.') },
          { id: 'stem-job', front: q('Vì sao hoa trắng cắm nước màu lại đổi màu?', 'Why does a white flower in coloured water change colour?'),
            back: q('Vì thân dẫn nước lên tới hoa. Màu đi theo nước.', 'Because the stem carries water up to the flower. The colour travels with the water.') },
          { id: 'leaf-job', front: q('Lá cần gì để làm thức ăn?', 'What do leaves need to make food?'),
            back: q('Ánh sáng, nước và một loại khí trong không khí. Khi làm thức ăn, lá nhả khí ô-xi.', 'Light, water and a gas from the air. While making food, leaves give off oxygen.') },
          { id: 'needs', front: q('Cây cần những gì để sống?', 'What does a plant need to live?'),
            back: q('Nước, ánh sáng, không khí và chất khoáng. Thiếu một thứ, cây yếu đi.', 'Water, light, air and minerals. Without one of them, it gets weak.') },
          { id: 'dark-tall', front: q('Cây trong tối cao hơn. Vì sao nó không khoẻ hơn?', 'The plant in the dark is taller. Why is it not healthier?'),
            back: q('Nó vươn dài để tìm ánh sáng, dùng hết thức ăn trong hạt. Lá vàng, không làm được thức ăn mới.', 'It stretches to find light and uses up the food in the seed. Its yellow leaves cannot make new food.') },
          { id: 'no-soil', front: q('Cây có ăn đất không? Làm sao biết?', 'Do plants eat soil? How do we know?'),
            back: q('Không. Cây lớn nhiều mà đất trong chậu gần như không vơi. Thức ăn do lá làm.', 'No. A plant grows a lot, but the soil in its pot hardly goes down. Leaves make the food.') },
          { id: 'fertiliser', front: q('Vì sao người trồng lúa bón phân? Bón bao nhiêu?', 'Why do rice farmers add fertiliser? How much?'),
            back: q('Để bổ sung chất khoáng mà các vụ lúa đã lấy đi. Bón vừa đủ, đúng loại; nhiều quá hại rễ.', 'To put back the minerals that earlier crops took away. Just enough, of the right kind; too much hurts the roots.') },
          { id: 'flood', front: q('Tưới thật nhiều có tốt cho cây không?', 'Is lots of water always good for a plant?'),
            back: q('Không. Đất ngập lâu, rễ thiếu không khí sẽ thối, lá vàng.', 'No. If the soil stays flooded, the roots lack air and rot, and the leaves turn yellow.') },
          { id: 'fair-test', front: q('Làm thí nghiệm với cây, vì sao chỉ đổi một thứ?', 'In a plant test, why change only one thing?'),
            back: q('Để biết chắc thứ nào làm cây thay đổi. Đổi hai thứ thì không biết do cái nào.', 'So we know for sure what made the change. Change two, and we cannot tell which.') },
          { id: 'day-night', front: q('Ban đêm lá có làm thức ăn không? Vì sao?', 'Do leaves make food at night? Why?'),
            back: q('Không, vì ban đêm không có ánh sáng Mặt Trời. Xem thêm bài ngày và đêm.', 'No, because there is no sunlight at night. See the day and night lesson.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
