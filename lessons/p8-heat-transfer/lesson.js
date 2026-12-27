/* [Gemini] Lô LO-3 — KHTN 8 KNTT, Chương VI Bài 28 (Sự truyền nhiệt). Tự soạn 100%.
 * Version 3 (26/12/2026): guess-first game with six scenes, six short why lines, one picture each. Sources opened 2026-12-26:
 *  - Air, wool and down conduct poorly, wool holds many small pockets of air; conduction by collisions: OpenStax, College Physics 2e, 14.5, https://openstax.org/books/college-physics-2e/pages/14-5-conduction
 *  - Every object emits radiation, hotter ones more; dark absorbs, shiny reflects; no medium needed; the atmosphere absorbs and re-emits: OpenStax, 14.7, https://openstax.org/books/college-physics-2e/pages/14-7-radiation
 *  - Greenhouse effect of the atmosphere: NASA, https://science.nasa.gov/climate-change/faq/what-is-the-greenhouse-effect/
 *  - A spinning lantern (đèn kéo quân) turns in rising warm air: Wikipedia tiếng Việt, https://vi.wikipedia.org/wiki/Đèn_kéo_quân
 *  - An infrared thermometer collects the thermal radiation of the skin: Wikipedia, https://en.wikipedia.org/wiki/Infrared_thermometer
 * The burn advice is unchanged from version 2. */
