/* [Gemini] s1-community · Nơi em sống (grade 1, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: biên soạn theo Chương trình GDPT 2018 (mạch Cộng đồng địa phương),
 * chưa đối chiếu số bài và câu chữ cụ thể trong SGK Tự nhiên và Xã hội 1 (Kết nối tri thức với cuộc sống).
 * Toàn bộ nội dung song ngữ (VI–EN Anh–Anh) và hình vẽ SVG tự biên soạn mới 100%.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', SKIN = '#fcd9b6', LINE = '#9a3412';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function g(x, y, s, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>'; }

  function person(x, y, s, shirt, opts) {
    opts = opts || {};
    var hair = opts.greyHair ? '#94a3b8' : '#1e293b';
    var inner = '<rect x="-12" y="34" width="9" height="22" rx="4" fill="#334155"/><rect x="3" y="34" width="9" height="22" rx="4" fill="#334155"/>' +
      '<rect x="-18" y="4" width="36" height="34" rx="9" fill="' + (shirt || '#2563eb') + '" stroke="#1e293b" stroke-width="2.5"/>' +
      '<line x1="-18" y1="14" x2="-30" y2="28" stroke="' + SKIN + '" stroke-width="7" stroke-linecap="round"/>' +
      '<line x1="18" y1="14" x2="30" y2="28" stroke="' + SKIN + '" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="0" cy="-14" r="18" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/>' +
      '<path d="M-18,-18 Q-14,-36 0,-34 Q14,-36 18,-18 Q10,-26 0,-26 Q-10,-26 -18,-18 Z" fill="' + hair + '"/>' +
      '<circle cx="-6" cy="-15" r="2.6" fill="' + INK + '"/><circle cx="6" cy="-15" r="2.6" fill="' + INK + '"/>' +
      '<path d="M-6,-7 Q0,-1 6,-7" stroke="' + LINE + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    if (opts.badge) {
      inner += '<rect x="3" y="10" width="10" height="8" rx="2" fill="#facc15" stroke="#854d0e" stroke-width="1.5"/>';
    }
    return g(x, y, s, inner);
  }

  function marketStall(x, y, s) {
    return g(x, y, s,
      '<path d="M-42,-16 L42,-16 L34,-36 L-34,-36 Z" fill="#f97316" stroke="#c2410c" stroke-width="3"/>' +
      '<rect x="-36" y="-16" width="72" height="44" rx="4" fill="#fef3c7" stroke="#c2410c" stroke-width="3"/>' +
      '<circle cx="-18" cy="4" r="9" fill="#22c55e"/><circle cx="0" cy="4" r="9" fill="#ef4444"/><circle cx="18" cy="4" r="9" fill="#facc15"/>');
  }

  function postBox(x, y, s) {
    return g(x, y, s,
      '<rect x="-34" y="-22" width="68" height="44" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>' +
      '<path d="M-34,-20 L0,6 L34,-20" fill="none" stroke="#ca8a04" stroke-width="3"/>');
  }

  function cabbage(x, y, s) {
    return g(x, y, s, '<circle r="26" fill="#4ade80" stroke="#15803d" stroke-width="3"/><path d="M0,24 V-18 M0,8 Q-14,2 -16,-12 M0,8 Q14,2 16,-12" stroke="#dcfce7" stroke-width="3" fill="none" stroke-linecap="round"/>');
  }

  function peel(x, y, s) {
    return g(x, y, s, '<path d="M0,-22 Q-6,-20 -7,-8 Q-30,-2 -34,16 Q-18,14 -8,6 Q-6,18 2,24 Q10,16 9,6 Q20,14 34,14 Q30,-4 8,-8 Q6,-20 0,-22 Z" fill="#facc15" stroke="#a16207" stroke-width="2.5" stroke-linejoin="round"/><rect x="-3" y="-28" width="6" height="9" rx="2" fill="#78350f"/>');
  }

  function bag(x, y, s) {
    return g(x, y, s, '<path d="M-20,-8 Q-20,-30 -9,-30 Q-8,-14 0,-14 Q8,-14 9,-30 Q20,-30 20,-8 L23,24 Q0,30 -23,24 Z" fill="#fff" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>');
  }

  function binIcon(x, y, s) {
    return g(x, y, s,
      '<rect x="-24" y="-24" width="48" height="10" rx="4" fill="#15803d"/>' +
      '<path d="M-20,-14 L20,-14 L16,28 L-16,28 Z" fill="#22c55e" stroke="#14532d" stroke-width="3" stroke-linejoin="round"/>' +
      '<line x1="-6" y1="-6" x2="-6" y2="20" stroke="#dcfce7" stroke-width="3"/><line x1="6" y1="-6" x2="6" y2="20" stroke="#dcfce7" stroke-width="3"/>');
  }

  function blossom(x, y, s, color) {
    var p = '';
    for (var i = 0; i < 5; i++) {
      var a = i * 2 * Math.PI / 5;
      p += '<circle cx="' + (Math.cos(a) * 11).toFixed(1) + '" cy="' + (Math.sin(a) * 11).toFixed(1) + '" r="8" fill="' + color + '"/>';
    }
    return g(x, y, s, p + '<circle r="5" fill="#b45309"/>');
  }

  function pond(x, y, s, dirty) {
    var inner = '<ellipse cx="0" cy="8" rx="52" ry="26" fill="' + (dirty ? '#94a3b8' : '#38bdf8') + '" stroke="#0369a1" stroke-width="3"/>';
    if (dirty) {
      inner += bag(-20, 6, 0.55) + bag(20, 10, 0.5);
    } else {
      inner += '<path d="M-22,4 q10,-6 20,0 M6,14 q10,-6 20,0" stroke="#e0f2fe" stroke-width="3" fill="none" stroke-linecap="round"/>';
    }
    return g(x, y, s, inner);
  }

  /* ---------- Lesson figures ---------- */
  var figHook = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#ecfdf5"/>' +
    marketStall(92, 118, 0.95) + postBox(210, 120, 0.9) +
    '<rect x="296" y="130" width="12" height="36" fill="#92400e"/><circle cx="302" cy="112" r="26" fill="#22c55e" stroke="#15803d" stroke-width="3"/>',
    220
  );

  var chainPlaces = card(marketStall(104, 114, 1.0) + postBox(290, 112, 1.1), 220);
  var chainJobs = card(person(110, 116, 1.0, '#0ea5e9', {}) + person(200, 116, 1.0, '#f97316', {}) + person(290, 116, 1.0, '#16a34a', {}), 220);
  var chainClean = card(binIcon(124, 112, 1.35) + '<rect x="242" y="128" width="14" height="40" fill="#92400e"/><circle cx="249" cy="106" r="32" fill="#22c55e" stroke="#15803d" stroke-width="3"/>', 220);
  var chainTet = card(blossom(112, 92, 1.5, '#f472b6') + blossom(288, 92, 1.5, '#facc15') + '<rect x="166" y="122" width="68" height="48" rx="6" fill="#22c55e" stroke="#15803d" stroke-width="3"/><line x1="200" y1="122" x2="200" y2="170" stroke="#fef08a" stroke-width="3"/><line x1="166" y1="146" x2="234" y2="146" stroke="#fef08a" stroke-width="3"/>', 220);

  var figVeg = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#fffbeb"/>' +
    cabbage(106, 110, 1.5) +
    '<circle cx="204" cy="116" r="30" fill="#ef4444" stroke="#991b1b" stroke-width="3"/><path d="M204,92 L190,84 M204,92 L218,84 M204,92 V80" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M276,88 Q296,76 316,88 Q312,138 296,166 Q280,138 276,88 Z" fill="#f97316" stroke="#c2410c" stroke-width="3" stroke-linejoin="round"/><path d="M296,82 L284,56 M296,82 V52 M296,82 L308,56" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>',
    220
  );

  var figParkBanana = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#ecfdf5"/>' +
    '<rect x="52" y="114" width="110" height="24" rx="6" fill="#b45309"/><rect x="64" y="138" width="10" height="32" fill="#78350f"/><rect x="140" y="138" width="10" height="32" fill="#78350f"/>' +
    peel(222, 144, 1) +
    binIcon(316, 126, 1.15),
    220
  );

  var figSummary = (function () {
    var boxes = [
      { x: 14, y: 14, draw: marketStall(102, 70, 0.72), vi: 'nơi chung', en: 'shared places' },
      { x: 210, y: 14, draw: person(272, 68, 0.65, '#0ea5e9', {}) + person(326, 68, 0.65, '#f97316', {}), vi: 'quý mọi nghề', en: 'value all jobs' },
      { x: 14, y: 196, draw: binIcon(102, 248, 0.85), vi: 'giữ sạch đẹp', en: 'keep clean' },
      { x: 210, y: 196, draw: blossom(268, 248, 0.9, '#f472b6') + blossom(330, 248, 0.9, '#facc15'), vi: 'lễ Tết riêng', en: 'local customs' }
    ];
    var s = '';
    boxes.forEach(function (b) {
      s += '<rect x="' + b.x + '" y="' + b.y + '" width="176" height="166" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>' + b.draw;
      s += T(b.x + 88, b.y + 116, b.vi, b.en, { size: 22, weight: 800, fill: INK });
    });
    return card(s, 376);
  })();

  var kpPlace = card(marketStall(120, 96, 0.9) + postBox(280, 92, 0.95), 180);
  var kpJobs = card(person(126, 94, 0.85, '#0ea5e9', {}) + person(200, 94, 0.85, '#eab308', {}) + person(274, 94, 0.85, '#16a34a', {}), 180);
  var kpClean = card(binIcon(200, 90, 1.2), 180);
  var kpLost = card(person(136, 92, 0.9, '#2563eb', { badge: true }) + person(254, 102, 0.72, '#10b981', {}), 180);

  var figParcel = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#fef9c3"/>' +
    postBox(132, 112, 1.2) +
    '<rect x="234" y="80" width="90" height="68" rx="8" fill="#d97706" stroke="#92400e" stroke-width="3"/><line x1="279" y1="80" x2="279" y2="148" stroke="#fef08a" stroke-width="6"/>',
    220
  );

  var figTetCustoms = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#fff1f2"/>' +
    blossom(124, 108, 2, '#f472b6') + blossom(276, 108, 2, '#facc15'),
    220
  );

  var figPond = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#ecfdf5"/>' +
    pond(200, 118, 1.45, false) +
    bag(84, 82, 0.95),
    220
  );

  var figVillage = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#dbeafe"/>' +
    '<path d="M20,148 Q120,74 220,148 Q300,90 380,148 L380,200 L20,200 Z" fill="#86efac"/>' +
    [80, 176, 288].map(function (x) { return '<rect x="' + (x - 26) + '" y="130" width="52" height="38" rx="4" fill="#fff" stroke="#475569" stroke-width="3"/><path d="M' + (x - 34) + ',130 L' + x + ',102 L' + (x + 34) + ',130 Z" fill="#b45309"/><rect x="' + (x - 7) + '" y="146" width="14" height="22" fill="#92400e"/>'; }).join('') +
    '<circle cx="340" cy="56" r="16" fill="#fbbf24"/>',
    220
  );

  var figCrowd = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#f1f5f9"/>' +
    person(86, 108, 1.2, '#2563eb', { badge: true }) +
    person(200, 124, 0.95, '#f97316', {}) +
    person(312, 108, 1.2, '#64748b', {}),
    220
  );

  var figNeighbour = card(
    '<rect x="20" y="20" width="360" height="180" rx="14" fill="#fffbeb"/>' +
    person(130, 108, 1.2, '#0f766e', { greyHair: true }) +
    person(244, 124, 0.95, '#ef4444', {}) +
    blossom(328, 60, 0.9, '#facc15'),
    220
  );

  var lesson = {
    id: 's1-community',
    version: 1,
    minutes: 15,
    summary: q('Quanh nhà có nhiều nơi chung, nhiều người giúp nhau và giữ sạch đẹp.', 'Around home are shared places where people help and keep things clean.'),
    terms: [
      { vi: 'nơi chung', en: 'shared place' },
      { vi: 'trạm y tế', en: 'health clinic' },
      { vi: 'bưu điện', en: 'post office' },
      { vi: 'lễ hội', en: 'festival' }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Cộng đồng địa phương và nghề nghiệp quanh em lớp 1', 'My community and local helpers Year 1'),
        url: searchUrl('cộng đồng địa phương tự nhiên xã hội lớp 1') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Người giúp đỡ trong khu phố bằng tiếng Anh', 'Community helpers for kids'),
        url: searchUrl('community helpers and places for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Sáng nay khu phố mở chợ, công viên sạch đẹp.', 'This morning the market opens and the park is clean.'),
        figure: { svg: figHook, alt: q('Góc phố có gian chợ nhỏ, bưu điện và cây xanh công viên.', 'A neighbourhood corner with a market stall, post office and park tree.') },
        prompt: q('Để được như vậy, cần một người hay nhiều người làm việc?', 'Does this take one person’s work or many people’s?'),
        options: [
          { text: q('Nhiều người', 'Many people'), svg: pic(person(42, 68, 0.58, '#0ea5e9', {}) + person(80, 68, 0.58, '#f97316', {}) + person(118, 68, 0.58, '#16a34a', {})), alt: q('Nhiều cô chú làm các công việc khác nhau cùng góp sức.', 'Several helpers doing different jobs together.') },
          { text: q('Một người', 'One person'), svg: pic(person(80, 68, 0.65, '#64748b', {})), alt: q('Chỉ có một người đứng làm một mình.', 'Only one person working alone.') }
        ],
        answer: 0,
        reveal: q('Nhiều người. Người bán hàng, người chăm cây, người quét dọn cùng làm mỗi ngày.', 'Many people. Sellers, gardeners and cleaners all work every day.')
      },
      explore: {
        intro: q('Con chọn đúng nơi trên bản đồ và đoán chuyện gì xảy ra ở chợ.', 'Tap the right place on the map and predict what happens at the market.'),
        widget: 's1-community/helpers',
        tasks: [
          { id: 'visit-one', text: q('Chọn đúng nơi cho việc đầu tiên.', 'Tap the right place for the first job.'), auto: true },
          { id: 'visit-two', text: q('Bấm "Việc tiếp theo" và giúp thêm một việc.', 'Press "Next job" and help with one more.'), auto: true },
          { id: 'predict', text: q('Mở "Đoán trước", đoán rồi bấm Xem thử.', 'Open "Predict", guess and press Check.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cuộc sống quanh nơi em sống', 'Life around where you live'), items: [
            { text: q('Quanh nhà có nhiều nơi chung.', 'There are many shared places near home.'), svg: chainPlaces, alt: q('Gian chợ nhỏ và bưu điện.', 'A local market stall and post office.') },
            { text: q('Mọi công việc đều đáng quý.', 'Every job matters.'), svg: chainJobs, alt: q('Ba người làm các công việc khác nhau mỉm cười.', 'Three smiling helpers in different jobs.') },
            { text: q('Mọi người cùng giữ sạch nơi chung.', 'Everyone helps keep shared places clean.'), svg: chainClean, alt: q('Thùng rác xanh bên gốc cây công viên.', 'A green rubbish bin by a park tree.') },
            { text: q('Mỗi nhà đón Tết một cách riêng.', 'Each family celebrates Tet in its own way.'), svg: chainTet, alt: q('Hoa đào, hoa mai và chiếc bánh chưng.', 'Pink and yellow blossoms with a square cake.') }
          ] },
          { type: 'check', question: {
            id: 'w-place', type: 'mcq',
            prompt: q('Cả nhà cần mua rau củ tươi nấu cơm. Đến nơi nào?', 'The family needs fresh vegetables for dinner. Where do you go?'),
            figure: { svg: figVeg, alt: q('Bắp cải, cà chua đỏ và củ cà rốt.', 'A cabbage, a red tomato and a carrot.') },
            options: [
              { text: q('Tới bưu điện', 'Post office'), svg: pic(postBox(80, 62, 1.0)), alt: q('Bưu điện có hình phong bì thư.', 'A post office with an envelope sign.'), feedback: q('Bưu điện dùng để gửi thư hay bán rau củ tươi nhỉ?', 'Is the post office for sending letters or buying fresh vegetables?') },
              { text: q('Ra chợ nhỏ', 'The market'), svg: pic(marketStall(80, 68, 0.95)), alt: q('Gian chợ nhỏ bày nhiều rau củ quả.', 'A market stall with vegetables and fruit.'), correct: true, feedback: q('Đúng rồi. Chợ hoặc siêu thị là nơi mua bán thức ăn hằng ngày.', 'Right. The market or shop is where people buy fresh food.') }
            ],
            explain: q('Mỗi nơi chung có một việc riêng: chợ hay siêu thị để mua bán thực phẩm.', 'Each shared place has a job: markets and shops are for buying food.')
          } },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ nơi công cộng không cần giữ sạch. Ai cũng dùng nên ai cũng giữ.', 'Some think public places need no care. Everyone uses them, so everyone keeps them clean.') },
          { type: 'check', question: {
            id: 'w-clean', type: 'mcq',
            prompt: q('Ăn chuối xong ở công viên, con làm gì với vỏ chuối?', 'After eating a banana in the park, where does the peel go?'),
            figure: { svg: figParkBanana, alt: q('Ghế đá công viên, vỏ chuối vàng và thùng rác ở gần đó.', 'A park bench, a yellow banana peel and a bin nearby.') },
            options: [
              { text: q('Bỏ vào thùng rác', 'Into the bin'), svg: pic(binIcon(80, 62, 1.1)), alt: q('Thùng rác màu xanh sạch sẽ.', 'A clean green rubbish bin.'), correct: true, feedback: q('Đúng rồi. Bỏ rác đúng thùng giữ công viên sạch và đỡ trơn trượt.', 'Right. Putting peels in the bin keeps the park clean and safe.') },
              { text: q('Để dưới ghế', 'Under the bench'), svg: pic('<rect x="34" y="42" width="92" height="18" rx="5" fill="#b45309"/>' + peel(80, 94, 0.65)), alt: q('Vỏ chuối nằm dưới ghế đá.', 'A banana peel left under the bench.'), feedback: q('Nếu ai đi qua dẫm lên vỏ chuối dưới ghế thì điều gì dễ xảy ra?', 'What could happen if someone steps on a peel left under the bench?') }
            ],
            explain: q('Bỏ rác vào thùng giúp nơi công cộng luôn sạch đẹp và an toàn cho mọi người.', 'Using the bin keeps shared places clean and safe for everyone.')
          } }
        ]
      },
      summary: {
        links: [{ lesson: 's1-senses', note: { vi: 'Quan sát kĩ biển hiệu và người xung quanh khi ra ngoài.', en: 'Look carefully at signs and helpers when out and about.' } }],
        figure: { svg: figSummary, alt: q('Bốn ô nơi em sống: nơi chung, quý mọi nghề, giữ sạch đẹp, lễ Tết mỗi nơi có nét riêng.', 'Four boxes: shared places, value all jobs, keep clean, local festival customs.') },
        keyPoints: [
          { text: q('Quanh nhà có nơi chung.', 'Shared places are nearby.'), svg: kpPlace, alt: q('Gian chợ nhỏ và bưu điện.', 'Market stall and post office.') },
          { text: q('Mọi nghề đều đáng quý.', 'Every job is valuable.'), svg: kpJobs, alt: q('Ba người làm nghề khác nhau.', 'Three helpers in different jobs.') },
          { text: q('Cùng giữ sạch nơi chung.', 'Keep shared places clean.'), svg: kpClean, alt: q('Thùng rác màu xanh.', 'A green rubbish bin.') },
          { text: q('Bị lạc: nhờ nhân viên.', 'If lost, ask staff.'), svg: kpLost, alt: q('Bạn nhỏ nhờ nhân viên mặc đồng phục.', 'A child asking a uniformed helper.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-jobs', type: 'mcq', kind: 'explain',
            prompt: q('Ai giúp nhận thư và mang hộp quà tới các nhà?', 'Who collects letters and brings parcels to homes?'),
            figure: { svg: figParcel, alt: q('Phong bì thư vàng và hộp quà buộc dây.', 'A yellow envelope and a tied parcel box.') },
            options: [
              { text: q('Cô chú bưu tá', 'Postal worker'), svg: pic(person(56, 66, 0.65, '#eab308', {}) + postBox(114, 66, 0.55)), alt: q('Cô chú bưu tá bên cạnh lá thư.', 'A postal worker next to a letter.'), correct: true, feedback: q('Đúng rồi. Cô chú bưu tá chuyển thư và bưu kiện tới từng nhà.', 'Right. Postal workers deliver letters and parcels to homes.') },
              { text: q('Cô chú bán rau', 'Market seller'), svg: pic(person(56, 66, 0.65, '#f97316', {}) + cabbage(116, 70, 0.75)), alt: q('Cô chú bán rau bên cạnh bó rau xanh.', 'A market seller next to green vegetables.'), feedback: q('Trong hình là lá thư và hộp quà. Công việc nào gắn với bưu điện?', 'The picture shows a letter and parcel. Which job belongs to the post office?') }
            ],
            explain: q('Cô chú bưu tá làm việc ở bưu điện, giúp gửi thư và quà đi khắp nơi.', 'Postal workers help send letters and parcels from the post office.') },
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Na nói nhà nào cũng ăn Tết giống hệt nhau. Đúng không?', 'Na says every home celebrates Tet the exact same way. Right?'),
            figure: { svg: figTetCustoms, alt: q('Cành hoa đào hồng và cành hoa mai vàng ngày Tết.', 'Pink peach blossom and yellow apricot blossom for Tet.') },
            options: [
              { text: q('Na nói đúng', 'Na is right'), svg: pic(blossom(56, 60, 0.9, '#f472b6') + blossom(104, 60, 0.9, '#f472b6')), alt: q('Hai bông hoa giống hệt nhau.', 'Two identical blossoms.'), feedback: q('Có nhà chưng hoa đào, có nhà chưng hoa mai. Vậy có giống hệt nhau không?', 'Some homes have peach blossom, others apricot blossom. Is that exactly the same?') },
              { text: q('Na nói sai', 'Na is wrong'), svg: pic(blossom(56, 60, 0.9, '#f472b6') + blossom(104, 60, 0.9, '#facc15')), alt: q('Hoa đào hồng và hoa mai vàng khác nhau.', 'Different pink and yellow blossoms.'), correct: true, feedback: q('Đúng rồi. Mỗi vùng, nhiều nhà có món ăn và cách đón Tết riêng.', 'Right. Different regions and homes have their own ways to celebrate.') }
            ],
            explain: q('Mỗi miền và nhiều gia đình có phong tục, món ăn ngày Tết riêng rất đẹp.', 'Different regions and families enjoy their own special festival customs.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu ai cũng vứt túi ni-lông xuống ao chung thì sao?', 'If everyone drops plastic bags in the pond, what happens?'),
            figure: { svg: figPond, alt: q('Mặt ao nước xanh và chiếc túi ni-lông trên bờ.', 'A blue pond with a plastic bag by the edge.') },
            options: [
              { text: q('Nước bị bẩn', 'It gets dirty'), svg: pic(pond(80, 62, 1.0, true)), alt: q('Mặt ao đục bẩn có rác nổi.', 'A muddy pond with floating rubbish.'), correct: true, feedback: q('Đúng rồi. Vứt rác xuống ao làm nước bẩn, cá và cây khó sống.', 'Right. Rubbish makes the water dirty and harms plants and fish.') },
              { text: q('Vẫn sạch sẽ', 'It stays clean'), svg: pic(pond(80, 62, 1.0, false)), alt: q('Mặt ao xanh trong không có rác.', 'A clear blue pond with no rubbish.'), feedback: q('Túi ni-lông không tự tan trong nước. Nhiều túi rơi xuống thì nước ra sao?', 'Plastic bags do not vanish in water. What happens as more fall in?') }
            ],
            explain: q('Không xả rác xuống ao, hồ, đường làng để giữ môi trường chung sạch đẹp.', 'Keep ponds, streams and paths free of rubbish so shared places stay clean.') },
          { id: 'p-rural', type: 'mcq', kind: 'explain',
            prompt: q('Làng quê, miền núi có chợ và trạm y tế không?', 'Do villages and mountain areas have markets and clinics?'),
            figure: { svg: figVillage, alt: q('Mấy ngôi nhà nhỏ dưới chân núi xanh.', 'A few small houses at the foot of green hills.') },
            options: [
              { text: q('Chỉ thành phố có', 'Only cities do'), svg: pic('<rect x="44" y="34" width="28" height="62" fill="#94a3b8"/><rect x="82" y="22" width="34" height="74" fill="#64748b"/>'), alt: q('Chỉ có hình nhà cao tầng thành phố.', 'Only tall city buildings.'), feedback: q('Người ở làng quê cũng cần mua rau, khám bệnh. Họ đến đâu gần nhà?', 'People in villages need food and check-ups too. Where near home could they go?') },
              { text: q('Nhiều nơi cũng có', 'Many places do'), svg: pic(marketStall(48, 68, 0.55) + '<rect x="92" y="42" width="42" height="34" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/><rect x="110" y="48" width="6" height="22" fill="#16a34a"/><rect x="102" y="56" width="22" height="6" fill="#16a34a"/>'), alt: q('Chợ nhỏ và trạm y tế phục vụ mọi người.', 'A small market and health clinic serving everyone.'), correct: true, feedback: q('Đúng rồi. Nhiều làng quê, miền núi, miền biển cũng có chợ và trạm y tế.', 'Right. Many villages, mountain and coastal areas have markets and clinics too.') }
            ],
            explain: q('Không chỉ thành phố, nhiều làng quê và miền núi cũng có nơi chung cho mọi người.', 'Not only cities: many villages and mountain areas have shared places too.') }
        ]
      },
      apply: {
        intro: q('Ứng xử lịch sự và an toàn ở nơi đông người.', 'Act kindly and stay safe in shared places.'),
        questions: [
          { id: 'a-lost', type: 'mcq', kind: 'real-world',
            prompt: q('Con bị lạc trong siêu thị đông người. Con làm gì?', 'You are lost in a busy shop. What do you do?'),
            figure: { svg: figCrowd, alt: q('Bạn nhỏ đứng giữa siêu thị, gần đó có nhân viên mặc đồng phục gắn thẻ.', 'A child in a busy shop with a uniformed staff member wearing a badge nearby.') },
            options: [
              { text: q('Nhờ nhân viên', 'Ask shop staff'), svg: pic(person(54, 64, 0.65, '#2563eb', { badge: true }) + person(112, 72, 0.55, '#f97316', {})), alt: q('Bạn nhỏ đứng yên gần nhân viên mặc đồng phục.', 'A child standing safely by a uniformed worker.'), correct: true, feedback: q('Đúng rồi. Đứng yên một chỗ dễ thấy và nhờ nhân viên mặc đồng phục giúp.', 'Right. Stay in one clear spot and ask a uniformed worker for help.') },
              { text: q('Tự đi tìm', 'Go looking alone'), svg: pic(person(56, 68, 0.6, '#f97316', {}) + '<path d="M88,70 H128 M116,58 L130,70 L116,82" fill="none" stroke="#64748b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'), alt: q('Bạn nhỏ tự đi một mình ra xa.', 'A child walking off alone.'), feedback: q('Nếu con đi chỗ khác, người lớn quay lại có thấy con không?', 'If you walk away, will your grown-up find you when they come back?') }
            ],
            explain: q('Khi bị lạc ở nơi đông, con đứng yên chỗ dễ thấy và nhờ người mặc đồng phục giúp.', 'If lost in a crowd, stay in a clear spot and ask uniformed staff.') },
          { id: 'a-tet', type: 'mcq', kind: 'real-world',
            prompt: q('Sáng mùng Một Tết, con gặp bác hàng xóm. Con làm gì?', 'On Tet morning you meet an older neighbour. What do you do?'),
            figure: { svg: figNeighbour, alt: q('Bác hàng xóm tóc bạc mỉm cười gặp bạn nhỏ dưới cành hoa mai.', 'A smiling older neighbour meeting a child under yellow blossoms.') },
            options: [
              { text: q('Đi lướt qua', 'Walk straight past'), svg: pic(person(34, 64, 0.62, '#0f766e', { greyHair: true }) + person(128, 72, 0.56, '#ef4444', {}) + '<path d="M66,96 H100 M66,104 H92" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>'), alt: q('Bạn nhỏ đã đi qua, bác hàng xóm đứng phía sau.', 'The child has gone past and the neighbour is left behind.'), feedback: q('Bác đang mỉm cười nhìn con. Con đi qua luôn thì bác thấy thế nào?', 'The neighbour is smiling at you. How would they feel if you just walked past?') },
              { text: q('Chào và chúc Tết', 'Say Happy New Year'), svg: pic(person(54, 64, 0.62, '#0f766e', { greyHair: true }) + person(110, 72, 0.56, '#ef4444', {}) + '<path d="M88,8 H146 Q152,8 152,14 V34 Q152,40 146,40 H122 L114,50 L110,40 H88 Q82,40 82,34 V14 Q82,8 88,8 Z" fill="#fff" stroke="#64748b" stroke-width="2.5"/>' + blossom(117, 24, 0.6, '#f472b6')), alt: q('Bạn nhỏ tươi cười chào hỏi bác hàng xóm.', 'A child smiling and greeting the neighbour.'), correct: true, feedback: q('Đúng rồi. Chào hỏi lễ phép và chúc sức khoẻ giúp hàng xóm thêm thân thiết.', 'Right. A polite greeting and warm wishes make neighbours feel close.') }
            ],
            explain: q('Chào hỏi và quan tâm hàng xóm giúp khu phố hay làng xóm thêm ấm áp.', 'Greeting neighbours kindly makes the whole neighbourhood feel warm.') }
        ],
        mission: q('Lần tới ra chợ hay công viên cùng người lớn, con nhớ mỉm cười chào cô chú làm việc ở đó nhé.', 'Next time you visit a market or park with a grown-up, smile and greet a helper there.')
      },
      review: {
        cards: [
          { id: 'c-places', front: q('Quanh nhà có những nơi chung nào?', 'What shared places are around home?'), back: q('Chợ, trạm y tế, bưu điện, công viên.', 'Market, clinic, post office, park.'), figure: { svg: kpPlace, alt: q('Gian chợ nhỏ và bưu điện.', 'Market stall and post office.') } },
          { id: 'c-jobs', front: q('Có nghề nào kém quan trọng không?', 'Is any local job less important?'), back: q('Không. Mọi nghề đều đáng quý.', 'No. Every job helps daily life.'), figure: { svg: kpJobs, alt: q('Ba người làm nghề khác nhau.', 'Three helpers in different jobs.') } },
          { id: 'c-clean', front: q('Ai cần giữ sạch nơi công cộng?', 'Who should keep public places clean?'), back: q('Mọi người cùng giữ sạch.', 'Everyone who uses them.'), figure: { svg: kpClean, alt: q('Thùng rác xanh.', 'A green rubbish bin.') } },
          { id: 'c-tet', front: q('Mọi nơi có đón Tết giống hệt nhau không?', 'Does every place celebrate Tet the same way?'), back: q('Không, mỗi nơi có nét riêng.', 'No, each place has its own customs.') },
          { id: 'c-lost', front: q('Bị lạc ở nơi đông người, con làm gì?', 'If lost in a busy place, what do you do?'), back: q('Đứng yên, nhờ người mặc đồng phục.', 'Stay put and ask uniformed staff.'), figure: { svg: kpLost, alt: q('Bạn nhỏ nhờ nhân viên mặc đồng phục.', 'A child asking uniformed staff.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
