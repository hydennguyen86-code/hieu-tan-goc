/* p6-energy-forms — Năng lượng, sự truyền năng lượng và một số dạng năng lượng
 * (KHTN 6, Chương IX Bài 46–47, Kết nối tri thức; trang 162–167).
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

  /* 1. Hook figure: Vase on high table — still has energy! */
  function picHook() {
    var s = T(180, 22, 'Vật đứng yên trên cao có năng lượng không?', 'Does a still object up high have energy?', { size: 15, weight: 800 });
    s += '<rect x="16" y="60" width="150" height="108" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(91, 92, 'Bóng đang lăn', 'Rolling ball', { size: 15, fill: '#1d4ed8' });
    s += T(91, 134, 'Có động năng', 'Kinetic energy', { size: 15, fill: INK });
    s += '<rect x="194" y="60" width="150" height="108" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(269, 92, 'Lọ hoa trên bàn', 'Vase on table', { size: 15, fill: '#15803d' });
    s += T(269, 134, 'Có thế năng', 'Potential energy', { size: 15, fill: INK });
    return svgWrap(360, 186, s);
  }

  /* Why step 1: Energy & force (wind) */
  function picWindForce() {
    var s = T(180, 22, 'Năng lượng càng lớn → tác dụng lực càng mạnh', 'More energy → stronger force', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Gió nhẹ', 'Breeze'),    d: q('Chong chóng', 'Pinwheel'), c: GREEN },
      { x: 128, t: q('Gió mạnh', 'Strong'),   d: q('Tua-bin gió', 'Turbine'),  c: BLUE },
      { x: 242, t: q('Lốc xoáy', 'Tornado'),  d: q('Phá công trình', 'Damage'), c: RED }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Why step 2: Two ways energy transfers */
  function picTransfer() {
    var s = T(180, 22, 'Hai cách truyền năng lượng thường gặp', 'Two common ways energy transfers', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Tác dụng lực', 'By a force', { size: 15, fill: '#1d4ed8' });
    s += T(91, 134, 'Gió đẩy cánh quạt', 'Wind turns blades', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += T(269, 90, 'Truyền nhiệt', 'By heating', { size: 15, fill: RED });
    s += T(269, 134, 'Bếp đun ấm nước', 'Stove heats kettle', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Why step 3: Key forms of energy */
  function picForms() {
    var s = T(180, 22, 'Các dạng năng lượng quanh ta', 'Forms of energy around us', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Cơ học', 'Mechanical'), d: q('Động & thế năng', 'Kinetic, pot.'), c: BLUE },
      { x: 128, t: q('Hóa & Điện', 'Chem/Elec'), d: q('Thức ăn, pin', 'Food, battery'), c: GREEN },
      { x: 242, t: q('Quang/Nhiệt/Âm', 'L/T/S'), d: q('Đèn, bếp, loa', 'Lamp, fire, mic'), c: ORANGE }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Connect figure: Spring elastic energy (p6-spring) */
  function picConnectSpring() {
    var s = T(180, 22, 'Lò xo bị nén có thế năng đàn hồi (Bài 42)', 'A compressed spring stores elastic energy', { size: 15, weight: 800 });
    s += '<rect x="14" y="62" width="154" height="108" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += T(91, 92, 'Lò xo bị nén', 'Compressed', { size: 15, fill: '#c2410c' });
    s += T(91, 134, 'Dự trữ năng lượng', 'Stores energy', { size: 15, fill: INK });
    s += '<rect x="192" y="62" width="154" height="108" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(269, 92, 'Khi thả tay', 'When released', { size: 15, fill: '#15803d' });
    s += T(269, 134, 'Đẩy vật đi xa', 'Pushes object', { size: 15, fill: INK });
    return svgWrap(360, 188, s);
  }

  /* Apply figure: Units of energy (SGK p. 163) */
  function picUnits() {
    var s = T(180, 22, 'Đơn vị năng lượng là jun (J)', 'The unit of energy is the joule (J)', { size: 15, weight: 800 });
    s += '<rect x="24" y="62" width="312" height="50" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<text x="180" y="94" text-anchor="middle" font-size="18" font-weight="800" fill="' + BLUE + '">1 kJ = 1 000 J   ·   1 cal = 4,2 J</text>';
    s += T(180, 144, '1 J nâng vật nặng 1 N lên cao 1 m', '1 J lifts a 1 N weight by 1 m', { size: 15, fill: INK });
    return svgWrap(360, 182, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Đặc trưng', 'Meaning'), n: q('khả năng tác dụng lực · đơn vị J', 'ability to exert force · unit J'),         c: BLUE },
      { t: q('Truyền NL', 'Transfer'), n: q('qua tác dụng lực hoặc truyền nhiệt', 'via force or via heating'),                 c: RED },
      { t: q('Các dạng', 'Forms'),    n: q('động, thế, hóa, điện, quang, nhiệt, âm', 'kinetic, potential, chem, elec, L/T/S'), c: GREEN }
    ];
    var s = T(180, 24, 'Sơ đồ Năng lượng & Các dạng', 'Energy & Forms overview map', { size: 16, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'p6-energy-forms',
    version: 1,
    minutes: 30,
    summary: q(
      'Một chiếc lọ hoa đứng yên trên mặt bàn có mang năng lượng không, và năng lượng truyền đi bằng những cách nào?',
      'Does a still vase sitting on a table have energy, and how is energy transferred between objects?'
    ),

    terms: [
      { vi: 'năng lượng (đơn vị J)', en: 'energy (joule, J)', note: q('đặc trưng cho khả năng tác dụng lực; mọi biến đổi trong tự nhiên đều cần năng lượng', 'characterises ability to exert force; every change in nature needs energy') },
      { vi: 'nhiên liệu', en: 'fuel', note: q('vật liệu giải phóng năng lượng, tạo ra nhiệt và ánh sáng khi bị đốt cháy (than, gỗ, xăng, dầu)', 'material releasing energy as heat and light when burned (coal, wood, petrol)') },
      { vi: 'động năng và thế năng', en: 'kinetic and potential energy', note: q('động năng do vật chuyển động; thế năng hấp dẫn do vật ở trên cao so với mặt đất', 'kinetic energy comes from motion; gravitational potential comes from height above ground') },
      { vi: 'hóa năng, điện năng, quang năng, nhiệt năng, năng lượng âm', en: 'chemical, electrical, light, thermal, sound energy', note: q('các dạng năng lượng phổ biến phân loại theo nguồn phát ra chúng', 'common energy forms classified by their source') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Năng lượng và sự truyền năng lượng', en: 'Energy and energy transfer' }, url: 'https://www.youtube.com/watch?v=VNHUgky4BKE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Một số dạng năng lượng', en: 'Forms of energy' }, url: 'https://www.youtube.com/watch?v=HGPUHVFh1Gg' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Các dạng năng lượng quanh em', en: 'Energy around you' }, url: 'https://www.youtube.com/watch?v=RkeghTEUd78' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Forms of energy kinetic potential chemical kids (tiếng Anh)', 'Forms of energy (English)'), url: search('forms of energy kinetic potential chemical thermal light sound kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('What is energy and how it transfers (tiếng Anh)', 'Energy transfer (English)'), url: search('what is energy force heating transfer for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Ai cũng dễ thấy quả bóng đang lăn hay cánh quạt đang quay có năng lượng. Thế còn một lọ hoa đang đứng yên trên mặt bàn cao hay một viên pin nằm im trong hộp thì sao?',
          'Anyone can tell a rolling ball or spinning fan has energy. What about a vase sitting completely still on a high table or a battery in a box?'),
        figure: { svg: picHook(), alt: q('Bóng lăn có động năng; lọ hoa đứng yên trên bàn vẫn có thế năng hấp dẫn.', 'A rolling ball has kinetic energy; a still vase on a table still stores potential energy.') },
        text: q('Chỉ những vật đang chuyển động mới có năng lượng đúng không?', 'Do ONLY moving objects have energy?'),
        prompt: q('Nhận xét nào đúng về năng lượng của lọ hoa đặt trên bàn cao và viên pin?', 'Which statement is true about the vase on a table and a battery?'),
        options: [
          { text: q('Cả hai đều không có năng lượng vì đang đứng yên', 'Neither has energy because both are at rest') },
          { text: q('Lọ hoa có thế năng hấp dẫn; viên pin dự trữ hóa năng', 'The vase has potential energy; the battery stores chemical energy') },
          { text: q('Năng lượng là chất lỏng màu trắng chứa bên trong vật', 'Energy is a white liquid stored inside objects') }
        ],
        answer: 1,
        reveal: q('Ngay cả khi đứng yên, vật ở trên cao vẫn có thế năng hấp dẫn, còn pin, thức ăn, xăng dầu dự trữ hóa năng! Ta không cầm hay nhìn thấy năng lượng mà nhận biết qua tác dụng của nó.',
          'Even at rest, high objects store gravitational potential energy and batteries, food, and fuels store chemical energy! Energy is not a physical object you can hold—we recognise it by its effects.')
      },

      explore: {
        intro: q('Bấm chọn từng tình huống quen thuộc bên dưới để nhận biết dạng năng lượng chính xuất hiện trong mỗi trường hợp.',
          'Tap each everyday situation below to identify the main form of energy involved.'),
        widget: 'p6-energy-forms/identify-form',
        tasks: [
          { id: 'try-two', auto: true, text: q('Khám phá ít nhất 2 dạng năng lượng khác nhau.', 'Explore at least 2 different forms of energy.') },
          { id: 'try-five', auto: true, text: q('Khám phá ít nhất 5 tình huống để phân biệt rõ các dạng năng lượng.', 'Explore at least 5 situations to tell the energy forms apart.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Năng lượng, sự truyền và các dạng năng lượng', 'Energy, energy transfer, and forms of energy'),
            items: [
              {
                svg: picWindForce(),
                alt: q('Gió nhẹ quay chong chóng, gió mạnh quay tua-bin, lốc xoáy phá hủy công trình.', 'Breeze spins pinwheels, strong wind spins turbines, tornadoes damage buildings.'),
                text: q('Năng lượng đặc trưng cho khả năng tác dụng lực: năng lượng càng nhiều thì lực tác dụng càng mạnh và kéo dài hơn.', 'Energy characterises the ability to exert force: more energy means stronger and longer-lasting forces.')
              },
              {
                svg: picTransfer(),
                alt: q('Năng lượng truyền từ vật này sang vật khác qua tác dụng lực hoặc truyền nhiệt.', 'Energy transfers between objects through forces or through heating.'),
                text: q('Năng lượng truyền từ vật này sang vật khác qua tác dụng lực (gió đẩy cánh quạt) hoặc truyền nhiệt (bếp đun ấm).', 'Energy transfers from one object to another via forces (wind turning blades) or heating (stove warming a kettle).')
              },
              {
                svg: picForms(),
                alt: q('Các dạng năng lượng: động năng, thế năng, hóa năng, điện năng, quang năng, nhiệt năng, năng lượng âm.', 'Energy forms: kinetic, potential, chemical, electrical, light, thermal, and sound.'),
                text: q('Các dạng năng lượng gồm động năng, thế năng, hóa năng, điện năng, quang năng, nhiệt năng và năng lượng âm.', 'Common forms are kinetic, potential, chemical, electrical, light, thermal, and sound energy.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Lưu ý an toàn: khi quan sát các thiết bị dùng điện năng hoặc nhiệt năng ở nhà, tuyệt đối không chạm tay vào ổ cắm điện lưới hay ngọn lửa bếp; chỉ thử nghiệm với pin 1,5 V cùng người lớn.',
              'Safety: when observing electrical or thermal devices at home, never touch wall outlets or open flames; use only 1.5 V batteries with an adult.')
          },
          {
            type: 'check',
            question: {
              id: 'p6ef-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Vật liệu giải phóng năng lượng, tạo ra nhiệt và ánh sáng khi bị đốt cháy (như xăng, dầu, than, gỗ) được gọi là gì?',
                'What are materials such as petrol, oil, coal, and wood called when they release heat and light upon burning?'),
              options: [
                { text: q('Nhiên liệu', 'Fuels'), correct: true, feedback: q('Chính xác! Nhiên liệu là vật liệu giải phóng năng lượng, tạo ra nhiệt và ánh sáng khi bị đốt cháy.', 'Correct! Fuels release energy as heat and light when burned.') },
                { text: q('Động năng chuyển động nhanh trên mặt đường', 'Kinetic energy moving fast along a road'), feedback: q('Động năng là dạng năng lượng của vật chuyển động; vật liệu đốt cháy tỏa nhiệt và ánh sáng gọi là nhiên liệu.', 'Kinetic energy is energy of motion; combustible energy sources are fuels.') },
                { text: q('Năng lượng âm phát ra từ màng loa hoặc mặt trống', 'Sound energy emitted by a speaker or drumhead'), feedback: q('Năng lượng âm đến từ nguồn âm rung động, không phải chất đốt.', 'Sound energy comes from vibrating sources, not fuels.') }
              ],
              explain: q('Nhiên liệu là vật liệu giải phóng năng lượng, tạo ra nhiệt và ánh sáng khi bị đốt cháy.', 'Fuels are materials that release energy, heat, and light when burned.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'p6ef-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Đặt ấm nước lạnh lên bếp đang cháy nóng làm nước trong ấm nóng dần lên. Năng lượng đã truyền từ bếp sang ấm nước bằng cách nào?',
                'Placing a cold kettle on a lit stove warms the water. How is energy transferred from the stove to the kettle?'),
              options: [
                { text: q('Qua truyền nhiệt', 'Through heating (heat transfer)'), correct: true, feedback: q('Chuẩn xác! Năng lượng từ bếp truyền sang ấm nước qua truyền nhiệt làm nhiệt độ nước tăng lên.', 'Spot on! Energy moves from the hot stove to the kettle by heat transfer.') },
                { text: q('Qua lực hấp dẫn kéo chiếc ấm bay lơ lửng lên trần nhà', 'Through gravity lifting the kettle toward the ceiling'), feedback: q('Lực hấp dẫn giữ ấm trên bếp, còn năng lượng làm nước nóng lên truyền qua truyền nhiệt.', 'Gravity holds the kettle down; heating transfers energy to warm the water.') },
                { text: q('Qua năng lượng âm làm ấm nước tự sôi mà không cần nóng lên', 'Through sound energy boiling water without warming it'), feedback: q('Nước nóng lên nhờ năng lượng truyền từ bếp qua truyền nhiệt.', 'Water heats up via heat transfer from the stove.') }
              ],
              explain: q('Năng lượng truyền từ bếp sang ấm nước thông qua truyền nhiệt.', 'Energy transfers from the stove to the kettle via heating.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ đặc trưng năng lượng, cách truyền và các dạng năng lượng.', 'Overview map of energy, transfer, and forms of energy.') },
        keyPoints: [
          { svg: picWindForce(), alt: q('Năng lượng và lực.', 'Energy and force.'), text: q('Năng lượng đặc trưng cho khả năng tác dụng lực (đơn vị J).', 'Energy measures ability to exert force (unit J).') },
          { svg: picTransfer(), alt: q('Truyền năng lượng.', 'Energy transfer.'), text: q('Năng lượng truyền qua tác dụng lực hoặc truyền nhiệt.', 'Energy transfers via forces or heating.') },
          { svg: picForms(), alt: q('Các dạng năng lượng.', 'Energy forms.'), text: q('Gồm động, thế, hóa, điện, quang, nhiệt và năng lượng âm.', 'Includes kinetic, potential, chemical, electrical, light, thermal, sound.') }
        ],
        links: [
          { lesson: 'p6-spring', note: q('Liên hệ Bài 42 (Biến dạng lò xo): lò xo bị nén hay kéo dãn cũng dự trữ thế năng đàn hồi và có khả năng tác dụng lực.', 'Connect to Lesson 42 (Springs): stretched or compressed springs store elastic potential energy and can exert force.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p6ef-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectSpring(), alt: q('Lò xo bị nén dự trữ thế năng đàn hồi; khi thả ra sẽ đẩy vật chuyển động.', 'A compressed spring stores elastic energy and pushes an object when released.') },
            prompt: q('Liên hệ Bài 42 (Biến dạng lò xo): khi nén một lò xo rồi giữ yên, lò xo có dự trữ năng lượng không và khi thả tay nó tác dụng lực thế nào?',
              'Connecting to Lesson 42 (Springs): does a compressed spring store energy, and what happens when you release it?'),
            options: [
              { text: q('Có thế năng đàn hồi; khi thả ra lò xo đẩy vật chuyển động', 'Stores elastic potential energy; releasing it pushes the object'), correct: true, feedback: q('Đúng rồi! Lò xo bị biến dạng dự trữ thế năng đàn hồi và thể hiện năng lượng qua khả năng đẩy vật.', 'Right! A deformed spring stores elastic energy and exerts a force when released.') },
              { text: q('Không có năng lượng vì lò xo đang đứng yên trong tay người giữ', 'Stores zero energy because the spring is currently standing still'), feedback: q('Vật đứng yên vẫn có thể dự trữ thế năng (hấp dẫn hoặc đàn hồi).', 'Objects at rest can still store potential energy (gravitational or elastic).') },
              { text: q('Chỉ có năng lượng âm vang lên liên tục ngay cả khi chưa thả tay', 'Has only continuous sound energy even before it is released'), feedback: q('Lò xo bị nén dự trữ thế năng đàn hồi, không phải năng lượng âm.', 'A compressed spring stores elastic potential energy, not sound energy.') },
              { text: q('Dự trữ quang năng phát sáng rực rỡ như bóng đèn khi bị nén lại', 'Stores light energy glowing brightly like a lamp when squeezed'), feedback: q('Lò xo nén dự trữ thế năng đàn hồi, không phát sáng.', 'Compressed springs store elastic potential energy, not light.') }
            ],
            explain: q('Lò xo bị nén dự trữ thế năng đàn hồi và có khả năng tác dụng lực đẩy vật khi thả ra.', 'A compressed spring stores elastic potential energy and pushes objects upon release.')
          },
          {
            id: 'p6ef-p2',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Nước chứa trong hồ thủy điện ở trên cao so với nhà máy phía dưới dự trữ dạng năng lượng chính nào?',
              'What main form of energy is stored in water held high up in a hydroelectric reservoir?'),
            options: [
              { text: q('Thế năng hấp dẫn', 'Gravitational potential energy'), correct: true, feedback: q('Tuyệt vời! Mọi vật ở cao hơn mặt đất (như nước trong hồ thủy điện, cánh diều) đều dự trữ thế năng hấp dẫn.', 'Great! Objects above ground (like reservoir water or a kite) store gravitational potential energy.') },
              { text: q('Năng lượng ánh sáng chiếu ra từ mặt hồ vào ban đêm tối', 'Light energy shining out from the reservoir at night'), feedback: q('Nước ở trên cao dự trữ thế năng hấp dẫn, không tự phát sáng.', 'Elevated water stores gravitational potential energy, not light.') },
              { text: q('Năng lượng âm phát ra do nước đứng yên hoàn toàn trên núi', 'Sound energy created by completely still water on a mountain'), feedback: q('Nước ở trên cao dự trữ thế năng hấp dẫn nhờ độ cao so với mặt đất.', 'Height above ground gives the water gravitational potential energy.') },
              { text: q('Điện năng có sẵn trực tiếp trong từng giọt nước hồ trước khi chảy', 'Electrical energy already inside every drop before it flows'), feedback: q('Nước trên cao dự trữ thế năng hấp dẫn; chỉ khi chảy qua tua-bin máy phát mới tạo ra điện năng.', 'Reservoir water stores gravitational potential energy before turbines generate electricity.') }
            ],
            explain: q('Nước ở trên cao so với mặt đất dự trữ thế năng hấp dẫn.', 'Water held at height above ground stores gravitational potential energy.')
          },
          {
            id: 'p6ef-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Hùng nói: "Năng lượng là một vật chất nhỏ bé ta có thể cầm nắm trong tay, và vật nào đứng yên thì chắc chắn không có năng lượng." Hùng sai ở đâu?',
              'Hung says: "Energy is a tiny material object you can hold in your hand, and any still object definitely has zero energy." What is Hung’s mistake?'),
            options: [
              { text: q('Năng lượng không phải vật chất cầm được, và vật đứng yên vẫn có thể có thế năng hay hóa năng', 'Energy is not a holdable material, and still objects can store potential or chemical energy'), correct: true, feedback: q('Rất tốt! Ta không nhìn hay cầm được năng lượng mà cảm nhận qua tác dụng của nó; vật đứng yên trên cao hay thức ăn, pin vẫn có năng lượng.', 'Well done! We recognise energy by its effects, and still objects like a high vase or battery still store energy.') },
              { text: q('Năng lượng thực ra là một chất khí màu xanh luôn bay lơ lửng trong phòng', 'Energy is actually a blue gas floating around every room'), feedback: q('Năng lượng không phải chất khí hay vật chất có màu sắc.', 'Energy is not a coloured gas or physical substance.') },
              { text: q('Hùng chỉ sai ở vế đầu, còn mọi vật đứng yên thì đúng là hoàn toàn không có năng lượng', 'Hung is only wrong on the first part; still objects truly have zero energy'), feedback: q('Vật đứng yên ở trên cao có thế năng hấp dẫn, còn pin hay que diêm đứng yên vẫn dự trữ hóa năng.', 'Still objects can store gravitational potential energy or chemical energy.') },
              { text: q('Hùng nói đúng cả hai vế vì chỉ khi bóng lăn ta mới đo được đơn vị jun', 'Hung is right on both points because joules only apply to rolling balls'), feedback: q('Mọi dạng năng lượng đều đo bằng jun (J), kể cả thế năng và hóa năng dự trữ.', 'All energy forms—including stored potential and chemical energy—are measured in joules (J).') }
            ],
            explain: q('Năng lượng không phải vật chất cầm nắm được; vật đứng yên vẫn có thể dự trữ thế năng hoặc hóa năng.', 'Energy is not a tangible substance, and objects at rest can still store potential or chemical energy.')
          },
          {
            id: 'p6ef-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Trong thí nghiệm dùng ống hút thổi xe đồ chơi (SGK Hình 46.2), nếu em thổi mạnh hơn và kéo dài hơn so với lần đầu thì xe đồ chơi sẽ thay đổi chuyển động thế nào?',
              'In the straw-blown toy car experiment (Textbook Fig. 46.2), if you blow harder and longer than before, how does the toy car move?'),
            options: [
              { text: q('Xe chạy nhanh hơn và đi được quãng đường xa hơn', 'The car moves faster and travels farther'), correct: true, feedback: q('Hoàn toàn đúng! Truyền nhiều năng lượng hơn giúp lực đẩy mạnh hơn và tác dụng lâu hơn, làm xe chạy nhanh và xa hơn.', 'Exactly! Transferring more energy creates a stronger, longer push so the car goes faster and farther.') },
              { text: q('Xe đứng yên tại chỗ vì gió thổi mạnh làm biến mất hết động năng', 'The car stays still because strong air erases all kinetic energy'), feedback: q('Luồng gió mạnh truyền nhiều năng lượng hơn nên xe chạy nhanh và xa hơn.', 'Stronger airflow transfers more energy, making the car go faster and farther.') },
              { text: q('Xe lập tức chạy lùi về phía ống hút ngược với chiều luồng gió', 'The car instantly rolls backward toward the straw against the air'), feedback: q('Lực đẩy từ luồng gió đẩy xe chạy theo chiều thổi, nhanh và xa hơn.', 'The air push drives the car forward faster and farther.') },
              { text: q('Quãng đường xe đi được giữ nguyên y hệt như khi thổi thật nhẹ', 'The travel distance stays identical to blowing very gently'), feedback: q('Năng lượng truyền cho xe lớn hơn nên xe đi được quãng đường xa hơn.', 'More transferred energy produces a longer travel distance.') }
            ],
            explain: q('Năng lượng truyền cho xe càng nhiều thì lực đẩy càng mạnh và tác dụng lâu hơn, xe đi nhanh và xa hơn.', 'More energy transferred gives a stronger, longer force, moving the car faster and farther.')
          },
          {
            id: 'p6ef-p5',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picUnits(), alt: q('1 kJ = 1 000 J và 1 cal = 4,2 J.', '1 kJ = 1 000 J and 1 cal = 4.2 J.') },
            prompt: q('Biết 1 kJ = 1 000 J. Một khẩu phần bánh cung cấp năng lượng 3,5 kJ thì tương đương bao nhiêu jun (J)?',
              'Given 1 kJ = 1 000 J, how many joules (J) equal 3.5 kJ of energy from a snack?'),
            options: [
              { text: q('3 500 J', '3 500 J'), correct: true, feedback: q('Quá chuẩn! 3,5 × 1 000 = 3 500 J.', 'Spot on! 3.5 × 1 000 = 3 500 J.') },
              { text: q('350 J', '350 J'), feedback: q('Bạn mới nhân với 100 thôi; 1 kJ = 1 000 J nên 3,5 kJ = 3 500 J.', 'You only multiplied by 100; 1 kJ = 1 000 J gives 3 500 J.') },
              { text: q('35 J', '35 J'), feedback: q('1 kJ bằng 1 000 J (không phải 10 J), nên 3,5 kJ = 3 500 J.', '1 kJ equals 1 000 J, not 10 J, so 3.5 kJ = 3 500 J.') },
              { text: q('0,0035 J', '0.0035 J'), feedback: q('Đổi từ kJ sang J phải nhân với 1 000, không chia cho 1 000.', 'To convert kJ to J, multiply by 1 000 rather than dividing.') }
            ],
            explain: q('Vì 1 kJ = 1 000 J nên 3,5 kJ = 3,5 × 1 000 = 3 500 J.', 'Since 1 kJ = 1 000 J, 3.5 kJ = 3 500 J.')
          },
          {
            id: 'p6ef-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Để nhận biết màng loa ti vi đang phát ra năng lượng âm (SGK tr. 165), dấu hiệu thực tế nào dễ quan sát nhất?',
              'How can you observe that a TV speaker is emitting sound energy (Textbook p. 165)?'),
            options: [
              { text: q('Đặt nhẹ bàn tay gần màng loa thấy rung hoặc mặt nước trong cốc cạnh loa rung nhẹ', 'Feeling slight vibration near the speaker or seeing ripples in a nearby water cup'), correct: true, feedback: q('Chính xác! Năng lượng âm lan truyền từ nguồn âm đang rung động, làm rung nhẹ mặt nước gần loa.', 'Correct! Sound energy comes from vibrating sources and ripples a nearby water surface.') },
              { text: q('Thấy màng loa tự phát sáng rực màu vàng chói như bóng đèn pin', 'Seeing the speaker glow bright yellow like a flashlight'), feedback: q('Phát sáng là biểu hiện của quang năng, còn năng lượng âm gắn với sự rung động.', 'Glowing is light energy; sound energy is linked to vibration.') },
              { text: q('Thấy cốc nước cạnh loa lập tức đông cứng lại thành cục nước đá', 'Seeing the nearby cup of water instantly freeze into solid ice'), feedback: q('Năng lượng âm làm mặt nước rung nhẹ chứ không làm đông đá.', 'Sound energy causes gentle ripples, not freezing.') },
              { text: q('Thấy chiếc ti vi tự nâng cao lên khỏi mặt bàn thêm một mét', 'Seeing the TV lift itself one metre above the table'), feedback: q('Năng lượng âm thể hiện qua sự rung động của màng loa và không khí xung quanh.', 'Sound energy shows up as vibration of the speaker cone and air.') }
            ],
            explain: q('Nhận biết năng lượng âm qua sự rung nhẹ của màng loa hoặc mặt nước trong cốc đặt gần loa.', 'Sound energy is recognised by gentle vibrations of the speaker or a nearby water surface.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng cách nhận biết các dạng năng lượng và sự truyền năng lượng vào sinh hoạt hằng ngày.',
          'Apply energy forms and energy transfer to everyday life.'),
        figure: { svg: picForms(), alt: q('Các dạng năng lượng thường gặp trong đời sống.', 'Common forms of energy in daily life.') },
        mission: q('Nhìn quanh góc học tập của con và ghi tên 3 đồ vật đang dùng năng lượng kèm dạng năng lượng chính (điện, quang, âm hoặc hóa năng).',
          'Look around your study area and list 3 items using energy along with their main form (electrical, light, sound, or chemical).'),
        questions: [
          {
            id: 'p6ef-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picForms(), alt: q('Nhận biết các dạng năng lượng ở thiết bị quen thuộc.', 'Identifying energy forms in everyday devices.') },
            prompt: q('Khi em bật máy vi tính để học bài trực tuyến, ta nhận biết điện năng cung cấp cho máy qua những biểu hiện dạng năng lượng nào?',
              'When you turn on a computer to study online, which energy outputs show that electrical energy is powering it?'),
            options: [
              { text: q('Ánh sáng màn hình, âm thanh loa và nhiệt tỏa ra từ máy', 'Screen light, speaker sound, and heat from the computer'), correct: true, feedback: q('Rất tinh ý! Đúng như SGK nêu, ta nhận biết điện năng vào máy tính qua ánh sáng, âm thanh và nhiệt phát ra.', 'Smart! As noted in the textbook, screen light, sound, and warmth reveal electrical energy at work.') },
              { text: q('Chỉ có thế năng hấp dẫn vì máy tính đang nằm yên trên bàn', 'Only gravitational potential energy because it sits on a desk'), feedback: q('Khi bật máy, điện năng thể hiện rõ qua ánh sáng màn hình, âm thanh loa và nhiệt tỏa ra.', 'When switched on, electrical energy appears as light, sound, and heat.') },
              { text: q('Chỉ có hóa năng giống như khi đốt cháy than đá hay que diêm', 'Only chemical energy like burning coal or lighting a match'), feedback: q('Máy tính chạy bằng điện năng, biểu hiện ra ánh sáng, âm thanh và nhiệt.', 'Computers run on electrical energy, producing light, sound, and heat.') },
              { text: q('Không có biểu hiện nào vì năng lượng điện hoàn toàn vô hình', 'No observable effects because electricity is invisible'), feedback: q('Dù không thấy điện năng trực tiếp, ta nhận biết dễ dàng qua ánh sáng, âm thanh và nhiệt.', 'Even though electricity is invisible, we see its light, hear its sound, and feel its heat.') }
            ],
            explain: q('Nhận biết điện năng cung cấp cho máy tính qua ánh sáng, âm thanh và nhiệt phát ra.', 'Electrical energy in a computer shows up as light, sound, and heat.')
          },
          {
            id: 'p6ef-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Cơ thể học sinh cần năng lượng mỗi ngày để đi bộ, chạy nhảy và học tập. Nguồn dự trữ dạng năng lượng nào cung cấp trực tiếp cho các hoạt động này?',
              'Students need energy every day to walk, run, and study. Which stored form of energy directly supplies these activities?'),
            options: [
              { text: q('Hóa năng dự trữ trong thức ăn', 'Chemical energy stored in food'), correct: true, feedback: q('Chuẩn luôn! Hóa năng trong thức ăn giúp cơ thể ấm lên và thực hiện các hoạt động đi bộ, chạy nhảy, học tập.', 'Right on! Chemical energy in food warms the body and powers walking, running, and studying.') },
              { text: q('Điện năng lấy trực tiếp bằng cách cắm dây vào ổ điện tường', 'Electrical energy taken directly from a wall outlet'), feedback: q('Cơ thể người lấy hóa năng từ thức ăn, tuyệt đối không chạm vào ổ điện!', 'The human body gets chemical energy from food—never touch wall outlets!') },
              { text: q('Thế năng đàn hồi dự trữ trong đôi giày vải khi đứng yên', 'Elastic energy stored inside cloth shoes while standing'), feedback: q('Nguồn năng lượng nuôi cơ thể hoạt động là hóa năng trong thức ăn.', 'Food’s chemical energy powers human activity.') },
              { text: q('Năng lượng âm phát ra từ tiếng chuông báo thức buổi sáng', 'Sound energy from the morning alarm clock'), feedback: q('Tiếng chuông chỉ đánh thức ta; năng lượng vận động cơ thể đến từ hóa năng của thức ăn.', 'An alarm wakes you up, while chemical energy in food powers your body.') }
            ],
            explain: q('Thức ăn dự trữ hóa năng, cung cấp năng lượng cho cơ thể ấm lên và vận động hằng ngày.', 'Food stores chemical energy that warms and powers the human body.')
          },
          {
            id: 'p6ef-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Nêu 3 dạng năng lượng khác nhau em gặp trong một buổi sáng ở nhà (ví dụ khi ăn sáng, bật đèn, nghe nhạc hoặc đạp xe) và chỉ rõ mỗi dạng xuất hiện ở đâu.',
              'Name 3 different forms of energy you encounter on a morning at home (eating breakfast, turning on a lamp, listening to music, or cycling) and where each appears.'),
            points: [
              q('Nêu đúng dạng năng lượng 1 kèm ví dụ khớp (vd: hóa năng trong thức ăn)', 'Correct form 1 with matching example (e.g. chemical energy in food)'),
              q('Nêu đúng dạng năng lượng 2 kèm ví dụ khớp (vd: quang năng ở đèn/Mặt Trời)', 'Correct form 2 with matching example (e.g. light energy from lamp/Sun)'),
              q('Nêu đúng dạng năng lượng 3 kèm ví dụ khớp (vd: động năng khi đạp xe/quạt quay)', 'Correct form 3 with matching example (e.g. kinetic energy when cycling/fan)')
            ],
            model: q('Buổi sáng em gặp: 1) Hóa năng dự trữ trong bữa ăn sáng giúp cơ thể khỏe mạnh; 2) Quang năng phát ra từ bóng đèn bàn và ánh nắng Mặt Trời giúp em nhìn rõ; 3) Động năng khi em đạp xe đến trường (hoặc năng lượng âm từ tiếng loa).',
              'In the morning I see: 1) Chemical energy stored in breakfast food; 2) Light energy from my desk lamp and sunlight; 3) Kinetic energy while cycling to school (or sound energy from a speaker).'),
            explain: q('Nhận biết đúng các dạng năng lượng (hóa năng, quang năng, động năng, nhiệt năng, điện năng, năng lượng âm) gắn với ví dụ cụ thể.', 'Identify energy forms accurately with matching daily examples.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-ef-def', front: q('Năng lượng đặc trưng cho điều gì và đo bằng đơn vị nào?', 'What does energy characterise and what is its unit?'), back: q('Đặc trưng cho khả năng tác dụng lực; đơn vị là jun (J), với 1 kJ = 1 000 J và 1 cal = 4,2 J.', 'Characterises the ability to exert force; unit is the joule (J), with 1 kJ = 1 000 J and 1 cal = 4.2 J.'), figure: { svg: picUnits(), alt: q('Đơn vị jun.', 'Joule unit.') } },
          { id: 'r-ef-tr', front: q('Năng lượng có thể truyền từ vật này sang vật khác bằng hai cách chính nào?', 'What are two main ways energy transfers from one object to another?'), back: q('Qua tác dụng lực (gió làm quay cánh quạt) và qua truyền nhiệt (bếp đun nóng ấm nước).', 'Via forces (wind turning fan blades) and via heating (stove warming a kettle).'), figure: { svg: picTransfer(), alt: q('Truyền năng lượng.', 'Energy transfer.') } },
          { id: 'r-ef-fuel', front: q('Nhiên liệu là gì? Kể 3 ví dụ.', 'What is a fuel? Give 3 examples.'), back: q('Vật liệu giải phóng năng lượng, tạo ra nhiệt và ánh sáng khi bị đốt cháy (xăng, dầu, than, gỗ).', 'A material that releases energy as heat and light when burned (petrol, oil, coal, wood).'), figure: { svg: picForms(), alt: q('Nhiên liệu và năng lượng.', 'Fuels and energy.') } },
          { id: 'r-ef-kp', front: q('Phân biệt động năng và thế năng hấp dẫn.', 'Distinguish kinetic energy from gravitational potential energy.'), back: q('Động năng do vật chuyển động (bóng lăn, quạt quay); thế năng hấp dẫn do vật ở trên cao (lọ hoa trên bàn, nước hồ thủy điện).', 'Kinetic is due to motion (rolling ball); gravitational potential is due to height above ground (vase on table, dam water).'), figure: { svg: picHook(), alt: q('Động năng và thế năng.', 'Kinetic and potential energy.') } },
          { id: 'r-ef-all', front: q('Kể tên 7 dạng năng lượng thường gặp trong SGK KHTN 6.', 'Name 7 common forms of energy in the textbook.'), back: q('Động năng, thế năng hấp dẫn, hóa năng, điện năng, quang năng (ánh sáng), nhiệt năng và năng lượng âm.', 'Kinetic, gravitational potential, chemical, electrical, light, thermal, and sound energy.'), figure: { svg: picMap(), alt: q('7 dạng năng lượng.', '7 forms of energy.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
