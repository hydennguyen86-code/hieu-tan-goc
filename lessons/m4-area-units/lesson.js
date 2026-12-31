/* CHỜ ĐỐI CHIẾU SGK
 * m4-area-units — Đo diện tích: chọn ô vuông cỡ nào? (Toán 4 · Đơn vị đo diện tích: mm², dm², m²).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Không sao chép SGK, không dùng lại hình hay câu hỏi bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', TEAL = '#0f766e', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c', SLATE = '#475569';

  function spokenVi(s) {
    return String(s)
      .replace(/mm²/g, 'mi-li-mét vuông')
      .replace(/cm²/g, 'xăng-ti-mét vuông')
      .replace(/dm²/g, 'đề-xi-mét vuông')
      .replace(/m²/g, 'mét vuông')
      .replace(/(\d)\s*×\s*(\d)/g, '$1 nhân $2')
      .replace(/(\d)\s*:\s*(\d)/g, '$1 chia $2')
      .replace(/\s*=\s*/g, ' bằng ');
  }
  function spokenEn(s) {
    return String(s)
      .replace(/mm²/g, 'square millimetres')
      .replace(/cm²/g, 'square centimetres')
      .replace(/dm²/g, 'square decimetres')
      .replace(/m²/g, 'square metres')
      .replace(/(\d)\s*×\s*(\d)/g, '$1 times $2')
      .replace(/(\d)\s*÷\s*(\d)/g, '$1 divided by $2')
      .replace(/\s*=\s*/g, ' equals ');
  }
  function q(vi, en) {
    var obj = { vi: vi, en: en };
    if (/(mm²|cm²|dm²|m²)/.test(vi) || /(mm²|cm²|dm²|m²)/.test(en)) {
      obj.say = { vi: spokenVi(vi), en: spokenEn(en) };
    }
    return obj;
  }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- Hook figure: Green school mini football pitch (NOT in widget) ---------- */
  var figHook = (function () {
    var s = '';
    s += '<rect x="34" y="20" width="332" height="144" rx="8" fill="#22c55e" stroke="#15803d" stroke-width="3"/>';
    s += '<rect x="46" y="32" width="308" height="120" fill="none" stroke="#ffffff" stroke-width="2.5"/>';
    s += '<line x1="200" y1="32" x2="200" y2="152" stroke="#ffffff" stroke-width="2.5"/>';
    s += '<circle cx="200" cy="92" r="22" fill="none" stroke="#ffffff" stroke-width="2.5"/>';
    s += '<circle cx="200" cy="92" r="3.5" fill="#ffffff"/>';
    s += '<rect x="46" y="66" width="32" height="52" fill="none" stroke="#ffffff" stroke-width="2.5"/>';
    s += '<rect x="322" y="66" width="32" height="52" fill="none" stroke="#ffffff" stroke-width="2.5"/>';
    s += '<rect x="36" y="76" width="10" height="32" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>';
    s += '<rect x="354" y="76" width="10" height="32" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>';
    s += T(200, 198, 'Sân bóng mini của trường', 'School mini football pitch', { size: 22, weight: 800, fill: INK });
    return card(s, 240);
  })();

  /* ---------- Chain (4 visual cards) ---------- */
  var picChain1 = (function () {
    var s = '';
    s += '<rect x="34" y="54" width="22" height="22" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2"/>';
    s += '<text x="45" y="102" text-anchor="middle" font-size="20" font-weight="800" fill="' + AMBER + '">mm²</text>';
    s += '<rect x="116" y="42" width="34" height="34" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="133" y="102" text-anchor="middle" font-size="20" font-weight="800" fill="' + BLUE + '">cm²</text>';
    s += '<rect x="210" y="30" width="46" height="46" fill="#99f6e4" stroke="' + TEAL + '" stroke-width="2"/>';
    s += '<text x="233" y="102" text-anchor="middle" font-size="20" font-weight="800" fill="' + TEAL + '">dm²</text>';
    s += '<rect x="308" y="18" width="58" height="58" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<text x="337" y="102" text-anchor="middle" font-size="20" font-weight="800" fill="' + GREEN + '">m²</text>';
    s += T(200, 138, 'Bốn cỡ ô vuông (không đúng tỉ lệ)', 'Four square units (not to scale)', { size: 20, weight: 700, fill: INK });
    return card(s, 178);
  })();

  var picChain2 = (function () {
    var s = '', r, c;
    var ox = 140, oy = 18, cell = 12;
    s += '<rect x="' + ox + '" y="' + oy + '" width="120" height="120" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="2.5"/>';
    for (r = 1; r < 10; r++) {
      s += '<line x1="' + (ox + r * cell) + '" y1="' + oy + '" x2="' + (ox + r * cell) + '" y2="' + (oy + 120) + '" stroke="#5eead4" stroke-width="1"/>';
      s += '<line x1="' + ox + '" y1="' + (oy + r * cell) + '" x2="' + (ox + 120) + '" y2="' + (oy + r * cell) + '" stroke="#5eead4" stroke-width="1"/>';
    }
    s += T(200, 166, '10 hàng × 10 ô = 100 ô', '10 rows × 10 = 100 squares', { size: 22, weight: 800, fill: TEAL });
    return card(s, 208);
  })();

  var picChain3 = (function () {
    var s = '';
    s += '<rect x="24" y="20" width="352" height="114" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="200" y="54" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">1 cm² = 100 mm²</text>';
    s += '<text x="200" y="86" text-anchor="middle" font-size="22" font-weight="800" fill="' + TEAL + '">1 dm² = 100 cm²</text>';
    s += '<text x="200" y="118" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">1 m² = 100 dm²</text>';
    return card(s, 152);
  })();

  /** n squares of 1 dm² ruled into cm²; "half" fills only half of the last one. */
  function ruled(x, y, side, n, half, fill, col) {
    var g = '';
    for (var k = 0; k < n; k++) {
      var w = half && k === n - 1 ? side / 2 : side, x0 = x + k * (side + 6);
      g += '<rect x="' + x0 + '" y="' + y + '" width="' + w + '" height="' + side + '" fill="' + fill + '" stroke="' + col + '" stroke-width="2.5"/>';
      for (var i = 1; i < 10; i++) {
        if (i * side / 10 < w) g += '<line x1="' + (x0 + i * side / 10) + '" y1="' + y + '" x2="' + (x0 + i * side / 10) + '" y2="' + (y + side) + '" stroke="' + col + '" stroke-width="0.6"/>';
        g += '<line x1="' + x0 + '" y1="' + (y + i * side / 10) + '" x2="' + (x0 + w) + '" y2="' + (y + i * side / 10) + '" stroke="' + col + '" stroke-width="0.6"/>';
      }
    }
    return g;
  }
  var picChain4 = (function () {
    var s = ruled(24, 46, 74, 2, false, '#ccfbf1', TEAL) + ruled(240, 46, 74, 2, true, '#dbeafe', BLUE);
    s += '<text x="101" y="34" text-anchor="middle" font-size="22" font-weight="800" fill="' + TEAL + '">2 dm²</text><text x="300" y="34" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">150 cm²</text>';
    s += '<text x="200" y="156" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">200 cm² &gt; 150 cm²</text>';
    return card(s, 176);
  })();

  /* ---------- Question figures ---------- */
  var figC1 = (function () {
    var s = '';
    for (var i = 0; i < 4; i++) {
      var x = 28 + i * 88;
      s += '<rect x="' + x + '" y="26" width="76" height="76" rx="6" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="2.5"/>';
      s += '<text x="' + (x + 38) + '" y="72" text-anchor="middle" font-size="20" font-weight="800" fill="' + TEAL + '">1 dm²</text>';
    }
    s += T(200, 138, '4 dm² = ? cm²', '4 dm² = ? cm²', { size: 24, weight: 800, fill: INK });
    return card(s, 180);
  })();

  var figC2 = (function () {
    var s = '';
    s += '<rect x="64" y="24" width="272" height="78" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += '<text x="200" y="72" text-anchor="middle" font-size="26" font-weight="800" fill="' + AMBER + '">700 mm²</text>';
    s += T(200, 138, 'Đổi ngược sang cm²', 'Convert back to cm²', { size: 22, weight: 800, fill: INK });
    return card(s, 180);
  })();

  var figP1 = (function () {
    var s = '';
    s += '<rect x="22" y="24" width="166" height="106" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(105, 62, 'Bìa xanh', 'Blue card', { size: 22, weight: 800, fill: BLUE });
    s += '<text x="105" y="114" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">3 dm²</text>';
    s += '<rect x="212" y="24" width="166" height="106" rx="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>';
    s += T(295, 62, 'Bìa đỏ', 'Red card', { size: 22, weight: 800, fill: RED });
    s += '<text x="295" y="114" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">290 cm²</text>';
    return card(s, 150);
  })();

  var figP2 = (function () {
    var s = '<rect x="34" y="42" width="288" height="72" rx="4" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<text x="178" y="32" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">20 cm</text><text x="332" y="86" font-size="22" font-weight="800" fill="' + BLUE + '">5 cm</text>';
    s += T(200, 150, 'Đây có phải 1 dm² không?', 'Is this 1 dm²?', { size: 22, weight: 800, fill: INK });
    return card(s, 186);
  })();

  var figP3 = (function () {
    var s = '<rect x="92" y="92" width="54" height="54" rx="3" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2.5"/><text x="119" y="82" text-anchor="middle" font-size="22" font-weight="800" fill="' + AMBER + '">1 dm</text>';
    s += '<rect x="226" y="38" width="108" height="108" rx="3" fill="#99f6e4" stroke="' + TEAL + '" stroke-width="3"/><text x="280" y="28" text-anchor="middle" font-size="22" font-weight="800" fill="' + TEAL + '">2 dm</text>';
    s += T(119, 174, '36 viên', '36 tiles', { size: 22, weight: 800, fill: INK }) + T(280, 174, 'mấy viên?', 'how many?', { size: 22, weight: 800, fill: INK });
    return card(s, 210);
  })();

  var figP4 = (function () {
    var s = '';
    s += '<rect x="80" y="42" width="240" height="90" rx="4" fill="#ddd6fe" stroke="#ea580c" stroke-width="5"/>';
    s += '<text x="200" y="32" text-anchor="middle" font-size="22" font-weight="800" fill="#c2410c">8 cm</text>';
    s += '<text x="330" y="94" text-anchor="start" font-size="20" font-weight="800" fill="#c2410c">3 cm</text>';
    s += T(200, 166, 'Đường viền hay số ô bên trong?', 'Border length or inside squares?', { size: 20, weight: 800, fill: INK });
    return card(s, 206);
  })();

  var figA1 = (function () {
    var s = '';
    /* Wooden wardrobe front 18 dm tall × 10 dm wide */
    s += '<rect x="76" y="26" width="96" height="136" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>';
    s += '<line x1="124" y1="26" x2="124" y2="162" stroke="#78350f" stroke-width="2"/>';
    s += '<circle cx="116" cy="94" r="3.5" fill="#fef08a" stroke="#78350f" stroke-width="1.5"/>';
    s += '<circle cx="132" cy="94" r="3.5" fill="#fef08a" stroke="#78350f" stroke-width="1.5"/>';
    s += '<text x="124" y="20" text-anchor="middle" font-size="20" font-weight="800" fill="' + AMBER + '">10 dm</text>';
    s += '<text x="40" y="100" text-anchor="middle" font-size="20" font-weight="800" fill="' + AMBER + '">18 dm</text>';
    /* Paper sheet 12 dm² */
    s += '<rect x="238" y="44" width="118" height="94" rx="6" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(297, 74, '1 tờ giấy', '1 sheet', { size: 20, weight: 800, fill: BLUE });
    s += '<text x="297" y="126" text-anchor="middle" font-size="20" font-weight="800" fill="' + INK + '">12 dm²</text>';
    return card(s, 180);
  })();

  var figA2 = (function () {
    var s = '';
    s += '<rect x="34" y="48" width="198" height="112" rx="6" fill="#bae6fd" stroke="#0369a1" stroke-width="3"/>';
    s += '<line x1="100" y1="48" x2="100" y2="160" stroke="#7dd3fc" stroke-width="1.5"/>';
    s += '<line x1="166" y1="48" x2="166" y2="160" stroke="#7dd3fc" stroke-width="1.5"/>';
    s += '<line x1="34" y1="104" x2="232" y2="104" stroke="#7dd3fc" stroke-width="1.5"/>';
    s += '<text x="133" y="36" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">3 m</text>';
    s += '<text x="244" y="110" text-anchor="start" font-size="20" font-weight="800" fill="' + BLUE + '">2 m</text>';
    s += '<rect x="316" y="78" width="52" height="52" rx="4" fill="#fed7aa" stroke="#c2410c" stroke-width="2.5"/>';
    s += '<text x="342" y="68" text-anchor="middle" font-size="20" font-weight="800" fill="' + AMBER + '">2 dm</text>';
    s += T(200, 190, 'Viên gạch được vẽ to hơn', 'The tile is drawn larger', { size: 22, weight: 800, fill: INK });
    return card(s, 232);
  })();

  /* ---------- Summary 4-box map ---------- */
  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    var sq = function (x, y, w, fill, col) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" fill="' + fill + '" stroke="' + col + '" stroke-width="2"/>'; };
    var boxes = [
      { x: 10, y: 12, col: BLUE, bg: '#e0f2fe', vi: '1. Ô vuông', en: '1. Unit squares', v2: 'mm², cm², dm², m²', e2: 'mm², cm², dm², m²', pic: sq(34, 126, 10, '#fde68a', AMBER) + sq(56, 114, 22, '#bfdbfe', BLUE) + sq(90, 100, 36, '#99f6e4', TEAL) + sq(138, 86, 50, '#bbf7d0', GREEN) },
      { x: 204, y: 12, col: TEAL, bg: '#ccfbf1', vi: '2. Gấp 100', en: '2. Step × 100', v2: '10 hàng × 10 ô', e2: '10 rows × 10', pic: ruled(264, 72, 66, 1, false, '#ffffff', TEAL) },
      { x: 10, y: 214, col: GREEN, bg: '#dcfce7', vi: '3. Chọn cỡ', en: '3. Pick fit', v2: 'vật nhỏ hay lớn', e2: 'match object size', pic: '<ellipse cx="52" cy="308" rx="9" ry="5" fill="#fef3c7" stroke="#92400e" stroke-width="2"/><rect x="90" y="286" width="26" height="36" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="2"/><rect x="142" y="274" width="30" height="66" fill="#d97706" stroke="#78350f" stroke-width="2"/>' },
      { x: 204, y: 214, col: AMBER, bg: '#fef3c7', vi: '4. Cùng đơn vị', en: '4. Same unit', v2: 'đổi trước khi so', e2: 'convert first', pic: ruled(218, 276, 48, 1, false, '#ccfbf1', TEAL) + ruled(328, 276, 48, 1, true, '#dbeafe', BLUE) + '<text x="297" y="308" text-anchor="middle" font-size="28" font-weight="800" fill="' + INK + '">?</text>' }
    ];
    boxes.forEach(function (b) {
      s += '<rect class="sum-box" x="' + b.x + '" y="' + b.y + '" width="186" height="190" rx="14" fill="' + b.bg + '" stroke="' + b.col + '" stroke-width="2.5"/>';
      s += T(b.x + 93, b.y + 32, b.vi, b.en, { size: 22, weight: 800, fill: b.col });
      s += T(b.x + 93, b.y + 156, b.v2, b.e2, { size: 20, weight: 700, fill: INK });
      s += b.pic;
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm4-area-units',
    version: 1,
    minutes: 25,
    summary: q('Nhận biết mm², dm², m², đổi đơn vị diện tích theo bội số 100 và chọn đơn vị vừa cỡ vật.',
      'Understand mm², dm², m², convert area units by steps of 100, and pick fitting units for real objects.'),

    terms: [
      { vi: 'mi-li-mét vuông (mm²)', en: 'square millimetre (mm²)', note: q('diện tích hình vuông cạnh 1 mm; 1 cm² = 100 mm²', 'area of a 1 mm square; 1 cm² = 100 mm²') },
      { vi: 'đề-xi-mét vuông (dm²)', en: 'square decimetre (dm²)', note: q('diện tích hình vuông cạnh 1 dm; 1 dm² = 100 cm²', 'area of a 1 dm square; 1 dm² = 100 cm²') },
      { vi: 'mét vuông (m²)', en: 'square metre (m²)', note: q('diện tích hình vuông cạnh 1 m; 1 m² = 100 dm²', 'area of a 1 m square; 1 m² = 100 dm²') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Toán 4: Đề-xi-mét vuông, mét vuông, mi-li-mét vuông', 'Grade 4 Maths: Square units mm², dm², m² (Vietnamese)'),
        url: search('Toán lớp 4 đề xi mét vuông mét vuông mi li mét vuông') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Đơn vị đo diện tích và cách đổi (tiếng Anh)', 'Units of area mm², cm², m² explained (English)'),
        url: search('converting units of area square centimetres square metres primary') }
    ],

    steps: {
      /* 1. HOOK */
      hook: {
        scenario: q('Trường con sắp trải cỏ nhân tạo cho sân bóng mini và cần ghi rõ diện tích mặt sân.',
          'Your school is laying turf on its mini football pitch and needs to record the area clearly.'),
        figure: { svg: figHook, alt: q('Sân bóng đá mini màu xanh có vạch trắng và hai khung thành.', 'A green mini football pitch with white lines and two goals.') },
        prompt: q('Muốn đo diện tích sân bóng mini cho số đo gọn gàng, ta nên chọn đơn vị nào?',
          'To keep the area of the mini pitch tidy, which unit should you pick?'),
        options: [
          { text: q('Mi-li-mét vuông (mm²)', 'Square millimetres (mm²)') },
          { text: q('Mét vuông (m²)', 'Square metres (m²)') },
          { text: q('Xăng-ti-mét vuông (cm²)', 'Square centimetres (cm²)') }
        ],
        answer: 1,
        reveal: q('Sân bóng rộng hàng trăm mét vuông. Chọn m² giúp số đo gọn gàng; dùng cm² hay mm² sẽ ra số rất dài.',
          'A pitch is hundreds of square metres. Using m² stays tidy; cm² or mm² would give huge numbers.')
      },

      /* 2. EXPLORE */
      explore: {
        intro: q('**Lát ô & Chọn đơn vị:** lát từng hàng 10 ô để thấy vì sao gấp 100, chọn đơn vị cho 6 vật thật, rồi đoán số đo.',
          '**Tile & Pick:** tile rows of 10 to see why steps jump by 100, pick units for 6 real objects, then predict.'),
        widget: 'm4-area-units/tiles',
        tasks: [
          { id: 't-tile', auto: true, text: q('Lát kín 10 hàng và chọn đúng tổng số ô trong **Lát ô**.', 'Fill all 10 rows and pick the total in **Tile rows**.') },
          { id: 't-unit', auto: true, text: q('Chọn đúng đơn vị diện tích cho **3 vật** trong **Chọn đơn vị**.', 'Pick a fitting unit for **3 objects** in **Pick a unit**.') },
          { id: 't-predict', auto: true, text: q('Vào **Đoán số đo**, đoán 2 dm² đổi sang cm² lớn hơn hay nhỏ hơn 2.', 'Open **Predict number** and guess if 2 dm² in cm² is bigger or smaller.') }
        ]
      },

      /* 3. WHY */
      why: {
        blocks: [
          { type: 'chain', title: q('Bốn điều tạo nên bảng đơn vị diện tích', 'Four ideas behind area units'), items: [
            { svg: picChain1, alt: q('Bốn hình vuông tượng trưng mm², cm², dm², m² không đúng tỉ lệ thật.', 'Four squares representing mm², cm², dm², m² not to actual scale.'),
              text: q('Mỗi đơn vị là một ô vuông có cạnh dài đúng 1.', 'Each unit is a square with a side of exactly 1.') },
            { svg: picChain2, alt: q('Hình vuông chia thành 10 hàng, mỗi hàng 10 ô vuông nhỏ.', 'A square divided into 10 rows of 10 small squares.'),
              text: q('Cạnh gấp 10 nên lát được 10 hàng × 10 ô = 100 ô.', 'Side × 10 fits 10 rows of 10 squares = 100.') },
            { svg: picChain3, alt: q('Bảng đổi: 1 cm² = 100 mm², 1 dm² = 100 cm², 1 m² = 100 dm².', 'Table: 1 cm² = 100 mm², 1 dm² = 100 cm², 1 m² = 100 dm².') ,
              text: q('Hai đơn vị diện tích liền kề luôn gấp kém nhau 100 lần.', 'Neighbouring area units always differ by a factor of 100.') },
            { svg: picChain4, alt: q('Hai ô vuông 2 dm² và mảnh 150 cm²; đổi ra 200 cm² lớn hơn 150 cm².', 'Two squares of 2 dm² and a 150 cm² piece; converted, 200 cm² is more than 150 cm².'),
              text: q('Luôn đổi về cùng đơn vị trước khi so sánh hay tính.', 'Always convert to the same unit before comparing or adding.') }
          ] },

          { type: 'callout', kind: 'myth', text: q('**“1 dm = 10 cm nên 1 dm² = 10 cm².”** Sai! Diện tích tăng cả hai chiều nên 1 dm² = 100 cm².',
            '**“1 dm = 10 cm so 1 dm² = 10 cm².”** Wrong! Area grows both ways, so 1 dm² = 100 cm².') },

          { type: 'check', question: { id: 'm4au-c1', type: 'mcq',
            prompt: q('Tấm bảng nhỏ có diện tích 4 dm². Đổi sang cm² được bao nhiêu?',
              'A small board has an area of 4 dm². What is that in cm²?'),
            figure: { svg: figC1, alt: q('Bốn hình vuông 1 dm² xếp cạnh nhau và câu hỏi 4 dm² bằng bao nhiêu cm².', 'Four 1 dm² squares side by side asking how many cm² equal 4 dm².') },
            options: [
              { text: q('400 cm²', '400 cm²'), correct: true, feedback: { vi: 'Đúng rồi. Mỗi 1 dm² bằng 100 cm², nên 4 dm² = 400 cm².', en: 'Right. Each 1 dm² equals 100 cm², so 4 dm² = 400 cm².' } },
              { text: q('40 cm²', '40 cm²'), feedback: { vi: 'Một ô 1 dm² lát được mấy hàng ô 1 cm², mỗi hàng mấy ô?', en: 'How many rows of 1 cm² squares fit in 1 dm², and how many in a row?' } },
              { text: q('4 000 cm²', '4 000 cm²'), feedback: { vi: 'Nếu vậy mỗi ô 1 dm² phải chứa 1 000 ô. Con đếm lại số hàng và số ô mỗi hàng.', en: 'Then each 1 dm² would hold 1 000 squares. Count the rows and the squares in a row again.' } }
            ],
            explain: q('Vì 1 dm² = 100 cm² nên 4 dm² = 4 × 100 = 400 cm².',
              'Since 1 dm² = 100 cm², 4 dm² = 4 × 100 = 400 cm².') } },

          { type: 'check', question: { id: 'm4au-c2', type: 'mcq',
            prompt: q('Một nhãn dán có diện tích 700 mm². Đổi sang cm² được bao nhiêu?',
              'A sticker has an area of 700 mm². What is that in cm²?'),
            figure: { svg: figC2, alt: q('Nhãn dán ghi 700 mm² và yêu cầu đổi ngược sang cm².', 'A sticker showing 700 mm² to convert back into cm².') },
            options: [
              { text: q('70 cm²', '70 cm²'), feedback: { vi: 'Con xem lại: một ô 1 cm² chứa bao nhiêu ô 1 mm²?', en: 'Check again: how many 1 mm² squares fit in 1 cm²?' } },
              { text: q('7 000 cm²', '7 000 cm²'), feedback: { vi: 'Đổi sang đơn vị lớn hơn thì con số phải giảm đi, không tăng lên.', en: 'Converting to a larger unit makes the number smaller, not bigger.' } },
              { text: q('7 cm²', '7 cm²'), correct: true, feedback: { vi: 'Chính xác. 100 mm² = 1 cm², nên 700 mm² = 700 : 100 = 7 cm².', en: 'Exactly. 100 mm² = 1 cm², so 700 mm² = 700 ÷ 100 = 7 cm².' } }
            ],
            explain: q('Cứ 100 mm² tạo thành 1 cm², nên 700 mm² = 700 : 100 = 7 cm².',
              'Every 100 mm² makes 1 cm², so 700 mm² = 700 ÷ 100 = 7 cm².') } }
        ]
      },

      /* 4. SUMMARY */
      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô: 1. Bốn ô vuông đơn vị; 2. Mỗi bậc gấp 100; 3. Chọn đơn vị vừa cỡ vật; 4. Đổi cùng đơn vị trước khi so.',
            '4-box summary: 1. Four unit squares; 2. Steps of 100; 3. Match object size; 4. Convert to same unit first.'),
          caption: q('Bốn điều cần nhớ về đơn vị đo diện tích.', 'Four key ideas for units of area.') },
        keyPoints: [
          { svg: picChain1, alt: q('Bốn đơn vị diện tích mm², cm², dm², m².', 'Four area units mm², cm², dm², m².') ,
            text: q('Đơn vị diện tích là ô vuông.', 'Area units are unit squares.') },
          { svg: picChain2, alt: q('Lưới 10 × 10 = 100 ô vuông nhỏ.', 'A 10 by 10 grid of 100 squares.'),
            text: q('Cạnh gấp 10, diện tích gấp 100.', 'Side × 10 means area × 100.') },
          { svg: picChain3, alt: q('Bảng đổi giữa mm², cm², dm², m².', 'Conversion table for mm², cm², dm², m².') ,
            text: q('Đơn vị nhỏ hơn, số đo lớn hơn.', 'Smaller unit, larger number.') },
          { svg: picChain4, alt: q('Đổi 2 dm² thành 200 cm² rồi so với 150 cm².', 'Convert 2 dm² to 200 cm², then compare with 150 cm².'),
            text: q('Cùng đơn vị mới so sánh, tính.', 'Convert to same unit first.') }
        ],
        links: [
          { lesson: 'm3-perimeter-area', note: q('Ở bài Chu vi và diện tích, chu vi đo viền (cm), còn diện tích đếm ô vuông phủ mặt (cm²).', 'In Perimeter and area, perimeter measures the border (cm), while area counts surface squares (cm²).') }
        ]
      },

      /* 5. PRACTICE (4 MCQ questions) */
      practice: {
        questions: [
          { id: 'm4au-p1', type: 'mcq', kind: 'explain',
            prompt: q('Tấm bìa xanh có diện tích 3 dm², tấm bìa đỏ có diện tích 290 cm². Tấm nào lớn hơn?',
              'A blue card has area 3 dm² and a red card has area 290 cm². Which card is larger?'),
            figure: { svg: figP1, alt: q('Tấm bìa xanh ghi 3 dm² đặt cạnh tấm bìa đỏ ghi 290 cm².', 'Blue card labelled 3 dm² beside a red card labelled 290 cm².') },
            options: [
              { text: q('Tấm đỏ vì 290 lớn hơn 3', 'Red card as 290 > 3'), feedback: { vi: 'Hai tấm đang khác đơn vị (dm² và cm²), không so thẳng 290 với 3 được.', en: 'The units differ (dm² and cm²); you cannot compare 290 and 3 directly.' } },
              { text: q('Tấm xanh vì 300 > 290', 'Blue card as 300 > 290'), correct: true, feedback: { vi: 'Đúng rồi. Đổi 3 dm² = 300 cm²; vì 300 cm² > 290 cm² nên tấm xanh lớn hơn.', en: 'Right. Convert 3 dm² = 300 cm²; since 300 cm² > 290 cm², the blue card is larger.' } },
              { text: q('Tấm đỏ vì 290 > 30', 'Red card as 290 > 30'), feedback: { vi: 'Con đổi 3 dm² như đổi độ dài. Một ô 1 dm² có mấy ô 1 cm²?', en: 'You converted 3 dm² like a length. How many 1 cm² squares are in 1 dm²?' } }
            ],
            explain: q('Đổi về cùng đơn vị cm²: 3 dm² = 300 cm². Vì 300 cm² > 290 cm² nên tấm xanh lớn hơn.',
              'Convert to cm² first: 3 dm² = 300 cm². Because 300 cm² > 290 cm², the blue card is larger.') },

          { id: 'm4au-p2', type: 'mcq', kind: 'find-error',
            prompt: q('An cắt bìa chữ nhật 20 cm × 5 cm rồi nói: không phải 1 dm² vì không phải hình vuông. An sai ở đâu?',
              'An cuts a 20 cm × 5 cm rectangle and says it cannot be 1 dm² because it is not a square. What is wrong?'),
            figure: { svg: figP2, alt: q('Hình chữ nhật dài 20 cm, rộng 5 cm.', 'A rectangle 20 cm long and 5 cm wide.') },
            options: [
              { text: q('Chữ nhật 100 cm² vẫn là 1 dm²', '100 cm² rectangle is 1 dm²'), correct: true, feedback: { vi: 'Chính xác. 20 × 5 = 100 cm² = 1 dm². Mọi hình phủ đủ 100 cm² đều có diện tích 1 dm².', en: 'Exactly. 20 × 5 = 100 cm² = 1 dm². Any shape covering 100 cm² has area 1 dm².' } },
              { text: q('Phải cộng 20 + 5 ra 25 cm²', 'Must add 20 + 5 for 25 cm²'), feedback: { vi: 'Diện tích hình chữ nhật tính bằng dài nhân rộng, không phải dài cộng rộng.', en: 'Rectangle area is length times width, not length plus width.' } },
              { text: q('Chỉ hình vuông mới dùng dm²', 'Only squares can use dm²'), feedback: { vi: 'Hình chữ nhật, hình tam giác hay mảnh sân đều đo diện tích bằng dm² hay m² được.', en: 'Rectangles, triangles, and yards can all be measured in dm² or m².' } }
            ],
            explain: q('Diện tích hình chữ nhật là 20 × 5 = 100 cm² = 1 dm². Diện tích 1 dm² không bắt buộc phải là hình vuông.',
              'The rectangle area is 20 × 5 = 100 cm² = 1 dm². A 1 dm² area does not have to be square.') },

          { id: 'm4au-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Lát mảnh sân bằng gạch vuông cạnh 1 dm hết 36 viên. Nếu dùng gạch vuông cạnh 2 dm thì cần mấy viên?',
              'Paving a patch with 1 dm square tiles takes 36 tiles. How many 2 dm square tiles are needed instead?'),
            figure: { svg: figP3, alt: q('Viên gạch vuông 1 dm đặt cạnh viên gạch vuông 2 dm được chia thành 4 ô 1 dm.', 'A 1 dm square tile beside a 2 dm square tile divided into four 1 dm squares.') },
            options: [
              { text: q('18 viên gạch', '18 tiles'), feedback: { vi: 'Con vẽ viên cạnh 2 dm rồi kẻ thành các ô cạnh 1 dm. Có mấy ô?', en: 'Draw the 2 dm tile and rule it into 1 dm squares. How many are there?' } },
              { text: q('72 viên gạch', '72 tiles'), feedback: { vi: 'Viên gạch to hơn thì số viên cần lát phải ít đi, không tăng lên.', en: 'Bigger tiles mean fewer tiles are needed, not more.' } },
              { text: q('9 viên gạch', '9 tiles'), correct: true, feedback: { vi: 'Đúng rồi. Một viên 2 dm phủ bằng 4 viên 1 dm, nên cần 36 : 4 = 9 viên.', en: 'Right. One 2 dm tile covers 4 small tiles, so you need 36 ÷ 4 = 9 tiles.' } }
            ],
            explain: q('Diện tích mỗi viên mới là 2 × 2 = 4 dm², gấp 4 lần viên cũ nên số viên giảm 4 lần: 36 : 4 = 9 viên.',
              'Each new tile covers 2 × 2 = 4 dm², four times as much, so 36 ÷ 4 = 9 tiles are needed.') },

          { id: 'm4au-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Chu vi và diện tích: mảnh giấy dài 8 cm, rộng 3 cm. Dòng nào ghi đúng đơn vị của chu vi và diện tích?',
              'Connecting to Perimeter and area: a paper is 8 cm by 3 cm. Which line uses the right units?'),
            figure: { svg: figP4, alt: q('Hình chữ nhật dài 8 cm, rộng 3 cm có viền cam và mặt trong màu tím.', 'An 8 cm by 3 cm rectangle with an orange border and purple interior.') },
            options: [
              { text: q('Chu vi 22 cm², diện tích 24 cm', 'Perimeter 22 cm², area 24 cm'), feedback: { vi: 'Con đi một vòng quanh tờ giấy: đó là độ dài hay số ô vuông?', en: 'Go once round the paper: is that a length or a number of squares?' } },
              { text: q('Chu vi 22 cm, diện tích 24 cm²', 'Perimeter 22 cm, area 24 cm²'), correct: true, feedback: { vi: 'Đúng rồi. Chu vi là độ dài đường viền (cm), còn diện tích là số ô vuông (cm²).', en: 'Correct. Perimeter is border length (cm), while area counts squares (cm²).' } },
              { text: q('Chu vi 22 cm², diện tích 24 cm²', 'Perimeter 22 cm², area 24 cm²'), feedback: { vi: 'Con xem lại đơn vị của chu vi. Đo một sợi dây thì dùng đơn vị nào?', en: 'Check the unit of the perimeter. Which unit measures a piece of string?' } }
            ],
            explain: q('Chu vi = (8 + 3) × 2 = 22 cm (độ dài); diện tích = 8 × 3 = 24 cm² (số ô vuông).',
              'Perimeter = (8 + 3) × 2 = 22 cm (length); area = 8 × 3 = 24 cm² (squares).') }
        ]
      },

      /* 6. APPLY (2 real-world MCQ questions) */
      apply: {
        intro: q('Khi mua giấy dán tủ hay tính số viên gạch lát sân, chọn đúng đơn vị và đổi cùng đơn vị giúp con tính không bị thiếu hay thừa.',
          'When buying cabinet paper or paving tiles, converting to the same unit keeps your count accurate.'),
        questions: [
          { id: 'm4au-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Mặt trước tủ quần áo cao 18 dm, rộng 10 dm. Mỗi tờ giấy phủ 12 dm², cắt ghép không bỏ phí. Dán kín hết mấy tờ?',
              'A wardrobe front is 18 dm tall and 10 dm wide. Each sheet covers 12 dm² and no paper is wasted. How many sheets cover it?'),
            figure: { svg: figA1, alt: q('Mặt trước tủ gỗ cao 18 dm, rộng 10 dm đặt cạnh một tờ giấy dán 12 dm².', 'A wooden wardrobe front 18 dm by 10 dm beside one 12 dm² paper sheet.') },
            options: [
              { text: q('15 tờ giấy dán', '15 paper sheets'), correct: true, feedback: { vi: 'Đúng rồi. Diện tích mặt tủ là 18 × 10 = 180 dm², nên cần 180 : 12 = 15 tờ.', en: 'Right. The wardrobe front is 18 × 10 = 180 dm², so 180 ÷ 12 = 15 sheets.' } },
              { text: q('12 tờ giấy dán', '12 paper sheets'), feedback: { vi: 'Con thử: 12 tờ phủ được bao nhiêu dm²? So với mặt tủ xem đủ chưa.', en: 'Try it: how many dm² do 12 sheets cover? Is that enough for the front?' } },
              { text: q('18 tờ giấy dán', '18 paper sheets'), feedback: { vi: 'Con thử: 18 tờ phủ được bao nhiêu dm²? So với mặt tủ xem có thừa không.', en: 'Try it: how many dm² do 18 sheets cover? Is that more than the front?' } }
            ],
            explain: q('Diện tích mặt tủ là 18 × 10 = 180 dm². Số tờ giấy cần mua là 180 : 12 = 15 tờ.',
              'The wardrobe front area is 18 × 10 = 180 dm². Sheets needed: 180 ÷ 12 = 15.') },

          { id: 'm4au-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Mảnh sân nhỏ dài 3 m, rộng 2 m. Dùng gạch vuông cạnh 2 dm lát kín sân thì cần bao nhiêu viên gạch?',
              'A small yard is 3 m long and 2 m wide. How many 2 dm square tiles are needed to pave it?'),
            figure: { svg: figA2, alt: q('Mảnh sân hình chữ nhật dài 3 m, rộng 2 m đặt cạnh một viên gạch vuông cạnh 2 dm.', 'A 3 m by 2 m rectangular yard beside one 2 dm square tile.') },
            options: [
              { text: q('300 viên gạch', '300 tiles'), feedback: { vi: 'Viên gạch cạnh 2 dm phủ được mấy ô 1 dm²? Con vẽ thử nhé.', en: 'How many 1 dm² squares does a tile of side 2 dm cover? Try drawing it.' } },
              { text: q('15 viên gạch', '15 tiles'), feedback: { vi: 'Con xem lại 1 m² gồm mấy hàng ô 1 dm², mỗi hàng mấy ô.', en: 'Check how many rows of 1 dm² squares make 1 m², and how many in a row.' } },
              { text: q('150 viên gạch', '150 tiles'), correct: true, feedback: { vi: 'Chính xác. Sân rộng 6 m² = 600 dm²; mỗi viên 4 dm² nên cần 600 : 4 = 150 viên.', en: 'Exactly. The yard is 6 m² = 600 dm²; each tile is 4 dm², so 600 ÷ 4 = 150 tiles.' } }
            ],
            explain: q('Diện tích sân: 3 × 2 = 6 m² = 600 dm². Mỗi viên gạch: 2 × 2 = 4 dm². Số viên: 600 : 4 = 150 viên.',
              'Yard area: 3 × 2 = 6 m² = 600 dm². Each tile: 2 × 2 = 4 dm². Count: 600 ÷ 4 = 150 tiles.') }
        ],
        mission: q('**Thử ở nhà:** đo chiều dài, chiều rộng mặt bàn học theo đề-xi-mét rồi nhân lại để ước lượng diện tích mặt bàn bằng dm².',
          '**Try at home:** measure your study desk length and width in decimetres, then multiply to estimate its area in dm².')
      },

      /* 7. REVIEW (5 cards) */
      review: {
        cards: [
          { id: 'r-def', front: q('1 mm², 1 dm², 1 m² là diện tích của hình gì?', 'What shapes have areas of 1 mm², 1 dm², and 1 m²?'),
            back: q('Là diện tích hình vuông có cạnh lần lượt là 1 mm, 1 dm, 1 m.', 'Squares with sides of 1 mm, 1 dm, and 1 m.') },
          { id: 'r-100', front: q('Vì sao 1 dm² = 100 cm² chứ không phải 10 cm²?', 'Why is 1 dm² = 100 cm² and not 10 cm²?'),
            back: q('Vì cạnh dài 10 cm nên xếp được 10 hàng, mỗi hàng 10 ô: 10 × 10 = 100 ô.', 'A 10 cm side fits 10 rows of 10 squares: 10 × 10 = 100.') },
          { id: 'r-dir', front: q('Khi đổi sang đơn vị nhỏ hơn, số đo tăng hay giảm?', 'When converting to a smaller unit, does the number grow or shrink?'),
            back: q('Số đo tăng lên (nhân 100 mỗi bậc), vì ô nhỏ hơn cần nhiều ô hơn.', 'The number grows (× 100 per step), because smaller squares take more to cover.') },
          { id: 'r-fit', front: q('Chọn đơn vị diện tích thế nào cho hợp lý?', 'How do you choose a fitting area unit?'),
            back: q('Vật tí hon dùng mm²; tem, vở dùng cm² hay dm²; nền phòng, sân dùng m².', 'Tiny items use mm²; stamps and books use cm² or dm²; floors and yards use m².') },
          { id: 'r-cmp', front: q('Trước khi so sánh hoặc tính số viên gạch lát sân, cần làm gì đầu tiên?', 'Before comparing areas or counting paving tiles, what must you do first?'),
            back: q('Đổi tất cả số đo về cùng một đơn vị diện tích.', 'Convert all measurements to the same area unit.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
