/* c6-materials — Một số vật liệu và nguyên liệu
 * (KHTN 6, Chương III Bài 12–13, Kết nối tri thức; trang 42–49).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 16;
    var enSz = Math.max(15, Math.round(sz * 0.92));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + Math.round(sz * 1.08)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* 1. Hook figure (distinct from why figures): Cooking pot with metal body and plastic/wood handle */
  function picHook() {
    var s = T(180, 22, 'Thân nồi kim loại, quai bằng nhựa', 'Metal pot body, plastic handle', { size: 15, weight: 800 });
    /* Metal pot body */
    s += '<rect x="112" y="88" width="136" height="74" rx="10" fill="#cbd5e1" stroke="' + BLUE + '" stroke-width="2.5"/>';
    /* Lid */
    s += '<rect x="104" y="76" width="152" height="14" rx="5" fill="#94a3b8" stroke="' + INK + '" stroke-width="2"/>';
    s += '<rect x="166" y="64" width="28" height="12" rx="4" fill="' + ORANGE + '"/>';
    /* Handles */
    s += '<rect x="74" y="102" width="38" height="18" rx="6" fill="' + ORANGE + '" stroke="#9a3412" stroke-width="2"/>';
    s += '<rect x="248" y="102" width="38" height="18" rx="6" fill="' + ORANGE + '" stroke="#9a3412" stroke-width="2"/>';
    s += T(180, 128, 'Kim loại', 'Metal', { size: 15, fill: '#1d4ed8' });
    s += T(74, 152, 'Quai nhựa', 'Plastic', { size: 15, fill: '#c2410c' });
    s += T(292, 152, 'Cầm êm tay', 'Safe grip', { size: 15, fill: '#c2410c' });
    return svgWrap(360, 198, s);
  }

  /* Why step 1: Conductors vs Insulators (circuit with 1.5 V battery) */
  function picConduct() {
    var s = T(180, 22, 'Thử tính dẫn điện bằng pin 1,5 V', 'Testing conductivity with a 1.5 V cell', { size: 15, weight: 800 });
    /* Left box: Metal */
    s += '<rect x="16" y="64" width="154" height="114" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<circle cx="93" cy="96" r="16" fill="#fde047" stroke="#ca8a04" stroke-width="2.2"/>';
    s += T(93, 134, 'Kim loại: đèn sáng', 'Metal: bulb lights', { size: 15, fill: '#1d4ed8' });
    /* Right box: Plastic / wood */
    s += '<rect x="190" y="64" width="154" height="114" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<circle cx="267" cy="96" r="16" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="2.2"/>';
    s += T(267, 134, 'Nhựa, gỗ: tắt', 'Plastic, wood: off', { size: 15, fill: '#c2410c' });
    return svgWrap(360, 196, s);
  }

  /* Why step 2: Raw materials -> Manufactured materials */
  function picRawToMat() {
    var s = T(180, 22, 'Nguyên liệu tạo nên vật liệu và sản phẩm', 'Raw materials make materials & goods', { size: 15, weight: 800 });
    /* Raw box */
    s += '<rect x="14" y="68" width="142" height="106" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(85, 96, 'Nguyên liệu', 'Raw material', { size: 15, fill: '#15803d' });
    s += T(85, 138, 'Quặng, đá vôi', 'Ore, limestone', { size: 15, fill: INK });
    /* Arrow */
    s += '<line x1="164" y1="120" x2="196" y2="120" stroke="' + ORANGE + '" stroke-width="3.5"/>';
    s += '<polygon points="196,113 210,120 196,127" fill="' + ORANGE + '"/>';
    /* Material box */
    s += '<rect x="214" y="68" width="132" height="106" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(280, 96, 'Vật liệu', 'Material', { size: 15, fill: '#1d4ed8' });
    s += T(280, 138, 'Thép, xi măng', 'Steel, cement', { size: 15, fill: INK });
    return svgWrap(360, 194, s);
  }

  /* Why step 3: 3R cycle (Reduce, Reuse, Recycle) */
  function pic3R() {
    var s = T(180, 22, 'Chu trình 3R bảo vệ môi trường', '3R cycle protects our environment', { size: 15, weight: 800 });
    var boxes = [
      { x: 14,  t: q('Giảm thiểu', 'Reduce'),  c: BLUE,   bg: '#eff6ff' },
      { x: 128, t: q('Tái sử dụng', 'Reuse'),  c: GREEN,  bg: '#f0fdf4' },
      { x: 242, t: q('Tái chế', 'Recycle'),    c: ORANGE, bg: '#fff7ed' }
    ];
    boxes.forEach(function (b) {
      s += '<rect x="' + b.x + '" y="66" width="104" height="72" rx="10" fill="' + b.bg + '" stroke="' + b.c + '" stroke-width="2.2"/>';
      s += T(b.x + 52, 98, b.t.vi, b.t.en, { size: 15, fill: b.c });
    });
    s += T(180, 168, 'Tiết kiệm tài nguyên hữu hạn', 'Save limited natural resources', { size: 15, fill: '#15803d' });
    return svgWrap(360, 204, s);
  }

  /* Connect figure: Solid materials (grade 6 states) -> uses */
  function picConnectStates() {
    var s = T(180, 22, 'Từ thể rắn (Bài 10) đến chọn vật liệu', 'From solids (L10) to choosing materials', { size: 15, weight: 800 });
    s += '<rect x="16" y="66" width="150" height="104" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(91, 96, 'Vật liệu rắn', 'Solid materials', { size: 15, fill: '#1d4ed8' });
    s += T(91, 138, 'Giữ hình dạng', 'Fixed shape', { size: 15, fill: INK });
    s += '<rect x="194" y="66" width="150" height="104" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(269, 96, 'Khác tính chất', 'Different traits', { size: 15, fill: '#15803d' });
    s += T(269, 138, 'Đàn hồi / giòn', 'Elastic / brittle', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Apply figure: Plastic bottle PETE (1) & waste sorting */
  function picApplyPETE() {
    var s = T(180, 22, 'Chai nhựa kí hiệu số 1 (PETE)', 'Plastic bottle marked #1 (PETE)', { size: 15, weight: 800 });
    /* Bottle outline */
    s += '<rect x="70" y="68" width="24" height="14" rx="3" fill="#94a3b8"/>';
    s += '<rect x="54" y="82" width="56" height="92" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<text x="82" y="136" text-anchor="middle" font-size="22" font-weight="800" fill="' + RED + '">1</text>';
    s += '<text x="82" y="158" text-anchor="middle" font-size="15" font-weight="800" fill="' + INK + '">PETE</text>';
    /* Warning text on right */
    s += T(238, 102, 'Chỉ dùng 1 lần', 'Single-use only', { size: 16, fill: RED });
    s += T(238, 146, 'Thu gom tái chế', 'Collect to recycle', { size: 15, fill: '#15803d' });
    return svgWrap(360, 196, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Vật liệu', 'Materials'),   n: q('kim loại, nhựa, kính, gốm, gỗ', 'metal, plastic, glass, ceramic'), c: BLUE },
      { t: q('Nguyên liệu', 'Raw mat.'), n: q('đá vôi, quặng, dầu mỏ, cát',    'limestone, ore, crude oil'),      c: GREEN },
      { t: q('Bền vững', 'Sustain.'),    n: q('chu trình 3R · dùng tiết kiệm', '3R cycle · use wisely'),          c: ORANGE }
    ];
    var s = T(180, 24, 'Sơ đồ vật liệu và nguyên liệu', 'Materials & raw materials map', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'c6-materials',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao dây điện có lõi kim loại nhưng vỏ bằng nhựa, và đá vôi hay quặng tự nhiên có khác gì vật liệu quanh ta?',
      'Why do wires have metal cores with plastic coats, and how do limestone and ores differ from everyday materials?'
    ),

    terms: [
      { vi: 'vật liệu', en: 'material', note: q('chất hoặc hỗn hợp một số chất dùng để chế tạo đồ vật, công trình (kim loại, nhựa, gỗ, thủy tinh, cao su, gốm sứ)', 'substance used to make objects and structures (metal, plastic, wood, glass, rubber, ceramic)') },
      { vi: 'nguyên liệu', en: 'raw material', note: q('vật chất lấy từ tự nhiên (đá vôi, quặng, dầu mỏ, cát) hoặc điều chế để sản xuất ra sản phẩm mới', 'natural or basic matter (limestone, ore, crude oil, sand) processed into new products') },
      { vi: 'quặng', en: 'ore', note: q('loại đất đá chứa các chất có giá trị với hàm lượng lớn, như quặng sắt, quặng bauxite', 'rock containing valuable minerals in high amounts, such as iron ore or bauxite') },
      { vi: 'chu trình 3R', en: '3R cycle', note: q('Reduce (giảm thiểu), Reuse (tái sử dụng), Recycle (tái chế) để bảo vệ môi trường', 'Reduce, Reuse, Recycle to protect the environment') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Một số vật liệu', en: 'Some materials' }, url: 'https://www.youtube.com/watch?v=Y0baIKE8GL4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Một số nguyên liệu', en: 'Some raw materials' }, url: 'https://www.youtube.com/watch?v=uE9OG5UF-2I' },
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-12-17', title: { vi: 'Vật liệu quanh em', en: 'Materials around you' }, url: 'https://www.youtube.com/watch?v=cmXwGuWcvXg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Properties of materials for kids (tiếng Anh)', 'Properties of materials for kids (English)'), url: search('properties of everyday materials conductors insulators kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Reduce Reuse Recycle 3R (tiếng Anh)', 'Reduce Reuse Recycle 3R (English)'), url: search('reduce reuse recycle 3R for kids science') }
    ],

    steps: {
      hook: {
        scenario: q('Khi mẹ nấu canh, thân nồi bằng kim loại rất nóng để truyền nhiệt làm chín thức ăn, nhưng hai quai cầm bên hông lại làm bằng nhựa cứng hoặc gỗ.',
          'When cooking soup, the metal pot body heats up fast to cook food, while the side handles are made of hard plastic or wood.'),
        figure: { svg: picHook(), alt: q('Chiếc nồi có thân bằng kim loại và hai quai cầm bằng nhựa để không bị bỏng tay.', 'Cooking pot with metal body and plastic handles to prevent burns.') },
        text: q('Vì sao người ta không làm luôn quai nồi bằng cùng một loại kim loại mỏng như thân nồi?', 'Why not make the handles out of the same thin metal as the pot body?'),
        prompt: q('Tính chất nào giúp nhựa hoặc gỗ thích hợp làm quai cầm nồi nấu?', 'Which property makes plastic or wood suitable for pot handles?'),
        options: [
          { text: q('Dẫn nhiệt tốt nên nấu nhanh hơn', 'Conducts heat well so food cooks faster') },
          { text: q('Dẫn nhiệt kém nên cầm không bị bỏng', 'Conducts heat poorly so hands stay safe') },
          { text: q('Trong suốt để nhìn thấy canh bên trong', 'Transparent so you can see the soup') }
        ],
        answer: 1,
        reveal: q('Nhựa và gỗ dẫn nhiệt kém nên khi thân nồi kim loại rất nóng, ta vẫn cầm quai an toàn mà không bị bỏng. Mỗi vật liệu được chọn theo đúng tính chất của nó!',
          'Plastic and wood conduct heat poorly, so handles stay cool enough to hold safely. Every material is chosen to match its properties!')
      },

      explore: {
        intro: q('Chọn từng đồ vật quen thuộc rồi ghép với loại vật liệu phù hợp nhất (kim loại, nhựa, thủy tinh, cao su, gỗ, gốm sứ) để xem tính chất quyết định công dụng thế nào.',
          'Pick everyday objects and match each to the best material to see how properties decide uses.'),
        widget: 'c6-materials/pick-material',
        tasks: [
          { id: 'pick-item', auto: true, text: q('Thử chọn ít nhất 2 đồ vật khác nhau trong bảng để xem yêu cầu sử dụng của chúng.', 'Select at least 2 different objects to inspect their requirements.') },
          { id: 'match-material', auto: true, text: q('Ghép đúng vật liệu cho ít nhất 2 đồ vật và đọc phần giải thích tính chất.', 'Match the right material for at least 2 objects and read why.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tính chất vật liệu, nguyên liệu và chu trình 3R', 'Material properties, raw materials, and 3R'),
            items: [
              {
                svg: picConduct(),
                alt: q('Thí nghiệm pin 1,5 V: kim loại làm đèn sáng, nhựa và gỗ không làm đèn sáng.', '1.5 V cell test: metal lights the bulb, plastic and wood do not.'),
                text: q('Mỗi vật liệu có tính chất riêng: kim loại dẫn điện và nhiệt tốt; nhựa, gỗ, cao su cách điện, dẫn nhiệt kém.', 'Each material has distinct properties: metals conduct electricity and heat; plastic, wood, and rubber insulate.')
              },
              {
                svg: picRawToMat(),
                alt: q('Nguyên liệu tự nhiên như quặng và đá vôi được chế biến thành vật liệu như thép và xi măng.', 'Raw materials like ore and limestone are processed into steel and cement.'),
                text: q('Nguyên liệu (đá vôi, quặng, dầu mỏ, cát) lấy từ tự nhiên để chế biến thành vật liệu và sản phẩm mới.', 'Raw materials (limestone, ore, crude oil, sand) are processed into materials and new products.')
              },
              {
                svg: pic3R(),
                alt: q('Chu trình 3R gồm Giảm thiểu, Tái sử dụng và Tái chế.', '3R cycle: Reduce, Reuse, and Recycle.'),
                text: q('Nguồn quặng và đá vôi là tài nguyên hữu hạn; cần khai thác hợp lí và áp dụng chu trình 3R.', 'Ores and limestone are finite resources; mine responsibly and follow the 3R cycle.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('An toàn: thử dẫn điện chỉ dùng pin 1,5 V, không chạm ổ điện; nước nóng 90 °C hay acid phải có người lớn kèm.',
              'Safety: conductivity tests use only a 1.5 V cell (never wall sockets); hot water (90 °C) or acid needs an adult.')
          },
          {
            type: 'check',
            question: {
              id: 'c6mt-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Khi kẹp một chiếc thìa kim loại vào mạch điện pin 1,5 V có bóng đèn, đèn phát sáng. Điều đó chứng tỏ kim loại có tính chất gì?',
                'Clamping a metal spoon into a 1.5 V battery-and-bulb circuit makes the bulb light up. What property does this show?'),
              options: [
                { text: q('Kim loại dẫn điện tốt', 'Metal conducts electricity'), correct: true, feedback: q('Chính xác! Đèn sáng chứng tỏ dòng điện đi qua được chiếc thìa kim loại.', 'Correct! The lit bulb shows electric current flows through the metal spoon.') },
                { text: q('Kim loại không thấm nước', 'Metal is waterproof'), feedback: q('Mạch điện có bóng đèn dùng để thử tính dẫn điện, không phải tính thấm nước.', 'A bulb circuit tests electrical conductivity, not waterproofing.') },
                { text: q('Kim loại có tính đàn hồi cao', 'Metal is highly elastic'), feedback: q('Đàn hồi là tính chất nổi bật của cao su; đèn sáng cho thấy tính dẫn điện.', 'Elasticity is rubber’s hallmark; a lit bulb shows electrical conductivity.') }
              ],
              explain: q('Bóng đèn sáng khi kẹp vật liệu vào mạch pin 1,5 V chứng tỏ vật liệu đó dẫn điện.', 'A lit bulb in a 1.5 V circuit proves the material conducts electricity.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c6mt-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Người ta khai thác quặng bauxite (quặng nhôm) từ tự nhiên để sản xuất kim loại nhôm. Trong quá trình này, quặng bauxite đóng vai trò gì?',
                'Bauxite ore is mined from nature to produce aluminum metal. What role does bauxite play here?'),
              options: [
                { text: q('Nguyên liệu đầu vào để chế biến', 'Raw material for processing'), correct: true, feedback: q('Chuẩn xác! Quặng bauxite lấy từ tự nhiên để chế biến ra nhôm nên nó là nguyên liệu.', 'Spot on! Mined bauxite processed into aluminum is a raw material.') },
                { text: q('Vật liệu đã chế tạo xong để đóng khung', 'Finished building material'), feedback: q('Nhôm mới là vật liệu sau chế biến; quặng bauxite ban đầu là nguyên liệu.', 'Aluminum is the finished material; bauxite ore is the raw material.') },
                { text: q('Nhiên liệu dùng để đốt cháy sinh nhiệt', 'Fuel burned to release heat'), feedback: q('Quặng không cháy tỏa nhiệt như than đá; nó là nguyên liệu để lấy kim loại.', 'Ore is not burned as fuel; it is a raw material for metal extraction.') }
              ],
              explain: q('Quặng khai thác từ tự nhiên dùng để sản xuất kim loại được gọi là nguyên liệu.', 'Natural ore mined to produce metal is a raw material.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ tổng hợp vật liệu, nguyên liệu và chu trình 3R.', 'Overview map of materials, raw materials, and 3R.') },
        keyPoints: [
          { svg: picConduct(), alt: q('Tính dẫn điện của vật liệu.', 'Conductivity of materials.'), text: q('Chọn vật liệu theo tính chất: dẫn điện, dẫn nhiệt, bền, đàn hồi.', 'Choose materials by properties: conductivity, strength, elasticity.') },
          { svg: picRawToMat(), alt: q('Nguyên liệu tạo vật liệu.', 'Raw materials to materials.'), text: q('Nguyên liệu (đá vôi, quặng, dầu mỏ) dùng để sản xuất vật liệu.', 'Raw materials (limestone, ore, oil) produce materials.') },
          { svg: pic3R(), alt: q('Chu trình 3R.', '3R cycle.'), text: q('Dùng tiết kiệm, phân loại rác và áp dụng chu trình 3R.', 'Use wisely, sort waste, and follow the 3R cycle.') }
        ],
        links: [
          { lesson: 'c6-states', note: q('Hầu hết vật liệu quen thuộc (kim loại, gỗ, gốm, nhựa) ở thể rắn nên giữ hình dạng cố định khi làm đồ dùng.', 'Most everyday materials (metal, wood, ceramic, plastic) are solids, so objects keep their shape.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c6mt-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Dây dẫn điện trong nhà thường có lõi đồng và vỏ bọc nhựa. Vì sao phải kết hợp cả hai vật liệu này?',
              'Household electric wires have a copper core and a plastic sheath. Why combine both materials?'),
            options: [
              { text: q('Đồng dẫn điện tốt, còn nhựa cách điện để chống giật', 'Copper conducts electricity; plastic insulates for safety'), correct: true, feedback: q('Đúng rồi! Lõi đồng truyền dòng điện, vỏ nhựa không dẫn điện giúp bảo vệ người dùng.', 'Right! Copper carries current while plastic blocks shock.') },
              { text: q('Cả đồng và nhựa đều dẫn điện tốt như nhau', 'Both copper and plastic conduct electricity equally'), feedback: q('Nhựa không dẫn điện (cách điện), khác hoàn toàn với kim loại đồng.', 'Plastic is an insulator, unlike copper.') },
              { text: q('Nhựa truyền điện bên ngoài, còn đồng giữ cho dây nhẹ', 'Plastic carries current while copper keeps the wire light'), feedback: q('Ngược lại: đồng mới dẫn điện, còn nhựa bọc ngoài để cách điện.', 'It is the reverse: copper conducts and plastic insulates.') },
              { text: q('Đồng mềm hơn nhựa nên cần nhựa chống gãy dây', 'Copper is softer than plastic so plastic prevents snapping'), feedback: q('Lí do chính là tính dẫn điện của đồng và tính cách điện an toàn của nhựa.', 'The key reason is copper’s conductivity paired with plastic’s insulation.') }
            ],
            explain: q('Đồng là kim loại dẫn điện tốt; nhựa dẻo, không dẫn điện giúp an toàn điện.', 'Copper conducts electricity; flexible plastic insulates safely.')
          },
          {
            id: 'c6mt-p2',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Trong các nhóm sau đây, nhóm nào chỉ gồm các nguyên liệu tự nhiên dùng để sản xuất sản phẩm mới?',
              'Which group contains ONLY natural raw materials used to make new products?'),
            options: [
              { text: q('Đá vôi, quặng sắt, dầu mỏ, cát', 'Limestone, iron ore, crude oil, sand'), correct: true, feedback: q('Tuyệt vời! Cả bốn đều là nguyên liệu lấy từ tự nhiên để luyện thép, làm xi măng, thủy tinh, hóa chất.', 'Great! All four are natural raw materials processed into steel, cement, glass, and chemicals.') },
              { text: q('Bát sứ, cửa kính, lốp xe, ghế nhựa', 'Ceramic bowl, glass window, tire, plastic chair'), feedback: q('Đó đều là các đồ vật làm từ vật liệu đã chế tạo, không phải nguyên liệu thô.', 'Those are finished objects made of manufactured materials.') },
              { text: q('Cốc thủy tinh, dây đồng, quặng bauxite', 'Glass cup, copper wire, bauxite ore'), feedback: q('Cốc thủy tinh và dây đồng đã là sản phẩm/vật liệu chế tạo rồi.', 'Glass cups and copper wire are already manufactured products.') },
              { text: q('Thép, xi măng, gạch ngói, giấy viết', 'Steel, cement, bricks, writing paper'), feedback: q('Đây là vật liệu và sản phẩm sau khi đã chế biến từ nguyên liệu.', 'These are materials and products made after processing raw materials.') }
            ],
            explain: q('Đá vôi, quặng sắt, dầu mỏ và cát là các nguyên liệu tự nhiên.', 'Limestone, iron ore, crude oil, and sand are natural raw materials.')
          },
          {
            id: 'c6mt-p3',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectStates(), alt: q('Vật liệu ở thể rắn giữ hình dạng cố định nhưng có tính chất khác nhau như đàn hồi hay giòn.', 'Solid materials keep fixed shapes yet differ in traits like elasticity or brittleness.') },
            prompt: q('Cả thủy tinh và cao su đều ở thể rắn (giữ hình dạng cố định như Bài 10). Vì sao người ta dùng cao su làm lốp xe chứ không dùng thủy tinh?',
              'Both glass and rubber are solids (fixed shape from Lesson 10). Why is rubber used for tires instead of glass?'),
            options: [
              { text: q('Cao su đàn hồi; thủy tinh giòn, dễ vỡ', 'Rubber is elastic; glass is brittle'), correct: true, feedback: q('Rất tốt! Tuy cùng là chất rắn nhưng tính chất khác nhau: cao su chịu xóc tốt còn thủy tinh dễ vỡ.', 'Well done! Both are solids, yet rubber flexes while glass shatters.') },
              { text: q('Cao su trong suốt hơn thủy tinh nhiều khi chạy xe ban đêm', 'Rubber is much more transparent than glass when riding at night'), feedback: q('Thủy tinh mới trong suốt; cao su đục nhưng có tính đàn hồi rất tốt.', 'Glass is transparent; rubber is opaque and elastic.') },
              { text: q('Cao su dẫn điện tốt hơn thủy tinh trên mặt đường', 'Rubber conducts electricity better than glass'), feedback: q('Cả cao su và thủy tinh đều không dẫn điện.', 'Neither rubber nor glass conducts electricity.') },
              { text: q('Thủy tinh ở thể lỏng khi trời nắng nóng', 'Glass turns liquid on hot sunny days'), feedback: q('Thủy tinh vẫn ở thể rắn ở nhiệt độ thường; nó không dùng làm lốp vì giòn, dễ vỡ.', 'Glass stays solid at room temperature; it is too brittle for tires.') }
            ],
            explain: q('Cùng thể rắn nhưng mỗi vật liệu có tính chất riêng: cao su đàn hồi, thủy tinh giòn dễ vỡ.', 'Both are solids, but rubber is elastic whereas glass is brittle.')
          },
          {
            id: 'c6mt-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Minh nói: “Cốc nhựa nào cũng chịu nhiệt giống nhau, nên có thể rót nước vừa đun sôi vào mọi chai nhựa mỏng để dùng lại nhiều lần.” Minh sai ở đâu?',
              'Minh says: “All plastics handle heat equally, so pouring boiling water into any thin plastic bottle to reuse it is fine.” What is Minh’s mistake?'),
            options: [
              { text: q('Nhựa dễ biến dạng nhiệt; chai số 1 chỉ dùng 1 lần', 'Plastic deforms with heat; #1 bottles are single-use'), correct: true, feedback: q('Quá chuẩn! Nhựa dễ bị biến dạng nhiệt, và tái sử dụng chai nhựa số 1 (PETE) còn có nguy cơ hòa tan chất độc hại.', 'Spot on! Plastics deform under heat, and reusing #1 PETE bottles risks leaching harmful chemicals.') },
              { text: q('Nhựa dẫn nhiệt rất nhanh nên cầm vào sẽ làm bỏng tay ngay lập tức', 'Plastic conducts heat very fast and will burn hands immediately'), feedback: q('Nhựa dẫn nhiệt kém, nhưng nó dễ bị biến dạng nhiệt và chai PETE không an toàn khi dùng lại.', 'Plastic conducts heat poorly; the issue is heat deformation and PETE leaching.') },
              { text: q('Chai nhựa mỏng dẫn điện mạnh khi gặp nước nóng', 'Thin plastic bottles conduct electricity when hot'), feedback: q('Nhựa không dẫn điện; vấn đề là biến dạng nhiệt và an toàn sức khỏe.', 'Plastic does not conduct electricity; the hazard is heat deformation and chemical leaching.') },
              { text: q('Minh nói đúng vì mọi loại nhựa đều không bị ăn mòn', 'Minh is right because all plastics resist corrosion'), feedback: q('Nhựa không bị gỉ nhưng dễ biến dạng khi gặp nhiệt cao và không nên tái dùng chai số 1.', 'Plastics resist rust, yet they deform with heat and #1 bottles should not be reused.') }
            ],
            explain: q('Nhựa dễ biến dạng nhiệt; chai kí hiệu số 1 (PETE) chỉ dùng một lần để tránh thôi nhiễm chất độc.', 'Plastics deform with heat; #1 PETE bottles are single-use to avoid chemical leaching.')
          },
          {
            id: 'c6mt-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu con người khai thác cạn kiệt các mỏ quặng sắt và đá vôi mà không tiết kiệm hay tái chế, điều gì sẽ xảy ra?',
              'If people exhaust iron ore and limestone deposits without saving or recycling, what will happen?'),
            options: [
              { text: q('Thiếu nguyên liệu vì quặng không tự tái tạo', 'Raw materials run out since ores are finite'), correct: true, feedback: q('Hoàn toàn đúng! Quặng và đá vôi là tài nguyên hữu hạn, không thể tái tạo nhanh trong tự nhiên.', 'Exactly! Ores and limestone are finite, non-renewable natural resources.') },
              { text: q('Các mỏ quặng sắt và đá vôi sẽ tự mọc lại đầy sau vài mùa mưa', 'Iron ore and limestone mines naturally regrow after a few rainy seasons'), feedback: q('Quặng tự nhiên hình thành qua thời gian địa chất rất dài, không thể tự tái tạo lại.', 'Natural ores do not regrow; they are non-renewable.') },
              { text: q('Thép và xi măng vẫn làm được dễ dàng từ nước biển', 'Steel and cement can easily be made from seawater instead'), feedback: q('Cần quặng sắt để luyện gang thép và đá vôi để sản xuất vôi sống, xi măng.', 'Iron ore is needed for steel and limestone for lime and cement.') },
              { text: q('Môi trường sẽ sạch hơn vì không còn đá trên núi', 'The environment gets cleaner with fewer mountain rocks'), feedback: q('Khai thác bừa bãi còn tàn phá cảnh quan và gây ô nhiễm bụi, nước.', 'Reckless mining harms landscapes and causes dust and water pollution.') }
            ],
            explain: q('Nguồn quặng tự nhiên có hạn, không tái tạo được nên phải khai thác hợp lí và tái chế.', 'Natural ores are finite and non-renewable, requiring sustainable mining and recycling.')
          },
          {
            id: 'c6mt-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Trong phòng thí nghiệm (có thầy cô hướng dẫn), nhỏ vài giọt dung dịch hydrochloric acid lên viên đá vôi thì quan sát thấy hiện tượng gì?',
              'Under teacher supervision, dripping hydrochloric acid onto a piece of limestone produces what observation?'),
            options: [
              { text: q('Có sủi bọt khí trên bề mặt viên đá vôi', 'Gas bubbles fizz on the limestone surface'), correct: true, feedback: q('Chính xác rồi! Đá vôi (chứa calcium carbonate) tác dụng với acid làm sủi bọt khí.', 'Correct! Limestone (calcium carbonate) reacts with acid and releases gas bubbles.') },
              { text: q('Viên đá vôi bốc cháy thành ngọn lửa xanh', 'The limestone bursts into a blue flame'), feedback: q('Đá vôi không cháy khi nhỏ acid; hiện tượng đặc trưng là sủi bọt khí.', 'Limestone does not burn; it fizzes with gas bubbles.') },
              { text: q('Viên đá vôi dẻo ra và kéo thành sợi như cao su', 'The limestone turns stretchy like rubber'), feedback: q('Đá vôi cứng và bị ăn mòn sủi bọt khí khi gặp acid, không trở nên đàn hồi.', 'Limestone stays hard and fizzes in acid; it does not turn elastic.') },
              { text: q('Không có bất kì thay đổi nào trên viên đá vôi', 'Nothing happens at all on the limestone'), feedback: q('Đá vôi phản ứng rõ với hydrochloric acid, tạo nhiều bọt khí.', 'Limestone visibly fizzes when hydrochloric acid is added.') }
            ],
            explain: q('Khi nhỏ hydrochloric acid lên đá vôi (thành phần chính calcium carbonate), xuất hiện sủi bọt khí.', 'Hydrochloric acid on limestone produces visible fizzing bubbles.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng kiến thức về vật liệu, kí hiệu nhựa và chu trình 3R vào xử lí đồ dùng và rác thải ngay trong gia đình.',
          'Apply material properties, plastic codes, and the 3R cycle to household items and waste sorting.'),
        figure: { svg: picApplyPETE(), alt: q('Chai nhựa có kí hiệu số 1 PETE chỉ nên dùng một lần rồi thu gom tái chế.', 'Plastic bottle with #1 PETE mark: single-use only, collect to recycle.') },
        mission: q('Cùng bố mẹ kiểm tra đáy 3 chai nhựa ở nhà xem có kí hiệu số 1 (PETE) không, rồi phân loại giấy vụn, chai lọ và pin cũ vào đúng nhóm thu gom.',
          'With a parent, check 3 plastic bottles at home for the #1 (PETE) symbol, then sort scrap paper, bottles, and dead batteries properly.'),
        questions: [
          {
            id: 'c6mt-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picApplyPETE(), alt: q('Chai nước khoáng có kí hiệu số 1 PETE.', 'Mineral water bottle marked #1 PETE.') },
            prompt: q('Sau khi uống hết chai nước khoáng có kí hiệu số 1 (PETE) ở đáy chai (xem hình), cách xử lí nào an toàn và bảo vệ môi trường nhất?',
              'After finishing a mineral water bottle marked #1 (PETE) on the bottom (see figure), what is the safest, eco-friendly action?'),
            options: [
              { text: q('Rửa sạch, bỏ vào thùng rác tái chế; không dùng lại đựng nước uống', 'Rinse and put in recycling; do not reuse for drinking water'), correct: true, feedback: q('Rất tinh ý! Nhựa số 1 (PETE) chỉ dùng một lần để tránh chất độc hòa tan, nhưng có thể thu gom tái chế.', 'Smart! #1 PETE is single-use to avoid chemical leaching, and should be recycled.') },
              { text: q('Rót nước sôi vào súc chai rồi dùng đựng nước uống cả năm', 'Rinse with boiling water and reuse for drinking all year'), feedback: q('Chai PETE gặp nước nóng dễ biến dạng và dùng đi dùng lại có thể thôi nhiễm chất độc.', 'Boiling water deforms PETE and repeated drinking reuse risks chemical leaching.') },
              { text: q('Đốt ngay chai nhựa ngoài sân cho gọn nhà', 'Burn the plastic bottle in the yard to get rid of it'), feedback: q('Đốt nhựa sinh khí độc gây ô nhiễm không khí; hãy phân loại để tái chế.', 'Burning plastic releases toxic fumes; sort it for recycling instead.') },
              { text: q('Vứt lẫn vào rác thức ăn thừa để tự phân hủy nhanh', 'Toss it into food waste so it rots away quickly'), feedback: q('Nhựa rất khó phân hủy trong tự nhiên; cần tách riêng để tái chế.', 'Plastic takes very long to decompose; separate it for recycling.') }
            ],
            explain: q('Nhựa PETE số 1 chỉ dùng một lần cho nước uống, sau đó thu gom phân loại để tái chế.', '#1 PETE bottles are single-use for drinking and should be sorted for recycling.')
          },
          {
            id: 'c6mt-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Gia đình con có vài viên pin điện đã hết và một ít rau củ thừa. Cách phân loại và xử lí nào đúng theo chu trình 3R?',
              'Your family has some dead batteries and leftover vegetable scraps. Which sorting and disposal choice is right?'),
            options: [
              { text: q('Gom pin cũ đưa tới điểm thu gom pin; ủ rau củ thừa làm phân bón', 'Take dead batteries to a battery drop-off; compost vegetable scraps'), correct: true, feedback: q('Chuẩn luôn! Pin chứa chất độc hại cần thu gom riêng, còn rác rau củ dễ phân hủy có thể ủ thành phân bón cho cây.', 'Exactly right! Dead batteries need hazardous drop-off, while veggie scraps compost into plant fertilizer.') },
              { text: q('Chôn pin cũ cùng rau củ thừa ngoài vườn cho tiện', 'Bury dead batteries together with veggie scraps in the garden'), feedback: q('Không bao giờ chôn pin xuống đất vì hóa chất trong pin làm ô nhiễm đất và nước ngầm.', 'Never bury batteries—toxic chemicals pollute soil and groundwater.') },
              { text: q('Đốt pin cũ để lấy vỏ kim loại mang bán phế liệu', 'Burn dead batteries to recover the metal casing'), feedback: q('Pin bị đốt có thể phát nổ và thải khí rất độc, cực kì nguy hiểm.', 'Burning batteries can explode and release toxic fumes.') },
              { text: q('Bỏ cả pin cũ lẫn rau củ vào chung túi rác nhựa tái chế', 'Put both dead batteries and veggie scraps into plastic recycling'), feedback: q('Cần phân loại rác hữu cơ dễ phân hủy riêng và pin hỏng riêng.', 'Organic waste and dead batteries must be separated from plastic recycling.') }
            ],
            explain: q('Pin hỏng thu gom riêng tại điểm thu hồi; rác hữu cơ dễ phân hủy có thể ủ làm phân bón.', 'Dead batteries go to special collection; biodegradable scraps can be composted.')
          },
          {
            id: 'c6mt-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Một chiếc ấm điện đun nước gồm thân ấm, tay cầm và dây cắm. Nêu ít nhất hai vật liệu dùng để làm ấm điện và giải thích vì sao chọn chúng.',
              'An electric kettle has a body, handle, and cord. Name at least two materials used and explain why each is chosen.'),
            points: [
              q('Thân/đế truyền nhiệt hoặc lõi dây dùng kim loại vì dẫn nhiệt, dẫn điện tốt', 'Heating element/wire core uses metal for good heat and electrical conduction'),
              q('Tay cầm và vỏ bọc dây dùng nhựa vì dẫn nhiệt kém, không dẫn điện (an toàn)', 'Handle and cord sheath use plastic to insulate against heat and electric shock'),
              q('Nêu đúng mối liên hệ giữa tính chất vật liệu và công dụng an toàn', 'Clearly links each material property to its safe everyday function')
            ],
            model: q('Lõi dây điện và bộ phận đun nóng làm bằng kim loại vì kim loại dẫn điện, dẫn nhiệt tốt và bền. Tay cầm và vỏ bọc dây làm bằng nhựa cứng vì nhựa không dẫn điện và dẫn nhiệt kém, giúp người dùng không bị điện giật hay bỏng tay khi rót nước.',
              'The wire core and heating element use metal because metal conducts electricity and heat well. The handle and cord cover use hard plastic because plastic insulates against electricity and heat, preventing shock and burns.'),
            explain: q('Mỗi bộ phận của ấm điện chọn vật liệu theo tính chất: kim loại dẫn điện/nhiệt, nhựa cách điện/nhiệt.', 'Each kettle part matches its material property: metal conducts, plastic insulates.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-mt-prop', front: q('Vì sao mỗi đồ vật lại được làm từ những vật liệu khác nhau?', 'Why are different objects made from different materials?'), back: q('Vì mỗi vật liệu có tính chất riêng (dẫn điện, dẫn nhiệt, bền, trong suốt, đàn hồi...) quyết định công dụng của nó.', 'Because each material has distinct properties (conductivity, strength, clarity, elasticity) that determine its use.'), figure: { svg: picConduct(), alt: q('Thử tính dẫn điện vật liệu.', 'Material conductivity test.') } },
          { id: 'r-mt-diff', front: q('Vật liệu khác gì nguyên liệu?', 'How do materials differ from raw materials?'), back: q('Nguyên liệu lấy từ tự nhiên (quặng, đá vôi, dầu mỏ) để chế biến ra vật liệu (thép, xi măng, nhựa) dùng làm đồ vật.', 'Raw materials from nature (ores, limestone, oil) are processed into materials (steel, cement, plastic) to make goods.'), figure: { svg: picRawToMat(), alt: q('Nguyên liệu tạo vật liệu.', 'Raw materials to materials.') } },
          { id: 'r-mt-lime', front: q('Đá vôi có thành phần chính là gì và dùng để làm gì?', 'What is limestone mainly made of and what is it used for?'), back: q('Thành phần chính là calcium carbonate; dùng nung vôi sống, làm xi măng, làm đường, bê tông và chất độn.', 'Mainly calcium carbonate; used to make quicklime, cement, roads, concrete, and filler.'), figure: { svg: picRawToMat(), alt: q('Đá vôi và sản phẩm.', 'Limestone and products.') } },
          { id: 'r-mt-3r', front: q('Ba chữ R trong chu trình 3R nghĩa là gì?', 'What do the three Rs in the 3R cycle stand for?'), back: q('Reduce (giảm thiểu), Reuse (tái sử dụng) và Recycle (tái chế).', 'Reduce, Reuse, and Recycle.'), figure: { svg: pic3R(), alt: q('Chu trình 3R.', '3R cycle.') } },
          { id: 'r-mt-pete', front: q('Vì sao không nên dùng đi dùng lại chai nhựa có kí hiệu số 1 (PETE) để đựng nước uống?', 'Why should #1 (PETE) plastic bottles not be reused repeatedly for drinking water?'), back: q('Nhựa PETE chỉ dùng một lần; dùng lặp lại dễ làm hòa tan hóa chất cấu tạo nên nhựa, gây hại sức khỏe.', '#1 PETE is single-use; repeated use increases the risk of harmful chemicals leaching into water.'), figure: { svg: picApplyPETE(), alt: q('Chai nhựa số 1 PETE.', '#1 PETE bottle.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
