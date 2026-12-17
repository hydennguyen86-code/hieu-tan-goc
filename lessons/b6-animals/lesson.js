/* b6-animals — Động vật
 * (KHTN 6, Chương VII Bài 36, Kết nối tri thức; trang 125–132).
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

  /* 1. Hook figure: Whale & Bat — are they fish or birds? */
  function picHook() {
    var s = T(180, 22, 'Cá voi có phải Cá? Dơi có phải Chim?', 'Is a whale a fish? Is a bat a bird?', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Cá voi, cá heo', 'Whale & dolphin', { size: 15, fill: '#1d4ed8' });
    s += T(91, 134, 'Phổi · đẻ con · sữa', 'Lungs · live birth', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2.2"/>';
    s += T(269, 90, 'Con dơi', 'Bat', { size: 15, fill: '#6d28d9' });
    s += T(269, 134, 'Lông mao · sữa mẹ', 'Fur · nurses milk', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Why step 1: Invertebrates (~95%) */
  function picInverts() {
    var s = T(180, 22, 'Không xương sống (~95% số loài)', 'Invertebrates (~95% of species)', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Ruột khoang', 'Cnidaria'), d: q('Sứa, san hô', 'Jellyfish'),  c: BLUE },
      { x: 128, t: q('Giun · Mềm', 'Worms/Moll.'), d: q('Giun, ốc, mực', 'Worm, squid'), c: GREEN },
      { x: 242, t: q('Chân khớp', 'Arthropods'), d: q('Tôm, nhện, ve', 'Shrimp, spider'), c: ORANGE }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Why step 2: 5 Vertebrate classes */
  function picVerts() {
    var s = T(180, 22, 'Động vật có xương sống (5 lớp)', 'Vertebrates (5 main classes)', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Cá · Lưỡng cư', 'Fish & Amphibians', { size: 15, fill: '#15803d' });
    s += T(91, 134, 'Mang / da + phổi', 'Gills / skin+lungs', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(269, 90, 'Bò sát · Chim · Thú', 'Reptile·Bird·Mammal', { size: 15, fill: '#1d4ed8' });
    s += T(269, 134, 'Vảy · Lông vũ · Sữa', 'Scales·Feathers·Milk', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Why step 3: Roles & Harmful animals */
  function picRolesHarm() {
    var s = T(180, 22, 'Vai trò và tác hại của động vật', 'Roles and harms of animals', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Có lợi', 'Beneficial', { size: 15, fill: '#15803d' });
    s += T(91, 134, 'Chuỗi ăn · đất · mật', 'Food web · soil', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += T(269, 90, 'Gây hại', 'Harmful', { size: 15, fill: RED });
    s += T(269, 134, 'Giun sán · muỗi · sâu', 'Worms · mosquitoes', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Connect figure: Classification by backbone (b6-classification) */
  function picConnectBackbone() {
    var s = T(180, 22, 'Chia động vật theo cột sống (Bài 22)', 'Splitting animals by backbone', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += T(91, 90, 'Không xương sống', 'Invertebrates', { size: 15, fill: '#c2410c' });
    s += T(91, 134, 'Khoảng 95% loài', 'About 95% species', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(269, 90, 'Có xương sống', 'Vertebrates', { size: 15, fill: '#1d4ed8' });
    s += T(269, 134, '5 lớp chính', '5 main classes', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Apply figure: Food chain & hygiene against parasitic worms */
  function picFoodChain() {
    var s = T(180, 22, 'Chuỗi thức ăn tự nhiên (Hình 36.14 SGK)', 'Natural food chain (Textbook Fig. 36.14)', { size: 15, weight: 800 });
    var boxes = [
      { x: 10,  t: q('Rau', 'Plant'),     c: GREEN },
      { x: 98,  t: q('Chuột', 'Mouse'),   c: ORANGE },
      { x: 186, t: q('Rắn', 'Snake'),     c: RED },
      { x: 274, t: q('Diều hâu', 'Hawk'), c: BLUE }
    ];
    boxes.forEach(function (b, idx) {
      s += '<rect x="' + b.x + '" y="76" width="76" height="72" rx="10" fill="#ffffff" stroke="' + b.c + '" stroke-width="2.2"/>';
      s += T(b.x + 38, 108, b.t.vi, b.t.en, { size: 15, fill: b.c });
      if (idx < 3) {
        s += '<line x1="' + (b.x + 76) + '" y1="112" x2="' + (b.x + 98) + '" y2="112" stroke="' + INK + '" stroke-width="2.5"/>';
      }
    });
    return svgWrap(360, 174, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Không XS', 'Inverts'),  n: q('~95% · Ruột khoang, Giun, Mềm, Chân khớp', '~95% · Cnidaria, Worms, Moll, Arthro'), c: ORANGE },
      { t: q('Có XS', 'Verts'),       n: q('Cá · Lưỡng cư · Bò sát · Chim · Thú', 'Fish · Amphib · Reptile · Bird · Mammal'), c: BLUE },
      { t: q('Lợi / Hại', 'Impact'),  n: q('chuỗi ăn, thụ phấn · phòng giun sán, muỗi', 'food web, pollen · prevent worms'), c: GREEN }
    ];
    var s = T(180, 24, 'Sơ đồ Thế giới Động vật', 'Animal Kingdom overview map', { size: 16, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'b6-animals',
    version: 1,
    minutes: 30,
    summary: q(
      'Cá voi bơi dưới biển, con dơi bay trên trời — vì sao cả hai đều không phải Cá hay Chim mà lại thuộc lớp Thú?',
      'Whales swim and bats fly—why are neither fish nor birds, and why do both belong to mammals?'
    ),

    terms: [
      { vi: 'động vật không xương sống', en: 'invertebrates', note: q('cơ thể không có xương sống, chiếm khoảng 95% số loài động vật (Ruột khoang, Giun, Thân mềm, Chân khớp)', 'animals without a backbone, ~95% of animal species (cnidarians, worms, molluscs, arthropods)') },
      { vi: 'động vật có xương sống', en: 'vertebrates', note: q('cơ thể có xương sống, gồm 5 lớp chính: Cá, Lưỡng cư, Bò sát, Chim, Động vật có vú (Thú)', 'animals with a backbone: fish, amphibians, reptiles, birds, and mammals') },
      { vi: 'ngành Chân khớp', en: 'arthropods', note: q('phần phụ (chân) phân đốt nối nhau bằng khớp động (tôm, nhện, rết, châu chấu, chuồn chuồn)', 'invertebrates with jointed segmented appendages (shrimp, spiders, centipedes, insects)') },
      { vi: 'lớp Động vật có vú (Thú)', en: 'mammals', note: q('hô hấp bằng phổi, phần lớn có lông mao, đẻ con và nuôi con bằng sữa mẹ (bò, thỏ, dơi, cá voi)', 'lung-breathing vertebrates mostly with fur that give birth and nurse young with milk') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Động vật', en: 'Animals' }, url: 'https://www.youtube.com/watch?v=XXyUT10sTl0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Động vật không xương sống', en: 'Invertebrates' }, url: 'https://www.youtube.com/watch?v=lyoOj_XkbFs' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Vai trò của động vật', en: 'Roles of animals' }, url: 'https://www.youtube.com/watch?v=mtQc8LWWvaU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vertebrates and invertebrates classification kids (tiếng Anh)', 'Animal groups (English)'), url: search('vertebrates and invertebrates classification for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Why are whales and bats mammals (tiếng Anh)', 'Whales and bats are mammals (English)'), url: search('why are whales and bats mammals science for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Trong giờ Khoa học, bạn Hùng bảo: "Cá voi có chữ cá và bơi dưới biển nên là lớp Cá; còn con dơi biết bay nên chắc chắn là lớp Chim!"',
          'In science class, Hung says: "A whale swims in the sea so it must be a fish, and a bat flies in the sky so it must be a bird!"'),
        figure: { svg: picHook(), alt: q('Cá voi và con dơi đều hô hấp bằng phổi, đẻ con và nuôi con bằng sữa mẹ nên thuộc lớp Thú.', 'Whales and bats breathe with lungs, give live birth, and nurse with milk, so both are mammals.') },
        text: q('Dựa vào đặc điểm sinh học nào để xếp đúng cá voi và con dơi?', 'Which biological traits classify whales and bats accurately?'),
        prompt: q('Cá voi và con dơi cùng thuộc lớp động vật nào?', 'Which animal class do both whales and bats belong to?'),
        options: [
          { text: q('Cá voi là lớp Cá, còn con dơi là lớp Chim', 'Whales are fish and bats are birds') },
          { text: q('Cả hai đều thuộc lớp Động vật có vú (Thú) vì đẻ con và nuôi con bằng sữa mẹ', 'Both are mammals because they breathe with lungs, give live birth, and nurse with milk') },
          { text: q('Cả hai đều là động vật không xương sống', 'Both are invertebrates without a backbone') }
        ],
        answer: 1,
        reveal: q('Không xếp loại chỉ theo tên gọi hay nơi sống! Cả cá voi và con dơi đều có xương sống, thở bằng phổi, đẻ con và nuôi con bằng sữa mẹ nên đều thuộc lớp Động vật có vú (Thú).',
          'Classification depends on anatomy, not just habitat! Whales and bats both have backbones, breathe with lungs, give live birth, and nurse their young with milk—making both mammals.')
      },

      explore: {
        intro: q('Chọn từng con vật quen thuộc bên dưới, trả lời xem nó có xương sống không để xem nhóm phân loại và dấu hiệu nhận biết.',
          'Pick each familiar animal below, decide whether it has a backbone, and discover its group and key trait.'),
        widget: 'b6-animals/sort-animal',
        tasks: [
          { id: 'try-two', auto: true, text: q('Xếp đúng nhóm cho ít nhất 2 loài động vật bất kì.', 'Correctly classify at least 2 animals.') },
          { id: 'try-four', auto: true, text: q('Xếp đúng ít nhất 4 loài, bao gồm cả cá voi hoặc con dơi.', 'Correctly classify at least 4 animals, including whale or bat.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai nhóm động vật lớn, vai trò và tác hại', 'Two major animal groups, roles, and harms'),
            items: [
              {
                svg: picInverts(),
                alt: q('Động vật không xương sống chiếm khoảng 95%: Ruột khoang, Giun, Thân mềm, Chân khớp.', 'Invertebrates (~95%): cnidarians, worms, molluscs, arthropods.'),
                text: q('Động vật không xương sống (~95%) gồm Ruột khoang, Giun (dẹp, tròn, đốt), Thân mềm và Chân khớp.', 'Invertebrates (~95%) include cnidarians, worms (flat, round, segmented), molluscs, and arthropods.')
              },
              {
                svg: picVerts(),
                alt: q('Động vật có xương sống gồm 5 lớp: Cá, Lưỡng cư, Bò sát, Chim và Thú.', 'Vertebrates include 5 classes: fish, amphibians, reptiles, birds, and mammals.'),
                text: q('Động vật có xương sống gồm 5 lớp chính: Cá, Lưỡng cư, Bò sát, Chim và Động vật có vú.', 'Vertebrates have 5 main classes: fish, amphibians, reptiles, birds, and mammals.')
              },
              {
                svg: picRolesHarm(),
                alt: q('Động vật duy trì chuỗi thức ăn, làm tơi đất, cung cấp thức ăn; một số truyền bệnh, hại mùa màng.', 'Animals sustain food chains and soil, yet some spread disease or harm crops.'),
                text: q('Động vật giữ cân bằng chuỗi thức ăn và giúp đời sống; một số loài truyền bệnh hoặc hại mùa màng.', 'Animals balance food chains and aid humans, while some transmit disease or damage crops.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Phòng tránh bệnh giun sán (SGK tr. 131–132): ăn chín, uống sôi, rửa tay sạch trước khi ăn, không ăn thịt sống hay thịt lợn gạo chứa ấu trùng sán dây vì ấu trùng có thể gây hại đường ruột và nhiều cơ quan.',
              'Parasite prevention: eat thoroughly cooked food, drink boiled water, wash hands before meals, and never eat raw or cyst-infected pork that can transmit tapeworms.')
          },
          {
            type: 'check',
            question: {
              id: 'b6an-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Dấu hiệu nổi bật nhất giúp nhận biết các loài thuộc ngành Chân khớp (tôm, nhện, rết, châu chấu) là gì?',
                'What is the hallmark trait of arthropods (shrimp, spiders, centipedes, grasshoppers)?'),
              options: [
                { text: q('Các phần phụ (chân) phân đốt, nối với nhau bằng các khớp động', 'Appendages (legs) are segmented and joined by movable joints'), correct: true, feedback: q('Chính xác! Chân phân đốt nối nhau bằng khớp động chính là đặc điểm nổi bật của ngành Chân khớp.', 'Correct! Jointed, segmented appendages define arthropods.') },
                { text: q('Cơ thể rất mềm không có chân, thường bọc trong vỏ cứng hai mảnh', 'Very soft legless body usually enclosed in a hard two-part shell'), feedback: q('Đó là đặc điểm của ngành Thân mềm (trai, ốc), không phải Chân khớp.', 'That describes molluscs (clams, snails), not arthropods.') },
                { text: q('Cơ thể đối xứng toả tròn có tua cuốn quanh miệng để bắt mồi', 'Radially symmetrical body with tentacles around the mouth'), feedback: q('Đó là đặc điểm của ngành Ruột khoang (sứa, thủy tức, san hô).', 'That describes cnidarians (jellyfish, hydra, coral).') }
              ],
              explain: q('Động vật chân khớp có các phần phụ (chân) phân đốt nối nhau bằng khớp động.', 'Arthropods have segmented appendages connected by movable joints.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b6an-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Ếch đồng thuộc lớp Lưỡng cư, trưởng thành hô hấp bằng da ẩm và phổi. Nếu nuôi ếch đồng ở nơi hoàn toàn khô ráo, thiếu độ ẩm thì điều gì sẽ xảy ra?',
                'Field frogs are amphibians whose adults breathe through moist skin and lungs. What happens if a frog is kept in a completely dry place?'),
              options: [
                { text: q('Da bị khô làm cản trở hô hấp qua da, ếch khó sống', 'Dry skin blocks skin breathing, endangering the frog'), correct: true, feedback: q('Chuẩn xác! Da ẩm giúp ếch trao đổi khí; sống nơi khô ráo quá lâu sẽ làm da khô và nguy hiểm đến tính mạng ếch.', 'Spot on! Moist skin is essential for amphibian gas exchange; dry air endangers the frog.') },
                { text: q('Ếch sẽ mọc ngay bộ lông vũ dày để bay lên cao như chim', 'The frog quickly grows feathers to fly like a bird'), feedback: q('Ếch là động vật Lưỡng cư, không thể mọc lông vũ như lớp Chim.', 'Frogs are amphibians and cannot grow feathers.') },
                { text: q('Ếch sống khỏe mạnh hơn hẳn vì phổi lưỡng cư không cần độ ẩm', 'The frog thrives even better because amphibian lungs need no moisture'), feedback: q('Lưỡng cư phụ thuộc nhiều vào da ẩm để hô hấp nên luôn sống nơi ẩm ướt như bờ ao, đầm lầy.', 'Amphibians rely heavily on moist skin to breathe, so they inhabit damp areas.') }
              ],
              explain: q('Ếch đồng hô hấp bằng cả da ẩm và phổi nên cần môi trường ẩm ướt mới sống được.', 'Field frogs breathe through moist skin and lungs, requiring damp habitats.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ Động vật không xương sống, có xương sống cùng vai trò và tác hại.', 'Overview map of invertebrates, vertebrates, roles, and harms.') },
        keyPoints: [
          { svg: picInverts(), alt: q('Không xương sống.', 'Invertebrates.'), text: q('~95% là không xương sống: Ruột khoang, Giun, Thân mềm, Chân khớp.', '~95% are invertebrates: cnidarians, worms, molluscs, arthropods.') },
          { svg: picVerts(), alt: q('Có xương sống.', 'Vertebrates.'), text: q('Có xương sống gồm 5 lớp: Cá, Lưỡng cư, Bò sát, Chim, Thú.', 'Vertebrates have 5 classes: fish, amphibians, reptiles, birds, mammals.') },
          { svg: picRolesHarm(), alt: q('Vai trò và tác hại.', 'Roles and harms.'), text: q('Động vật giữ cân bằng tự nhiên; cần phòng giun sán và muỗi.', 'Animals balance nature; prevent parasitic worms and mosquitoes.') }
        ],
        links: [
          { lesson: 'b6-classification', note: q('Vận dụng khoá lưỡng phân (Bài 26) từ đặc điểm cột sống, chân khớp, vảy hay lông để xếp nhóm động vật.', 'Apply dichotomous keys (Lesson 26) using backbone, joints, scales, or fur to classify animals.') },
          { lesson: 'b6-organisms', note: q('Động vật là sinh vật đa bào, nhân thực, dị dưỡng, tế bào không có thành tế bào và hầu hết biết di chuyển.', 'Animals are multicellular, eukaryotic, heterotrophic organisms without cell walls.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6an-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectBackbone(), alt: q('Phân chia động vật thành nhóm không xương sống (~95%) và nhóm có xương sống.', 'Splitting animals into invertebrates (~95%) and vertebrates.') },
            prompt: q('Liên hệ Bài phân loại sinh vật: dựa vào tiêu chí "có xương sống hay không", nhóm con vật nào sau đây chỉ gồm các động vật KHÔNG xương sống?',
              'Connecting to classification: using the backbone criterion, which group contains ONLY INVERTEBRATES?'),
            options: [
              { text: q('Sứa, giun đất, bạch tuộc, tôm sông', 'Jellyfish, earthworm, octopus, river shrimp'), correct: true, feedback: q('Đúng rồi! Bốn loài này lần lượt thuộc Ruột khoang, Giun đốt, Thân mềm và Chân khớp — đều không có xương sống.', 'Right! Cnidaria, Annelida, Mollusca, and Arthropoda are all invertebrates.') },
              { text: q('Sứa, giun đất, cá chép, châu chấu', 'Jellyfish, earthworm, carp, grasshopper'), feedback: q('Cá chép là động vật có xương sống (lớp Cá xương).', 'Carp is a vertebrate (bony fish).') },
              { text: q('Ếch đồng, cá sấu, chim bồ câu, thỏ', 'Field frog, crocodile, pigeon, rabbit'), feedback: q('Cả bốn loài này đều là động vật có xương sống.', 'All four of those animals are vertebrates.') },
              { text: q('Bạch tuộc, cá voi, con dơi, rùa biển', 'Octopus, whale, bat, sea turtle'), feedback: q('Cá voi, dơi và rùa biển đều là động vật có xương sống.', 'Whales, bats, and sea turtles are all vertebrates.') }
            ],
            explain: q('Sứa, giun đất, bạch tuộc, tôm sông đều không có xương sống.', 'Jellyfish, earthworm, octopus, and shrimp all lack backbones.')
          },
          {
            id: 'b6an-p2',
            type: 'mcq',
            kind: 'explain',
            prompt: q('San hô dưới biển trông rực rỡ giống các cụm hoa (mục Em có biết? tr. 132 SGK). Thực chất san hô thuộc nhóm sinh vật nào?',
              'Sea corals look like colourful flower clusters. Which group of organisms do corals actually belong to?'),
            options: [
              { text: q('Động vật không xương sống, thuộc ngành Ruột khoang', 'Invertebrate animals in the phylum Cnidaria'), correct: true, feedback: q('Tuyệt vời! San hô là động vật thuộc ngành Ruột khoang, bắt mồi bằng các tua cuốn quanh miệng.', 'Great! Corals are cnidarian animals that catch prey with tentacles around their mouth.') },
              { text: q('Thực vật hạt kín mọc hoa rực rỡ dưới đáy đại dương', 'Flowering angiosperm plants growing on the ocean floor'), feedback: q('Tuy có hình dạng giống cụm hoa, san hô không phải thực vật mà là động vật Ruột khoang.', 'Despite looking like flowers, corals are cnidarian animals, not plants.') },
              { text: q('Động vật có xương sống thuộc lớp Cá sụn sống cố định', 'Vertebrate animals in the cartilaginous fish class'), feedback: q('San hô không có xương sống mà có khung xương đá vôi, thuộc ngành Ruột khoang.', 'Corals lack a backbone and belong to Cnidaria.') },
              { text: q('Loài nấm biển khổng lồ sống nhờ quang hợp trên cát', 'Giant sea fungi that photosynthesize on sand'), feedback: q('San hô là động vật ngành Ruột khoang bắt mồi bằng tua cuốn.', 'Corals are cnidarian animals catching prey with tentacles.') }
            ],
            explain: q('San hô là động vật không xương sống thuộc ngành Ruột khoang, bắt mồi bằng tua cuốn.', 'Corals are cnidarian invertebrates that capture prey using tentacles.')
          },
          {
            id: 'b6an-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Nam nói: "Con nhện, con tôm và con giun đất đều nhỏ bé nên tất cả chúng đều là côn trùng." Nam nhầm ở đâu?',
              'Nam says: "Spiders, shrimp, and earthworms are all small, so they are all insects." What is Nam’s mistake?'),
            options: [
              { text: q('Giun đất thuộc Giun đốt; nhện và tôm không phải côn trùng', 'Earthworms are annelids; spiders and shrimp are not insects'), correct: true, feedback: q('Rất tốt! Không phải sinh vật nhỏ nào cũng là côn trùng: giun đất thuộc Giun đốt, còn nhện và tôm là các nhóm khác trong ngành Chân khớp.', 'Well done! Earthworms belong to Annelida, and spiders/shrimp are non-insect arthropods.') },
              { text: q('Cả ba loài đó thực ra đều là động vật có xương sống thuộc lớp Bò sát', 'All three are actually vertebrates in the reptile class'), feedback: q('Cả ba đều là động vật không xương sống, không phải Bò sát.', 'All three are invertebrates, not reptiles.') },
              { text: q('Chỉ có giun đất mới là côn trùng vì giun đất sống chui trong lòng đất', 'Only earthworms are insects because they live underground'), feedback: q('Giun đất cơ thể phân đốt không có chân khớp nên thuộc ngành Giun đốt.', 'Earthworms have segmented legless bodies and belong to Annelida.') },
              { text: q('Nam nói đúng hoàn toàn vì mọi động vật không xương sống đều gọi là côn trùng', 'Nam is right because every invertebrate is called an insect'), feedback: q('Động vật không xương sống có nhiều ngành khác nhau; côn trùng chỉ là một nhóm trong ngành Chân khớp.', 'Invertebrates span many phyla; insects are only one subgroup of arthropods.') }
            ],
            explain: q('Giun đất thuộc Giun đốt; nhện và tôm thuộc Chân khớp nhưng không phải côn trùng.', 'Earthworms are annelids; spiders and shrimp are arthropods rather than insects.')
          },
          {
            id: 'b6an-p4',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picFoodChain(), alt: q('Chuỗi thức ăn: Rau → Chuột → Rắn → Diều hâu.', 'Food chain: Plant → Mouse → Snake → Hawk.') },
            prompt: q('Quan sát chuỗi thức ăn Hình 36.14 SGK (Rau → Chuột → Rắn → Diều hâu). Nếu con người săn bắt hết loài rắn trong khu vực, điều gì dễ xảy ra trước mắt?',
              'Look at the food chain (Plant → Mouse → Snake → Hawk). If humans hunt all snakes out of the area, what is likely to happen first?'),
            options: [
              { text: q('Số lượng chuột tăng mạnh gây hại rau màu, còn diều hâu thiếu nguồn thức ăn', 'Mice surge and damage crops while hawks lose a key food source'), correct: true, feedback: q('Hoàn toàn đúng! Mất mắt xích rắn làm chuỗi thức ăn mất cân bằng: chuột tăng nhanh còn diều hâu thiếu mồi.', 'Exactly! Removing snakes upsets the balance: mice multiply and hawks lose prey.') },
              { text: q('Tất cả rau xanh trong ruộng sẽ tự biến mất ngay lập tức không cần chuột ăn', 'All vegetables vanish immediately without mice eating them'), feedback: q('Rau bị giảm mạnh là do số lượng chuột tăng lên ăn hại nhiều hơn.', 'Crops suffer because the mouse population surges without snakes.') },
              { text: q('Diều hâu sẽ sinh sôi gấp mười lần vì không còn rắn cạnh tranh', 'Hawks multiply tenfold because snakes no longer compete'), feedback: q('Rắn là thức ăn của diều hâu nên mất rắn khiến diều hâu thiếu nguồn thức ăn.', 'Snakes are prey for hawks, so losing snakes reduces hawk food.') },
              { text: q('Không ảnh hưởng gì vì mỗi loài động vật sống tách biệt hoàn toàn', 'Nothing changes because each animal species lives independently'), feedback: q('Các loài gắn bó thành chuỗi thức ăn nên mất một mắt xích sẽ làm mất cân bằng hệ sinh thái.', 'Species are linked in food chains; losing one link disrupts ecosystem balance.') }
            ],
            explain: q('Động vật là mắt xích chuỗi thức ăn; mất rắn làm chuột tăng mạnh (hại rau) và diều hâu thiếu thức ăn.', 'Animals are food-chain links; losing snakes lets mice surge and starves hawks.')
          },
          {
            id: 'b6an-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Điểm khác nhau cơ bản về bộ da và cách hô hấp giúp phân biệt lớp Bò sát (thằn lằn, cá sấu) với lớp Lưỡng cư (ếch đồng) là gì?',
              'What key difference in skin and breathing separates reptiles (lizards, crocodiles) from amphibians (frogs)?'),
            options: [
              { text: q('Bò sát có vảy sừng, thở bằng phổi; Lưỡng cư có da ẩm', 'Reptiles have horny scales and lungs; amphibians need moist skin'), correct: true, feedback: q('Quá chuẩn! Lớp vảy sừng giúp Bò sát giữ nước tốt để thích nghi đời sống ở cạn.', 'Spot on! Horny scales help reptiles retain water on land, while amphibians need moist skin.') },
              { text: q('Bò sát chỉ sống dưới đáy biển và hô hấp hoàn toàn bằng mang giống cá', 'Reptiles live only underwater and breathe solely with gills like fish'), feedback: q('Bò sát thích nghi đời sống ở cạn và hô hấp bằng phổi.', 'Reptiles are adapted to land and breathe with lungs.') },
              { text: q('Lưỡng cư có bộ lông vũ còn Bò sát có bộ lông mao nuôi con bằng sữa', 'Amphibians have feathers while reptiles have fur and nurse with milk'), feedback: q('Lông vũ là của lớp Chim, còn lông mao và sữa là của lớp Động vật có vú.', 'Feathers belong to birds; fur and milk belong to mammals.') },
              { text: q('Bò sát là động vật không xương sống còn Lưỡng cư mới có xương sống', 'Reptiles are invertebrates while only amphibians have backbones'), feedback: q('Cả Bò sát và Lưỡng cư đều thuộc nhóm động vật có xương sống.', 'Both reptiles and amphibians are vertebrates.') }
            ],
            explain: q('Bò sát có vảy sừng và hô hấp bằng phổi; Lưỡng cư cần da ẩm kết hợp phổi.', 'Reptiles have horny scales and lung breathing; amphibians rely on moist skin and lungs.')
          },
          {
            id: 'b6an-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Ghép đúng cặp "động vật gây hại — tác hại" theo SGK Bài 36:',
              'Choose the correct "harmful animal — harm" pair per Textbook Lesson 36:'),
            options: [
              { text: q('Muỗi Anophen truyền sốt rét; ốc bươu vàng hại lúa', 'Anopheles mosquitoes spread malaria; golden snails harm rice'), correct: true, feedback: q('Chính xác! Muỗi Anophen là vật trung gian truyền bệnh sốt rét, còn ốc bươu vàng ăn hại lúa non.', 'Correct! Anopheles mosquitoes spread malaria, and golden apple snails damage young rice.') },
              { text: q('Giun đất ăn hết rễ lúa và làm đất trồng cứng như bê tông', 'Earthworms eat all rice roots and turn soil rock-hard'), feedback: q('Ngược lại, giun đất có ích vì giúp làm tơi xốp và cải tạo đất trồng.', 'On the contrary, earthworms aerate and improve soil.') },
              { text: q('Ong mắt đỏ truyền bệnh dịch hạch còn mèo phá hại kho thóc', 'Trichogramma wasps spread plague while cats destroy grain stores'), feedback: q('Ong mắt đỏ giúp diệt sâu hại, mèo giúp diệt chuột — cả hai đều có ích cho mùa màng.', 'Trichogramma wasps kill crop pests and cats hunt mice—both are beneficial.') },
              { text: q('Con dơi ăn quả gây cản trở việc phát tán hạt của cây rừng', 'Fruit bats block forest trees from dispersing seeds'), feedback: q('Hình 36.15 SGK cho thấy dơi ăn quả giúp phát tán hạt cây rất hiệu quả.', 'Textbook Fig. 36.15 shows fruit bats help disperse plant seeds.') }
            ],
            explain: q('Muỗi Anophen truyền sốt rét; ốc bươu vàng hại lúa; còn giun đất, ong mắt đỏ, dơi ăn quả có ích.', 'Anopheles mosquitoes spread malaria and golden snails harm rice, whereas earthworms and fruit bats help.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng kiến thức về các nhóm động vật, vai trò và tác hại để bảo vệ sức khỏe gia đình và mùa màng.',
          'Apply animal groups, roles, and harms to family health and farming.'),
        figure: { svg: picRolesHarm(), alt: q('Bảo vệ động vật có ích và phòng tránh động vật gây hại, kí sinh.', 'Protect beneficial animals and prevent harmful parasites and vectors.') },
        mission: q('Kiểm tra thói quen ăn uống và vệ sinh ở nhà (rửa tay trước khi ăn, đậy thức ăn tránh ruồi, ngủ màn chống muỗi) để phòng bệnh do động vật truyền.',
          'Check home hygiene habits (handwashing, covering food from flies, sleeping under mosquito nets) to prevent animal-borne diseases.'),
        questions: [
          {
            id: 'b6an-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Để phòng tránh bệnh giun, sán kí sinh (giun đũa, giun kim, sán dây từ thịt lợn gạo — SGK tr. 131–132), bộ biện pháp nào sau đây ĐÚNG nhất?',
              'To prevent parasitic worms (roundworms, pinworms, pork tapeworms), which set of habits is BEST?'),
            options: [
              { text: q('Ăn chín, uống sôi, rửa sạch rau quả, rửa tay trước khi ăn và không ăn thịt sống', 'Eat cooked food, drink boiled water, wash produce/hands, and avoid raw meat'), correct: true, feedback: q('Rất tinh ý! Nấu chín kĩ giúp diệt trứng giun và ấu trùng sán, kết hợp vệ sinh tay sạch ngăn mầm bệnh vào đường tiêu hóa.', 'Smart! Thorough cooking kills worm eggs and larvae, and clean hands block oral transmission.') },
              { text: q('Ăn thịt lợn tái sống cho giữ nguyên chất dinh dưỡng, không cần rửa rau sống', 'Eat raw rare pork to keep nutrients and skip washing raw vegetables'), feedback: q('Ăn thịt chưa nấu kĩ (đặc biệt thịt lợn gạo) dễ khiến ấu trùng sán dây xâm nhập cơ thể gây hại nghiêm trọng.', 'Undercooked meat and unwashed produce transmit tapeworm larvae and worm eggs.') },
              { text: q('Chỉ cần tránh chạm vào các loài chim và cá biển là không bao giờ nhiễm giun sán', 'Just avoid touching birds and sea fish and you will never get worms'), feedback: q('Giun đũa, giun kim, sán dây lây chủ yếu qua đường ăn uống mất vệ sinh và thực phẩm chưa nấu chín.', 'Intestinal worms spread mainly through unhygienic food and undercooked meat.') },
              { text: q('Uống trực tiếp nước ao hồ chưa đun sôi vì nước tự nhiên luôn sạch trứng giun', 'Drink unboiled pond water directly since natural water has no worm eggs'), feedback: q('Nước chưa đun sôi có thể chứa trứng giun, ấu trùng sán và nhiều mầm bệnh khác.', 'Unboiled water can carry worm eggs, larvae, and other pathogens.') }
            ],
            explain: q('Ăn chín, uống sôi, rửa tay và rửa sạch rau quả là cách hiệu quả phòng tránh bệnh giun, sán.', 'Eating cooked food, drinking boiled water, and washing hands/produce prevent worm infections.')
          },
          {
            id: 'b6an-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Tại sao bác nông dân nên bảo vệ giun đất trong ruộng vườn và thả ong mắt đỏ thay vì phun thuốc diệt sạch mọi sinh vật trên đồng?',
              'Why should farmers protect earthworms in fields and use beneficial wasps rather than spraying chemicals to kill every creature?'),
            options: [
              { text: q('Vì giun đất giúp làm tơi xốp đất, còn ong mắt đỏ tiêu diệt sâu hại bảo vệ mùa màng tự nhiên', 'Because earthworms aerate soil and beneficial wasps destroy crop pests naturally'), correct: true, feedback: q('Chuẩn luôn! Giữ gìn các thiên địch và sinh vật cải tạo đất giúp mùa màng khỏe mạnh và giảm ô nhiễm hóa chất.', 'Right on! Protecting soil-builders and natural predators keeps crops healthy with fewer chemicals.') },
              { text: q('Vì giun đất là động vật có xương sống biết bắt chuột phá hoại lúa', 'Because earthworms are vertebrates that hunt rice-eating mice'), feedback: q('Giun đất là động vật không xương sống (Giun đốt), có vai trò làm tơi xốp và cải tạo đất.', 'Earthworms are annelid invertebrates that improve soil structure.') },
              { text: q('Vì ong mắt đỏ tạo ra hàng chục kilôgam mật ngọt trong mỗi vụ lúa', 'Because Trichogramma wasps produce dozens of kilograms of honey per harvest'), feedback: q('Ong mắt đỏ giúp tiêu diệt sâu hại mùa màng, không phải ong nuôi lấy mật.', 'Trichogramma wasps control crop pests rather than producing honey.') },
              { text: q('Vì trên đồng ruộng hoàn toàn không có loài động vật nào gây hại cây trồng', 'Because no animals ever harm crops in farm fields'), feedback: q('Vẫn có sâu hại, bọ xít, ốc bươu vàng; ta diệt sinh vật gây hại nhưng cần bảo vệ loài có ích.', 'Pests like snails and bugs exist; we target pests while protecting beneficial species.') }
            ],
            explain: q('Giun đất cải tạo đất và ong mắt đỏ diệt sâu hại, giúp bảo vệ mùa màng bền vững.', 'Earthworms improve soil and beneficial wasps curb pests sustainably.')
          },
          {
            id: 'b6an-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Giải thích vì sao cá voi và con dơi đều thuộc lớp Động vật có vú (Thú), và nêu 2 cách phòng tránh bệnh giun, sán kí sinh ở người.',
              'Explain why both whales and bats belong to mammals, and state 2 ways to prevent parasitic worm infections in humans.'),
            points: [
              q('Cá voi và dơi đều có xương sống, thở bằng phổi, đẻ con và nuôi con bằng sữa mẹ', 'Whales and bats have backbones, lungs, live birth, and nurse young with milk'),
              q('Không xếp lớp chỉ theo môi trường sống (bơi ở biển hay bay trên trời)', 'Classification relies on traits, not merely swimming or flying'),
              q('Phòng giun sán: ăn chín uống sôi, rửa tay sạch, không ăn thịt sống/lợn gạo', 'Prevention: eat cooked food, boil water, wash hands, avoid raw/infected meat')
            ],
            model: q('Cá voi và con dơi đều thuộc lớp Động vật có vú (Thú) vì có xương sống, hô hấp bằng phổi, đẻ con và nuôi con bằng sữa mẹ (không xếp theo nơi sống). Để phòng tránh bệnh giun, sán, cần ăn chín uống sôi, rửa tay trước khi ăn và tuyệt đối không ăn thịt sống hay thịt lợn gạo.',
              'Whales and bats are both mammals because they have backbones, breathe with lungs, give live birth, and nurse their young with milk. To prevent worm infections, eat thoroughly cooked food, drink boiled water, wash hands before meals, and never eat raw pork.'),
            explain: q('Nêu đúng đặc trưng lớp Thú của cá voi, dơi và 2 biện pháp vệ sinh phòng giun sán.', 'State mammalian traits of whales/bats and 2 hygiene practices against parasitic worms.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-an-inv', front: q('Động vật không xương sống chiếm khoảng bao nhiêu % và gồm những ngành chính nào?', 'Roughly what % are invertebrates and what are their main phyla?'), back: q('Khoảng 95% số loài động vật; gồm Ruột khoang, Giun dẹp, Giun tròn, Giun đốt, Thân mềm và Chân khớp.', 'About 95% of animal species: Cnidaria, flatworms, roundworms, annelids, molluscs, and arthropods.'), figure: { svg: picInverts(), alt: q('Động vật không xương sống.', 'Invertebrates.') } },
          { id: 'r-an-ver', front: q('Kể tên 5 lớp động vật có xương sống và 1 đặc điểm nhận biết mỗi lớp.', 'Name the 5 vertebrate classes and 1 key trait for each.'), back: q('Cá (mang, vây), Lưỡng cư (da ẩm + phổi), Bò sát (vảy sừng, phổi), Chim (lông vũ, cánh), Thú (lông mao, đẻ con, nuôi con bằng sữa).', 'Fish (gills, fins), Amphibians (moist skin+lungs), Reptiles (horny scales), Birds (feathers), Mammals (fur, milk).'), figure: { svg: picVerts(), alt: q('Động vật có xương sống.', 'Vertebrates.') } },
          { id: 'r-an-mam', front: q('Vì sao cá voi không thuộc lớp Cá và con dơi không thuộc lớp Chim?', 'Why is a whale not a fish and a bat not a bird?'), back: q('Cả hai đều hô hấp bằng phổi, đẻ con và nuôi con bằng sữa mẹ nên đều thuộc lớp Động vật có vú (Thú).', 'Both breathe with lungs, give live birth, and nurse their young with milk, so both are mammals.'), figure: { svg: picHook(), alt: q('Cá voi và con dơi.', 'Whale and bat.') } },
          { id: 'r-an-cor', front: q('San hô là động vật hay thực vật? Thuộc ngành nào?', 'Is coral an animal or a plant? Which phylum?'), back: q('San hô là động vật không xương sống thuộc ngành Ruột khoang, bắt mồi bằng tua cuốn quanh miệng.', 'Coral is an invertebrate animal in Cnidaria that catches prey with tentacles.'), figure: { svg: picConnectBackbone(), alt: q('Không xương sống và có xương sống.', 'Invertebrates vs vertebrates.') } },
          { id: 'r-an-hyg', front: q('Nêu vai trò và tác hại của động vật, cùng cách phòng bệnh giun sán.', 'Roles and harms of animals, plus worm prevention?'), back: q('Có lợi: chuỗi thức ăn, cải tạo đất, thụ phấn, thực phẩm. Gây hại: giun sán, muỗi sốt rét, ốc bươu vàng. Phòng giun sán: ăn chín uống sôi, rửa tay sạch.', 'Helpful: food webs, soil, pollination, food. Harmful: worms, malaria mosquitoes, crop snails. Prevent worms by cooking food well and washing hands.'), figure: { svg: picRolesHarm(), alt: q('Vai trò và tác hại động vật.', 'Roles and harms of animals.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
