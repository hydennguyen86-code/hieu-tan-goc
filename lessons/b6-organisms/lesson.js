/* b6-organisms — Cơ thể sinh vật và tổ chức cơ thể đa bào
 * (KHTN 6, Chương VI Bài 22–23, Kết nối tri thức; trang 75–82).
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

  /* 1. Hook figure (distinct from why figures): Car vs Frog */
  function picHook() {
    var s = T(180, 22, 'Ô tô chạy cần oxygen — có phải vật sống?', 'A car uses oxygen — is it alive?', { size: 15, weight: 800 });
    /* Car box */
    s += '<rect x="16" y="62" width="150" height="106" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += T(91, 94, 'Chiếc ô tô', 'A car', { size: 15, fill: RED });
    s += T(91, 136, 'Không sinh sản', 'Cannot reproduce', { size: 15, fill: INK });
    /* Frog box */
    s += '<rect x="194" y="62" width="150" height="106" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(269, 94, 'Con ếch', 'A frog', { size: 15, fill: '#15803d' });
    s += T(269, 136, 'Lớn lên, sinh sản', 'Grows, reproduces', { size: 15, fill: INK });
    return svgWrap(360, 188, s);
  }

  /* Why step 1: Unicellular vs Multicellular */
  function picUniMulti() {
    var s = T(180, 22, 'Cơ thể đơn bào và cơ thể đa bào', 'Unicellular vs multicellular', { size: 15, weight: 800 });
    /* Unicellular */
    s += '<rect x="14" y="62" width="154" height="114" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<circle cx="91" cy="96" r="14" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(91, 134, 'Đơn bào (1 tế bào)', '1 cell only', { size: 15, fill: '#1d4ed8' });
    /* Multicellular */
    s += '<rect x="192" y="62" width="154" height="114" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.2"/>';
    [[248, 90], [269, 90], [290, 90], [258, 106], [280, 106]].forEach(function (pt) {
      s += '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="8" fill="#86efac" stroke="' + GREEN + '" stroke-width="1.8"/>';
    });
    s += T(269, 134, 'Đa bào (nhiều TB)', 'Many cells', { size: 15, fill: '#15803d' });
    return svgWrap(360, 194, s);
  }

  /* Why step 2: 5 levels chain */
  function picLevels() {
    var s = T(180, 22, '5 cấp độ tổ chức cơ thể đa bào', '5 levels of body organisation', { size: 15, weight: 800 });
    var row1 = [
      { x: 14,  t: q('1. Tế bào', 'Cell'),       c: BLUE },
      { x: 128, t: q('2. Mô', 'Tissue'),         c: GREEN },
      { x: 242, t: q('3. Cơ quan', 'Organ'),     c: ORANGE }
    ];
    row1.forEach(function (b) {
      s += '<rect x="' + b.x + '" y="60" width="104" height="52" rx="9" fill="#ffffff" stroke="' + b.c + '" stroke-width="2"/>';
      s += T(b.x + 52, 82, b.t.vi, b.t.en, { size: 15, fill: b.c });
    });
    var row2 = [
      { x: 56,  t: q('4. Hệ cơ quan', 'Organ system'), c: RED },
      { x: 196, t: q('5. Cơ thể', 'Organism'),         c: INK }
    ];
    row2.forEach(function (b) {
      s += '<rect x="' + b.x + '" y="128" width="124" height="52" rx="9" fill="#ffffff" stroke="' + b.c + '" stroke-width="2"/>';
      s += T(b.x + 62, 150, b.t.vi, b.t.en, { size: 15, fill: b.c });
    });
    return svgWrap(360, 196, s);
  }

  /* Why step 3: Plant vs Animal systems */
  function picPlantAnimal() {
    var s = T(180, 22, 'Hệ cơ quan ở thực vật và người', 'Organ systems in plants & humans', { size: 15, weight: 800 });
    s += '<rect x="14" y="62" width="154" height="108" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(91, 92, 'Thực vật', 'Plants', { size: 15, fill: '#15803d' });
    s += T(91, 134, 'Hệ rễ, hệ chồi', 'Root & shoot', { size: 15, fill: INK });
    s += '<rect x="192" y="62" width="154" height="108" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(269, 92, 'Người / ĐV', 'Humans / Animals', { size: 15, fill: '#1d4ed8' });
    s += T(269, 134, 'Hô hấp, tiêu hóa...', 'Resp., digestive...', { size: 15, fill: INK });
    return svgWrap(360, 188, s);
  }

  /* Connect figure: Cell division (b6-cell-division) -> Multicellular growth */
  function picConnectDiv() {
    var s = T(180, 22, 'Tế bào phân chia → cơ thể lớn lên', 'Cell division builds a bigger body', { size: 15, weight: 800 });
    s += '<circle cx="62" cy="112" r="22" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(62, 154, '1 tế bào', '1 cell', { size: 15, fill: '#1d4ed8' });
    s += '<text x="128" y="118" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">→</text>';
    s += '<rect x="164" y="72" width="180" height="84" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(254, 104, 'Nhiều tế bào chuyên hóa', 'Specialized cells', { size: 15, fill: '#15803d' });
    s += T(254, 138, '→ Mô → Cơ quan', '→ Tissue → Organ', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Apply figure: Respiratory system organs */
  function picApplyResp() {
    var s = T(180, 22, 'Hệ hô hấp gồm nhiều cơ quan phối hợp', 'Respiratory system: organs working together', { size: 15, weight: 800 });
    var organs = [
      { x: 14,  t: q('Mũi', 'Nose'),          c: BLUE },
      { x: 128, t: q('Khí quản', 'Trachea'),  c: ORANGE },
      { x: 242, t: q('Phổi', 'Lungs'),        c: GREEN }
    ];
    organs.forEach(function (o) {
      s += '<rect x="' + o.x + '" y="66" width="104" height="66" rx="10" fill="#ffffff" stroke="' + o.c + '" stroke-width="2.2"/>';
      s += T(o.x + 52, 94, o.t.vi, o.t.en, { size: 15, fill: o.c });
    });
    s += T(180, 160, 'Cùng trao đổi khí O₂ và CO₂', 'Exchange O₂ and CO₂ together', { size: 15, fill: INK });
    return svgWrap(360, 194, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Vật sống', 'Living'),     n: q('dinh dưỡng, hô hấp, lớn lên, sinh sản', 'feeds, breathes, grows, reproduces'), c: GREEN },
      { t: q('Đơn / Đa bào', 'Cells'),  n: q('1 tế bào vs nhiều tế bào phối hợp',     '1 cell vs many coordinated cells'),   c: BLUE },
      { t: q('5 cấp độ', '5 levels'),   n: q('TB → Mô → Cơ quan → Hệ → Cơ thể',       'Cell→Tissue→Organ→System→Body'),      c: ORANGE }
    ];
    var s = T(180, 24, 'Sơ đồ cơ thể sinh vật & tổ chức', 'Organisms & body levels map', { size: 16, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'b6-organisms',
    version: 1,
    minutes: 30,
    summary: q(
      'Ô tô cũng cần khí oxygen để chạy nhưng vì sao không phải vật sống, và hàng tỉ tế bào ghép thành cơ thể như thế nào?',
      'A car needs oxygen to run yet is not alive—why, and how do billions of cells build one living body?'
    ),

    terms: [
      { vi: 'cơ thể đơn bào', en: 'unicellular organism', note: q('cơ thể chỉ gồm 1 tế bào nhưng vẫn thực hiện đủ mọi quá trình sống cơ bản (vi khuẩn, nấm men, trùng biến hình)', 'organism made of just 1 cell that performs all basic life processes') },
      { vi: 'cơ thể đa bào', en: 'multicellular organism', note: q('cơ thể gồm nhiều tế bào chuyên hóa phối hợp với nhau (thực vật, động vật, con người)', 'organism made of many specialized cells working together') },
      { vi: 'mô', en: 'tissue', note: q('nhóm các tế bào cùng thực hiện một chức năng liên kết với nhau (mô cơ, mô biểu bì, mô mạch gỗ)', 'group of similar cells linked to perform one function') },
      { vi: 'cơ quan / hệ cơ quan', en: 'organ / organ system', note: q('nhiều mô tạo thành cơ quan (tim, lá); nhiều cơ quan phối hợp tạo thành hệ cơ quan (hệ hô hấp, hệ chồi)', 'tissues form an organ; organs cooperate as an organ system') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Cơ thể sinh vật', en: 'Living organisms' }, url: 'https://www.youtube.com/watch?v=QGOPsdH9n6o' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Tổ chức cơ thể đa bào', en: 'Multicellular organisation' }, url: 'https://www.youtube.com/watch?v=kyojOod-DwY' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Từ tế bào đến cơ thể', en: 'From cells to organisms' }, url: 'https://www.youtube.com/watch?v=2IaFsUBn-kc' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Unicellular vs multicellular organisms kids (tiếng Anh)', 'Unicellular vs multicellular (English)'), url: search('unicellular vs multicellular organisms for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Levels of organization cells tissues organs (tiếng Anh)', 'Levels of organisation (English)'), url: search('levels of organization cell tissue organ system organism kids') }
    ],

    steps: {
      hook: {
        scenario: q('Khi chạy trên đường, một chiếc ô tô cần lấy khí oxygen để đốt cháy xăng, chuyển động nhanh và thải khí carbon dioxide ra môi trường — nghe rất giống con vật đang hô hấp.',
          'On the road, a car takes in oxygen to burn fuel, moves fast, and releases carbon dioxide—sounding a bit like a breathing animal.'),
        figure: { svg: picHook(), alt: q('So sánh chiếc ô tô không thể tự lớn lên hay sinh sản với con ếch là vật sống.', 'Comparing a car that cannot grow or reproduce with a living frog.') },
        text: q('Vì sao chiếc ô tô có lấy oxygen và thải khí nhưng vẫn là vật không sống?', 'Why is a car still non-living even though it uses oxygen and releases exhaust?'),
        prompt: q('Đặc điểm nào cho thấy con ếch là vật sống còn ô tô là vật không sống?', 'Which feature shows a frog is alive whereas a car is non-living?'),
        options: [
          { text: q('Ô tô không biết di chuyển trên đường', 'Cars cannot move along a road') },
          { text: q('Con ếch tự lớn lên, sinh sản, cảm ứng; ô tô thì không', 'A frog grows, reproduces, and responds; a car cannot') },
          { text: q('Con ếch không bao giờ cần khí oxygen', 'A frog never needs oxygen gas') }
        ],
        answer: 1,
        reveal: q('Một vật sống (cơ thể) phải thực hiện đầy đủ các quá trình sống cơ bản: dinh dưỡng, hô hấp, bài tiết, sinh trưởng, cảm ứng và sinh sản. Ô tô không thể tự lớn lên hay sinh con!',
          'A living organism performs all basic life processes: nutrition, respiration, excretion, growth, response, and reproduction. A car cannot grow or reproduce!')
      },

      explore: {
        intro: q('Bấm chọn các thẻ để xếp đúng thứ tự 5 cấp độ tổ chức của cơ thể đa bào từ đơn vị nhỏ nhất đến toàn bộ cơ thể.',
          'Tap the cards to arrange the 5 levels of a multicellular organism from smallest to largest.'),
        widget: 'b6-organisms/level-order',
        tasks: [
          { id: 'start-order', auto: true, text: q('Bắt đầu xếp ít nhất 2 cấp độ đầu tiên từ nhỏ đến lớn.', 'Place at least the first 2 organisation levels in order.') },
          { id: 'full-order', auto: true, text: q('Hoàn thành đúng toàn bộ chuỗi 5 cấp: Tế bào → Mô → Cơ quan → Hệ cơ quan → Cơ thể.', 'Complete all 5 levels correctly: Cell → Tissue → Organ → Organ system → Organism.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ đơn bào đến 5 cấp độ tổ chức cơ thể đa bào', 'From unicellular to 5 multicellular levels'),
            items: [
              {
                svg: picUniMulti(),
                alt: q('Cơ thể đơn bào có 1 tế bào; cơ thể đa bào có nhiều tế bào.', 'Unicellular has 1 cell; multicellular has many cells.'),
                text: q('Cơ thể đơn bào chỉ có 1 tế bào nhưng đủ quá trình sống; cơ thể đa bào gồm nhiều tế bào.', 'Unicellular organisms have 1 cell yet perform all life processes; multicellular ones have many cells.')
              },
              {
                svg: picLevels(),
                alt: q('Chuỗi 5 cấp độ: Tế bào → Mô → Cơ quan → Hệ cơ quan → Cơ thể.', '5-level chain: Cell → Tissue → Organ → Organ system → Organism.'),
                text: q('Cơ thể đa bào tổ chức theo 5 cấp: tế bào → mô → cơ quan → hệ cơ quan → cơ thể.', 'Multicellular bodies organize into 5 levels: cell → tissue → organ → organ system → organism.')
              },
              {
                svg: picPlantAnimal(),
                alt: q('Thực vật có hệ rễ và hệ chồi; người có hệ hô hấp, tiêu hóa, tuần hoàn.', 'Plants have root and shoot systems; humans have respiratory, digestive, and circulatory systems.'),
                text: q('Thực vật có 2 hệ cơ quan chính (hệ rễ, hệ chồi); người có hệ hô hấp, tiêu hóa, tuần hoàn, thần kinh...', 'Plants have 2 main systems (root, shoot); humans have respiratory, digestive, circulatory, nervous systems.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Đừng nhầm cơ thể đơn bào là "chưa sống đủ"! Dù chỉ có 1 tế bào duy nhất (như trùng biến hình, vi khuẩn), tế bào đó vẫn tự dinh dưỡng, hô hấp, lớn lên và sinh sản.',
              'Unicellular organisms are fully alive! Even with just one cell (amoeba, bacteria), that single cell feeds, respires, grows, and reproduces.')
          },
          {
            type: 'check',
            question: {
              id: 'b6or-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Nhóm các tế bào giống nhau cùng thực hiện một chức năng liên kết với nhau (như mô cơ hay mô mạch gỗ) tạo nên cấp tổ chức nào?',
                'A group of similar cells linked to perform one function (like muscle or xylem) forms which level?'),
              options: [
                { text: q('Mô', 'Tissue'), correct: true, feedback: q('Chính xác! Nhiều tế bào cùng thực hiện một chức năng liên kết với nhau tạo thành mô.', 'Correct! Cells working together on one function form a tissue.') },
                { text: q('Hệ cơ quan hoàn chỉnh', 'A complete organ system'), feedback: q('Hệ cơ quan do nhiều cơ quan phối hợp tạo nên, lớn hơn mô hai cấp.', 'An organ system is built from multiple organs, two levels above tissue.') },
                { text: q('Cơ thể đa bào hoàn chỉnh', 'A complete multicellular body'), feedback: q('Cơ thể là cấp cao nhất gồm nhiều hệ cơ quan; nhóm tế bào cùng chức năng gọi là mô.', 'Organism is the highest level; a group of similar cells is a tissue.') }
              ],
              explain: q('Nhóm các tế bào cùng thực hiện một chức năng liên kết với nhau tạo thành mô.', 'A group of cells sharing one function forms a tissue.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b6or-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Ở thực vật có hoa (như cây cam, cây mai), cơ quan nào có chức năng chính là tổng hợp chất dinh dưỡng cho cây?',
                'In flowering plants (like orange or apricot trees), which organ mainly makes food for the plant?'),
              options: [
                { text: q('Lá cây', 'The leaf'), correct: true, feedback: q('Chuẩn xác! Lá cây quang hợp tổng hợp chất dinh dưỡng; rễ hút nước, thân vận chuyển, hoa tạo quả và hạt.', 'Spot on! Leaves synthesize nutrients; roots absorb water, stems transport, flowers make fruit and seeds.') },
                { text: q('Rễ cây dưới mặt đất', 'The underground root'), feedback: q('Rễ cây có vai trò hút nước và muối khoáng; lá cây mới tổng hợp chất dinh dưỡng.', 'Roots absorb water and minerals; leaves make nutrients.') },
                { text: q('Thân cây gỗ cứng', 'The woody stem'), feedback: q('Thân cây nâng đỡ và vận chuyển chất dinh dưỡng; lá cây tổng hợp chất dinh dưỡng.', 'Stems support and transport; leaves synthesize nutrients.') }
              ],
              explain: q('Lá tổng hợp chất dinh dưỡng; rễ hút nước khoáng; thân nâng đỡ vận chuyển; hoa tạo quả hạt.', 'Leaves make food; roots absorb water/minerals; stems support; flowers produce fruit/seeds.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ cơ thể sinh vật, đơn bào, đa bào và 5 cấp tổ chức.', 'Overview map of organisms, unicellular/multicellular, and 5 levels.') },
        keyPoints: [
          { svg: picUniMulti(), alt: q('Đơn bào và đa bào.', 'Unicellular vs multicellular.'), text: q('Đơn bào gồm 1 tế bào; đa bào gồm nhiều tế bào.', 'Unicellular has 1 cell; multicellular has many cells.') },
          { svg: picLevels(), alt: q('5 cấp tổ chức.', '5 levels.'), text: q('Tế bào → mô → cơ quan → hệ → cơ thể.', 'Cell → tissue → organ → system → organism.') },
          { svg: picPlantAnimal(), alt: q('Hệ cơ quan thực vật và người.', 'Plant and human systems.'), text: q('Cây có hệ rễ, hệ chồi; người có nhiều hệ cơ quan.', 'Plants have root/shoot systems; humans have many systems.') }
        ],
        links: [
          { lesson: 'b6-cells', note: q('Tế bào (Bài 18) là đơn vị cấu trúc và chức năng cơ bản tạo nên cả cơ thể đơn bào lẫn đa bào.', 'Cells (Lesson 18) are the basic building blocks of both unicellular and multicellular bodies.') },
          { lesson: 'b6-cell-division', note: q('Nhờ sự lớn lên và phân chia tế bào (Bài 20) mà cơ thể đa bào tăng số lượng tế bào và hình thành mô, cơ quan.', 'Cell growth and division (Lesson 20) increase cell numbers to build tissues and organs.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6or-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Nhóm sinh vật nào sau đây chỉ gồm các cơ thể đơn bào?',
              'Which group contains ONLY unicellular organisms?'),
            options: [
              { text: q('Vi khuẩn, nấm men, trùng biến hình', 'Bacteria, yeast, amoeba'), correct: true, feedback: q('Đúng rồi! Vi khuẩn, nấm men bánh mì và trùng biến hình (amip) đều chỉ có 1 tế bào.', 'Right! Bacteria, baker’s yeast, and amoeba each consist of a single cell.') },
              { text: q('Cây quất, con thỏ và con bướm ngoài vườn', 'Kumquat tree, rabbit, and garden butterfly'), feedback: q('Cây quất, con thỏ, con bướm đều là những cơ thể đa bào lớn có hàng tỉ tế bào.', 'Kumquat trees, rabbits, and butterflies are multicellular organisms.') },
              { text: q('Vi khuẩn, cây hoa mai và một em bé', 'Bacteria, apricot tree, and a young child'), feedback: q('Cây hoa mai và em bé là cơ thể đa bào, không phải đơn bào.', 'An apricot tree and a child are multicellular.') },
              { text: q('Cây nấm rơm, con cá cóc và cây sâm', 'Straw mushroom, newt, and ginseng plant'), feedback: q('Cả ba đều là cơ thể đa bào có thể quan sát rõ bằng mắt thường.', 'All three are visible multicellular organisms.') }
            ],
            explain: q('Vi khuẩn, nấm men và trùng biến hình là các cơ thể đơn bào (chỉ có 1 tế bào).', 'Bacteria, yeast, and amoeba are single-celled (unicellular) organisms.')
          },
          {
            id: 'b6or-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectDiv(), alt: q('Từ một tế bào phân chia thành nhiều tế bào chuyên hóa tạo mô và cơ quan.', 'One cell divides into many specialized cells forming tissues and organs.') },
            prompt: q('Liên hệ Bài 20 (Sự lớn lên và sinh sản của tế bào): vì sao một cây non hay con ếch con có thể lớn dần thành cơ thể trưởng thành to lớn?',
              'Connecting to Lesson 20 (Cell growth and division): how does a seedling or tadpole grow into a large adult organism?'),
            options: [
              { text: q('Tế bào lớn lên và phân chia tạo thêm nhiều tế bào', 'Cells grow and divide to produce many more cells'), correct: true, feedback: q('Tuyệt vời! Sự phân chia tế bào tăng số lượng tế bào để xây dựng mô và cơ quan lớn hơn.', 'Great! Cell division increases cell count to build larger tissues and organs.') },
              { text: q('Một tế bào duy nhất cứ phình to mãi bằng cả con ếch', 'A single cell keeps inflating until it is frog-sized'), feedback: q('Tế bào chỉ lớn đến giới hạn rồi phân chia thành nhiều tế bào mới.', 'Cells grow to a limit and then divide into more cells.') },
              { text: q('Cơ thể hút cát và đá vào bên trong để tăng kích thước', 'The body swallows sand and stones to become bigger'), feedback: q('Cơ thể lớn lên nhờ tế bào lớn lên và phân chia tạo thêm tế bào mới.', 'Growth comes from cell growth and division, not swallowing rocks.') },
              { text: q('Các tế bào ngừng phân chia hoàn toàn ngay khi mới sinh', 'Cells stop dividing completely right after birth'), feedback: q('Ngược lại, tế bào phải phân chia liên tục thì cơ thể đa bào mới lớn lên được.', 'Cells must keep dividing for a multicellular body to grow.') }
            ],
            explain: q('Cơ thể đa bào lớn lên nhờ tế bào lớn lên và phân chia tạo thêm nhiều tế bào mới.', 'Multicellular organisms grow through cell growth and cell division.')
          },
          {
            id: 'b6or-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn An nói: “Dạ dày là một loại mô, còn mô cơ mới là cơ quan trong cơ thể người.” An bị nhầm ở đâu?',
              'An says: “The stomach is a tissue, while muscle tissue is an organ in the human body.” What did An mix up?'),
            options: [
              { text: q('An đảo ngược: mô cơ là mô, dạ dày là cơ quan', 'An reversed them: muscle is tissue, stomach is an organ'), correct: true, feedback: q('Rất tốt! Dạ dày được cấu tạo từ nhiều loại mô (mô cơ, mô biểu bì, mô liên kết...) nên dạ dày là cơ quan.', 'Well done! The stomach is made of several tissues, so it is an organ, while muscle is a tissue.') },
              { text: q('Cả dạ dày và mô cơ đều là một tế bào đơn lẻ nhỏ bé', 'Both stomach and muscle tissue are just one tiny cell'), feedback: q('Mô gồm nhiều tế bào cùng chức năng, còn dạ dày gồm nhiều mô phối hợp tạo thành cơ quan.', 'A tissue has many cells; the stomach is an organ built from multiple tissues.') },
              { text: q('Dạ dày là toàn bộ hệ cơ quan tiêu hóa của cơ thể người', 'The stomach is the entire human digestive organ system'), feedback: q('Dạ dày chỉ là một cơ quan nằm trong hệ tiêu hóa (cùng với miệng, thực quản, ruột...).', 'The stomach is one organ within the digestive system.') },
              { text: q('An nói đúng hoàn toàn vì mô luôn lớn hơn cơ quan', 'An is completely right because a tissue is bigger than an organ'), feedback: q('Cơ quan lớn hơn mô: nhiều mô cùng thực hiện một hoạt động sống tạo thành cơ quan.', 'Organs are larger than tissues: multiple tissues form an organ.') }
            ],
            explain: q('Mô cơ là cấp mô; dạ dày gồm nhiều mô phối hợp nên là cấp cơ quan.', 'Muscle tissue is a tissue; the stomach is an organ made of several tissues.')
          },
          {
            id: 'b6or-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Ở cây xanh, mô mạch gỗ dẫn nước và muối khoáng từ rễ lên lá. Nếu toàn bộ mạch gỗ ở thân cây bị tắc nghẽn thì điều gì xảy ra với tán lá phía trên?',
              'In a plant, xylem tissue carries water and minerals from roots to leaves. If xylem in the stem is blocked, what happens to the leaves above?'),
            options: [
              { text: q('Lá thiếu nước và muối khoáng nên sẽ héo dần', 'Leaves lack water and minerals and wilt'), correct: true, feedback: q('Hoàn toàn đúng! Các mô và cơ quan phối hợp chặt chẽ; mạch gỗ bị tắc làm lá không nhận đủ nước từ rễ.', 'Exactly! Tissues and organs depend on each other; blocked xylem stops water reaching leaves.') },
              { text: q('Lá vẫn tươi xanh mãi mãi vì lá tự hút nước trực tiếp từ đất', 'Leaves stay fresh forever by drinking water straight from soil'), feedback: q('Rễ mới hút nước từ đất và truyền lên lá qua mô mạch gỗ ở thân.', 'Roots absorb soil water and xylem carries it up to the leaves.') },
              { text: q('Cây lập tức biến thành cơ thể đơn bào sống dưới nước', 'The tree instantly turns into a single-celled water organism'), feedback: q('Cây vẫn là cơ thể đa bào nhưng sẽ héo chết nếu không có nước lên lá.', 'The plant remains multicellular and wilts without water.') },
              { text: q('Mạch rây sẽ biến thành rễ mới mọc ngay trên mặt lá', 'Phloem immediately turns into new roots on top of the leaf'), feedback: q('Mạch rây dẫn chất hữu cơ từ lá đi nuôi cây, không thay thế việc hút nước của rễ và mạch gỗ.', 'Phloem transports organic nutrients from leaves and cannot replace xylem water flow.') }
            ],
            explain: q('Mô mạch gỗ dẫn nước và muối khoáng từ rễ lên lá; nếu bị tắc, lá thiếu nước và héo.', 'Xylem transports water and minerals from roots to leaves; blocking it makes leaves wilt.')
          },
          {
            id: 'b6or-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Hai hệ cơ quan chính cấu tạo nên cơ thể thực vật có hoa (theo SGK) là gì?',
              'According to the textbook, what are the two main organ systems of a flowering plant?'),
            options: [
              { text: q('Hệ rễ và hệ chồi', 'Root system and shoot system'), correct: true, feedback: q('Quá chuẩn! Thực vật có hai hệ cơ quan chính: hệ rễ (dưới đất) và hệ chồi (thân, lá, hoa, quả).', 'Spot on! Plants have two main systems: the root system and the shoot system.') },
              { text: q('Hệ tuần hoàn máu và hệ thần kinh trung ương', 'Blood circulatory system and central nervous system'), feedback: q('Hệ tuần hoàn và hệ thần kinh là hệ cơ quan của động vật và người, không có ở cây.', 'Circulatory and nervous systems belong to animals, not plants.') },
              { text: q('Hệ hô hấp bằng phổi và hệ bài tiết qua thận', 'Lung respiratory system and kidney excretory system'), feedback: q('Phổi và thận là cơ quan ở động vật có xương sống; thực vật có hệ rễ và hệ chồi.', 'Lungs and kidneys belong to animals; plants have root and shoot systems.') },
              { text: q('Hệ cơ bắp vận động và hệ xương nâng đỡ cơ thể', 'Muscular movement system and skeletal bone system'), feedback: q('Cây không có cơ bắp hay xương; thực vật tổ chức thành hệ rễ và hệ chồi.', 'Plants do not have muscles or bones; they have root and shoot systems.') }
            ],
            explain: q('Thực vật có hai hệ cơ quan chính là hệ rễ và hệ chồi.', 'Plants have two main organ systems: the root system and the shoot system.')
          },
          {
            id: 'b6or-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Sắp xếp bốn cấp độ sau ở người theo thứ tự từ NHỎ đến LỚN: (1) Tim, (2) Tế bào cơ tim, (3) Hệ tuần hoàn, (4) Mô cơ tim.',
              'Order these four human levels from SMALLEST to LARGEST: (1) Heart, (2) Heart muscle cell, (3) Circulatory system, (4) Heart muscle tissue.'),
            options: [
              { text: q('(2) → (4) → (1) → (3)', '(2) → (4) → (1) → (3)'), correct: true, feedback: q('Chính xác rồi! Tế bào cơ tim → Mô cơ tim → Tim (cơ quan) → Hệ tuần hoàn (hệ cơ quan).', 'Correct! Cell (2) → Tissue (4) → Organ (1) → Organ system (3).') },
              { text: q('(4) → (2) → (1) → (3)', '(4) → (2) → (1) → (3)'), feedback: q('Tế bào (2) nhỏ hơn mô (4), nên phải bắt đầu từ (2) trước.', 'A cell (2) is smaller than a tissue (4), so start with (2).') },
              { text: q('(2) → (1) → (4) → (3)', '(2) → (1) → (4) → (3)'), feedback: q('Mô (4) đứng giữa tế bào (2) và cơ quan tim (1).', 'Tissue (4) comes between cell (2) and the heart organ (1).') },
              { text: q('(3) → (1) → (4) → (2)', '(3) → (1) → (4) → (2)'), feedback: q('Đó là thứ tự ngược từ lớn đến nhỏ; đề hỏi từ nhỏ đến lớn.', 'That is largest to smallest; the question asks smallest to largest.') }
            ],
            explain: q('Thứ tự từ nhỏ đến lớn: tế bào (2) → mô (4) → cơ quan (1) → hệ cơ quan (3).', 'Smallest to largest: cell (2) → tissue (4) → organ (1) → organ system (3).')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng kiến thức về sự phối hợp giữa các cơ quan để hiểu cách chăm sóc và bảo vệ cơ thể mình và cây trồng.',
          'Apply how organs work together to care for your own body and living plants.'),
        figure: { svg: picApplyResp(), alt: q('Hệ hô hấp gồm mũi, khí quản và phổi cùng phối hợp trao đổi khí.', 'Respiratory system: nose, trachea, and lungs cooperating to exchange gases.') },
        mission: q('Chọn một chậu cây nhỏ ở nhà, chỉ tên 3 cơ quan (rễ, thân, lá) và ghi 2 việc làm hằng ngày giúp cây thực hiện tốt quá trình sống.',
          'Pick a potted plant at home, point out 3 organs (root, stem, leaf), and note 2 daily actions that help it thrive.'),
        questions: [
          {
            id: 'b6or-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picApplyResp(), alt: q('Mũi, khí quản và phổi phối hợp trong hệ hô hấp.', 'Nose, trachea, and lungs in the respiratory system.') },
            prompt: q('Khi một người bị viêm phổi nặng (tổn thương một cơ quan trong hệ hô hấp, xem hình), vì sao cả cơ thể đều mệt mỏi và suy yếu?',
              'When someone has severe pneumonia (damaging one organ in the respiratory system, see figure), why does the whole body feel weak?'),
            options: [
              { text: q('Phổi lấy ít oxygen hơn, làm mọi cơ quan khác đều bị ảnh hưởng', 'Lungs supply less oxygen, affecting every other organ'), correct: true, feedback: q('Rất tinh ý! Các hệ cơ quan phối hợp thống nhất nên một cơ quan bị tổn thương sẽ ảnh hưởng tới toàn bộ cơ thể.', 'Smart! Organ systems work as one unit, so damage to one organ affects the entire body.') },
              { text: q('Vì phổi là cơ quan duy nhất trong cơ thể có chứa tế bào sống', 'Because lungs are the only organ in the body with living cells'), feedback: q('Mọi cơ quan đều cấu tạo từ tế bào sống và đều cần oxygen từ hệ hô hấp.', 'All organs are made of living cells and depend on oxygen from the lungs.') },
              { text: q('Vì khi phổi yếu thì mũi và khí quản tự tách rời khỏi cơ thể', 'Because the nose and trachea detach from the body when lungs weaken'), feedback: q('Các cơ quan vẫn gắn kết, nhưng khả năng trao đổi khí giảm làm cả cơ thể thiếu oxygen.', 'Organs stay connected, yet reduced gas exchange leaves the whole body short of oxygen.') },
              { text: q('Thực ra các cơ quan hoạt động độc lập nên phổi yếu không ảnh hưởng gì', 'Actually organs work independently so weak lungs have no effect'), feedback: q('Cơ thể là một khối thống nhất: một cơ quan bị bệnh sẽ ảnh hưởng đến các hệ cơ quan khác.', 'The body is an integrated whole: illness in one organ affects other systems.') }
            ],
            explain: q('Các hệ cơ quan phối hợp thống nhất; khi phổi tổn thương, lượng oxygen cung cấp cho toàn cơ thể giảm.', 'Organ systems work together; damaged lungs reduce oxygen supply to the whole body.')
          },
          {
            id: 'b6or-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Em bé nhà con muốn nhổ thử một cây hoa ngoài sân lên để xem rễ rồi đặt cây nằm phơi nắng trên sân gạch cả buổi. Dựa vào quá trình sống của sinh vật, con nên khuyên em điều gì?',
              'Your little sibling wants to pull up a yard flower to inspect its roots and leave it on sunny tiles for hours. What should you advise?'),
            options: [
              { text: q('Không nhổ cây vì mất đất và nước, rễ không hút được nước làm cây chết', 'Do not pull it up: without soil and water, roots cannot feed the plant'), correct: true, feedback: q('Chuẩn luôn! Sinh vật cần dinh dưỡng và nước để duy trì sự sống; nhổ phơi nắng sẽ làm cây héo chết.', 'Right on! Living plants need soil water and nutrients; uprooting them in the sun kills them.') },
              { text: q('Cứ nhổ phơi nắng thoải mái vì cây hoa là vật không sống nên không đau', 'Pull it up freely because flowers are non-living objects'), feedback: q('Cây hoa là cơ thể sống có đầy đủ các quá trình sống cơ bản, cần được bảo vệ.', 'A flower is a living organism with full life processes and deserves care.') },
              { text: q('Cắt bỏ hết rễ đi để cây nhẹ hơn và lớn nhanh hơn trên gạch', 'Cut off all roots so the plant becomes lighter and grows faster'), feedback: q('Rễ là cơ quan hút nước và chất khoáng; mất rễ cây không thể sống được.', 'Roots absorb water and minerals; without them the plant cannot survive.') },
              { text: q('Đổ dầu ăn vào đất thay nước để rễ cây không bị ướt', 'Pour cooking oil onto the soil instead of water to keep roots dry'), feedback: q('Cây cần nước sạch và chất khoáng trong đất, không thể sống bằng dầu ăn.', 'Plants need water and dissolved minerals, not cooking oil.') }
            ],
            explain: q('Cây xanh là vật sống cần rễ bám đất hút nước và muối khoáng; cần chăm sóc và bảo vệ sinh vật.', 'Plants are living organisms needing roots in soil for water and minerals.')
          },
          {
            id: 'b6or-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Lấy một ví dụ về cơ thể đơn bào và một ví dụ về cơ thể đa bào, rồi nêu sự khác nhau cơ bản giữa chúng.',
              'Give one example of a unicellular organism and one of a multicellular organism, and state their main difference.'),
            points: [
              q('Ví dụ đơn bào đúng: vi khuẩn, nấm men hoặc trùng biến hình', 'Correct unicellular example: bacterium, yeast, or amoeba'),
              q('Ví dụ đa bào đúng: cây xanh, con thỏ, con ếch hoặc con người', 'Correct multicellular example: tree, rabbit, frog, or human'),
              q('Đơn bào gồm 1 tế bào làm mọi việc; đa bào nhiều tế bào chuyên hóa phối hợp', 'Unicellular: 1 cell does all; multicellular: many specialized cells cooperate')
            ],
            model: q('Ví dụ cơ thể đơn bào là vi khuẩn (hoặc trùng biến hình), cơ thể đa bào là con thỏ (hoặc cây quất). Cơ thể đơn bào chỉ có 1 tế bào tự thực hiện mọi quá trình sống; cơ thể đa bào có nhiều tế bào chuyên hóa phối hợp thành mô, cơ quan, hệ cơ quan.',
              'Examples: a bacterium (unicellular) and a rabbit (multicellular). A unicellular organism has just 1 cell doing all life processes, whereas a multicellular organism has many specialized cells organized into tissues, organs, and systems.'),
            explain: q('Đơn bào gồm 1 tế bào; đa bào gồm nhiều tế bào chuyên hóa phối hợp qua các cấp tổ chức.', 'Unicellular has 1 cell; multicellular has many specialized cells working together.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-or-live', front: q('Những quá trình sống cơ bản giúp nhận biết vật sống là gì?', 'What basic life processes identify a living organism?'), back: q('Dinh dưỡng, hô hấp, bài tiết, sinh trưởng, cảm ứng và vận động, sinh sản.', 'Nutrition, respiration, excretion, growth, response/movement, and reproduction.'), figure: { svg: picHook(), alt: q('Vật sống và vật không sống.', 'Living vs non-living.') } },
          { id: 'r-or-uni', front: q('Cơ thể đơn bào khác cơ thể đa bào như thế nào?', 'How do unicellular and multicellular organisms differ?'), back: q('Đơn bào chỉ có 1 tế bào tự làm mọi quá trình sống; đa bào có nhiều tế bào chuyên hóa phối hợp với nhau.', 'Unicellular has 1 cell doing all life tasks; multicellular has many specialized cells working together.'), figure: { svg: picUniMulti(), alt: q('Đơn bào và đa bào.', 'Unicellular vs multicellular.') } },
          { id: 'r-or-5lv', front: q('Nêu 5 cấp độ tổ chức cơ thể đa bào từ nhỏ đến lớn.', 'Name the 5 levels of a multicellular body from smallest to largest.'), back: q('Tế bào → Mô → Cơ quan → Hệ cơ quan → Cơ thể.', 'Cell → Tissue → Organ → Organ system → Organism.'), figure: { svg: picLevels(), alt: q('5 cấp độ tổ chức.', '5 organisation levels.') } },
          { id: 'r-or-plant', front: q('Thực vật có những cơ quan và hệ cơ quan chính nào?', 'What are the main organs and organ systems of a plant?'), back: q('Hai hệ cơ quan chính là hệ rễ và hệ chồi; các cơ quan đặc trưng gồm rễ, thân, lá, hoa, quả, hạt.', 'Two main systems: root system and shoot system; typical organs: root, stem, leaf, flower, fruit, seed.'), figure: { svg: picPlantAnimal(), alt: q('Hệ cơ quan thực vật.', 'Plant systems.') } },
          { id: 'r-or-resp', front: q('Hệ hô hấp ở người gồm những cơ quan chính nào và có chức năng gì?', 'Which main organs make up the human respiratory system and what is its job?'), back: q('Gồm mũi, khí quản và phổi; cùng phối hợp trao đổi khí (lấy oxygen, thải carbon dioxide).', 'Nose, trachea, and lungs; they cooperate to exchange gases (take in oxygen, release carbon dioxide).'), figure: { svg: picApplyResp(), alt: q('Hệ hô hấp.', 'Respiratory system.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
