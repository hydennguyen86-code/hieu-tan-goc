/* c6-separation — Tách chất khỏi hỗn hợp
 * (KHTN 6, Chương IV Bài 17, Kết nối tri thức; trang 60–63).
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

  /* 1. Hook figure (distinct from why figures): Sea salt pond under sun */
  function picHook() {
    var s = T(180, 22, 'Làm muối từ nước biển: nước đi đâu mất?', 'Making sea salt: where does the water go?', { size: 15, weight: 800 });
    /* Sun */
    s += '<circle cx="62" cy="86" r="20" fill="#fde047" stroke="#f59e0b" stroke-width="2.5"/>';
    /* Salt pan */
    s += '<rect x="116" y="128" width="212" height="36" rx="6" fill="#bae6fd" stroke="' + BLUE + '" stroke-width="2"/>';
    /* Rising vapor arrows */
    s += '<line x1="168" y1="120" x2="168" y2="86" stroke="' + ORANGE + '" stroke-width="3"/>';
    s += '<polygon points="161,88 168,74 175,88" fill="' + ORANGE + '"/>';
    s += '<line x1="252" y1="120" x2="252" y2="86" stroke="' + ORANGE + '" stroke-width="3"/>';
    s += '<polygon points="245,88 252,74 259,88" fill="' + ORANGE + '"/>';
    s += T(222, 184, 'Nước bay hơi → còn muối rắn', 'Water evaporates → solid salt left', { size: 15, fill: '#1d4ed8' });
    return svgWrap(360, 214, s);
  }

  /* Why step 1: Filtration (funnel + filter paper) */
  function picFilter() {
    var s = T(180, 22, 'Lọc: giữ hạt rắn không tan trên giấy lọc', 'Filtration: traps insoluble solids on paper', { size: 15, weight: 800 });
    /* Funnel */
    s += '<polygon points="62,68 142,68 108,120 96,120" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<rect x="98" y="120" width="8" height="26" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>';
    /* Solid dots trapped */
    s += '<circle cx="94" cy="94" r="4" fill="#92400e"/><circle cx="108" cy="96" r="4" fill="#92400e"/><circle cx="102" cy="106" r="4" fill="#92400e"/>';
    /* Beaker below */
    s += '<rect x="70" y="150" width="64" height="34" rx="4" fill="#bae6fd" stroke="' + INK + '" stroke-width="2"/>';
    s += T(254, 102, 'Rắn không tan ở lại', 'Solid stays on paper', { size: 15, fill: '#92400e' });
    s += T(254, 152, 'Nước lọc chảy xuống', 'Clear filtrate below', { size: 15, fill: '#1d4ed8' });
    return svgWrap(360, 198, s);
  }

  /* Why step 2: Evaporation (heating dish) */
  function picEvaporate() {
    var s = T(180, 22, 'Cô cạn: làm bay hơi dung môi, thu chất rắn', 'Evaporation: boil off solvent to get solid', { size: 15, weight: 800 });
    /* Dish */
    s += '<path d="M56 124 Q104 156 152 124 Z" fill="#bae6fd" stroke="' + BLUE + '" stroke-width="2.2"/>';
    /* Flame below */
    s += '<polygon points="94,174 104,148 114,174" fill="' + ORANGE + '"/>';
    /* Vapor */
    s += '<line x1="88" y1="114" x2="88" y2="82" stroke="' + RED + '" stroke-width="2.5"/>';
    s += '<line x1="120" y1="114" x2="120" y2="82" stroke="' + RED + '" stroke-width="2.5"/>';
    s += T(256, 102, 'Nước dễ bay hơi', 'Water evaporates', { size: 15, fill: RED });
    s += T(256, 150, 'Muối rắn còn lại', 'Solid salt remains', { size: 15, fill: '#1d4ed8' });
    return svgWrap(360, 196, s);
  }

  /* Why step 3: Extraction (separatory funnel for oil & water) */
  function picExtract() {
    var s = T(180, 22, 'Chiết: tách hai chất lỏng không tan vào nhau', 'Extraction: separate immiscible liquids', { size: 15, weight: 800 });
    /* Funnel with 2 layers */
    s += '<rect x="74" y="72" width="60" height="32" fill="#fde047" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<rect x="74" y="104" width="60" height="36" fill="#bae6fd" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<line x1="104" y1="140" x2="104" y2="164" stroke="' + INK + '" stroke-width="3"/>';
    s += '<rect x="92" y="148" width="24" height="8" rx="3" fill="' + RED + '"/>';
    s += T(248, 96, 'Dầu nhẹ nổi trên', 'Lighter oil on top', { size: 15, fill: '#c2410c' });
    s += T(248, 144, 'Nước nặng chảy trước', 'Heavier water drains', { size: 15, fill: '#1d4ed8' });
    return svgWrap(360, 194, s);
  }

  /* Connect figure: Matching mixture type (c6-mixtures) to separation method */
  function picConnectMix() {
    var s = T(180, 22, 'Loại hỗn hợp (Bài 16) → Cách tách (Bài 17)', 'Mixture type (L16) → Separation (L17)', { size: 15, weight: 800 });
    s += '<rect x="14" y="64" width="154" height="106" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(91, 96, 'Huyền phù (rắn)', 'Suspension', { size: 15, fill: '#1d4ed8' });
    s += T(91, 138, '→ Lắng, gạn, lọc', '→ Settle, filter', { size: 15, fill: INK });
    s += '<rect x="192" y="64" width="154" height="106" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(269, 96, 'Dung dịch / Lỏng', 'Solution / 2 liq.', { size: 15, fill: '#15803d' });
    s += T(269, 138, '→ Cô cạn / Chiết', '→ Evap. / Extract', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Apply figure: Home water purifier with filter cartridges */
  function picApplyFilter() {
    var s = T(180, 22, 'Máy lọc nước gia đình dùng nhiều cột lọc', 'Home purifier uses multi-stage filter cores', { size: 15, weight: 800 });
    s += '<rect x="18" y="88" width="76" height="62" rx="8" fill="#fde68a" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += T(56, 114, 'Nước bẩn', 'Raw water', { size: 15, fill: '#92400e' });
    s += '<rect x="128" y="74" width="104" height="90" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(180, 114, 'Các lõi lọc', 'Filter cores', { size: 15, fill: '#1d4ed8' });
    s += '<rect x="266" y="88" width="76" height="62" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(304, 114, 'Nước sạch', 'Clean water', { size: 15, fill: '#15803d' });
    s += '<text x="111" y="126" text-anchor="middle" font-size="20" font-weight="800" fill="' + INK + '">→</text>';
    s += '<text x="249" y="126" text-anchor="middle" font-size="20" font-weight="800" fill="' + INK + '">→</text>';
    return svgWrap(360, 186, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Lắng, lọc', 'Filter'),    n: q('rắn không tan khỏi chất lỏng',  'insoluble solid from liquid'), c: BLUE },
      { t: q('Cô cạn', 'Evaporate'),    n: q('chất rắn tan (nước muối)',       'dissolved solid (salt water)'), c: ORANGE },
      { t: q('Chiết', 'Extract'),       n: q('2 chất lỏng không tan (dầu–nước)', '2 immiscible liquids'),       c: GREEN }
    ];
    var s = T(180, 24, 'Sơ đồ các phương pháp tách chất', 'Separation methods overview map', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(72, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'c6-separation',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao giấy lọc tách được cát khỏi nước nhưng không tách được muối khỏi nước muối, và làm sao tách dầu ăn khỏi nước?',
      'Why does filter paper separate sand from water but not salt, and how do we separate cooking oil from water?'
    ),

    terms: [
      { vi: 'lắng và gạn', en: 'settling and decanting', note: q('để yên cho hạt rắn nặng lắng xuống đáy rồi gạn lấy lớp nước trong phía trên', 'letting heavier solid particles settle to the bottom, then pouring off clearer liquid') },
      { vi: 'lọc', en: 'filtration', note: q('dùng giấy lọc (có lỗ nhỏ li ti) giữ lại hạt chất rắn không tan và cho chất lỏng chảy qua', 'using porous filter paper to trap insoluble solid particles while liquid passes through') },
      { vi: 'cô cạn', en: 'evaporation', note: q('làm bay hơi dung môi (như nước) để thu lại chất rắn khó bay hơi (như muối ăn)', 'evaporating a volatile solvent (water) to recover a non-volatile dissolved solid (salt)') },
      { vi: 'chiết', en: 'extraction (separating funnel)', note: q('dùng phễu chiết tách hai chất lỏng không tan vào nhau và tách thành hai lớp riêng biệt', 'using a separatory funnel to drain two immiscible liquids that form separate layers') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Tách chất khỏi hỗn hợp', en: 'Separating mixtures' }, url: 'https://www.youtube.com/watch?v=sjmtniDrW_s' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Lọc, cô cạn, chiết', en: 'Filtering, evaporating, decanting' }, url: 'https://www.youtube.com/watch?v=ITTkFZYmuoY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Tách chất trong thực tế', en: 'Separation in real life' }, url: 'https://www.youtube.com/watch?v=9wY8STZcQ4A' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Separating mixtures filtration evaporation kids (tiếng Anh)', 'Separating mixtures for kids (English)'), url: search('separating mixtures filtration evaporation separating funnel kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How sea salt is harvested by evaporation (tiếng Anh)', 'Sea salt by evaporation (English)'), url: search('how sea salt is made evaporation for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Ở các ruộng muối ven biển Việt Nam, diêm dân dẫn nước biển vào ruộng phẳng rồi phơi dưới ánh nắng và gió. Sau vài ngày, nước cạn dần và để lại lớp muối trắng tinh.',
          'In coastal salt pans in Vietnam, workers channel seawater into shallow beds under sun and wind. After days, water disappears and leaves white salt.'),
        figure: { svg: picHook(), alt: q('Nước biển trên ruộng muối dưới nắng: nước bay hơi lên, để lại muối rắn.', 'Seawater in a salt pan under sun: water evaporates, leaving solid salt.') },
        text: q('Người làm muối đã dựa vào sự khác nhau nào giữa nước và muối ăn để thu được muối?', 'Which difference between water and salt lets salt farmers collect solid salt?'),
        prompt: q('Quá trình làm muối từ nước biển sử dụng phương pháp tách chất nào?', 'Which separation method is used to harvest salt from seawater?'),
        options: [
          { text: q('Lọc qua giấy lọc', 'Filtration through paper') },
          { text: q('Cô cạn (làm bay hơi nước)', 'Evaporation (vaporizing water)') },
          { text: q('Chiết bằng phễu chiết', 'Extraction with a funnel') }
        ],
        answer: 1,
        reveal: q('Làm muối dùng phương pháp cô cạn! Vì nước dễ bay hơi dưới nắng gió còn muối ăn không bị bay hơi, nên khi nước bay hơi hết ta thu được muối rắn.',
          'Salt harvesting uses evaporation! Water evaporates easily under sun and wind while salt stays behind as a solid.')
      },

      explore: {
        intro: q('Chọn từng hỗn hợp quen thuộc (cát–nước, nước muối, dầu ăn–nước, nước đục...) rồi chọn phương pháp tách phù hợp nhất: lọc, cô cạn hay chiết.',
          'Pick each everyday mixture and choose the best separation method: filtration, evaporation, or extraction.'),
        widget: 'c6-separation/choose-method',
        tasks: [
          { id: 'solve-two', auto: true, text: q('Tách đúng ít nhất 2 hỗn hợp bằng 2 phương pháp khác nhau.', 'Correctly separate at least 2 mixtures using 2 different methods.') },
          { id: 'solve-all-three', auto: true, text: q('Dùng thành thạo đủ cả 3 phương pháp: lọc, cô cạn và chiết.', 'Successfully apply all 3 methods: filtration, evaporation, and extraction.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nguyên tắc tách chất và ba phương pháp cơ bản', 'Separation principle and three core methods'),
            items: [
              {
                svg: picFilter(),
                alt: q('Phễu lọc lót giấy lọc giữ hạt rắn không tan và cho nước lọc chảy xuống cốc.', 'Funnel lined with filter paper traps insoluble solids and lets clear filtrate drip down.'),
                text: q('Lọc tách chất rắn không tan khỏi chất lỏng nhờ giấy lọc giữ lại các hạt rắn lớn hơn lỗ lọc.', 'Filtration separates insoluble solids from liquids by trapping grains larger than the paper pores.')
              },
              {
                svg: picEvaporate(),
                alt: q('Đun nước muối trên bát sứ: nước bay hơi lên, muối rắn ở lại trong bát.', 'Heating salt water in a dish: water evaporates upward, leaving solid salt behind.'),
                text: q('Cô cạn tách chất rắn khó bay hơi khỏi dung môi dễ bay hơi bằng cách làm bay hơi dung môi.', 'Evaporation recovers a non-volatile solid by vaporizing the liquid solvent.')
              },
              {
                svg: picExtract(),
                alt: q('Phễu chiết tách lớp dầu ăn nổi trên và lớp nước nặng hơn chảy xuống trước.', 'Separatory funnel draining heavier water from beneath the floating oil layer.'),
                text: q('Chiết dùng phễu chiết tách hai chất lỏng không tan vào nhau đã phân thành hai lớp riêng biệt.', 'Extraction uses a separatory funnel to separate two immiscible liquid layers.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('An toàn: thí nghiệm cô cạn dùng đèn cồn đun nóng chỉ thực hiện ở phòng thí nghiệm có thầy cô hướng dẫn; không tự đốt lửa hay chạm vào bát sứ đang nóng để tránh bỏng.',
              'Safety: evaporation using a spirit lamp must only be done in a lab with teacher supervision; never light flames alone or touch a hot evaporating dish.')
          },
          {
            type: 'check',
            question: {
              id: 'c6sp-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Nguyên tắc chung giúp ta chọn đúng phương pháp tách một chất ra khỏi hỗn hợp là gì?',
                'What is the general principle for choosing the right method to separate a substance from a mixture?'),
              options: [
                { text: q('Dựa vào sự khác nhau về tính chất vật lí', 'Based on different physical properties'), correct: true, feedback: q('Chính xác! Ta chọn lọc, lắng, cô cạn hay chiết dựa vào độ tan, kích thước hạt, độ nặng hay khả năng bay hơi khác nhau.', 'Correct! We choose filtration, evaporation, or extraction based on differences in solubility, particle size, density, or volatility.') },
                { text: q('Luôn đun sôi thật lâu mọi hỗn hợp cho tới khi khô kiệt', 'Always boil every mixture until completely dry'), feedback: q('Không phải lúc nào cũng cô cạn được; ví dụ tách dầu ăn và nước phải dùng phương pháp chiết.', 'Evaporation does not fit every mixture; oil and water require extraction.') },
                { text: q('Luôn dùng giấy lọc vì giấy lọc giữ được mọi chất kể cả chất đã tan', 'Always use filter paper since it traps even dissolved substances'), feedback: q('Chất đã tan (như muối trong nước muối) lọt qua giấy lọc dễ dàng.', 'Dissolved solutes like salt pass straight through filter paper.') }
              ],
              explain: q('Tách chất dựa trên sự khác nhau về tính chất vật lí của các chất trong hỗn hợp.', 'Separation relies on differences in physical properties among components.')
            }
          },
          {
            id: 'c6sp-w2-blk',
            type: 'check',
            question: {
              id: 'c6sp-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Khi rót hỗn hợp dầu ăn và nước vào phễu chiết rồi để yên vài phút, chất lỏng nào nằm ở lớp dưới và chảy ra trước khi mở khóa?',
                'After pouring oil and water into a separatory funnel and waiting a few minutes, which liquid sits on the bottom and drains first?'),
              options: [
                { text: q('Nước, vì nước nặng hơn dầu ăn', 'Water, because water is heavier than cooking oil'), correct: true, feedback: q('Chuẩn xác! Nước nặng hơn dầu ăn nên nằm ở lớp dưới và chảy xuống cốc trước khi mở khóa phễu chiết.', 'Spot on! Water is denser than oil, so it forms the lower layer and drains out first.') },
                { text: q('Dầu ăn, vì dầu ăn đặc sánh hơn nước', 'Cooking oil, because oil feels thicker than water'), feedback: q('Tuy sánh hơn nhưng dầu ăn nhẹ hơn nước nên nổi ở lớp trên.', 'Although oil feels viscous, it is lighter than water and floats on top.') },
                { text: q('Cả hai chảy ra trộn lẫn vì chúng tan hoàn toàn vào nhau', 'Both drain mixed together because they fully dissolve'), feedback: q('Dầu ăn không tan trong nước nên tách thành hai lớp riêng biệt rõ ràng.', 'Oil and water are immiscible and separate into two distinct layers.') }
              ],
              explain: q('Nước nặng hơn dầu ăn nên lắng ở dưới; mở khóa từ từ để hứng hết nước rồi khóa lại trước khi dầu chạm khóa.', 'Water is denser than oil and drains first; close the stopcock right when oil reaches it.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ ba phương pháp lọc, cô cạn và chiết.', 'Overview map of filtration, evaporation, and extraction.') },
        keyPoints: [
          { svg: picFilter(), alt: q('Phương pháp lọc.', 'Filtration method.'), text: q('Lắng, gạn và lọc tách chất rắn không tan khỏi chất lỏng.', 'Settling and filtration separate insoluble solids from liquids.') },
          { svg: picEvaporate(), alt: q('Phương pháp cô cạn.', 'Evaporation method.'), text: q('Cô cạn tách chất rắn khó bay hơi khỏi dung môi dễ bay hơi.', 'Evaporation recovers non-volatile solids from volatile solvents.') },
          { svg: picExtract(), alt: q('Phương pháp chiết.', 'Extraction method.'), text: q('Chiết tách hai chất lỏng không tan vào nhau nhờ phễu chiết.', 'Extraction separates two immiscible liquids using a funnel.') }
        ],
        links: [
          { lesson: 'c6-mixtures', note: q('Nhận biết đúng dung dịch, huyền phù hay nhũ tương (Bài 16) giúp chọn ngay cách cô cạn, lọc hay chiết phù hợp.', 'Identifying solution, suspension, or emulsion (Lesson 16) tells you whether to evaporate, filter, or extract.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c6sp-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Khi tách hỗn hợp dầu ăn và nước bằng phễu chiết, vì sao ta phải vặn khóa phễu chiết một cách từ từ?',
              'When separating oil and water with a separatory funnel, why must you open the stopcock slowly?'),
            options: [
              { text: q('Để khóa kịp khi lớp dầu vừa chạm khóa', 'To shut the tap right as oil reaches it'), correct: true, feedback: q('Đúng rồi! Mở từ từ giúp kiểm soát dòng nước chảy xuống và khóa kịp lúc ranh giới dầu–nước vừa chạm khóa.', 'Right! Slow draining lets you shut the tap cleanly at the oil–water boundary.') },
              { text: q('Để dầu ăn có thời gian tan hoàn toàn vào nước', 'So the oil has time to dissolve into the water'), feedback: q('Dầu ăn không tan vào nước; mục đích là tách hai chất lỏng càng tinh khiết càng tốt.', 'Oil never dissolves in water; the goal is a clean separation.') },
              { text: q('Để nước kịp bay hơi hết ngay trong phễu chiết', 'So water evaporates completely inside the funnel'), feedback: q('Chiết không làm bay hơi nước mà tách nhờ sự phân lớp của hai chất lỏng.', 'Extraction separates layers without evaporating water.') },
              { text: q('Để giấy lọc bên trong phễu chiết không bị rách', 'So filter paper inside the funnel does not tear'), feedback: q('Phễu chiết không dùng giấy lọc; nó tách hai chất lỏng dựa vào khóa van ở đáy.', 'Separatory funnels use a stopcock, not filter paper.') }
            ],
            explain: q('Mở khóa từ từ giúp quan sát ranh giới hai lớp và khóa kịp khi dầu chạm mặt khóa.', 'Slow draining lets you stop cleanly the instant oil reaches the stopcock.')
          },
          {
            id: 'c6sp-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectMix(), alt: q('Liên hệ loại hỗn hợp ở Bài 16 với phương pháp tách chất ở Bài 17.', 'Matching Lesson 16 mixture types to Lesson 17 separation methods.') },
            prompt: q('Kết hợp Bài 16 (Hỗn hợp các chất): có ba cốc lần lượt chứa nước phù sa (huyền phù), nước muối (dung dịch) và dầu ăn–nước (nhũ tương để yên tách lớp). Bộ ba phương pháp tách tương ứng là gì?',
              'Connecting to Lesson 16: three beakers hold muddy water (suspension), salt water (solution), and oil–water (separated emulsion). Which triple of methods matches them in order?'),
            options: [
              { text: q('Lọc — Cô cạn — Chiết', 'Filtration — Evaporation — Extraction'), correct: true, feedback: q('Tuyệt vời! Huyền phù dùng lắng/lọc, dung dịch nước muối dùng cô cạn, hai chất lỏng tách lớp dùng chiết.', 'Great! Suspension → filter, salt solution → evaporate, two liquid layers → extract.') },
              { text: q('Cô cạn — Lọc — Chiết', 'Evaporation — Filtration — Extraction'), feedback: q('Nước muối không lọc được bằng giấy lọc vì hạt muối đã tan quá nhỏ.', 'Salt water cannot be filtered because dissolved salt passes through paper.') },
              { text: q('Chiết — Cô cạn — Lọc', 'Extraction — Evaporation — Filtration'), feedback: q('Dầu–nước dùng chiết còn nước phù sa dùng lắng và lọc.', 'Oil–water uses extraction while muddy water uses filtration.') },
              { text: q('Lọc — Chiết — Cô cạn', 'Filtration — Extraction — Evaporation'), feedback: q('Nước muối là dung dịch đồng nhất không phân lớp nên không chiết được.', 'Salt water is homogeneous and does not form two liquid layers.') }
            ],
            explain: q('Huyền phù (nước phù sa) → lọc; dung dịch (nước muối) → cô cạn; hai chất lỏng không tan → chiết.', 'Suspension → filtration; solution → evaporation; immiscible liquids → extraction.')
          },
          {
            id: 'c6sp-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Nam nói: “Muốn lấy muối ăn từ cốc nước muối rất đơn giản, chỉ cần rót nước muối qua phễu có lót giấy lọc là muối sẽ ở lại trên giấy.” Nam sai ở đâu?',
              'Nam says: “To get salt from salt water, just pour it through filter paper and the salt will stay on top.” What is Nam’s error?'),
            options: [
              { text: q('Muối đã tan nên lọt qua giấy lọc; phải cô cạn', 'Dissolved salt passes through paper; use evaporation'), correct: true, feedback: q('Rất tốt! Giấy lọc chỉ giữ chất rắn không tan; tách muối tan khỏi nước phải dùng phương pháp cô cạn.', 'Well done! Filter paper only traps insoluble solids; dissolved salt requires evaporation.') },
              { text: q('Nước không thể chảy qua giấy lọc nên cả muối lẫn nước đều kẹt lại', 'Water cannot pass through filter paper so both stay trapped'), feedback: q('Nước chảy qua các lỗ nhỏ li ti của giấy lọc dễ dàng và mang theo cả muối tan.', 'Water flows easily through filter paper along with dissolved salt.') },
              { text: q('Muối nổi lên trên mặt nước nên phải dùng phễu chiết mới tách được', 'Salt floats on water so a separatory funnel is needed'), feedback: q('Nước muối là dung dịch đồng nhất, không tách thành hai lớp để chiết.', 'Salt water is a uniform solution, not two liquid layers.') },
              { text: q('Nam nói đúng vì muối ăn vốn là chất rắn màu trắng', 'Nam is right because table salt is a white solid'), feedback: q('Tuy ban đầu muối rắn, nhưng khi tan trong nước hạt muối quá nhỏ nên lọt qua giấy lọc.', 'Once dissolved in water, salt particles are far too small for filter paper.') }
            ],
            explain: q('Lọc chỉ tách chất rắn không tan; muối tan trong nước đi qua giấy lọc nên phải tách bằng cô cạn.', 'Filtration only traps insoluble solids; dissolved salt passes through and needs evaporation.')
          },
          {
            id: 'c6sp-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Một nhà máy khai thác dầu mỏ ngoài khơi thu được hỗn hợp dầu mỏ lẫn nước biển. Nên chọn phương pháp nào để tách dầu mỏ khỏi nước biển?',
              'An offshore oil rig pumps up a mixture of crude oil and seawater. Which method separates the crude oil from seawater?'),
            options: [
              { text: q('Chiết, vì dầu và nước không tan vào nhau', 'Extraction, since oil and water do not mix'), correct: true, feedback: q('Hoàn toàn đúng! Dầu mỏ và nước biển là hai chất lỏng không tan vào nhau nên tách thành hai lớp và tách bằng chiết.', 'Exactly! Crude oil and seawater are immiscible liquids that form two layers for extraction.') },
              { text: q('Phương pháp cô cạn bằng cách đốt lửa đun sôi hỗn hợp dầu mỏ', 'Evaporation by boiling the crude oil over an open flame'), feedback: q('Rất nguy hiểm vì dầu mỏ dễ cháy, hơn nữa hai chất lỏng tách lớp chỉ cần chiết.', 'Boiling flammable oil is dangerous, and immiscible layers separate cleanly by extraction.') },
              { text: q('Phương pháp lọc qua lưới thưa để giữ lại các giọt dầu', 'Filtration through a coarse mesh to trap oil droplets'), feedback: q('Cả dầu và nước đều là chất lỏng nên đều chảy qua lưới lọc.', 'Both oil and water are liquids and flow right through a mesh.') },
              { text: q('Để yên cho dầu mỏ tan hết vào nước biển rồi gạn', 'Let the crude oil dissolve into seawater then decant'), feedback: q('Dầu mỏ không tan trong nước biển mà nổi thành lớp phía trên.', 'Crude oil does not dissolve in seawater; it floats on top.') }
            ],
            explain: q('Dầu mỏ và nước biển không tan vào nhau nên dùng phương pháp chiết để tách hai lớp chất lỏng.', 'Immiscible crude oil and seawater separate into two layers via extraction.')
          },
          {
            id: 'c6sp-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Khi trời lặng gió, không khí ngoài trời bớt bụi hơn; còn nước sông đục để yên trong xô sẽ trong dần phía trên. Hiện tượng tự nhiên này ứng với cách tách nào?',
              'On calm days, dust settles out of the air, and muddy river water in a bucket clears at the top. Which separation method is this?'),
            options: [
              { text: q('Lắng (hạt rắn nặng hơn tự chìm xuống dưới)', 'Settling (heavier solid particles sink downward)'), correct: true, feedback: q('Quá chuẩn! Lắng giúp tách các hạt chất rắn lơ lửng nặng hơn ra khỏi chất khí hoặc chất lỏng nhẹ hơn.', 'Spot on! Settling separates heavier suspended solids from lighter air or water.') },
              { text: q('Cô cạn (làm bay hơi toàn bộ nước trong xô)', 'Evaporation (vaporizing all the water)'), feedback: q('Nước trong xô chưa hề bay hơi hết; hạt bùn tự chìm xuống đáy là sự lắng.', 'The water did not boil away; mud sinking to the bottom is settling.') },
              { text: q('Chiết (tách hai chất lỏng không tan vào nhau)', 'Extraction (separating two immiscible liquids)'), feedback: q('Bụi và bùn là chất rắn không tan, không phải chất lỏng.', 'Dust and mud are insoluble solids, not liquids.') },
              { text: q('Hòa tan hoàn toàn hạt bụi vào không khí', 'Dissolving dust completely into air'), feedback: q('Hạt bụi và bùn không tan mà lắng xuống đáy nhờ nặng hơn.', 'Dust and mud do not dissolve; they sink because they are heavier.') }
            ],
            explain: q('Lắng là cách tách các hạt rắn lơ lửng nặng hơn ra khỏi chất lỏng hoặc chất khí.', 'Settling separates heavier suspended solid particles from liquids or gases.')
          },
          {
            id: 'c6sp-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Đeo khẩu trang y tế khi đi qua đoạn đường nhiều bụi mịn là ứng dụng của phương pháp tách chất nào?',
              'Wearing a face mask on a dusty road applies which separation method?'),
            options: [
              { text: q('Phương pháp lọc (giữ hạt bụi rắn, cho không khí đi qua)', 'Filtration (traps solid dust while letting air through)'), correct: true, feedback: q('Chính xác rồi! Lớp vải lọc trong khẩu trang có lỗ nhỏ giữ lại hạt bụi rắn và chỉ cho không khí sạch đi qua.', 'Correct! The mask’s filter layer traps solid dust particles while clean air passes through.') },
              { text: q('Phương pháp cô cạn (đun nóng không khí trước khi thở)', 'Evaporation (heating air before breathing)'), feedback: q('Khẩu trang không đun nóng mà lọc giữ bụi bằng màng lọc.', 'Masks trap dust mechanically via filtration, not evaporation.') },
              { text: q('Phương pháp chiết (tách hai lớp chất lỏng trong không khí)', 'Extraction (separating two liquid layers in air)'), feedback: q('Bụi trong không khí là hạt rắn lơ lửng, tách bằng lọc chứ không phải chiết.', 'Airborne dust is solid particles separated by filtration, not extraction.') },
              { text: q('Phương pháp hòa tan bụi vào hơi thở', 'Dissolving dust into breath'), feedback: q('Khẩu trang ngăn hạt bụi đi vào phổi nhờ cơ chế lọc.', 'Masks block dust from entering the lungs through filtration.') }
            ],
            explain: q('Khẩu trang hoạt động theo cơ chế lọc: giữ hạt bụi rắn ở ngoài và cho không khí đi qua.', 'Face masks work by filtration, trapping solid dust while letting air pass.')
          }
        ]
      },

      apply: {
        intro: q('Áp dụng các cách tách chất vào máy lọc nước gia đình và bài toán thực tế tách hỗn hợp gồm nhiều chất lẫn nhau.',
          'Apply separation methods to home water purifiers and multi-step real-world mixtures.'),
        figure: { svg: picApplyFilter(), alt: q('Sơ đồ máy lọc nước gia đình: nước có tạp chất đi qua các lõi lọc thành nước sạch.', 'Home water purifier diagram: raw water passes through filter cores to become clean water.') },
        mission: q('Quan sát lõi lọc của máy lọc nước hoặc phin pha cà phê ở nhà, rồi giải thích bộ phận nào đóng vai trò giống giấy lọc trong thí nghiệm.',
          'Look at a home water purifier cartridge or coffee dripper and explain which part acts like filter paper.'),
        questions: [
          {
            id: 'c6sp-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picApplyFilter(), alt: q('Máy lọc nước gia đình chứa nhiều cột lọc có khe màng lọc kích thước khác nhau.', 'Home water purifier with multiple filter cores of different pore sizes.') },
            prompt: q('Trong máy lọc nước gia đình (xem hình), các cột lọc chứa khe màng lọc có kích thước khác nhau hoạt động theo nguyên tắc nào?',
              'In a home water purifier (see figure), how do the filter cores with different pore sizes clean the water?'),
            options: [
              { text: q('Giữ lại các hạt tạp chất lớn hơn khe lọc và chỉ cho nước sạch đi qua', 'Trap impurity particles larger than the pores and let clean water pass'), correct: true, feedback: q('Rất tinh ý! Giống giấy lọc nhưng tinh vi hơn nhiều, các khe màng lọc giữ lại tạp chất và cho nước sạch đi qua.', 'Smart! Like high-precision filter paper, the membrane pores hold back impurities while clean water passes.') },
              { text: q('Đun sôi toàn bộ nước lên 100 °C rồi đổ bỏ nước', 'Boil all the water to 100 °C and throw the water away'), feedback: q('Cột lọc tách tạp chất bằng cơ chế lọc qua màng, không phải đun cạn.', 'Filter cores clean water through membrane filtration, not boiling dry.') },
              { text: q('Trộn thêm dầu ăn vào nước để tạp chất nổi lên trên', 'Mix cooking oil into water so impurities float'), feedback: q('Không thêm dầu ăn; máy lọc dùng các lõi lọc có khe màng lọc.', 'No oil is added; purifiers rely on staged filter membranes.') },
              { text: q('Biến tất cả hạt cát, bùn thành nước tinh khiết', 'Turn all sand and mud grains into pure water'), feedback: q('Máy lọc giữ lại tạp chất trong lõi lọc (nên phải thay lõi định kì) chứ không biến cát thành nước.', 'Filters trap impurities inside the cartridges (which must be replaced), rather than turning dirt into water.') }
            ],
            explain: q('Các cột lọc chứa khe màng lọc giữ lại hạt tạp chất lớn hơn khe lọc và chỉ cho nước sạch đi qua.', 'Filter membranes trap particles larger than their pores while letting clean water pass.')
          },
          {
            id: 'c6sp-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Nước trong bể cá nhà con bị đục do thức ăn thừa và cặn bẩn không tan lơ lửng. Cách làm sạch nước bể cá nào hợp lí nhất?',
              'Your fish tank water turns cloudy from suspended solid debris. Which way cleans it best?'),
            options: [
              { text: q('Dùng hệ thống bơm lọc có bông lọc giữ cặn bẩn và trả lại nước trong cho bể', 'Use a pump filter with filter wool to trap debris and return clear water'), correct: true, feedback: q('Chuẩn luôn! Bông lọc giữ lại các hạt chất rắn không tan lơ lửng giúp nước bể cá trong sạch trở lại.', 'Right on! Filter wool traps suspended solid debris, keeping aquarium water clear.') },
              { text: q('Đun cô cạn toàn bộ nước trong bể cá cho nước bay hơi hết', 'Boil away all the water in the fish tank'), feedback: q('Cô cạn làm mất hết nước và gây nguy hiểm cho cá!', 'Evaporating the tank water would leave no water for the fish!') },
              { text: q('Rót thêm dầu ăn vào bể cá rồi dùng phễu chiết tách dầu', 'Pour cooking oil into the tank and extract it'), feedback: q('Dầu ăn sẽ làm bẩn bể và cản oxygen hòa tan vào nước, hại cá.', 'Oil pollutes the tank and blocks oxygen from reaching the fish.') },
              { text: q('Thêm thật nhiều muối ăn vào bể cá nước ngọt để cặn tự tan', 'Add lots of salt to a freshwater tank so debris dissolves'), feedback: q('Cặn bẩn không tan trong nước muối và cá nước ngọt sẽ bị hại.', 'Debris will not dissolve in salt water and freshwater fish would be harmed.') }
            ],
            explain: q('Dùng bộ lọc bể cá giúp lọc giữ hạt cặn rắn không tan ra khỏi nước.', 'An aquarium filter traps insoluble solid debris from the water.')
          },
          {
            id: 'c6sp-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Có một mẫu muối ăn bị lẫn cát. Hãy nêu các bước tuần tự để tách riêng được muối ăn sạch ra khỏi cát và giải thích ngắn gọn mỗi bước.',
              'A sample of table salt is mixed with sand. List the step-by-step plan to recover clean salt from sand and briefly explain each step.'),
            points: [
              q('Bước 1: Hòa tan hỗn hợp vào nước (muối tan hết, cát không tan)', 'Step 1: Add water and stir (salt dissolves, sand does not)'),
              q('Bước 2: Lọc hỗn hợp qua phễu có giấy lọc để giữ cát lại, thu nước muối', 'Step 2: Filter through paper to trap sand and collect salt water'),
              q('Bước 3: Cô cạn nước muối cho nước bay hơi hết, thu lại muối ăn sạch', 'Step 3: Evaporate the salt water to recover clean solid salt')
            ],
            model: q('Bước 1: Cho hỗn hợp vào nước và khuấy đều để muối tan hoàn toàn, còn cát không tan. Bước 2: Rót qua phễu có giấy lọc để giữ lại cát trên giấy lọc và thu lấy dung dịch nước muối. Bước 3: Cô cạn dung dịch nước muối cho nước bay hơi hết, thu được muối ăn sạch.',
              'Step 1: Stir the mixture in water so salt dissolves while sand stays solid. Step 2: Pour through filter paper to trap sand and collect clear salt water. Step 3: Evaporate the salt water so water vaporizes, leaving clean salt.'),
            explain: q('Phối hợp 3 bước: hòa tan → lọc tách cát → cô cạn thu muối sạch.', 'Combine 3 steps: dissolve → filter out sand → evaporate to recover salt.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-sp-rule', front: q('Nguyên tắc chung để tách các chất ra khỏi hỗn hợp là gì?', 'What is the general principle for separating substances?'), back: q('Dựa trên sự khác nhau về tính chất vật lí (độ tan, kích thước hạt, độ nặng, khả năng bay hơi) của các chất.', 'Use differences in physical properties (solubility, particle size, density, volatility) among substances.'), figure: { svg: picMap(), alt: q('Sơ đồ tách chất.', 'Separation map.') } },
          { id: 'r-sp-filt', front: q('Phương pháp lọc dùng để tách hỗn hợp loại nào?', 'Which kind of mixture does filtration separate?'), back: q('Tách chất rắn không tan ra khỏi chất lỏng (hoặc chất khí) nhờ giấy lọc giữ lại các hạt rắn.', 'Separates an insoluble solid from a liquid (or gas) using filter paper to trap solid particles.'), figure: { svg: picFilter(), alt: q('Bộ dụng cụ lọc.', 'Filtration setup.') } },
          { id: 'r-sp-evap', front: q('Phương pháp cô cạn dùng khi nào? Cho ví dụ thực tế.', 'When is evaporation used? Give a real-world example.'), back: q('Tách chất rắn khó bay hơi (đã tan) khỏi dung môi dễ bay hơi, ví dụ làm muối ăn từ nước biển.', 'Recovers a non-volatile dissolved solid from a volatile solvent, e.g. making sea salt.'), figure: { svg: picEvaporate(), alt: q('Cô cạn nước muối.', 'Evaporating salt water.') } },
          { id: 'r-sp-extr', front: q('Phương pháp chiết dùng dụng cụ gì và tách hỗn hợp nào?', 'What tool does extraction use and what mixture does it separate?'), back: q('Dùng phễu chiết để tách hai chất lỏng không tan vào nhau đã tách thành hai lớp (như dầu ăn và nước).', 'Uses a separatory funnel to separate two immiscible liquid layers (such as oil and water).'), figure: { svg: picExtract(), alt: q('Phễu chiết dầu và nước.', 'Separatory funnel.') } },
          { id: 'r-sp-salt', front: q('Tóm tắt 3 bước tách muối ăn bị lẫn cát.', 'Summarize the 3 steps to separate salt mixed with sand.'), back: q('1) Hòa tan vào nước (muối tan, cát không tan) → 2) Lọc bỏ cát → 3) Cô cạn nước muối thu muối sạch.', '1) Dissolve in water → 2) Filter out sand → 3) Evaporate salt water to recover salt.'), figure: { svg: picConnectMix(), alt: q('Phối hợp tách chất.', 'Combined separation.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
