/* c6-fuels-food — Một số nhiên liệu, lương thực và thực phẩm
 * (KHTN 6, Chương III Bài 14–15, Kết nối tri thức; trang 50–55).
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

  /* 1. Hook figure (distinct from why figures): Water poured on burning gasoline -> floats & spreads */
  function picHook() {
    var s = T(180, 22, 'Đám cháy xăng dầu: có nên dội nước không?', 'Gasoline fire: should you pour water?', { size: 15, weight: 800, fill: RED });
    /* Container with water bottom, gasoline top */
    s += '<rect x="116" y="128" width="128" height="44" fill="#bae6fd" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<rect x="116" y="106" width="128" height="22" fill="#fde68a" stroke="' + ORANGE + '" stroke-width="2"/>';
    /* Flames on top */
    s += '<polygon points="146,106 160,72 174,106" fill="' + RED + '"/>';
    s += '<polygon points="186,106 200,68 214,106" fill="' + ORANGE + '"/>';
    s += T(62, 112, 'Xăng nhẹ', 'Light fuel', { size: 15, fill: '#c2410c' });
    s += T(62, 152, 'Nước nặng', 'Heavier water', { size: 15, fill: '#1d4ed8' });
    s += T(300, 128, 'Nổi lên trên!', 'Floats on top!', { size: 15, fill: RED });
    return svgWrap(360, 198, s);
  }

  /* Why step 1: 3 states of fuels (solid, liquid, gas) */
  function picFuelStates() {
    var s = T(180, 22, 'Ba thể nhiên liệu: rắn, lỏng, khí', 'Three fuel states: solid, liquid, gas', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Thể rắn', 'Solid'),   d: q('Than, gỗ', 'Coal, wood'),      c: ORANGE, bg: '#fff7ed' },
      { x: 128, t: q('Thể lỏng', 'Liquid'), d: q('Xăng, dầu', 'Petrol, oil'),    c: BLUE,   bg: '#eff6ff' },
      { x: 242, t: q('Thể khí', 'Gas'),     d: q('Khí đốt', 'Gas fuel'),         c: GREEN,  bg: '#f0fdf4' }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="66" width="104" height="106" rx="10" fill="' + c.bg + '" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 94, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 140, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 192, s);
  }

  /* Why step 2: Fossil vs Renewable energy */
  function picEnergy() {
    var s = T(180, 22, 'Hóa thạch có hạn → năng lượng tái tạo', 'Fossil fuels → renewable energy', { size: 15, weight: 800 });
    s += '<rect x="14" y="66" width="150" height="108" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(89, 94, 'Không tái tạo', 'Non-renewable', { size: 15, fill: RED });
    s += T(89, 138, 'Than, dầu, khí', 'Coal, oil, gas', { size: 15, fill: INK });
    s += '<rect x="196" y="66" width="150" height="108" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(271, 94, 'Tái tạo', 'Renewable', { size: 15, fill: '#15803d' });
    s += T(271, 138, 'Nắng, gió, nước', 'Sun, wind, hydro', { size: 15, fill: INK });
    return svgWrap(360, 194, s);
  }

  /* Why step 3: Nutrient groups in foods */
  function picNutrients() {
    var s = T(180, 22, 'Các nhóm chất dinh dưỡng chính', 'Main nutrient groups in foods', { size: 15, weight: 800 });
    var rows = [
      { x: 14,  y: 62,  w: 160, t: q('Carbohydrate', 'Carbohydrate'), d: q('Gạo, ngô, khoai', 'Rice, corn'),      c: ORANGE },
      { x: 186, y: 62,  w: 160, t: q('Protein (đạm)', 'Protein'),     d: q('Thịt, cá, trứng', 'Meat, fish, egg'), c: RED },
      { x: 14,  y: 154, w: 160, t: q('Lipid (béo)', 'Lipid (fat)'),   d: q('Dầu, bơ, lạc', 'Oil, butter, nut'),   c: BLUE },
      { x: 186, y: 154, w: 160, t: q('Vitamin, khoáng', 'Vit. & min.'), d: q('Rau xanh, quả', 'Veggies, fruit'),  c: GREEN }
    ];
    rows.forEach(function (r) {
      s += '<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="84" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2"/>';
      s += T(r.x + r.w / 2, r.y + 22, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(r.x + r.w / 2, r.y + 58, r.d.vi, r.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 250, s);
  }

  /* Connect figure: Oxygen (c6-oxygen-air) + Fuel -> Heat */
  function picConnectO2() {
    var s = T(180, 22, 'Sự cháy nhiên liệu cần oxygen (Bài 11)', 'Burning fuel needs oxygen (Lesson 11)', { size: 15, weight: 800 });
    s += '<rect x="14" y="72" width="110" height="84" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += T(69, 108, 'Nhiên liệu', 'Fuel', { size: 15, fill: '#c2410c' });
    s += '<text x="140" y="122" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">+</text>';
    s += '<rect x="156" y="72" width="94" height="84" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(203, 108, 'Oxygen', 'Oxygen', { size: 15, fill: '#1d4ed8' });
    s += '<text x="266" y="122" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">→</text>';
    s += '<rect x="282" y="72" width="64" height="84" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(314, 108, 'Nhiệt', 'Heat', { size: 15, fill: RED });
    return svgWrap(360, 180, s);
  }

  /* Apply figure: Balanced meal & food storage */
  function picApplyFood() {
    var s = T(180, 22, 'Ăn đủ nhóm chất và bảo quản đúng cách', 'Balanced diet and proper food storage', { size: 15, weight: 800 });
    s += '<rect x="16" y="66" width="152" height="106" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(92, 96, 'Bảo quản đúng', 'Proper storage', { size: 15, fill: '#15803d' });
    s += T(92, 138, 'Khô ráo / tủ lạnh', 'Dry / chilled', { size: 15, fill: INK });
    s += '<rect x="192" y="66" width="152" height="106" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(268, 96, 'Nóng ẩm, để lâu', 'Warm & damp', { size: 15, fill: RED });
    s += T(268, 138, 'Ôi thiu, nấm mốc', 'Spoils & molds', { size: 15, fill: INK });
    return svgWrap(360, 192, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Nhiên liệu', 'Fuels'),     n: q('cháy tỏa nhiệt · rắn, lỏng, khí', 'burns for heat · solid/liq/gas'), c: ORANGE },
      { t: q('Năng lượng', 'Energy'),    n: q('tiết kiệm · dùng năng lượng tái tạo', 'save · use renewables'),       c: BLUE },
      { t: q('Thức ăn', 'Foods'),        n: q('5 nhóm chất · bảo quản sạch',     '5 nutrient groups · store well'), c: GREEN }
    ];
    var s = T(180, 24, 'Sơ đồ nhiên liệu và lương thực, thực phẩm', 'Fuels & foods overview map', { size: 16, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'c6-fuels-food',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao đám cháy xăng dầu không dập bằng nước, và vì sao ăn đủ cà rốt vẫn có thể thiếu vitamin A nếu thiếu dầu mỡ?',
      'Why must water not be used on gasoline fires, and why does vitamin A from carrots need oil or fat?'
    ),

    terms: [
      { vi: 'nhiên liệu', en: 'fuel', note: q('chất cháy được và khi cháy tỏa nhiều nhiệt như than đá, gỗ, xăng, dầu hỏa, khí đốt', 'substance that burns and releases much heat, such as coal, wood, gasoline, kerosene, gas') },
      { vi: 'nhiên liệu hóa thạch', en: 'fossil fuel', note: q('than đá, dầu mỏ, khí thiên nhiên hình thành qua hàng triệu năm, không tái tạo được', 'coal, crude oil, and natural gas formed over millions of years; non-renewable') },
      { vi: 'lương thực', en: 'staple food', note: q('thức ăn giàu tinh bột cung cấp nguồn năng lượng chính như lúa gạo, ngô, khoai, sắn, lúa mì', 'starch-rich foods providing main energy: rice, corn, sweet potato, cassava, wheat') },
      { vi: 'thực phẩm', en: 'foodstuff', note: q('thức ăn cung cấp đạm, béo, vitamin, chất khoáng như thịt, cá, trứng, sữa, rau, củ, quả', 'foods supplying protein, lipid, vitamins, minerals: meat, fish, eggs, milk, vegetables, fruits') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-12-17', title: { vi: 'Một số nhiên liệu', en: 'Some fuels' }, url: 'https://www.youtube.com/watch?v=W33ZNNqO4O8' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Lương thực, thực phẩm', en: 'Staple foods and foods' }, url: 'https://www.youtube.com/watch?v=gCTXxWM3Mkg' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Các nhóm chất dinh dưỡng', en: 'Nutrient groups' }, url: 'https://www.youtube.com/watch?v=ypBym7Vf2iQ' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Fossil fuels vs renewable energy kids (tiếng Anh)', 'Fossil fuels vs renewable energy (English)'), url: search('fossil fuels and renewable energy for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Five nutrient groups balanced diet kids (tiếng Anh)', 'Five nutrient groups balanced diet (English)'), url: search('nutrients carbohydrates proteins fats vitamins minerals kids') }
    ],

    steps: {
      hook: {
        scenario: q('Xăng và dầu hỏa là những nhiên liệu lỏng rất dễ bắt lửa. Trong gia đình hay trạm xăng, người ta luôn dặn tuyệt đối không dội nước vào đám cháy xăng dầu.',
          'Gasoline and kerosene are liquid fuels that catch fire easily. Safety rules always warn never to pour water onto a gasoline fire.'),
        figure: { svg: picHook(), alt: q('Xăng nhẹ hơn nước và không tan trong nước nên nổi lên trên mặt nước và tiếp tục cháy.', 'Gasoline is lighter than water and insoluble, so it floats on top and keeps burning.') },
        text: q('Dựa vào tính chất của xăng dầu với nước, chuyện gì xảy ra nếu ta dội nước vào đám cháy xăng?', 'Based on how gasoline behaves with water, what happens if you pour water on burning gasoline?'),
        prompt: q('Vì sao không dùng nước để dập tắt đám cháy xăng, dầu?', 'Why should water not be used to put out a gasoline fire?'),
        options: [
          { text: q('Xăng tan hết trong nước làm nước bốc hơi', 'Gasoline dissolves in water and evaporates it') },
          { text: q('Xăng nhẹ hơn và không tan trong nước nên nổi lên, cháy lan rộng hơn', 'Gasoline is lighter and insoluble, so it floats and spreads the fire') },
          { text: q('Nước làm xăng đông đặc thành khối rắn ngay lập tức', 'Water freezes gasoline into a solid block') }
        ],
        answer: 1,
        reveal: q('Hầu hết nhiên liệu lỏng (như xăng, dầu hỏa) đều nhẹ hơn nước và không tan trong nước, nên dội nước sẽ làm xăng nổi lên trên và chảy lan khiến đám cháy rộng thêm!',
          'Most liquid fuels (like gasoline and kerosene) are lighter than water and insoluble, so water makes the burning fuel float and spread!')
      },

      explore: {
        intro: q('Kéo thanh cửa gió của bếp than để xem khi thiếu không khí, đủ không khí và quá nhiều gió thì ngọn lửa và khí thải thay đổi thế nào.',
          'Adjust the coal-stove air vent to see how flame and exhaust change with too little, enough, or excessive air.'),
        widget: 'c6-fuels-food/coal-stove',
        tasks: [
          { id: 'test-low', auto: true, text: q('Đóng nhỏ cửa gió (thiếu không khí) và quan sát khói và trạng thái cháy.', 'Lower the air vent (too little air) and observe the smoke and burning.') },
          { id: 'test-good', auto: true, text: q('Mở vừa cửa gió (đủ không khí) để bếp cháy hoàn toàn, tỏa nhiệt đều.', 'Set the air vent to enough air for steady, complete burning.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhiên liệu, an ninh năng lượng và các nhóm chất dinh dưỡng', 'Fuels, energy security, and nutrient groups'),
            items: [
              {
                svg: picFuelStates(),
                alt: q('Nhiên liệu tồn tại ở ba thể: rắn (than, gỗ), lỏng (xăng, dầu), khí (khí đốt).', 'Fuels exist in three states: solid (coal, wood), liquid (petrol, oil), gas (gas fuel).'),
                text: q('Nhiên liệu là chất cháy được, tỏa nhiều nhiệt; tồn tại ở thể rắn, lỏng, khí; đa số nhẹ hơn nước (trừ than đá).', 'Fuels burn and release much heat; they come as solids, liquids, or gases, mostly lighter than water (except coal).')
              },
              {
                svg: picEnergy(),
                alt: q('Nhiên liệu hóa thạch không tái tạo đối lập với năng lượng tái tạo (mặt trời, gió, thủy điện).', 'Non-renewable fossil fuels contrasted with renewable energy (solar, wind, hydro).'),
                text: q('Than đá, dầu mỏ, khí thiên nhiên không tái tạo được; cần dùng tiết kiệm và chuyển sang năng lượng tái tạo.', 'Coal, oil, and natural gas are non-renewable; use them wisely and adopt renewable energy.')
              },
              {
                svg: picNutrients(),
                alt: q('Bốn ô minh họa carbohydrate, protein, lipid, vitamin và chất khoáng.', 'Four cards showing carbohydrate, protein, lipid, vitamins and minerals.'),
                text: q('Lương thực giàu tinh bột (carbohydrate); thực phẩm cung cấp thêm protein, lipid, vitamin và chất khoáng.', 'Staple foods provide starch (carbohydrate); foodstuffs add protein, lipid, vitamins, and minerals.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('An toàn: không tự bật bếp gas, châm lửa hay đốt than khi không có người lớn; luôn khóa van gas sau khi nấu. Không ăn thịt cá ôi thiu hay gạo, lạc bị mốc vì có thể sinh chất cực độc gây ngộ độc.',
              'Safety: never light gas stoves or flames without an adult; turn off the gas valve after cooking. Never eat spoiled meat or moldy rice/peanuts as they contain dangerous toxins.')
          },
          {
            type: 'check',
            question: {
              id: 'c6ff-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Trong ba loại nhiên liệu sau, loại nào là nhiên liệu hóa thạch gây ô nhiễm nhất do chứa nhiều tạp chất khi đốt cháy?',
                'Which of these fossil fuels causes the most pollution when burned because it contains many impurities?'),
              options: [
                { text: q('Than đá', 'Coal'), correct: true, feedback: q('Chính xác! Theo SGK, than đá chứa nhiều tạp chất nên khi đốt sinh nhiều chất độc hại và gây ô nhiễm nhất.', 'Correct! Coal contains many impurities, making it the most polluting fossil fuel.') },
                { text: q('Năng lượng gió', 'Wind energy'), feedback: q('Năng lượng gió là nguồn năng lượng tái tạo sạch, không phải nhiên liệu hóa thạch.', 'Wind is clean renewable energy, not a fossil fuel.') },
                { text: q('Năng lượng mặt trời', 'Solar energy'), feedback: q('Năng lượng mặt trời là năng lượng tái tạo, không đốt cháy sinh khói độc.', 'Solar energy is renewable and does not burn.') }
              ],
              explain: q('Than đá chứa nhiều tạp chất nên là nhiên liệu hóa thạch gây ô nhiễm nhất.', 'Coal has many impurities, making it the most polluting fossil fuel.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c6ff-w2',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Nhóm chất dinh dưỡng nào có vai trò chính là cấu tạo, duy trì và phát triển cơ thể (có nhiều trong thịt, cá, trứng, sữa, đậu)?',
                'Which nutrient group mainly builds, maintains, and grows the body (abundant in meat, fish, eggs, milk, beans)?'),
              options: [
                { text: q('Protein (chất đạm)', 'Protein'), correct: true, feedback: q('Chuẩn xác! Protein (chất đạm) giữ vai trò cấu tạo, duy trì và phát triển cơ thể.', 'Spot on! Protein builds, maintains, and develops the body.') },
                { text: q('Carbohydrate (tinh bột, đường)', 'Carbohydrate'), feedback: q('Carbohydrate là nguồn cung cấp năng lượng chính (trong gạo, ngô, khoai, sắn).', 'Carbohydrates are the main energy source (rice, corn, potatoes).') },
                { text: q('Lipid (chất béo)', 'Lipid (fat)'), feedback: q('Lipid chủ yếu dự trữ năng lượng và chống lạnh (dầu, bơ, lạc, vừng).', 'Lipids mainly store energy and insulate against cold.') }
              ],
              explain: q('Protein (chất đạm) có vai trò cấu tạo, duy trì và phát triển cơ thể.', 'Protein builds, maintains, and grows the body.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ tổng hợp nhiên liệu, an ninh năng lượng và lương thực, thực phẩm.', 'Overview map of fuels, energy security, and foods.') },
        keyPoints: [
          { svg: picFuelStates(), alt: q('Ba thể nhiên liệu.', 'Three fuel states.'), text: q('Nhiên liệu cháy tỏa nhiệt; cần đủ không khí để cháy hoàn toàn.', 'Fuels burn for heat; enough air gives complete burning.') },
          { svg: picEnergy(), alt: q('Năng lượng tái tạo.', 'Renewable energy.'), text: q('Nhiên liệu hóa thạch có hạn, cần tiết kiệm.', 'Fossil fuels are finite; save energy.') },
          { svg: picNutrients(), alt: q('Các nhóm chất dinh dưỡng.', 'Nutrient groups.'), text: q('Ăn đa dạng đủ 5 nhóm chất và bảo quản thực phẩm sạch.', 'Eat all 5 nutrient groups and store food safely.') }
        ],
        links: [
          { lesson: 'c6-oxygen-air', note: q('Sự cháy của nhiên liệu cần khí oxygen trong không khí (Bài 11); thiếu oxygen sẽ cháy không hoàn toàn.', 'Burning fuel requires oxygen from the air (Lesson 11); too little oxygen causes incomplete burning.') },
          { lesson: 'c6-materials', note: q('Dầu mỏ vừa là nguồn nhiên liệu (xăng, dầu, khí đốt) vừa là nguyên liệu điều chế nhựa và hóa chất.', 'Crude oil is both a fuel source and a raw material for plastics and chemicals.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c6ff-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Khi mở nắp bình chứa xăng hoặc dầu hỏa, ta ngửi thấy mùi đặc trưng ngay lập tức. Tính chất nào gây ra hiện tượng đó?',
              'Opening a bottle of gasoline or kerosene immediately produces a strong smell. Which property causes this?'),
            options: [
              { text: q('Xăng, dầu dễ bay hơi vào không khí', 'Gasoline and kerosene evaporate easily'), correct: true, feedback: q('Đúng rồi! Xăng và dầu hỏa dễ bay hơi; chính hơi của chúng lan vào không khí làm ta ngửi thấy mùi và cũng khiến chúng dễ bắt lửa.', 'Right! Gasoline and kerosene evaporate easily, spreading vapor that smells and ignites readily.') },
              { text: q('Xăng, dầu nặng hơn không khí nên lập tức lắng hết xuống sàn nhà', 'They are much heavier than air and immediately sink straight to the floor'), feedback: q('Mùi lan tới mũi ta là do hơi xăng, dầu bay hơi và khuếch tán trong không khí.', 'The smell reaches us because fuel evaporates and spreads through the air.') },
              { text: q('Xăng, dầu tan hoàn toàn vào nước trong không khí', 'They dissolve completely into moisture in the air'), feedback: q('Xăng dầu không tan trong nước; mùi là do xăng dầu dễ bay hơi.', 'Gasoline does not dissolve in water; the smell comes from easy evaporation.') },
              { text: q('Xăng, dầu là nhiên liệu ở thể rắn nghiền thành bụi', 'They are solid fuels ground into fine dust'), feedback: q('Xăng và dầu hỏa là nhiên liệu thể lỏng, không phải thể rắn.', 'Gasoline and kerosene are liquid fuels, not solids.') }
            ],
            explain: q('Xăng, dầu dễ bay hơi tạo mùi đặc trưng và rất dễ bắt lửa nên phải đậy kín, tránh nguồn nhiệt.', 'Gasoline and kerosene evaporate easily, creating a strong smell and high flammability.')
          },
          {
            id: 'c6ff-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectO2(), alt: q('Nhiên liệu kết hợp với khí oxygen khi cháy tỏa nhiệt.', 'Fuel combines with oxygen during burning to release heat.') },
            prompt: q('Kết hợp kiến thức về không khí (Bài 11), muốn dập tắt một bếp than củi nhỏ đang cháy, người ta có thể úp kín nồi đất hoặc phủ cát lên than để làm gì?',
              'Using air knowledge (Lesson 11), covering a small charcoal fire with a clay pot or sand puts it out by doing what?'),
            options: [
              { text: q('Ngăn khí oxygen tiếp xúc với than', 'Block oxygen from reaching charcoal'), correct: true, feedback: q('Tuyệt vời! Sự cháy cần có oxygen; cắt nguồn cung cấp oxygen sẽ làm ngọn lửa tắt.', 'Great! Burning requires oxygen; cutting off oxygen extinguishes the fire.') },
              { text: q('Cung cấp thêm thật nhiều khí oxygen để than cháy nhanh hết', 'Supply plenty of extra oxygen so the charcoal burns out faster'), feedback: q('Úp kín là để ngăn không khí (chứa oxygen) tiếp xúc với nhiên liệu.', 'Covering blocks air (oxygen) from reaching the fuel.') },
              { text: q('Biến than củi thể rắn thành nhiên liệu thể khí', 'Turning solid charcoal into a gaseous fuel'), feedback: q('Úp kín không biến than thành khí mà làm ngắt nguồn oxygen duy trì sự cháy.', 'Covering stops oxygen supply rather than turning charcoal into gas.') },
              { text: q('Làm tăng diện tích tiếp xúc giữa than và gió', 'Increasing contact area between charcoal and wind'), feedback: q('Ngược lại, phủ kín làm giảm tối đa tiếp xúc với không khí.', 'On the contrary, covering minimizes contact with air.') }
            ],
            explain: q('Ngăn nhiên liệu tiếp xúc với oxygen trong không khí sẽ dập tắt sự cháy.', 'Cutting off oxygen from the fuel extinguishes the fire.')
          },
          {
            id: 'c6ff-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Lan nói: “Gạo, ngô, thịt lợn và rau cải đều gọi chung là lương thực vì tất cả đều là thức ăn hằng ngày của con người.” Lan sai ở đâu?',
              'Lan says: “Rice, corn, pork, and greens are all called staple foods because people eat all of them daily.” What is Lan’s error?'),
            options: [
              { text: q('Gạo, ngô là lương thực; thịt, rau là thực phẩm', 'Rice and corn are staples; pork and greens are foodstuffs'), correct: true, feedback: q('Rất tốt! Theo SGK, lương thực chỉ các nguồn tinh bột (gạo, ngô, khoai, sắn, lúa mì), còn thịt, cá, rau, quả là thực phẩm.', 'Well done! Staple foods refer to starch sources (rice, corn, potatoes), while meat and vegetables are foodstuffs.') },
              { text: q('Chỉ có thịt lợn và cá mới là lương thực, còn gạo trắng là thực phẩm', 'Only pork and fish are staple foods while white rice is a foodstuff'), feedback: q('Ngược lại: gạo, ngô, khoai, sắn là lương thực; thịt, cá, rau, quả là thực phẩm.', 'It is the reverse: rice and corn are staple foods; meat and vegetables are foodstuffs.') },
              { text: q('Rau cải không phải thức ăn nên không thuộc nhóm nào cả', 'Greens are not food so they belong to neither group'), feedback: q('Rau xanh là thực phẩm rất giàu vitamin, chất khoáng và chất xơ.', 'Leafy greens are foodstuffs rich in vitamins, minerals, and fiber.') },
              { text: q('Lan nói đúng hoàn toàn vì lương thực và thực phẩm là một', 'Lan is completely right because both terms mean the exact same thing'), feedback: q('SGK phân biệt rõ: lương thực giàu tinh bột, còn thực phẩm cung cấp đạm, béo, vitamin, chất khoáng.', 'They are distinct: staple foods supply starch, while foodstuffs supply protein, fat, vitamins, and minerals.') }
            ],
            explain: q('Lương thực chỉ các nguồn tinh bột (gạo, ngô, khoai, sắn); thịt, cá, rau, quả là thực phẩm.', 'Staple foods are starch sources (rice, corn); meat, fish, vegetables, and fruits are foodstuffs.')
          },
          {
            id: 'c6ff-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu một bạn nhỏ ăn rất nhiều cà rốt và cà chua (giàu vitamin A) nhưng bữa ăn lại hầu như không có dầu, mỡ thì điều gì dễ xảy ra?',
              'If a child eats plenty of carrots and tomatoes (rich in vitamin A) but almost no oil or fat, what is likely to happen?'),
            options: [
              { text: q('Khó hấp thụ vitamin A vì nó tan trong chất béo', 'Poor vitamin A absorption since it is fat-soluble'), correct: true, feedback: q('Hoàn toàn đúng! Vitamin A (cùng D, E, K) thuộc nhóm tan trong chất béo, nên bữa ăn cần có dầu, mỡ để cơ thể hấp thụ tốt.', 'Exactly! Vitamin A (with D, E, K) is fat-soluble, so dietary oil or fat helps absorption.') },
              { text: q('Cơ thể hấp thụ vitamin A nhanh gấp đôi khi chỉ uống nhiều nước lọc', 'The body absorbs vitamin A twice as fast with plain drinking water'), feedback: q('Vitamin B và C tan trong nước, còn vitamin A tan trong chất béo.', 'Vitamins B and C are water-soluble, whereas vitamin A is fat-soluble.') },
              { text: q('Vitamin A sẽ tự biến đổi thành tinh bột cung cấp năng lượng', 'Vitamin A turns itself into starch for energy'), feedback: q('Vitamin không biến thành tinh bột; nó cần chất béo để hòa tan và hấp thụ.', 'Vitamins do not become starch; vitamin A needs fat to be absorbed.') },
              { text: q('Cà rốt sẽ mất hết màu đỏ ngay khi nấu không có dầu', 'Carrots lose all their color when cooked without oil'), feedback: q('Vấn đề chính là cơ thể khó hấp thụ vitamin A khi thiếu dầu, mỡ.', 'The key issue is poor vitamin A absorption without oil or fat.') }
            ],
            explain: q('Vitamin A thuộc nhóm tan trong chất béo (A, D, E, K), nên cần dầu, mỡ trong bữa ăn để hấp thụ.', 'Vitamin A is fat-soluble (with D, E, K), requiring oil or fat for absorption.')
          },
          {
            id: 'c6ff-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Vì sao một khẩu phần ăn hằng ngày không nên chỉ ăn mãi một món duy nhất (ví dụ chỉ ăn cơm trắng)?',
              'Why should daily meals include a variety of foods instead of eating only one item (like plain rice)?'),
            options: [
              { text: q('Mỗi thức ăn chỉ giàu vài nhóm chất, cần ăn đa dạng', 'Each food has limited nutrients, so variety is needed'), correct: true, feedback: q('Quá chuẩn! Cơm giàu tinh bột nhưng thiếu đạm, chất béo, vitamin và chất khoáng; cần ăn đa dạng để khỏe mạnh.', 'Spot on! Rice supplies starch but lacks enough protein, fat, vitamins, and minerals.') },
              { text: q('Vì ăn cơm trắng hoàn toàn không cung cấp năng lượng nào cho cơ thể', 'Because eating plain rice provides zero energy for the human body'), feedback: q('Gạo chứa nhiều tinh bột — nguồn năng lượng chính — nhưng thiếu các nhóm chất dinh dưỡng khác.', 'Rice is a main energy source (starch), yet lacks other needed nutrients.') },
              { text: q('Vì cơ thể con người chỉ cần vitamin, không cần tinh bột hay đạm', 'Humans only need vitamins, not starch or protein'), feedback: q('Cơ thể cần cân đối cả carbohydrate, protein, lipid, vitamin và chất khoáng.', 'The body needs balanced carbohydrates, protein, lipids, vitamins, and minerals.') },
              { text: q('Vì cơm trắng chứa quá nhiều chất béo dễ gây béo phì ngay lập tức', 'Plain rice is mostly fat and causes instant obesity'), feedback: q('Gạo giàu tinh bột (carbohydrate), rất ít chất béo.', 'Rice is rich in carbohydrate (starch), not fat.') }
            ],
            explain: q('Mỗi loại thức ăn cung cấp lượng năng lượng và chất dinh dưỡng khác nhau nên cần phối hợp đa dạng.', 'Different foods supply different nutrients, so a varied diet keeps the body healthy.')
          },
          {
            id: 'c6ff-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Thiếu chất khoáng iodine hoặc thiếu calcium kéo dài có thể gây ảnh hưởng gì đến cơ thể (theo SGK)?',
              'According to the textbook, what can long-term lack of iodine or calcium cause?'),
            options: [
              { text: q('Thiếu iodine dễ bị bệnh tuyến giáp (bướu cổ); thiếu calcium làm xương xốp, yếu', 'Lack of iodine harms the thyroid (goiter); lack of calcium makes bones weak'), correct: true, feedback: q('Chính xác rồi! Chất khoáng chỉ cần lượng nhỏ nhưng cực kì quan trọng cho xương và tuyến giáp.', 'Correct! Minerals are needed in small amounts yet are vital for bones and thyroid health.') },
              { text: q('Cả hai đều không ảnh hưởng gì vì cơ thể tự tổng hợp được chất khoáng', 'Neither matters because the body makes its own minerals'), feedback: q('Cơ thể phải lấy chất khoáng qua thức ăn, nước uống; thiếu chúng sẽ gây bệnh.', 'Minerals must come from food; deficiency causes health problems.') },
              { text: q('Thiếu calcium làm mắt mờ ngay lập tức, còn thiếu iodine làm gãy răng', 'Lack of calcium causes instant blindness and lack of iodine breaks teeth'), feedback: q('Thiếu vitamin A mới làm mắt kém (quáng gà); thiếu calcium làm xương xốp, yếu.', 'Lack of vitamin A harms eyesight; lack of calcium weakens bones.') },
              { text: q('Chỉ trẻ em mới cần chất khoáng, người lớn không cần nữa', 'Only children need minerals; adults do not'), feedback: q('Mọi lứa tuổi đều cần đủ chất khoáng trong khẩu phần ăn.', 'People of all ages need minerals in their diet.') }
            ],
            explain: q('Thiếu calcium làm xương xốp, yếu; thiếu iodine gây bệnh về tuyến giáp (bướu cổ).', 'Calcium deficiency weakens bones; iodine deficiency causes thyroid disorders (goiter).')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng kiến thức về tiết kiệm nhiên liệu, dinh dưỡng và bảo quản lương thực, thực phẩm ngay trong bữa ăn gia đình.',
          'Apply fuel-saving, nutrition, and food-storage habits directly to daily family life.'),
        figure: { svg: picApplyFood(), alt: q('Bảo quản thực phẩm nơi khô ráo hoặc tủ lạnh giúp tránh ôi thiu và nấm mốc.', 'Proper dry or chilled storage prevents food spoilage and mold.') },
        mission: q('Ghi lại thực đơn một bữa trưa của gia đình con và phân loại từng món vào 5 nhóm: carbohydrate, protein, lipid, vitamin và chất khoáng.',
          'Write down one family lunch menu and sort each dish into the 5 nutrient groups: carbohydrate, protein, lipid, vitamins, and minerals.'),
        questions: [
          {
            id: 'c6ff-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picApplyFood(), alt: q('So sánh bảo quản thực phẩm đúng cách và để nơi nóng ẩm.', 'Comparing proper food storage vs warm damp conditions.') },
            prompt: q('Trời mùa hè nóng ẩm, nhà con có túi lạc khô mới mua và một nồi canh cá ăn chưa hết. Cách bảo quản nào đúng khoa học?',
              'In hot, humid summer weather, your family has dried peanuts and leftover fish soup. Which storage choice is right?'),
            options: [
              { text: q('Để lạc nơi khô ráo, kín ẩm để tránh mốc; đun lại canh để nguội rồi cất tủ lạnh', 'Store peanuts in a dry sealed jar against mold; chill leftover soup in the fridge'), correct: true, feedback: q('Rất tinh ý! Gạo, lạc dễ mốc sinh chất cực độc nếu gặp ẩm; thịt cá nấu chín dễ ôi thiu ngoài trời nóng nên cần bảo quản lạnh.', 'Smart! Peanuts mold easily if damp, and cooked fish soup spoils quickly in heat so it needs refrigeration.') },
              { text: q('Rửa ướt túi lạc rồi bọc kín để ngoài nắng cho mềm', 'Wet the peanuts and seal them in a bag in the sun'), feedback: q('Nóng ẩm làm lạc mốc rất nhanh, sinh chất cực độc gây hại cho sức khỏe.', 'Warmth and moisture make peanuts mold quickly, creating dangerous toxins.') },
              { text: q('Để nguyên nồi canh cá trên bàn bếp tới ngày hôm sau cho tiện', 'Leave the pot of fish soup on the counter until tomorrow'), feedback: q('Trời nóng ẩm khiến vi khuẩn phát triển mạnh làm canh ôi thiu, dễ gây ngộ độc.', 'Bacteria multiply fast in warm air, spoiling soup and causing food poisoning.') },
              { text: q('Trộn lạc khô chung vào nồi canh cá rồi cất ngăn đá', 'Mix dry peanuts into the fish soup and freeze them together'), feedback: q('Lương thực khô cần bảo quản khô ráo riêng, thực phẩm nấu chín bảo quản lạnh riêng.', 'Dry staples stay dry separately; cooked foods are chilled separately.') }
            ],
            explain: q('Lương thực khô (gạo, lạc) cần nơi khô ráo tránh mốc; thực phẩm nấu chín cần bảo quản lạnh tránh ôi thiu.', 'Dry staples need dry storage against mold; cooked food needs refrigeration against spoilage.')
          },
          {
            id: 'c6ff-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Để sử dụng nhiên liệu gas đun nấu trong gia đình vừa an toàn vừa tiết kiệm, việc làm nào sau đây là ĐÚNG?',
              'Which habit keeps home gas cooking both safe and fuel-saving?'),
            options: [
              { text: q('Chỉnh ngọn lửa vừa đáy nồi, đậy vung khi đun và khóa van gas sau khi nấu', 'Match flame to pot base, use a lid, and shut off the gas valve after cooking'), correct: true, feedback: q('Chuẩn luôn! Ngọn lửa vừa đáy nồi tránh thất thoát nhiệt, còn khóa van gas sau khi nấu giúp phòng rò rỉ cháy nổ.', 'Right on! A properly sized flame saves heat, and closing the valve prevents dangerous gas leaks.') },
              { text: q('Vặn lửa thật to trùm ra ngoài thành nồi để nước mau sôi hơn', 'Turn the flame huge past the pot sides to boil faster'), feedback: q('Lửa trùm ra ngoài gây thất thoát nhiệt, tốn gas và dễ làm cháy quai nồi.', 'Flames outside the base waste heat, burn extra gas, and can scorch handles.') },
              { text: q('Đặt các chai xăng, cồn sát cạnh bếp gas cho tiện sử dụng', 'Keep gasoline or alcohol bottles right beside the gas stove'), feedback: q('Rất nguy hiểm! Xăng, cồn dễ bay hơi và bắt lửa nên phải để xa nguồn nhiệt.', 'Very dangerous! Flammable liquids must stay far from open flames.') },
              { text: q('Đun nấu trong phòng đóng kín cửa hoàn toàn không cho không khí lưu thông', 'Cook in a completely sealed room with no air circulation'), feedback: q('Cần thông thoáng để đủ oxygen cho sự cháy hoàn toàn và tránh tích tụ khí độc.', 'Good ventilation supplies oxygen for clean burning and prevents toxic gas buildup.') }
            ],
            explain: q('Điều chỉnh ngọn lửa vừa đáy nồi, thông thoáng khí và khóa van gas sau khi dùng giúp tiết kiệm và an toàn.', 'Proper flame size, ventilation, and closing the gas valve ensure safe, efficient cooking.')
          },
          {
            id: 'c6ff-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Nêu hai lí do vì sao con người cần dùng tiết kiệm nhiên liệu hóa thạch và kể tên ít nhất hai nguồn năng lượng tái tạo có thể thay thế.',
              'Give two reasons why people must save fossil fuels and name at least two renewable energy sources that can replace them.'),
            points: [
              q('Nhiên liệu hóa thạch (than, dầu, khí) mất hàng triệu năm tạo thành, sẽ cạn kiệt', 'Fossil fuels took millions of years to form and will run out (non-renewable)'),
              q('Đốt nhiên liệu hóa thạch (nhất là than đá) sinh khí độc, gây ô nhiễm môi trường', 'Burning fossil fuels (especially coal) releases toxic gases and pollution'),
              q('Kể đúng ≥ 2 nguồn tái tạo: năng lượng mặt trời, gió, thủy điện, địa nhiệt, sinh học', 'Names ≥ 2 renewables: solar, wind, hydro, geothermal, or bioenergy')
            ],
            model: q('Cần tiết kiệm nhiên liệu hóa thạch vì chúng hình thành qua hàng triệu năm, không thể tái tạo nên sẽ dần cạn kiệt, đồng thời khi đốt cháy gây ô nhiễm môi trường. Có thể thay thế bằng các nguồn năng lượng tái tạo như năng lượng mặt trời, gió, thủy điện.',
              'We must save fossil fuels because they took millions of years to form, cannot be renewed, and cause pollution when burned. Renewable alternatives include solar energy, wind energy, and hydropower.'),
            explain: q('Nhiên liệu hóa thạch hữu hạn và gây ô nhiễm; năng lượng mặt trời, gió, thủy điện là nguồn thay thế bền vững.', 'Fossil fuels are finite and polluting; solar, wind, and hydro are sustainable alternatives.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-ff-fuel', front: q('Nhiên liệu là gì và tồn tại ở những thể nào?', 'What is a fuel and in what states does it exist?'), back: q('Là chất cháy được, tỏa nhiều nhiệt; tồn tại ở thể rắn (than, gỗ), lỏng (xăng, dầu) và khí (khí đốt).', 'A substance that burns releasing much heat; exists as solid (coal, wood), liquid (petrol, oil), and gas.'), figure: { svg: picFuelStates(), alt: q('Ba thể nhiên liệu.', 'Three fuel states.') } },
          { id: 'r-ff-water', front: q('Vì sao không dùng nước để dập đám cháy xăng, dầu?', 'Why should water not be used on gasoline or oil fires?'), back: q('Vì xăng, dầu nhẹ hơn nước và không tan trong nước nên sẽ nổi lên mặt nước và cháy lan rộng hơn.', 'Because gasoline and oil are lighter than water and insoluble, so they float and spread the fire.'), figure: { svg: picHook(), alt: q('Xăng nổi trên nước.', 'Gasoline floating on water.') } },
          { id: 'r-ff-renew', front: q('Kể tên một số nguồn năng lượng tái tạo thay thế nhiên liệu hóa thạch.', 'Name some renewable energy sources that replace fossil fuels.'), back: q('Năng lượng mặt trời, năng lượng gió, thủy điện, địa nhiệt và năng lượng sinh học.', 'Solar energy, wind energy, hydropower, geothermal, and bioenergy.'), figure: { svg: picEnergy(), alt: q('Năng lượng tái tạo.', 'Renewable energy.') } },
          { id: 'r-ff-nutr', front: q('Nêu các nhóm chất dinh dưỡng chính trong lương thực, thực phẩm.', 'Name the main nutrient groups in foods.'), back: q('Carbohydrate (tinh bột, đường), protein (chất đạm), lipid (chất béo), chất khoáng và vitamin.', 'Carbohydrates, protein, lipids (fats), minerals, and vitamins.'), figure: { svg: picNutrients(), alt: q('Các nhóm chất dinh dưỡng.', 'Nutrient groups.') } },
          { id: 'r-ff-store', front: q('Vì sao lương thực và thực phẩm dễ hỏng trong môi trường nóng, ẩm?', 'Why do foods spoil quickly in warm, humid conditions?'), back: q('Thịt cá dễ ôi thiu (nhiễm khuẩn), gạo lạc dễ bị nấm mốc sinh chất cực độc gây hại sức khỏe.', 'Meat and fish spoil from bacteria; rice and peanuts grow mold that produces dangerous toxins.'), figure: { svg: picApplyFood(), alt: q('Bảo quản thực phẩm.', 'Food storage.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