(function (root) {
  'use strict';
  var S = root.KL.svg, T = S.t, card = S.card;
  var INK = '#334155', C = { ink: INK, red: '#b91c1c', blue: '#0369a1', orange: '#c2410c' };

  /* ---------- rod, pot and Sun: the same drawings as in widgets.js (the lesson test compares them) ---------- */
  function label(x, y, vi, en, color, anchor) { return S.t(x, y, vi, en, { size: 23, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function flame(x, y) {
    return '<path class="flame" d="M' + (x - 13) + ',' + y + ' Q' + (x - 12) + ',' + (y - 16) + ' ' + x + ',' + (y - 32) + ' Q' + (x + 12) + ',' + (y - 16) + ' ' + (x + 13) + ',' + y +
      ' Q' + x + ',' + (y + 9) + ' ' + (x - 13) + ',' + y + ' Z" fill="#f97316" stroke="#dc2626" stroke-width="2"/>';
  }
  /** Rod heated at its left end, four bits of wax on it. melt[i]: 0 solid, 1 softening, 2 melted and dripping. */
  function rod(melt, arrow) {
    var out = '<rect class="rod" x="56" y="84" width="320" height="24" rx="5" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' + flame(76, 146);
    melt.forEach(function (m, i) {
      var x = 146 + i * 66, r = [16, 19, 24][m], top = [58, 68, 78][m];
      out += '<path class="wax" data-melt="' + m + '" d="M' + (x - r) + ',84 Q' + (x - r) + ',' + top + ' ' + x + ',' + top + ' Q' + (x + r) + ',' + top + ' ' + (x + r) + ',84 Z" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>';
      if (m === 2) out += '<path class="drip" d="M' + (x + 14) + ',109 Q' + (x + 6) + ',124 ' + (x + 14) + ',130 Q' + (x + 22) + ',124 ' + (x + 14) + ',109 Z" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>';
      out += '<text x="' + x + '" y="46" text-anchor="middle" font-size="23" font-weight="800" fill="' + INK + '">' + (i + 1) + '</text>';
    });
    return out + (arrow ? S.arrow(98, 96, 350, 96, '#dc2626', 4) : '');
  }
  /** Vessel of water over a flame, centred on x; the current goes up the middle, down both sides and back along the bottom. */
  function pot(x, current) {
    var out = '<rect x="' + (x - 78) + '" y="70" width="156" height="96" fill="#dbeafe"/>' +
      '<path d="M' + (x - 78) + ',60 V166 H' + (x + 78) + ' V60" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + flame(x, 206);
    if (!current) return out;
    [-1, 1].forEach(function (k) {
      out += '<path class="loop" d="M' + x + ',92 Q' + x + ',82 ' + (x + k * 24) + ',82 Q' + (x + k * 54) + ',82 ' + (x + k * 54) + ',102 M' + (x + k * 54) + ',134 Q' + (x + k * 54) + ',154 ' + (x + k * 28) + ',154 Q' + x + ',154 ' + x + ',144" fill="none" stroke="#64748b" stroke-width="4"/>' +
        S.arrow(x + k * 54, 100, x + k * 54, 136, '#0369a1', 5).replace('<path ', '<path class="down" ');
    });
    return out + S.arrow(x, 146, x, 92, '#dc2626', 5).replace('<path ', '<path class="up" ');
  }
  function sun(x1, x2, y, rays) {
    var out = '<circle class="sun" cx="' + x1 + '" cy="' + y + '" r="26" fill="#fbbf24" stroke="#d97706" stroke-width="3"/><circle class="earth" cx="' + x2 + '" cy="' + y + '" r="18" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/>';
    return out + (rays ? [-14, 0, 14].map(function (d) { return S.arrow(x1 + 34, y + d, x2 - 26, y + d, '#ea580c', 4).replace('<path ', '<path class="ray" '); }).join('') : '');
  }


  /* 1. Hook figure: two identical glasses of iced water, the right one wrapped in a wool scarf (3 ice cubes in each) */
  var picHook = (function () {
    function glass(x) {
      var out = '<path d="M' + (x - 41) + ',64 H' + (x + 41) + ' L' + (x + 34) + ',160 H' + (x - 34) + ' Z" fill="#dbeafe"/>';
      [[-26, 58], [0, 66], [24, 57]].forEach(function (p) {
        out += '<rect class="ice" x="' + (x + p[0] - 11) + '" y="' + p[1] + '" width="22" height="20" rx="4" fill="#fff" stroke="#38bdf8" stroke-width="2.5"/>';
      });
      return out + '<path class="glass" d="M' + (x - 44) + ',36 L' + (x - 36) + ',162 H' + (x + 36) + ' L' + (x + 44) + ',36" fill="none" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>';
    }
    var scarf = '<rect class="scarf" x="244" y="90" width="112" height="64" rx="18" fill="#dc2626" stroke="#991b1b" stroke-width="2.5"/>';
    [266, 288, 310, 332].forEach(function (x) { scarf += '<line x1="' + x + '" y1="94" x2="' + x + '" y2="150" stroke="#fecaca" stroke-width="5"/>'; });
    scarf += '<path d="M340,112 L366,112 L372,164 L342,164 Z" fill="#dc2626" stroke="#991b1b" stroke-width="2.5" stroke-linejoin="round"/><path d="M345,150 H370" stroke="#fecaca" stroke-width="5"/>';
    return card('<rect x="16" y="162" width="368" height="8" rx="3" fill="#a16207"/>' + glass(100) + glass(300) + scarf +
      label(100, 200, 'Để không', 'Bare', C.blue) + label(300, 200, 'Quấn khăn len', 'Wool scarf', C.red), 238);
  })();

  /* 2. Why chain 1: aluminum rod heated at one end; four bits of wax melt in order from the hot end */
  var picConduction = card(rod([2, 1, 0, 0], true) + label(200, 200, 'Sáp chảy: 1, 2, 3, 4', 'Wax melts: 1, 2, 3, 4', C.orange), 236);

  /* 3. Why line 2: particles of a metal close together, molecules of the air between strands of wool far apart */
  var picAir = (function () {
    var out = '', r, c;
    out += '<rect x="16" y="46" width="168" height="124" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/><rect x="216" y="46" width="168" height="124" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="3"/>';
    for (r = 0; r < 5; r++) for (c = 0; c < 7; c++) out += '<circle class="atom" cx="' + (34 + c * 22) + '" cy="' + (64 + r * 22) + '" r="9" fill="#94a3b8" stroke="#475569" stroke-width="2"/>';
    [74, 108, 142].forEach(function (y) { out += '<path class="wool" d="M220,' + y + ' Q240,' + (y - 16) + ' 260,' + y + ' Q280,' + (y + 16) + ' 300,' + y + ' Q320,' + (y - 16) + ' 340,' + y + ' Q360,' + (y + 16) + ' 380,' + y + '" fill="none" stroke="#dc2626" stroke-width="9"/>'; });
    [[242, 91], [322, 88], [284, 128], [364, 126], [240, 158], [326, 156]].forEach(function (p) { out += '<circle class="air" cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>'; });
    return card(out + label(100, 200, 'Kim loại', 'Metal') + label(300, 200, 'Trong áo len', 'Inside wool', C.red), 236);
  })();

  /* 4. Why line 3: closed convection current in water heated from below */
  var picConvection = card(pot(95, true) + label(188, 92, 'Nóng: đi lên', 'Warm: rises', C.red, 'start') + label(188, 146, 'Lạnh: đi xuống', 'Cool: sinks', C.blue, 'start'), 226);

  /* 5. Why line 4: rays through the vacuum */
  var picRadiation = card(sun(70, 334, 84, true) + label(200, 150, 'Qua chân không', 'Through a vacuum', C.orange), 190);

  /* 6. Why line 6: sunlight reaches the ground, the warm ground gives off rays too (what the gases then do is asked in p4) */
  var picGround = card(
    '<rect x="0" y="60" width="400" height="82" fill="#e0f2fe"/><rect x="0" y="176" width="400" height="16" fill="#a16207"/><circle class="sun" cx="40" cy="34" r="20" fill="#fbbf24" stroke="#d97706" stroke-width="3"/>' +
    S.arrow(62, 54, 122, 170, '#ea580c', 5).replace('<path ', '<path class="sunray" ') +
    [170, 270, 370].map(function (x) { return S.arrow(x, 170, x, 118, C.red, 5).replace('<path ', '<path class="groundray" '); }).join('') +
    label(240, 84, 'Khí quyển', 'Atmosphere', C.blue) + label(200, 218, 'Mặt đất ấm phát tia nhiệt', 'Warm ground gives off rays', C.red), 252);

  /* 7. Why line 5 and key point 4: a dark and a light plate under the same sunlight (4 rays in); the light one reflects more */
  var picSurface = (function () {
    function plate(x, fill, back) {
      var out = '';
      [0, 1, 2, 3].forEach(function (i) {
        var px = x + 12 + i * 32;
        out += S.arrow(px - 6, 66, px, 126, '#ea580c', 4).replace('<path ', '<path class="in" ');
        if (i >= 4 - back) out += S.arrow(px + 11, 126, px + 17, 66, '#2563eb', 4).replace('<path ', '<path class="out" ');
      });
      return out + '<rect class="plate" x="' + x + '" y="132" width="136" height="18" rx="4" fill="' + fill + '" stroke="#334155" stroke-width="3"/>';
    }
    return card(label(104, 28, 'Mặt sẫm', 'Dark') + label(293, 28, 'Mặt sáng, nhẵn', 'Light, smooth') + plate(36, '#1e293b', 1) + plate(226, '#ffffff', 3) +
      '<rect x="36" y="180" width="26" height="8" rx="3" fill="#ea580c"/>' + label(72, 192, 'Tia tới', 'Rays in', C.orange, 'start') +
      '<rect x="192" y="180" width="26" height="8" rx="3" fill="#2563eb"/>' + label(228, 192, 'Tia phản xạ', 'Reflected', '#2563eb', 'start'), 232);
  })();

  /* 8. Summary map: three ways, one row each */
  var picSummary = card(label(200, 32, 'Ba cách truyền nhiệt', 'Three ways heat travels') + [
    ['Dẫn nhiệt', 'Conduction', 'Nhất là chất rắn', 'Mainly in solids', '#fef2f2', '#dc2626', C.red],
    ['Đối lưu', 'Convection', 'Chất lỏng, chất khí', 'Liquids and gases', '#f0f9ff', '#0284c7', C.blue],
    ['Bức xạ', 'Radiation', 'Qua được chân không', 'Can cross a vacuum', '#fffbeb', '#d97706', C.orange]
  ].map(function (r, i) {
    var y = 70 + i * 66;
    return '<rect x="8" y="' + y + '" width="384" height="60" rx="10" fill="' + r[4] + '" stroke="' + r[5] + '" stroke-width="2"/>' +
      T(20, y + 25, r[0], r[1], { size: 22, weight: 800, fill: r[6], anchor: 'start' }) + T(382, y + 25, r[2], r[3], { size: 22, weight: 700, fill: C.ink, anchor: 'end' });
  }).join(''), 272);

  /* 9. Connect figure: metal spoon in hot water; the arrow runs along the spoon itself (no answer text) */
  var picConnect = card(
    '<rect x="60" y="112" width="130" height="76" fill="#fecaca"/><path d="M60,92 V188 H190 V92" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M190,114 Q228,114 228,140 Q228,166 190,166" fill="none" stroke="#334155" stroke-width="4"/>' +
    '<ellipse cx="108" cy="172" rx="20" ry="11" fill="#94a3b8"/><path class="spoon" d="M112,168 L252,46" fill="none" stroke="#94a3b8" stroke-width="16" stroke-linecap="round"/>' +
    S.arrow(130, 152, 226, 69, '#dc2626', 4).replace('<path ', '<path class="flow" ') + label(278, 40, 'Cán thìa', 'Handle', C.ink, 'start') + label(248, 176, 'Nước nóng', 'Hot water', C.red, 'start'),
    226
  );

  root.KL.registerLesson({
    id: 'p8-heat-transfer',
    version: 3,
    minutes: 25,
    summary: {
      vi: 'Vì sao chạm vào thìa kim loại thấy lạnh hơn thìa gỗ, và nhiệt từ Mặt Trời đi qua chân không tới Trái Đất bằng cách nào?',
      en: 'Why does a metal spoon feel colder than a wooden one, and how does heat from the Sun cross empty space to reach Earth?'
    },
    terms: [
      { vi: 'dẫn nhiệt', en: 'conduction' },
      { vi: 'đối lưu', en: 'convection' },
      { vi: 'bức xạ nhiệt', en: 'thermal radiation' },
      { vi: 'hiệu ứng nhà kính', en: 'greenhouse effect' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Dẫn nhiệt, đối lưu và bức xạ nhiệt', en: 'Conduction, convection and radiation' }, url: 'https://www.youtube.com/watch?v=oQXNrbdHSpI' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng sự truyền nhiệt', en: 'Lesson on heat transfer' }, url: 'https://www.youtube.com/watch?v=hBSQaYvwxp0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Đối lưu và bức xạ trong đời sống', en: 'Convection and radiation in daily life' }, url: 'https://www.youtube.com/watch?v=ubpxUz2Zt88' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Phân biệt dẫn nhiệt, đối lưu và bức xạ nhiệt', en: 'Conduction convection and radiation middle school' },
        url: 'https://www.youtube.com/results?search_query=conduction+convection+and+radiation+middle+school+science'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Hiệu ứng nhà kính và bức xạ Mặt Trời', en: 'Greenhouse effect thermal radiation explained' },
        url: 'https://www.youtube.com/results?search_query=greenhouse+effect+thermal+radiation+middle+school'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Hai cốc nước đá giống hệt nhau đặt trên bàn. Một cốc được quấn khăn len dày.',
          en: 'Two identical glasses of iced water stand on a table. One is wrapped in a thick wool scarf.'
        },
        prompt: {
          vi: 'Đá trong cốc quấn khăn tan thế nào so với cốc kia?',
          en: 'How does the ice in the wrapped glass melt compared with the other?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Hai cốc nước giống nhau trên bàn, mỗi cốc có ba viên đá; cốc bên phải quấn khăn len đỏ.',
            en: 'Two identical glasses on a table, each with three ice cubes; the right one is wrapped in a red wool scarf.'
          }
        },
        options: [
          { text: { vi: 'Tan chậm hơn', en: 'More slowly' } },
          { text: { vi: 'Tan nhanh hơn', en: 'Faster' } },
          { text: { vi: 'Tan nhanh như nhau', en: 'At the same rate' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Khăn len không tự sinh nhiệt. Len giữ nhiều không khí, dẫn nhiệt kém, nên nhiệt trong phòng truyền vào cốc chậm hơn.',
          en: 'Wool makes no heat of its own. It holds a lot of air and conducts poorly, so heat from the room enters the glass more slowly.'
        }
      },
      explore: {
        intro: {
          vi: '**Dẫn nhiệt**: nhiệt truyền từ phần này sang phần kề bên. **Đối lưu**: dòng chất lỏng hoặc khí mang nhiệt đi. **Bức xạ nhiệt**: tia nhiệt đi thẳng. Con xem từng cảnh, đoán cách chính, rồi hình mới cho thấy kết quả. Đúng đủ 4 cảnh thì nhiệm vụ mới bắt đầu được tích.',
          en: '**Conduction**: heat passes from one part to the part next to it. **Convection**: a current of liquid or gas carries heat. **Radiation**: heat travels as straight rays. Look at each scene, guess the main way, then the picture shows the result. Tasks start to tick once you have 4 scenes right.'
        },
        widget: 'p8-heat-transfer/heat-paths',
        tasks: [
          { id: 't-conduction', text: { vi: 'Đoán đúng 2 cảnh mà nhiệt truyền chủ yếu bằng dẫn nhiệt.', en: 'Get 2 scenes right where heat travels mainly by conduction.' }, auto: true },
          { id: 't-convection', text: { vi: 'Đoán đúng 2 cảnh mà nhiệt truyền chủ yếu bằng đối lưu.', en: 'Get 2 scenes right where heat travels mainly by convection.' }, auto: true },
          { id: 't-radiation', text: { vi: 'Đoán đúng 2 cảnh mà nhiệt truyền chủ yếu bằng bức xạ nhiệt.', en: 'Get 2 scenes right where heat travels mainly by radiation.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: { vi: 'Ba cách nhiệt truyền đi', en: 'Three ways heat travels' },
            items: [
              {
                text: { vi: '**Dẫn nhiệt**: hạt ở chỗ nóng va vào hạt bên cạnh, truyền năng lượng cho nó. Sáp chảy lần lượt từ 1 đến 4.', en: '**Conduction**: particles in the hot part hit their neighbors and pass energy on. The wax melts in order from 1 to 4.' },
                alt: { vi: 'Thanh nhôm hơ nóng đầu trái, bốn miếng sáp đánh số 1 đến 4; miếng 1 đã chảy, miếng 2 đang mềm, miếng 3 và 4 còn nguyên.', en: 'An aluminum rod heated at its left end with four numbered bits of wax; 1 has melted, 2 is softening, 3 and 4 are still solid.' },
                svg: picConduction
              },
              {
                text: { vi: 'Không khí dẫn nhiệt kém vì phân tử ở xa nhau, ít va chạm. Len, xốp giữ nhiều không khí nên cách nhiệt tốt.', en: 'Air conducts poorly because its molecules are far apart and collide less. Wool and foam hold lots of air, so they insulate well.' },
                alt: { vi: 'Bên trái: các hạt của kim loại xếp sát nhau. Bên phải: giữa các sợi len chỉ có vài phân tử không khí ở xa nhau.', en: 'Left: the particles of a metal are packed close. Right: between strands of wool there are only a few air molecules, far apart.' },
                svg: picAir
              },
              {
                text: { vi: '**Đối lưu**: nước ở đáy nóng lên, nở ra, khối lượng riêng nhỏ đi nên dâng lên. Nước lạnh hơn chìm xuống thế chỗ.', en: '**Convection**: water at the bottom warms, expands and becomes less dense, so it rises. Cooler water sinks to take its place.' },
                alt: { vi: 'Nồi nước đun từ đáy: nước nóng đi lên ở giữa, nước lạnh hơn đi xuống hai bên thành vòng kín.', en: 'A pot heated from below: warm water rises in the middle and cooler water sinks at the sides in closed loops.' },
                svg: picConvection
              },
              {
                text: { vi: '**Bức xạ nhiệt**: vật nào cũng phát tia nhiệt, càng nóng phát càng mạnh. Tia nhiệt truyền thẳng, qua được cả chân không.', en: '**Thermal radiation**: every object gives off thermal rays, and hotter ones give off more. The rays travel straight, even through a vacuum.' },
                alt: { vi: 'Ba tia nhiệt đi thẳng từ Mặt Trời qua khoảng chân không tới Trái Đất.', en: 'Three thermal rays go straight from the Sun through the vacuum to Earth.' },
                svg: picRadiation
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Cùng một phòng, thìa kim loại lạnh hơn thìa gỗ.** Sai. Để lâu, hai thìa cùng nhiệt độ. Kim loại dẫn nhiệt tốt hơn nên sờ thấy lạnh hơn.',
              en: '**In the same room, a metal spoon is colder than a wooden one.** Wrong. Given enough time, both have the same temperature. Metal conducts heat better, so it feels colder to touch.'
            }
          },
          {
            type: 'check',
            question: {
                        id: 'p8ht-chk1',
                        type: 'mcq',
                        kind: 'explain',
                        prompt: {
                          vi: 'Đèn sưởi nhà tắm gắn trên trần. Vừa bật, người đứng ngay bên dưới đã thấy ấm. Nhiệt truyền tới người đó chủ yếu bằng cách nào?',
                          en: 'A bathroom heat lamp is fixed to the ceiling. As soon as it is switched on, a person standing below feels warm. How does most of the heat reach them?'
                        },
                        explain: {
                          vi: 'Người ở dưới đèn mà vẫn ấm ngay, nên đối lưu và dẫn nhiệt qua không khí không phải là cách chính. Đó là bức xạ nhiệt.',
                          en: 'The person is below the lamp yet warms at once, so convection and conduction through air are not the main way. It is radiation.'
                        },
                        options: [
                          {
                            text: { vi: 'Bức xạ nhiệt', en: 'Radiation' },
                            feedback: { vi: 'Tia nhiệt từ đèn đi thẳng xuống người, không cần chờ không khí ấm lên.', en: 'Thermal rays go straight from the lamp to the person, without waiting for the air to warm.' },
                            correct: true
                          },
                          {
                            text: { vi: 'Dẫn nhiệt', en: 'Conduction' },
                            feedback: { vi: 'Không khí dẫn nhiệt rất kém nên không thể làm người đứng dưới ấm ngay.', en: 'Air is a very poor conductor, so it could not warm the person at once.' }
                          },
                          {
                            text: { vi: 'Đối lưu', en: 'Convection' },
                            feedback: { vi: 'Không khí nóng đi lên và ở sát trần, nên không mang nhiệt xuống người đứng dưới.', en: 'Warm air rises and stays near the ceiling, so it does not carry heat down to the person.' }
                          }
                        ]
                      }
          },
          {
            type: 'chain',
            title: { vi: 'Khi tia nhiệt gặp một mặt', en: 'When thermal rays meet a surface' },
            items: [
              {
                text: { vi: 'Mặt sẫm, xù xì hấp thụ nhiều tia nhiệt nên mau nóng. Mặt sáng, nhẵn phản xạ nhiều, như tấm chắn nắng ô tô.', en: 'Dark, rough surfaces absorb more thermal rays, so they heat up fast. Light, smooth ones reflect more, like a car sunshade.' },
                alt: { vi: 'Hai tấm cùng nhận bốn tia tới: tấm sẫm phản xạ một tia, tấm sáng, nhẵn phản xạ ba tia.', en: 'Two plates each receive four rays: the dark plate reflects one, the light, smooth plate reflects three.' },
                svg: picSurface
              },
              {
                text: { vi: 'Mặt đất ấm lên dưới nắng và cũng phát tia nhiệt. **Hiệu ứng nhà kính** của khí quyển giữ cho mặt đất ấm hơn.', en: 'Sunlight warms the ground, and the ground gives off thermal rays too. The **greenhouse effect** of the atmosphere keeps the ground warmer.' },
                alt: { vi: 'Tia nắng đi qua khí quyển xuống mặt đất; mặt đất ấm phát tia nhiệt hướng lên trời.', en: 'Sunlight passes through the atmosphere to the ground; the warm ground gives off thermal rays upward.' },
                svg: picGround
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn nhiệt:** Không chạm vào nồi, ấm, thanh kim loại, đèn đang nóng; nhờ người lớn nhấc đồ nóng. Thí nghiệm có lửa chỉ để thầy cô làm.',
              en: '**Heat safety:** Never touch hot pots, kettles, metal rods or lamps; ask an adult to lift hot things. Only teachers do flame experiments.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**Lỡ bị bỏng:** xả nước mát khoảng 20\u00a0phút, báo ngay người lớn.',
              en: '**If you get burned:** cool running water for about 20 minutes, and tell an adult at once.'
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Ba cách truyền nhiệt: dẫn nhiệt chủ yếu ở chất rắn; đối lưu ở chất lỏng, chất khí; bức xạ nhiệt qua được chân không.',
            en: 'Three ways heat travels: conduction mainly in solids; convection in liquids and gases; radiation can cross a vacuum.'
          }
        },
        keyPoints: [
          { text: { vi: 'Kim loại dẫn nhiệt tốt; gỗ, len, không khí dẫn nhiệt kém.', en: 'Metals conduct heat well; wood, wool and air conduct poorly.' }, svg: picConduction, alt: { vi: 'Nhiệt truyền dọc thanh nhôm từ đầu nóng, làm sáp chảy lần lượt.', en: 'Heat passes along an aluminum rod from the hot end, melting the wax in order.' } },
          { text: { vi: 'Đối lưu là dòng chất lỏng hoặc chất khí mang nhiệt đi.', en: 'Convection is a current of liquid or gas carrying heat.' }, svg: picConvection, alt: { vi: 'Dòng nước đi thành vòng kín trong nồi.', en: 'Water moving in closed loops in a pot.' } },
          { text: { vi: 'Bức xạ nhiệt truyền bằng tia nhiệt, qua được cả chân không.', en: 'Radiation travels as thermal rays, even through a vacuum.' }, svg: picRadiation, alt: { vi: 'Tia nhiệt đi thẳng từ Mặt Trời tới Trái Đất.', en: 'Thermal rays go straight from the Sun to Earth.' } },
          { text: { vi: 'Mặt sẫm hấp thụ nhiều tia nhiệt; mặt sáng, nhẵn phản xạ nhiều.', en: 'Dark surfaces absorb more thermal rays; light, smooth ones reflect more.' }, svg: picSurface, alt: { vi: 'Hai tấm cùng nhận bốn tia tới: tấm sẫm phản xạ một tia, tấm sáng, nhẵn phản xạ ba tia.', en: 'Two plates each receive four rays: the dark plate reflects one, the light, smooth plate reflects three.' } }
        ],
        links: [
          {
            lesson: 'p8-thermal-energy',
            note: {
              vi: 'Ở bài Năng lượng nhiệt và nội năng con đã biết các phân tử luôn chuyển động. Bài này cho thấy năng lượng của chúng truyền đi bằng những cách nào.',
              en: 'In Thermal and Internal Energy you met molecules that never stop moving. This lesson shows the ways their energy is passed on.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8ht-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với bài Năng lượng nhiệt và nội năng: một đầu thìa inox nằm trong nước nóng. Khi cán thìa ấm dần, các nguyên tử ở cán thìa thế nào?',
              en: 'Linking to Thermal and Internal Energy: one end of a steel spoon is in hot water. As the handle warms, what do the atoms in the handle do?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Thìa kim loại cắm trong cốc nước nóng; mũi tên chỉ chiều truyền nhiệt dọc thìa.',
                en: 'A metal spoon in a cup of hot water; an arrow shows heat passing along the spoon.'
              }
            },
            explain: {
              vi: 'Đầu nóng có nguyên tử dao động mạnh. Chúng va chạm và truyền bớt động năng cho các nguyên tử kề bên, cứ thế dọc theo cán.',
              en: 'Atoms at the hot end vibrate strongly. They collide with their neighbors and pass on kinetic energy, and so on along the handle.'
            },
            options: [
              {
                text: { vi: 'Dao động mạnh dần tại chỗ', en: 'Vibrate more and more in place' },
                feedback: { vi: 'Các nguyên tử truyền năng lượng cho nhau qua va chạm, nhưng mỗi nguyên tử vẫn ở quanh vị trí của nó.', en: 'Atoms pass energy on by collisions, but each one stays around its own position.' },
                correct: true
              },
              {
                text: { vi: 'Đi từ đầu nóng lên cán thìa', en: 'Travel up from the hot end' },
                feedback: { vi: 'Trong chất rắn, nguyên tử không chảy thành dòng. Năng lượng truyền đi, nguyên tử ở lại.', en: 'In a solid, atoms do not flow. The energy moves along while the atoms stay.' }
              },
              {
                text: { vi: 'Đứng yên, chỉ có nhiệt đi qua', en: 'Stay still while heat passes' },
                feedback: { vi: 'Hạt trong vật không bao giờ đứng yên. Cán thìa ấm lên thì chuyển động của chúng đổi thế nào?', en: 'Particles in an object never stay still. How does their motion change as the handle warms?' }
              }
            ]
          },
          {
            id: 'p8ht-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Hải cầm một viên đá lạnh rồi bảo: "Tay mình lạnh buốt vì cái lạnh từ viên đá đang truyền sang tay". Phát biểu này sai ở đâu?',
              en: 'Hai holds an ice cube and says: "My hand feels freezing because cold is flowing from the ice into my hand." What is wrong with this claim?'
            },
            explain: {
              vi: 'Nhiệt tự truyền từ vật nóng hơn sang vật lạnh hơn. Tay ấm hơn viên đá nên nhiệt truyền từ tay sang đá: đá tan, còn tay mất nhiệt và thấy lạnh.',
              en: 'Heat flows by itself from a warmer object to a cooler one. The hand is warmer than the ice, so heat goes from hand to ice: the ice melts, and the hand loses heat and feels cold.'
            },
            options: [
              {
                text: { vi: 'Nhiệt truyền từ tay ấm sang viên đá lạnh, làm tay mất nhiệt', en: 'Heat flows from the warm hand to the ice, cooling the hand' },
                feedback: { vi: 'Không có "cái lạnh" nào truyền đi. Tay lạnh dần vì đang mất nhiệt cho viên đá.', en: 'No "cold" flows anywhere. The hand cools because it is losing heat to the ice.' },
                correct: true
              },
              {
                text: { vi: 'Viên đá lạnh phát tia bức xạ lạnh trực tiếp làm buốt ngón tay', en: 'The cold ice shoots freezing radiation straight into the fingers' },
                feedback: { vi: 'Không có loại tia nào mang cái lạnh đi. Con so xem tay và viên đá, bên nào nóng hơn.', en: 'No kind of ray carries cold. Compare the hand and the ice: which one is warmer?' }
              },
              {
                text: { vi: 'Nhiệt truyền qua lại như nhau giữa tay và viên đá', en: 'Heat flows equally both ways between hand and ice' },
                feedback: { vi: 'Nếu qua lại như nhau thì tay đã không lạnh đi và viên đá đã không tan.', en: 'If it were equal both ways, the hand would not cool and the ice would not melt.' }
              }
            ]
          },
          {
            id: 'p8ht-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Thầy giáo làm thí nghiệm với ống nghiệm đựng nước có gắn viên sáp ở đáy: nếu thầy chỉ hơ lửa ở gần miệng ống phía trên thì viên sáp ở đáy sẽ ra sao?',
              en: 'A teacher heats a water-filled test tube with a wax piece at the bottom, applying flame only near the top mouth. What happens to the bottom wax?'
            },
            explain: {
              vi: 'Nước nóng ở trên có khối lượng riêng nhỏ hơn nên không đi xuống, tức là không có đối lưu xuống đáy. Nước lại dẫn nhiệt kém nên sáp ở đáy hầu như chưa nóng chảy.',
              en: 'The hot water at the top is less dense and does not move down, so no convection reaches the bottom. Water also conducts poorly, so the bottom wax hardly melts.'
            },
            options: [
              {
                text: { vi: 'Hầu như chưa nóng chảy', en: 'It hardly melts at all' },
                feedback: { vi: 'Muốn cả ống nước nóng nhanh thì phải đun từ đáy để tạo dòng đối lưu.', en: 'To heat the whole tube quickly, you must heat it from the bottom so that a convection current forms.' },
                correct: true
              },
              {
                text: { vi: 'Nóng chảy ngay lập tức', en: 'It melts almost at once' },
                feedback: { vi: 'Nước dẫn nhiệt rất kém so với kim loại nên nhiệt khó truyền từ trên xuống đáy ống.', en: 'Water is a poor conductor compared with metals, so heat barely travels down the tube.' }
              },
              {
                text: { vi: 'Nóng chảy khi nước trên sôi', en: 'It melts when top water boils' },
                feedback: { vi: 'Nước nóng có khối lượng riêng nhỏ hơn nên ở lại phía trên, không chìm xuống đáy.', en: 'Hot water is less dense, so it stays at the top and does not sink to the bottom.' }
              }
            ]
          },
          {
            id: 'p8ht-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong hiệu ứng nhà kính khí quyển, vì sao các khí nhà kính như CO₂ làm bề mặt Trái Đất ấm hơn?',
              en: 'In the atmospheric greenhouse effect, why do greenhouse gases such as CO₂ keep Earth’s surface warmer?'
            },
            explain: {
              vi: 'Ánh sáng Mặt Trời đi qua khí quyển làm ấm mặt đất; sau đó các khí nhà kính hấp thụ rồi phát lại một phần bức xạ nhiệt của Trái Đất trở xuống bề mặt.',
              en: 'Sunlight passes through the atmosphere to warm the ground; greenhouse gases then absorb and re-emit part of Earth’s thermal radiation back toward the surface.'
            },
            options: [
              {
                text: { vi: 'Hấp thụ rồi phát lại một phần bức xạ nhiệt của mặt đất', en: 'Absorb and re-emit part of the ground’s radiation' },
                feedback: { vi: 'Khí nhà kính hấp thụ bức xạ nhiệt từ mặt đất rồi phát lại, trong đó một phần đi trở xuống.', en: 'Greenhouse gases absorb thermal radiation from the ground and re-emit it, and part of that goes back down.' },
                correct: true
              },
              {
                text: { vi: 'Giữ lại toàn bộ bức xạ nhiệt, không cho thoát ra ngoài', en: 'Trap all thermal radiation and let none escape' },
                feedback: { vi: 'Một phần bức xạ nhiệt vẫn thoát ra không gian. Nếu giữ lại hết, Trái Đất sẽ nóng lên mãi.', en: 'Some thermal radiation still escapes to space. If all were trapped, Earth would keep heating up.' }
              },
              {
                text: { vi: 'Tự sinh ra nhiệt trên cao rồi toả xuống mặt đất', en: 'Make their own heat high up and send it to the ground' },
                feedback: { vi: 'Khí nhà kính không tự sinh nhiệt. Năng lượng ban đầu đến từ Mặt Trời.', en: 'Greenhouse gases do not make heat themselves. The energy comes from the Sun in the first place.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng ba cách truyền nhiệt: chọn một phép so sánh công bằng, tìm hiểu ruột phích và chỗ lắp điều hoà.',
          en: 'Apply the three ways heat travels: choose a fair comparison, look inside a flask and decide where an air conditioner goes.'
        },
        questions: [
          {
            id: 'p8ht-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Nam muốn kiểm tra xem màu vải có làm vải nóng lên khác nhau dưới nắng không. Cách so sánh nào công bằng?',
              en: 'Nam wants to test whether the color of cloth changes how much it heats up in the sun. Which comparison is fair?'
            },
            explain: {
              vi: 'Muốn thử ảnh hưởng của màu, chỉ đổi màu và giữ nguyên loại vải, độ dày, chỗ phơi. Mảnh sẫm màu sẽ nóng hơn vì hấp thụ tia nhiệt nhiều hơn.',
              en: 'To test color, change only the color and keep the cloth, thickness and place the same. The dark piece gets hotter because it absorbs more thermal radiation.'
            },
            options: [
              {
                text: { vi: 'Cùng loại vải, khác màu, cùng phơi nắng', en: 'Same cloth, different colors, same sunlight' },
                feedback: { vi: 'Chỉ có màu là khác nhau. Nếu nhiệt độ hai mảnh khác nhau thì đó là do màu.', en: 'Only the color differs. If the two pieces reach different temperatures, color is the cause.' },
                correct: true
              },
              {
                text: { vi: 'Vải trắng mỏng và vải đen dày, cùng phơi nắng', en: 'Thin white and thick black cloth, same sunlight' },
                feedback: { vi: 'Độ dày cũng khác, nên không biết chênh lệch là do màu hay do độ dày.', en: 'The thickness also differs, so you cannot tell whether color or thickness is the cause.' }
              },
              {
                text: { vi: 'Cùng loại vải, trắng trong râm, đen ngoài nắng', en: 'Same cloth, white in shade, black in sun' },
                feedback: { vi: 'Lượng nắng chiếu vào hai mảnh khác nhau, nên chưa thử được ảnh hưởng của màu.', en: 'The pieces get different amounts of sunlight, so the effect of color is not tested.' }
              }
            ]
          },
          {
            id: 'p8ht-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khe giữa hai lớp thành ruột phích là chân không. Ruột phích cũ bị lọt không khí vào khe nên nước nguội nhanh hơn. Nhiệt qua khe có thêm cách truyền nào?',
              en: 'The gap between the two walls of a flask is a vacuum. In an old flask air has leaked into the gap, so the water cools faster. Which ways of crossing the gap have been added?'
            },
            explain: {
              vi: 'Dẫn nhiệt và đối lưu cần có chất. Khe hết chân không thì có thêm hai cách này, nên phích giữ nóng kém đi. Phích còn có lớp tráng bạc giảm bức xạ nhiệt và nút kín để không khí nóng không thoát ra.',
              en: 'Conduction and convection need matter. Once the gap is no longer a vacuum, both are added, so the flask keeps heat less well. A flask also has a silvered layer that cuts radiation and a tight stopper that keeps warm air in.'
            },
            options: [
              {
                text: { vi: 'Dẫn nhiệt và đối lưu', en: 'Conduction and convection' },
                feedback: { vi: 'Có không khí thì mới có chất để dẫn nhiệt và tạo dòng đối lưu. Trong chân không không có hai cách này.', en: 'With air there is matter to conduct heat and to form currents. Neither can happen in a vacuum.' },
                correct: true
              },
              {
                text: { vi: 'Chỉ có bức xạ nhiệt', en: 'Only thermal radiation' },
                feedback: { vi: 'Bức xạ nhiệt truyền được qua chân không, nên từ trước đã có. Đây không phải cách mới thêm.', en: 'Radiation can cross a vacuum, so it was there before. It is not an added way.' }
              },
              {
                text: { vi: 'Cả ba cách truyền nhiệt', en: 'All three ways together' },
                feedback: { vi: 'Trong ba cách, có một cách đã truyền qua khe từ khi còn chân không. Cách đó không phải mới thêm.', en: 'One of the three already crossed the gap when it was a vacuum, so that one is not new.' }
              }
            ]
          },
          {
            id: 'p8ht-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Khi lắp máy điều hoà làm mát phòng, thợ thường lắp dàn lạnh ở sát trần chứ không lắp sát sàn. Hãy giải thích bằng sự đối lưu của không khí.',
              en: 'When fitting an air conditioner to cool a room, technicians mount the cooling unit near the ceiling rather than near the floor. Explain why, using convection in air.'
            },
            explain: {
              vi: 'Không khí lạnh từ dàn lạnh có khối lượng riêng lớn hơn nên đi xuống; không khí nóng hơn ở dưới đi lên, gặp dàn lạnh và được làm lạnh tiếp. Dòng đối lưu này làm mát cả phòng.',
              en: 'Cool air from the unit is denser and sinks; the warmer air below rises to the unit and is cooled in turn. This convection current cools the whole room.'
            },
            model: {
              vi: 'Dàn lạnh ở trên cao làm lạnh không khí gần trần. Không khí lạnh có khối lượng riêng lớn hơn nên đi xuống, còn không khí nóng hơn ở dưới đi lên gặp dàn lạnh. Dòng đối lưu cứ thế tiếp tục nên cả phòng được làm mát. Nếu lắp sát sàn, không khí lạnh sẽ nằm lại ở dưới.',
              en: 'A unit mounted high cools the air near the ceiling. Cool air is denser, so it sinks, while the warmer air below rises to the unit. This convection current keeps going, so the whole room is cooled. Near the floor, the cool air would just stay low.'
            },
            points: [
              { vi: 'Nêu được không khí lạnh đi xuống, không khí nóng hơn đi lên', en: 'States that cool air sinks while warmer air rises' },
              { vi: 'Kết luận có dòng đối lưu làm mát cả phòng', en: 'Concludes that this convection current cools the whole room' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8ht-r1',
            front: { vi: 'Dẫn nhiệt là gì? Nhóm chất nào dẫn nhiệt tốt nhất?', en: 'What is conduction? Which materials conduct heat best?' },
            back: { vi: 'Là sự truyền năng lượng giữa các hạt qua va chạm; chất rắn, nhất là kim loại, dẫn nhiệt tốt nhất.', en: 'Energy passed between particles by collisions; solids, especially metals, conduct best.' }
          },
          {
            id: 'p8ht-r2',
            front: { vi: 'Đối lưu xảy ra chủ yếu ở những thể nào của chất?', en: 'In which states of matter does convection mainly occur?' },
            back: { vi: 'Ở chất lỏng và chất khí: phần nóng đi lên, phần lạnh hơn đi xuống, tạo thành dòng.', en: 'In liquids and gases: the warm part rises and the cooler part sinks, forming a current.' }
          },
          {
            id: 'p8ht-r3',
            front: { vi: 'Bức xạ nhiệt có điểm gì đặc biệt so với dẫn nhiệt và đối lưu?', en: 'What makes thermal radiation unique compared to conduction and convection?' },
            back: { vi: 'Truyền bằng tia nhiệt đi thẳng và truyền được cả trong chân không (như nắng Mặt Trời tới Trái Đất).', en: 'It travels as straight thermal rays and can cross a vacuum (like sunlight reaching Earth).' }
          },
          {
            id: 'p8ht-r4',
            front: { vi: 'Bề mặt sẫm màu xù xì và sáng màu nhẵn tương tác với tia nhiệt thế nào?', en: 'How do dark rough surfaces vs light smooth surfaces interact with thermal rays?' },
            back: { vi: 'Sẫm, xù xì hấp thụ tia nhiệt mạnh; sáng, nhẵn phản xạ tia nhiệt mạnh.', en: 'Dark rough surfaces absorb strongly; light smooth surfaces reflect strongly.' }
          },
          {
            id: 'p8ht-r5',
            front: { vi: 'Ba bộ phận chính của phích nước nóng làm giảm những cách truyền nhiệt nào?', en: 'Which ways of heat transfer do the three key parts of a vacuum flask reduce?' },
            back: { vi: 'Chân không ngăn dẫn nhiệt và đối lưu; lớp tráng bạc giảm bức xạ nhiệt; nút kín ngăn đối lưu ra ngoài.', en: 'The vacuum blocks conduction and convection; the silvered layer cuts radiation; the stopper blocks convection to the outside.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
