/* c6-mixtures — Hỗn hợp các chất
 * (KHTN 6, Chương IV Bài 16, Kết nối tri thức; trang 56–59).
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

  /* 1. Hook figure (distinct from why figures): Distilled water vs Mineral water bottle */
  function picHook() {
    var s = T(180, 22, 'Nước cất và nước khoáng: loại nào sạch?', 'Distilled vs mineral: which is pure?', { size: 15, weight: 800 });
    /* Distilled bottle */
    s += '<rect x="52" y="70" width="76" height="84" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(90, 108, 'Nước cất', 'Distilled', { size: 15, fill: '#1d4ed8' });
    /* Mineral bottle */
    s += '<rect x="232" y="70" width="76" height="84" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(270, 108, 'Khoáng', 'Mineral', { size: 15, fill: '#15803d' });
    s += '<text x="180" y="120" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">vs</text>';
    s += T(180, 178, 'Cả hai đều trong suốt!', 'Both look crystal clear!', { size: 15, fill: INK });
    return svgWrap(360, 212, s);
  }

  /* Why step 1: Pure substance vs Mixture */
  function picPureMix() {
    var s = T(180, 22, 'Tinh khiết (1 chất) và Hỗn hợp (≥ 2)', 'Pure (1) vs Mixture (≥ 2)', { size: 15, weight: 800 });
    s += '<rect x="14" y="66" width="154" height="108" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(91, 96, 'Chất tinh khiết', 'Pure substance', { size: 15, fill: '#1d4ed8' });
    s += T(91, 140, '1 chất duy nhất', 'Only 1 substance', { size: 15, fill: INK });
    s += '<rect x="192" y="66" width="154" height="108" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.2"/>';
    s += T(269, 96, 'Hỗn hợp', 'Mixture', { size: 15, fill: '#c2410c' });
    s += T(269, 140, 'Từ 2 chất trở lên', '2+ substances', { size: 15, fill: INK });
    return svgWrap(360, 194, s);
  }

  /* Why step 2: Solution vs Suspension vs Emulsion */
  function picThreeMix() {
    var s = T(180, 22, 'Ba loại hỗn hợp thường gặp với nước', 'Three common mixtures with water', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Dung dịch', 'Solution'),    d: q('Đồng nhất', 'Uniform'),    c: BLUE,   bg: '#eff6ff' },
      { x: 128, t: q('Huyền phù', 'Suspension'),  d: q('Rắn lơ lửng', 'Solid'),    c: ORANGE, bg: '#fff7ed' },
      { x: 242, t: q('Nhũ tương', 'Emulsion'),    d: q('Lỏng lơ lửng', 'Liquid'),  c: GREEN,  bg: '#f0fdf4' }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="66" width="104" height="106" rx="10" fill="' + c.bg + '" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 96, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 140, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 192, s);
  }

  /* Why step 3: Temperature effect on solubility (SGK: 20 °C -> 204 g, 100 °C -> 487 g per 100 mL) */
  function picSolubility() {
    var s = T(180, 22, 'Độ tan đường trong 100 mL nước', 'Sugar solubility in 100 mL water', { size: 15, weight: 800 });
    s += '<rect x="16" y="66" width="150" height="104" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(91, 96, '20 °C: 204 g', '20 °C: 204 g', { size: 15, fill: '#1d4ed8' });
    s += T(91, 138, 'Nước nguội', 'Cool water', { size: 15, fill: INK });
    s += '<rect x="194" y="66" width="150" height="104" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(269, 96, '100 °C: 487 g', '100 °C: 487 g', { size: 15, fill: RED });
    s += T(269, 138, 'Nước nóng', 'Hot water', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Connect figure: Boiling point of pure water (100 °C from c6-states) */
  function picConnectStates() {
    var s = T(180, 22, 'Nước tinh khiết có tính chất xác định', 'Pure water has fixed properties', { size: 15, weight: 800 });
    s += '<rect x="16" y="66" width="150" height="104" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(91, 96, 'Nóng chảy', 'Melts at', { size: 15, fill: '#1d4ed8' });
    s += '<text x="91" y="150" text-anchor="middle" font-size="20" font-weight="800" fill="' + INK + '">0 °C</text>';
    s += '<rect x="194" y="66" width="150" height="104" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(269, 96, 'Sôi ở', 'Boils at', { size: 15, fill: RED });
    s += '<text x="269" y="150" text-anchor="middle" font-size="20" font-weight="800" fill="' + INK + '">100 °C</text>';
    return svgWrap(360, 190, s);
  }

  /* Apply figure: Milk box "Shake well before use" */
  function picApplyShake() {
    var s = T(180, 22, 'Vì sao hộp sữa ghi "Lắc đều trước khi dùng"?', 'Why does milk say "Shake well before use"?', { size: 15, weight: 800 });
    s += '<rect x="44" y="66" width="84" height="106" rx="10" fill="#fefce8" stroke="' + ORANGE + '" stroke-width="2.2"/>';
    s += T(86, 114, 'Sữa', 'Milk', { size: 16, fill: '#c2410c' });
    s += T(246, 98, 'Nhũ tương', 'Emulsion', { size: 16, fill: '#1d4ed8' });
    s += T(246, 144, 'Để lâu tách lớp', 'Separates if still', { size: 15, fill: INK });
    return svgWrap(360, 192, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Tinh khiết', 'Pure'),     n: q('1 chất · tính chất xác định',  '1 substance · fixed traits'), c: BLUE },
      { t: q('Dung dịch', 'Solution'),  n: q('đồng nhất · chất tan + dung môi', 'uniform · solute + solvent'), c: GREEN },
      { t: q('Không đ.nhất', 'Hetero'), n: q('huyền phù (rắn) · nhũ tương (lỏng)', 'suspension · emulsion'),  c: ORANGE }
    ];
    var s = T(180, 24, 'Sơ đồ hỗn hợp và sự hòa tan', 'Mixtures & dissolving map', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'c6-mixtures',
    version: 1,
    minutes: 30,
    summary: q(
      'Nước khoáng trong vắt có phải chất tinh khiết không, và vì sao nước đường khác nước bột sắn dây hay sữa?',
      'Is crystal-clear mineral water a pure substance, and how does sugar water differ from starch water or milk?'
    ),

    terms: [
      { vi: 'chất tinh khiết', en: 'pure substance', note: q('chỉ chứa một chất duy nhất và có tính chất xác định (như nước cất, bạc, khí oxygen)', 'contains only one substance with fixed properties (distilled water, silver, oxygen)') },
      { vi: 'hỗn hợp', en: 'mixture', note: q('chứa từ hai chất trở lên; tính chất thay đổi tùy theo thành phần các chất', 'contains two or more substances; properties vary with composition') },
      { vi: 'dung dịch', en: 'solution', note: q('hỗn hợp đồng nhất của chất tan và dung môi (ví dụ nước đường, nước muối)', 'homogeneous mixture of solute and solvent (sugar water, salt water)') },
      { vi: 'huyền phù / nhũ tương', en: 'suspension / emulsion', note: q('hỗn hợp không đồng nhất: huyền phù có hạt rắn lơ lửng, nhũ tương có giọt lỏng lơ lửng', 'heterogeneous mixtures: suspensions have solid particles, emulsions have liquid droplets') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Hỗn hợp các chất', en: 'Mixtures' }, url: 'https://www.youtube.com/watch?v=vSrNr4yXYUQ' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Dung dịch, huyền phù, nhũ tương', en: 'Solutions, suspensions, emulsions' }, url: 'https://www.youtube.com/watch?v=zUyq_VAFzkk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Chất tinh khiết và hỗn hợp', en: 'Pure substances and mixtures' }, url: 'https://www.youtube.com/watch?v=DkeDRnzh02Y' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Pure substances vs mixtures for kids (tiếng Anh)', 'Pure substances vs mixtures (English)'), url: search('pure substances mixtures solutions suspensions kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Solute solvent and solubility (tiếng Anh)', 'Solute solvent and solubility (English)'), url: search('solute solvent solution temperature solubility kids') }
    ],

    steps: {
      hook: {
        scenario: q('Trên bàn có một ống nước cất dùng pha thuốc tiêm và một chai nước khoáng đóng chai. Cả hai đều trong suốt, không màu như nhau.',
          'On the table sit a vial of distilled water for injections and a bottle of mineral water. Both look completely clear and colorless.'),
        figure: { svg: picHook(), alt: q('Ống nước cất đặt cạnh chai nước khoáng đều trong suốt.', 'Distilled water vial next to a clear mineral water bottle.') },
        text: q('Có bạn nghĩ hễ nước trong suốt, sạch sẽ thì đều là chất tinh khiết. Theo con, nhận xét đó đúng hay sai?', 'A friend thinks any clean, clear water is a pure substance. Is that true?'),
        prompt: q('Nước khoáng trong suốt là chất tinh khiết hay hỗn hợp?', 'Is clear mineral water a pure substance or a mixture?'),
        options: [
          { text: q('Chất tinh khiết vì nhìn hoàn toàn trong suốt', 'A pure substance because it looks totally clear') },
          { text: q('Hỗn hợp vì ngoài nước còn hòa tan nhiều chất khoáng', 'A mixture because it contains water plus dissolved minerals') },
          { text: q('Huyền phù vì có hạt đá rắn lơ lửng', 'A suspension because solid rocks float inside') }
        ],
        answer: 1,
        reveal: q('Nước khoáng là hỗn hợp (dung dịch) vì ngoài nước còn có nhiều chất khoáng hòa tan bên trong. Chỉ nước cất mới là chất tinh khiết vì chỉ gồm một chất duy nhất là nước!',
          'Mineral water is a mixture (solution) containing dissolved minerals in water. Only distilled water is pure because it consists of water alone!')
      },

      explore: {
        intro: q('Chọn lần lượt các chất quen thuộc (muối ăn, đường, bột sắn dây, cát, dầu ăn, giấm ăn) để cho vào cốc nước và xem chúng tạo thành dung dịch, huyền phù hay nhũ tương.',
          'Add everyday substances to a beaker of water and see whether they form a solution, suspension, or emulsion.'),
        widget: 'c6-mixtures/mix-in-water',
        tasks: [
          { id: 'try-two', auto: true, text: q('Thử pha ít nhất 2 loại hỗn hợp khác nhau vào nước để so sánh độ trong suốt.', 'Try mixing at least 2 different mixture types into water and compare clarity.') },
          { id: 'find-all-three', auto: true, text: q('Tìm đủ cả 3 dạng: dung dịch, huyền phù và nhũ tương.', 'Discover all 3 types: solution, suspension, and emulsion.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chất tinh khiết, các loại hỗn hợp và sự hòa tan', 'Pure substances, mixture types, and dissolving'),
            items: [
              {
                svg: picPureMix(),
                alt: q('Chất tinh khiết chỉ gồm 1 chất duy nhất; hỗn hợp gồm từ 2 chất trở lên.', 'A pure substance has 1 substance; a mixture has 2 or more.'),
                text: q('Chất tinh khiết chỉ có 1 chất và tính chất xác định; hỗn hợp có từ 2 chất trở lên.', 'A pure substance has 1 substance with fixed traits; a mixture has 2 or more substances.')
              },
              {
                svg: picThreeMix(),
                alt: q('Dung dịch đồng nhất; huyền phù có hạt rắn lơ lửng; nhũ tương có giọt lỏng lơ lửng.', 'Solution is uniform; suspension holds solid particles; emulsion holds liquid droplets.'),
                text: q('Dung dịch là hỗn hợp đồng nhất (chất tan + dung môi); huyền phù và nhũ tương không đồng nhất.', 'Solutions are homogeneous (solute + solvent); suspensions and emulsions are heterogeneous.')
              },
              {
                svg: picSolubility(),
                alt: q('Ở 20 °C 100 mL nước hòa tan 204 g đường; ở 100 °C hòa tan 487 g đường.', 'At 20 °C 100 mL water dissolves 204 g sugar; at 100 °C it dissolves 487 g.'),
                text: q('Chất rắn thường tan nhiều và nhanh hơn trong nước nóng, khi khuấy hoặc nghiền nhỏ; chất khí ngược lại.', 'Solids usually dissolve faster and more in hot water, when stirred or crushed; gases do the opposite.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Đừng nghĩ chất tan biến mất khi tạo dung dịch! Khi hòa đường hay muối vào nước, chúng chỉ tách thành hạt vô cùng nhỏ phân bố đều; vị ngọt, mặn vẫn còn nguyên và không biến thành chất khác.',
              'Solutes do not vanish in a solution! Sugar or salt simply breaks into tiny evenly spread particles; its taste stays intact and it remains the same substance.')
          },
          {
            type: 'check',
            question: {
              id: 'c6mx-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Trong cốc nước muối pha từ nước và muối ăn, vai trò của nước và muối ăn lần lượt là gì?',
                'In a glass of salt water made from water and table salt, what are the roles of water and salt?'),
              options: [
                { text: q('Nước là dung môi, muối ăn là chất tan', 'Water is the solvent, table salt is the solute'), correct: true, feedback: q('Chính xác! Chất bị hòa tan (muối) là chất tan, chất dùng để hòa tan (nước) là dung môi.', 'Correct! Salt is the solute and water is the solvent.') },
                { text: q('Muối ăn là dung môi, nước là chất tan', 'Table salt is the solvent, water is the solute'), feedback: q('Bị đảo ngược rồi: nước là dung môi hòa tan muối (chất tan).', 'Reversed: water is the solvent dissolving salt (the solute).') },
                { text: q('Cả hai đều là chất không tan tạo huyền phù', 'Both are insoluble and form a suspension'), feedback: q('Muối tan tốt trong nước tạo thành dung dịch đồng nhất.', 'Salt dissolves well in water to form a homogeneous solution.') }
              ],
              explain: q('Trong dung dịch nước muối: nước là dung môi, muối ăn là chất tan.', 'In salt water: water is the solvent and table salt is the solute.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c6mx-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Khuấy 1 thìa bột sắn dây vào cốc nước rồi để yên 30 phút. Hiện tượng nào sẽ xảy ra?',
                'Stir a spoonful of kudzu starch into water and leave it still for 30 minutes. What happens?'),
              options: [
                { text: q('Các hạt bột rắn dần lắng xuống đáy cốc', 'The solid starch grains gradually settle to the bottom'), correct: true, feedback: q('Chuẩn xác! Nước bột sắn dây là huyền phù (hỗn hợp không đồng nhất) nên để yên các hạt rắn sẽ lắng xuống đáy.', 'Spot on! Starch in water is a suspension, so solid particles settle when left undisturbed.') },
                { text: q('Bột tan hết thành dung dịch trong vắt như nước đường', 'The starch dissolves completely into a clear solution'), feedback: q('Bột sắn dây không tan trong nước nguội, nên nó tạo huyền phù chứ không thành dung dịch.', 'Starch does not dissolve in cool water; it forms a suspension.') },
                { text: q('Bột biến thành giọt dầu nổi lên trên mặt nước', 'The starch turns into oil droplets floating on top'), feedback: q('Hạt bột rắn nặng hơn nước nên lắng xuống đáy, không nổi như dầu ăn.', 'Solid starch grains settle to the bottom rather than floating like oil.') }
              ],
              explain: q('Huyền phù gồm các hạt rắn lơ lửng trong chất lỏng; khi để yên các hạt rắn sẽ lắng xuống đáy.', 'A suspension holds solid particles that settle to the bottom when left still.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ chất tinh khiết, dung dịch, huyền phù và nhũ tương.', 'Overview map of pure substances, solutions, suspensions, and emulsions.') },
        keyPoints: [
          { svg: picPureMix(), alt: q('Chất tinh khiết và hỗn hợp.', 'Pure substance vs mixture.'), text: q('Chất tinh khiết gồm 1 chất; hỗn hợp gồm từ 2 chất trở lên.', 'Pure substances have 1 substance; mixtures have 2 or more.') },
          { svg: picThreeMix(), alt: q('Dung dịch, huyền phù, nhũ tương.', 'Solution, suspension, emulsion.'), text: q('Dung dịch đồng nhất; huyền phù (rắn) và nhũ tương (lỏng) không đồng nhất.', 'Solutions are uniform; suspensions and emulsions are heterogeneous.') },
          { svg: picSolubility(), alt: q('Ảnh hưởng nhiệt độ tới độ tan.', 'Temperature effect on solubility.'), text: q('Nước nóng làm chất rắn tan nhiều hơn, nhưng chất khí tan ít hơn.', 'Hot water dissolves more solids, yet less gas.') }
        ],
        links: [
          { lesson: 'c6-states', note: q('Nước tinh khiết có nhiệt độ nóng chảy 0 °C và nhiệt độ sôi 100 °C xác định như đã học ở Bài 10.', 'Pure water has fixed melting (0 °C) and boiling (100 °C) points learned in Lesson 10.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c6mx-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Mở nắp chai nước ngọt có gas lạnh, ta thấy nhiều bọt khí sủi lên. Bọt khí đó là chất khí nào đã được hòa tan trong nước ngọt?',
              'Opening a cold fizzy drink releases lots of gas bubbles. Which dissolved gas is escaping?'),
            options: [
              { text: q('Khí carbon dioxide', 'Carbon dioxide'), correct: true, feedback: q('Đúng rồi! Khí carbon dioxide được nén hòa tan vào nước ngọt; khi mở nắp, khí thoát ra tạo bọt.', 'Right! Carbon dioxide is dissolved under pressure in soda and fizzes out when opened.') },
              { text: q('Khí nitrogen nguyên chất', 'Pure nitrogen gas'), feedback: q('Nước giải khát có gas hòa tan khí carbon dioxide, không phải nitrogen.', 'Fizzy drinks dissolve carbon dioxide, not nitrogen.') },
              { text: q('Bụi đường rắn', 'Solid sugar dust'), feedback: q('Đường đã tan đều làm chất tan rắn; các bọt sủi lên là khí carbon dioxide.', 'Sugar is dissolved; the fizzing bubbles are carbon dioxide gas.') },
              { text: q('Giọt dầu ăn', 'Cooking oil droplets'), feedback: q('Bọt sủi lên từ nước ngọt là khí carbon dioxide đã hòa tan trong nước.', 'The rising bubbles are dissolved carbon dioxide gas.') }
            ],
            explain: q('Nước giải khát có gas là dung dịch chứa chất tan khí carbon dioxide.', 'Fizzy drinks are solutions containing dissolved carbon dioxide gas.')
          },
          {
            id: 'c6mx-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Theo số liệu SGK, trong 100 mL nước, ở 20 °C hòa tan tối đa 204 g đường, còn ở 100 °C hòa tan tối đa 487 g đường. Ở 100 °C, 100 mL nước hòa tan nhiều hơn bao nhiêu gam đường so với ở 20 °C?',
              'Per the textbook, 100 mL of water dissolves up to 204 g of sugar at 20 °C and 487 g at 100 °C. How many more grams dissolve at 100 °C than at 20 °C?'),
            options: [
              { text: q('283 g', '283 g'), correct: true, feedback: q('Tuyệt vời! 487 − 204 = 283 g; tăng nhiệt độ giúp chất rắn đường tan nhiều hơn rõ rệt.', 'Great! 487 − 204 = 283 g; higher temperature greatly increases sugar solubility.') },
              { text: q('691 g', '691 g'), feedback: q('691 g là phép cộng 487 + 204; đề hỏi nhiều hơn bao nhiêu nên phải trừ.', '691 g adds the two numbers; subtract to find how much more.') },
              { text: q('273 g', '273 g'), feedback: q('Kiểm tra lại phép trừ hàng chục: 487 − 204 = 283 g.', 'Check the subtraction carefully: 487 − 204 = 283 g.') },
              { text: q('183 g', '183 g'), feedback: q('Kiểm tra lại hàng trăm: 487 − 204 = 283 g.', 'Check the hundreds digit: 487 − 204 = 283 g.') }
            ],
            explain: q('487 − 204 = 283 g đường.', '487 − 204 = 283 g of sugar.')
          },
          {
            id: 'c6mx-p3',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectStates(), alt: q('Nước tinh khiết nóng chảy ở 0 °C và sôi ở 100 °C (áp suất thường).', 'Pure water melts at 0 °C and boils at 100 °C at normal pressure.') },
            prompt: q('Liên hệ Bài 10 về các thể của chất: vì sao nước cất có nhiệt độ nóng chảy 0 °C và nhiệt độ sôi 100 °C xác định, còn hỗn hợp nước biển thì không giữ nguyên tính chất như vậy?',
              'Connecting to Lesson 10: why does distilled water have fixed 0 °C melting and 100 °C boiling points, while seawater does not?'),
            options: [
              { text: q('Nước cất tinh khiết; nước biển là hỗn hợp', 'Distilled water is pure; seawater is a mixture'), correct: true, feedback: q('Rất tốt! Chất tinh khiết có tính chất xác định, còn tính chất của hỗn hợp thay đổi tùy theo thành phần.', 'Well done! Pure substances have fixed properties, whereas mixtures vary with composition.') },
              { text: q('Nước cất luôn ở thể khí còn nước biển ở thể rắn', 'Distilled water is always a gas while seawater is a solid'), feedback: q('Cả hai đều ở thể lỏng ở nhiệt độ thường; điểm khác biệt là tinh khiết hay hỗn hợp.', 'Both are liquids at room temperature; the difference is pure vs mixture.') },
              { text: q('Nước biển không chứa nước mà chỉ chứa muối ăn lỏng', 'Seawater has no water, only liquid salt'), feedback: q('Nước biển là hỗn hợp gồm nước (dung môi) và muối ăn cùng nhiều chất khác.', 'Seawater is a mixture of water and dissolved salts.') },
              { text: q('Nước cất được đun trên bếp điện còn nước biển thì không', 'Distilled water is heated on an electric stove while seawater is not'), feedback: q('Tính chất xác định phụ thuộc vào độ tinh khiết của chất, không phụ thuộc loại bếp.', 'Fixed properties depend on purity, not the heat source.') }
            ],
            explain: q('Chất tinh khiết có tính chất xác định; tính chất của hỗn hợp thay đổi theo thành phần các chất.', 'Pure substances have fixed properties; mixture properties depend on composition.')
          },
          {
            id: 'c6mx-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Hùng nói: “Dầu ăn và nước lắc mạnh với nhau tạo thành huyền phù, vì dầu không tan trong nước.” Hùng sai ở đâu?',
              'Hung says: “Shaking cooking oil and water makes a suspension because oil does not dissolve in water.” What is Hung’s mistake?'),
            options: [
              { text: q('Cả hai đều lỏng nên là nhũ tương, không phải huyền phù', 'Both are liquids, so it is an emulsion, not a suspension'), correct: true, feedback: q('Hoàn toàn đúng! Huyền phù là rắn lơ lửng trong lỏng, còn lỏng lơ lửng trong lỏng là nhũ tương.', 'Exactly! Suspensions have solid particles in liquid; liquid droplets in liquid form an emulsion.') },
              { text: q('Dầu ăn tan hoàn toàn trong nước tạo thành dung dịch trong suốt', 'Cooking oil dissolves completely into a clear uniform solution'), feedback: q('Dầu ăn không tan trong nước; lỗi của Hùng là gọi nhầm nhũ tương thành huyền phù.', 'Oil does not dissolve in water; Hung mixed up emulsion and suspension.') },
              { text: q('Dầu ăn là chất rắn nên hỗn hợp đó là chất tinh khiết', 'Cooking oil is a solid so the mix is a pure substance'), feedback: q('Dầu ăn là chất lỏng và hỗn hợp hai chất không bao giờ là chất tinh khiết.', 'Oil is a liquid and two mixed substances form a mixture.') },
              { text: q('Hùng nói đúng vì mọi hỗn hợp không đồng nhất đều gọi là huyền phù', 'Hung is right because all heterogeneous mixtures are suspensions'), feedback: q('Hỗn hợp không đồng nhất chia làm huyền phù (rắn–lỏng) và nhũ tương (lỏng–lỏng).', 'Heterogeneous mixtures split into suspensions (solid–liquid) and emulsions (liquid–liquid).') }
            ],
            explain: q('Huyền phù là rắn–lỏng không đồng nhất; nhũ tương là lỏng–lỏng không đồng nhất (như dầu ăn và nước).', 'Suspensions are solid–liquid; emulsions are liquid–liquid (like oil and water).')
          },
          {
            id: 'c6mx-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu muốn pha một cốc nước đường thật nhanh để đường tan hết sớm nhất, cách làm nào hiệu quả nhất?',
              'If you want to dissolve sugar in a glass of water as fast as possible, which method works best?'),
            options: [
              { text: q('Dùng đường hạt nhỏ mịn, pha vào nước nóng và khuấy đều', 'Use fine sugar, warm/hot water, and stir well'), correct: true, feedback: q('Quá chuẩn! Tăng nhiệt độ, nghiền nhỏ hạt rắn và khuấy trộn đều giúp chất rắn hòa tan nhanh hơn.', 'Spot on! Higher temperature, finer grains, and stirring all speed up dissolving.') },
              { text: q('Dùng đường phèn cục to, thả vào nước đá và để yên', 'Drop big rock-sugar lumps into ice water and leave still'), feedback: q('Nước lạnh, hạt to và không khuấy làm đường tan rất chậm.', 'Cold water, large lumps, and no stirring make dissolving very slow.') },
              { text: q('Cho thêm nhiều dầu ăn vào cốc nước đường rồi đậy nắp', 'Add cooking oil to the sugar water and cover it'), feedback: q('Dầu ăn không giúp đường tan nhanh mà còn tạo thêm lớp lỏng không tan.', 'Oil does not help sugar dissolve and adds an insoluble layer.') },
              { text: q('Đặt cốc nước đường vào ngăn đá tủ lạnh trước khi khuấy', 'Put the sugar water in the freezer before stirring'), feedback: q('Làm lạnh khiến chất rắn tan chậm và ít hơn.', 'Cooling slows down solid dissolving.') }
            ],
            explain: q('Chất rắn tan nhanh hơn khi tăng nhiệt độ nước, nghiền nhỏ chất rắn và khuấy trộn.', 'Solids dissolve faster with warmer water, smaller grains, and stirring.')
          },
          {
            id: 'c6mx-p6',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Vào mùa hè nắng nóng, nhiệt độ nước trong ao nuôi cá tăng cao. Lượng khí oxygen hòa tan trong nước ao sẽ thay đổi thế nào?',
              'On hot summer days, pond water warms up. How does the amount of dissolved oxygen gas in the pond change?'),
            options: [
              { text: q('Giảm đi vì chất khí tan ít hơn trong nước nóng', 'Decreases since gases dissolve less in warm water'), correct: true, feedback: q('Chính xác rồi! Ngược với chất rắn, khi tăng nhiệt độ thì chất khí tan ít hơn trong nước (nên ao cá cần sục khí mùa nóng).', 'Correct! Unlike solids, gases dissolve less as water warms, which is why fish ponds need aerators in summer.') },
              { text: q('Tăng mạnh lên giống hệt như đường tan trong nước đun nóng', 'Increases sharply just like sugar dissolving in hot water'), feedback: q('Chất rắn tan nhiều hơn khi nước nóng, còn chất khí thì ngược lại: tan ít đi.', 'Solids dissolve more in hot water, whereas gases dissolve less.') },
              { text: q('Không thay đổi dù nước nóng hay lạnh', 'Stays unchanged regardless of water temperature'), feedback: q('Độ tan của chất khí phụ thuộc nhiệt độ: nước càng nóng khí càng tan ít.', 'Gas solubility decreases as temperature rises.') },
              { text: q('Khí oxygen biến thành chất rắn lắng dưới đáy ao', 'Oxygen gas turns solid and sinks to the bottom'), feedback: q('Oxygen chỉ thoát bớt ra khỏi nước chứ không hóa rắn ở nhiệt độ ao.', 'Oxygen escapes from warm water; it does not solidify.') }
            ],
            explain: q('Khi tăng nhiệt độ, chất rắn tan nhiều hơn nhưng chất khí lại tan ít hơn trong nước.', 'Raising temperature increases solid solubility but decreases gas solubility.')
          }
        ]
      },

      apply: {
        intro: q('Áp dụng kiến thức về dung dịch, huyền phù, nhũ tương vào đồ uống và hiện tượng tự nhiên quanh ta.',
          'Apply solutions, suspensions, and emulsions to everyday drinks and natural phenomena.'),
        figure: { svg: picApplyShake(), alt: q('Hộp sữa là nhũ tương nên cần lắc đều trước khi sử dụng.', 'A milk carton is an emulsion, so it says "Shake well before use".') },
        mission: q('Kiểm tra 3 chai/hộp đồ uống ở nhà (sữa, nước trái cây, nước khoáng) xem loại nào ghi "Lắc đều trước khi uống" và giải thích đó là dung dịch, huyền phù hay nhũ tương.',
          'Check 3 drink cartons or bottles at home to see which say "Shake well" and classify each as a solution, suspension, or emulsion.'),
        questions: [
          {
            id: 'c6mx-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picApplyShake(), alt: q('Vỏ hộp sữa ghi hướng dẫn lắc đều trước khi sử dụng.', 'Milk carton with "Shake well before use" label.') },
            prompt: q('Trên vỏ nhiều hộp sữa hoặc chai nước cam ép có ghi dòng chữ “Lắc đều trước khi sử dụng” (xem hình). Vì sao cần làm vậy?',
              'Many milk cartons or orange juice bottles say “Shake well before use” (see figure). Why?'),
            options: [
              { text: q('Vì chúng là hỗn hợp không đồng nhất, để yên dễ tách lớp hoặc lắng cặn', 'They are heterogeneous mixtures that separate or settle when still'), correct: true, feedback: q('Rất tinh ý! Sữa (nhũ tương) và nước trái cây có tép/bột (huyền phù) là hỗn hợp không đồng nhất nên cần lắc đều trước khi uống.', 'Smart! Milk (emulsion) and pulpy juice (suspension) are heterogeneous, so shaking mixes them evenly again.') },
              { text: q('Vì lắc mạnh sẽ biến hỗn hợp thành chất tinh khiết', 'Shaking turns the mixture into a pure substance'), feedback: q('Lắc chỉ giúp các thành phần phân bố đều tạm thời, không biến hỗn hợp thành 1 chất duy nhất.', 'Shaking redistributes components temporarily; it stays a mixture.') },
              { text: q('Vì đó là dung dịch hoàn toàn đồng nhất nên không lắc sẽ đóng băng', 'They are uniform solutions that would freeze unless shaken'), feedback: q('Dung dịch đồng nhất (như nước muối) không bị lắng tách; sữa và nước cam ép cần lắc vì không đồng nhất.', 'Uniform solutions do not settle; milk and pulpy juice need shaking because they are heterogeneous.') },
              { text: q('Vì lắc để đuổi hết khí oxygen trong hộp ra ngoài', 'Shaking removes all oxygen from the carton'), feedback: q('Mục đích lắc là phân tán đều các giọt/hạt bị tách lớp hoặc lắng xuống đáy.', 'Shaking disperses settled particles or separated droplets.') }
            ],
            explain: q('Nhũ tương và huyền phù là hỗn hợp không đồng nhất, để yên dễ tách lớp hoặc lắng nên cần lắc đều.', 'Emulsions and suspensions are heterogeneous and settle if left still, so shaking remixes them.')
          },
          {
            id: 'c6mx-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Theo SGK, 1 m³ nước chỉ hòa tan được khoảng 15 g đá vôi (nên đá vôi coi như không tan). Vì sao qua hàng triệu năm, nước mưa và nước biển vẫn tạo ra các hang động và đảo đá vôi nhiều hình thù ở vịnh Hạ Long?',
              'Per the textbook, 1 m³ of water dissolves only about 15 g of limestone. Why do rain and seawater still carve caves and limestone islands at Ha Long Bay over millions of years?'),
            options: [
              { text: q('Vì đá vôi vẫn tan rất ít và lượng nước khổng lồ bào mòn dần qua thời gian rất dài', 'Limestone still dissolves slightly, and huge volumes of water erode it over millions of years'), correct: true, feedback: q('Chuẩn luôn! Dù tan rất ít (15 g mỗi m³ nước), nhưng với lượng nước mưa/biển khổng lồ suốt hàng triệu năm, đá vôi vẫn bị ăn mòn tạo cảnh quan kì thú.', 'Exactly! Even tiny solubility (15 g per m³) adds up over millions of years of rain and seawater.') },
              { text: q('Vì đá vôi tan nhanh như đường ngay khi gặp giọt mưa đầu tiên', 'Limestone dissolves as fast as sugar on the first raindrop'), feedback: q('Đá vôi tan cực ít (chỉ khoảng 15 g trong 1 m³ nước), nên cần hàng triệu năm mới bào mòn rõ rệt.', 'Limestone dissolves very little (15 g per m³), taking millions of years to carve.') },
              { text: q('Vì nước biển làm đá vôi hóa lỏng hoàn toàn ở 20 °C', 'Seawater melts limestone into a liquid at 20 °C'), feedback: q('Đá vôi không nóng chảy ở 20 °C mà bị nước hòa tan rất chậm qua thời gian dài.', 'Limestone does not melt at 20 °C; it slowly dissolves over geologic time.') },
              { text: q('Vì sóng biển biến đá vôi thành dầu ăn nổi lên mặt nước', 'Sea waves turn limestone into floating oil'), feedback: q('Hiện tượng tạo hình đảo đá vôi là do nước ăn mòn, hòa tan lượng nhỏ đá vôi suốt hàng triệu năm.', 'The shapes come from slow dissolution and erosion over millions of years.') }
            ],
            explain: q('Đá vôi tan rất ít (khoảng 15 g trong 1 m³ nước), nhưng qua hàng triệu năm vẫn bị nước bào mòn tạo nhiều hình thù.', 'Limestone’s tiny solubility (~15 g per m³) still carves dramatic shapes over millions of years.')
          },
          {
            id: 'c6mx-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Phân biệt nước đường và nước phù sa (nước sông có lẫn bùn đất) bằng cách nêu loại hỗn hợp, độ trong suốt và điều xảy ra khi để yên 30 phút.',
              'Compare sugar water and muddy river water by stating each mixture type, clarity, and what happens after sitting still for 30 minutes.'),
            points: [
              q('Nước đường là dung dịch (hỗn hợp đồng nhất), trong suốt', 'Sugar water is a homogeneous solution and stays clear'),
              q('Nước phù sa là huyền phù (hỗn hợp rắn–lỏng không đồng nhất), đục', 'Muddy water is a heterogeneous solid–liquid suspension and looks cloudy'),
              q('Để yên 30 phút: nước đường không lắng; nước phù sa có bùn đất lắng xuống đáy', 'After 30 min: sugar stays dissolved; mud particles settle to the bottom')
            ],
            model: q('Nước đường là dung dịch (hỗn hợp đồng nhất), trong suốt; để yên 30 phút vẫn trong đều và không bị lắng. Nước phù sa là huyền phù (hỗn hợp rắn–lỏng không đồng nhất), bị đục; để yên 30 phút các hạt bùn đất nặng hơn sẽ lắng xuống đáy cốc.',
              'Sugar water is a clear homogeneous solution that stays uniform after 30 minutes. Muddy river water is a cloudy heterogeneous suspension whose solid mud particles settle to the bottom after 30 minutes.'),
            explain: q('Dung dịch trong suốt và không lắng; huyền phù đục và có hạt rắn lắng khi để yên.', 'Solutions stay clear and uniform; suspensions are cloudy and settle when left still.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-mx-pure', front: q('Chất tinh khiết khác hỗn hợp ở điểm nào?', 'How does a pure substance differ from a mixture?'), back: q('Chất tinh khiết chỉ gồm 1 chất có tính chất xác định; hỗn hợp gồm từ 2 chất trở lên, tính chất đổi theo thành phần.', 'A pure substance has 1 substance with fixed properties; a mixture has 2+ substances whose properties vary.'), figure: { svg: picPureMix(), alt: q('Chất tinh khiết và hỗn hợp.', 'Pure vs mixture.') } },
          { id: 'r-mx-sol', front: q('Dung dịch là gì? Cho ví dụ chất tan và dung môi.', 'What is a solution? Give an example of solute and solvent.'), back: q('Là hỗn hợp đồng nhất của chất tan và dung môi. Ví dụ nước đường: đường là chất tan, nước là dung môi.', 'A homogeneous mixture of solute and solvent, e.g., sugar (solute) dissolved in water (solvent).'), figure: { svg: picThreeMix(), alt: q('Dung dịch.', 'Solution.') } },
          { id: 'r-mx-susp', front: q('Phân biệt huyền phù và nhũ tương.', 'Distinguish a suspension from an emulsion.'), back: q('Cả hai đều không đồng nhất: huyền phù là hạt rắn lơ lửng trong lỏng (nước phù sa); nhũ tương là giọt lỏng trong lỏng (sữa, dầu–nước).', 'Both are heterogeneous: suspensions have solid particles in liquid (muddy water); emulsions have liquid droplets in liquid (milk, oil–water).'), figure: { svg: picThreeMix(), alt: q('Huyền phù và nhũ tương.', 'Suspension and emulsion.') } },
          { id: 'r-mx-temp', front: q('Tăng nhiệt độ ảnh hưởng thế nào đến độ tan của chất rắn và chất khí trong nước?', 'How does raising temperature affect solid and gas solubility in water?'), back: q('Chất rắn thường tan nhiều và nhanh hơn; ngược lại, chất khí tan ít hơn trong nước nóng.', 'Solids generally dissolve more and faster; conversely, gases dissolve less in hot water.'), figure: { svg: picSolubility(), alt: q('Độ tan theo nhiệt độ.', 'Solubility vs temperature.') } },
          { id: 'r-mx-fast', front: q('Ba cách giúp chất rắn hòa tan nhanh hơn trong nước?', 'Three ways to make a solid dissolve faster in water?'), back: q('Dùng nước nóng hơn, khuấy trộn đều và nghiền nhỏ chất rắn thành hạt mịn.', 'Use warmer water, stir thoroughly, and crush the solid into smaller grains.'), figure: { svg: picSolubility(), alt: q('Hòa tan nhanh.', 'Faster dissolving.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
