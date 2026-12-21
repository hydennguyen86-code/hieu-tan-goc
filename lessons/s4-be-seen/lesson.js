/* s4-be-seen — Đi bộ lúc trời tối: làm sao để xe thấy con? (Khoa học 4 · CT GDPT 2018 · Năng lượng: Ánh sáng).
 * Original text and SVG drawings for Hiểu Tận Gốc.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  function barWidth(dist) { return Math.round((dist / 140) * 280); }

  var INK = '#1e293b', MUTED = '#475569', BLUE = '#0369a1', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lbl(fill, size) { return { size: size || 22, weight: 700, fill: fill || INK }; }

  /* ---------- SVG helpers (viewBox 400 wide, font >= 21, every text fits boxW - 16) ---------- */
  var figHook = (function () {
    var s = '<rect width="400" height="236" rx="16" fill="#0f172a"/>';
    s += '<rect x="0" y="138" width="400" height="44" fill="#334155"/>';
    // car on left with bright headlights
    s += '<rect x="22" y="120" width="76" height="30" rx="8" fill="#3b82f6"/>';
    s += '<path d="M36,120 L48,102 L80,102 L90,120 Z" fill="#60a5fa"/>';
    s += '<circle cx="98" cy="134" r="6" fill="#fef08a"/>';
    s += '<polygon points="102,128 286,92 286,162 102,140" fill="#fef08a" fill-opacity="0.22"/>';
    // child on right in dark coat
    s += '<circle cx="322" cy="94" r="11" fill="#fde68a"/>';
    s += '<rect x="310" y="106" width="24" height="32" rx="6" fill="#1e293b" stroke="#475569" stroke-width="2"/>';
    s += T(100, 46, 'Đèn xe rất sáng', 'Bright headlights', lbl('#fef08a', 21));
    s += T(304, 46, 'Con áo tối?', 'Dark coat?', lbl('#e2e8f0', 21));
    s += T(200, 214, 'Tài xế có thấy con rõ không?', 'Does the driver see you?', lbl('#ffffff', 21));
    return '<svg viewBox="0 0 400 236" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  })();

  var picEye = card(
    '<circle cx="72" cy="86" r="24" fill="#fef08a" stroke="#eab308" stroke-width="4"/>' +
    arrow(108, 86, 178, 86, AMBER) +
    '<rect x="188" y="62" width="46" height="48" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>' +
    arrow(244, 86, 304, 86, BLUE) +
    '<path d="M312,86 Q342,60 372,86 Q342,112 312,86 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>' +
    '<circle cx="342" cy="86" r="9" fill="' + INK + '"/>' +
    T(72, 150, 'Đèn', 'Lamp', lbl(AMBER, 22)) +
    T(211, 150, 'Vật', 'Object', lbl(INK, 22)) +
    T(342, 150, 'Mắt', 'Eye', lbl(BLUE, 22)), 184);

  var picSource = card(
    '<rect x="14" y="16" width="176" height="156" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>' +
    '<circle cx="102" cy="70" r="22" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>' +
    T(102, 128, 'Vật phát sáng', 'Light source', lbl(AMBER, 21)) +
    T(102, 158, 'Đèn xe, pin', 'Car, torch', lbl(MUTED, 21)) +
    '<rect x="210" y="16" width="176" height="156" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    '<rect x="272" y="50" width="52" height="40" rx="8" fill="#94a3b8" stroke="#334155" stroke-width="3"/>' +
    '<rect x="276" y="66" width="44" height="8" fill="#fef08a"/>' +
    T(298, 128, 'Chờ đèn chiếu', 'Lit object', lbl(INK, 21)) +
    T(298, 158, 'Áo, dải sáng', 'Coat, strip', lbl(MUTED, 21)), 190);

  var picBounce = card(
    '<rect x="14" y="16" width="372" height="168" rx="12" fill="#0f172a"/>' +
    '<circle cx="56" cy="88" r="18" fill="#fef08a"/>' +
    '<rect x="336" y="54" width="24" height="72" rx="6" fill="#facc15" stroke="#ffffff" stroke-width="3"/>' +
    arrow(80, 74, 326, 74, '#fef08a') +
    arrow(326, 102, 80, 102, '#4ade80') +
    T(200, 48, 'Đèn chiếu tới', 'Beam in', lbl('#fef08a', 21)) +
    T(200, 150, 'Hắt ngược về đèn xe', 'Bounces back to car', lbl('#4ade80', 21)), 200);

  var picDistBars = (function () {
    var w1 = barWidth(25), w2 = barWidth(60), w3 = barWidth(125);
    var s = '<rect x="14" y="14" width="372" height="226" rx="12" fill="#0f172a"/>';
    s += T(200, 44, 'Đèn gần thấy từ khoảng', 'Low beams spot at ~', lbl('#ffffff', 21));
    // dark 25 m
    s += T(94, 86, 'Áo tối: 25 m', 'Dark: 25 m', lbl('#f87171', 21));
    s += '<rect class="bar-dark" x="26" y="96" width="' + w1 + '" height="16" rx="6" fill="#dc2626"/>';
    // light 60 m
    s += T(106, 142, 'Áo sáng: 60 m', 'Light: 60 m', lbl('#fbbf24', 21));
    s += '<rect class="bar-light" x="26" y="152" width="' + w2 + '" height="16" rx="6" fill="#d97706"/>';
    // reflector 125 m
    s += T(126, 198, 'Phản quang: 125 m', 'Reflector: 125 m', lbl('#4ade80', 21));
    s += '<rect class="bar-reflect" x="26" y="208" width="' + w3 + '" height="16" rx="6" fill="#16a34a"/>';
    return card(s, 254);
  })();

  var picJoints = card(
    '<rect x="14" y="14" width="372" height="196" rx="12" fill="#0f172a"/>' +
    '<circle cx="116" cy="54" r="14" fill="#fde68a"/>' +
    '<rect x="98" y="72" width="36" height="52" rx="8" fill="#334155" stroke="#94a3b8" stroke-width="2"/>' +
    '<line x1="96" y1="80" x2="72" y2="114" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>' +
    '<line x1="136" y1="80" x2="160" y2="114" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>' +
    '<line x1="106" y1="124" x2="96" y2="168" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>' +
    '<line x1="126" y1="124" x2="136" y2="168" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>' +
    // glowing strips on wrists and ankles
    '<circle class="joint-strip" cx="76" cy="108" r="7" fill="#fef08a"/>' +
    '<circle class="joint-strip" cx="156" cy="108" r="7" fill="#fef08a"/>' +
    '<circle class="joint-strip" cx="98" cy="158" r="7" fill="#fef08a"/>' +
    '<circle class="joint-strip" cx="134" cy="158" r="7" fill="#fef08a"/>' +
    T(282, 82, 'Chỗ cử động', 'Moving spots', lbl('#fef08a', 21)) +
    T(282, 128, 'Nhiều hướng', 'All directions', lbl('#4ade80', 21)), 224);

  var picWait = card(
    '<rect x="14" y="14" width="176" height="176" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<circle cx="102" cy="52" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>' +
    '<rect x="52" y="100" width="100" height="14" rx="4" fill="#cbd5e1"/>' +
    T(102, 146, 'Chỗ sáng rõ', 'Bright spot', lbl(GREEN, 21)) +
    T(102, 174, 'Dễ quan sát', 'Easy to see', lbl(INK, 21)) +
    '<rect x="210" y="14" width="176" height="176" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>' +
    '<rect x="242" y="48" width="90" height="44" rx="8" fill="#64748b"/>' +
    '<line x1="274" y1="54" x2="318" y2="96" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>' +
    '<line x1="318" y1="54" x2="274" y2="96" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>' +
    T(298, 146, 'Chỗ tối khuất', 'Dark, hidden', lbl(RED, 21)) +
    T(298, 174, 'Xe khó thấy', 'Hard to spot', lbl(MUTED, 21)), 204);

  var picConnect = (function () {
    var s = '<rect x="14" y="14" width="372" height="144" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>';
    s += T(200, 48, 'Bài Đường đến trường', 'School route lesson', lbl('#1d4ed8', 21));
    s += T(200, 96, 'Chọn đường đi an toàn', 'Choosing a safe route', lbl(INK, 21));
    s += T(200, 134, 'Cần chú ý ánh sáng', 'Notice the lighting', lbl(MUTED, 21));
    s += arrow(200, 164, 200, 198, MUTED);
    s += '<rect x="14" y="206" width="372" height="144" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(200, 240, 'Bài Đi bộ lúc trời tối', 'Walking after dark', lbl(GREEN, 21));
    s += T(200, 288, 'Đèn hậu và phản quang', 'Tail light vs reflector', lbl(INK, 21));
    s += T(200, 326, 'Hai cách giúp xe thấy?', 'How do drivers spot you?', lbl(MUTED, 21));
    return card(s, 366);
  })();

  /* Summary figure: 3 horizontal bands (distinct from hot-car & life-stages) */
  var figSummary = (function () {
    var w1 = barWidth(25), w2 = barWidth(60), w3 = barWidth(125);
    var s = '<svg viewBox="0 0 400 470" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="470" rx="16" fill="#f8fafc"/>';
    // Band 1: Light source vs Lit object
    s += '<rect x="12" y="12" width="376" height="114" rx="12" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>';
    s += T(200, 44, '1. Phát sáng ≠ Được chiếu sáng', '1. Source ≠ Lit object', lbl(BLUE, 21));
    s += T(200, 82, 'Đèn xe tự phát sáng', 'Headlights make light', lbl(INK, 21));
    s += T(200, 112, 'Áo, phản quang cần đèn chiếu', 'Clothes need light on them', lbl(MUTED, 21));
    // Band 2: Proportional bars
    s += '<rect x="12" y="138" width="376" height="184" rx="12" fill="#0f172a"/>';
    s += T(200, 168, 'NTF Thuỵ Điển 2016 (đèn gần)', 'NTF Sweden 2016 (low beam)', lbl('#fef08a', 21));
    s += T(110, 202, 'Áo tối: 25 m', 'Dark: 25 m', lbl('#f87171', 21));
    s += '<rect x="26" y="210" width="' + w1 + '" height="12" rx="5" fill="#dc2626"/>';
    s += T(120, 246, 'Áo sáng: 60 m', 'Light: 60 m', lbl('#fbbf24', 21));
    s += '<rect x="26" y="254" width="' + w2 + '" height="12" rx="5" fill="#d97706"/>';
    s += T(140, 290, 'Phản quang: 125 m', 'Reflector: 125 m', lbl('#4ade80', 21));
    s += '<rect x="26" y="298" width="' + w3 + '" height="12" rx="5" fill="#16a34a"/>';
    // Band 3: 3 rules
    s += '<rect x="12" y="334" width="376" height="124" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(200, 366, '3. Giữ an toàn buổi tối', '3. Stay safe after dark', lbl(GREEN, 21));
    s += T(200, 404, 'Gắn phản quang nhiều hướng', 'Wear strips for all angles', lbl(INK, 21));
    s += T(200, 438, 'Chọn chỗ chờ sáng, thoáng', 'Pick bright, open spots', lbl(MUTED, 21));
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's4-be-seen',
    version: 1,
    minutes: 20,
    summary: q('Con thấy rõ đèn xe lúc tối, liệu tài xế có thấy con không? Cùng tìm cách để xe nhận ra con từ xa.',
      'You see car headlights clearly at night—can the driver see you? Find out how to be seen from far away.'),

    terms: [
      { vi: 'vật phát sáng', en: 'light source', note: q('vật tự phát ra ánh sáng, như đèn xe, đèn pin', 'makes its own light, like headlights or a torch') },
      { vi: 'vật được chiếu sáng', en: 'lit object', note: q('vật không tự sáng, chỉ thấy khi có đèn chiếu vào', 'makes no light; seen only when light shines on it') },
      { vi: 'dải phản quang', en: 'reflective strip', note: q('dải đặc biệt hắt ánh sáng ngược về phía cái đèn', 'a strip that bounces light straight back to the lamp') },
      { vi: 'đèn chiếu gần (đèn cốt)', en: 'low-beam headlights', note: q('đèn xe bật khi đi phố hoặc gặp người đi bộ', 'car headlights used in town or near pedestrians') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-21',
        title: q('Khoa học 4: Ánh sáng, vật phát sáng và vật được chiếu sáng (OLM)', 'Grade 4 Science: Light, light sources and lit objects (OLM, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=2lQjDux517M' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('An toàn đi bộ ban đêm với dải phản quang (tiếng Anh)', 'Pedestrian reflector safety at night for kids'),
        url: search('pedestrian reflector visibility at night for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Nguồn sáng và sự phản xạ ánh sáng (tiếng Anh)', 'Light sources and reflection for kids'),
        url: search('light sources and reflection science for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Trời chập tối, con mặc áo khoác đen đứng chờ bố bên lề đường. Từ xa, con thấy hai đèn ô tô rất sáng.',
          'At dusk, you wear a black coat waiting by the road. Far away, you see two bright car headlights.'),
        figure: { svg: figHook, alt: q('Ô tô bật đèn sáng bên trái, bạn nhỏ mặc áo tối đứng bên phải lúc trời tối.', 'A car with bright headlights on the left and a child in a dark coat on the right at night.') },
        prompt: q('Con thấy đèn xe rõ như vậy thì tài xế có thấy rõ con không?', 'Since you see the headlights clearly, does the driver see you clearly too?'),
        options: [
          { text: q('Có, con thấy xe rõ thì xe cũng thấy con rõ', 'Yes, if you see the car clearly it sees you') },
          { text: q('Chưa chắc, đèn xe tự sáng còn áo tối rất khó thấy', 'Not yet; headlights glow but dark coats hide') },
          { text: q('Có, vì đèn đường ở xa vẫn đủ làm sáng áo đen', 'Yes, distant streetlamps still light black coats') }
        ],
        answer: 1,
        reveal: q('Đèn xe là **vật phát sáng** nên con thấy từ rất xa. Còn con chỉ là **vật được chiếu sáng**: áo tối màu hắt lại rất ít ánh sáng, nên tài xế chỉ thấy khi xe đã đến gần.',
          'Headlights are a **light source**, so you spot them far away. You are a **lit object**: dark clothes bounce back very little light, so drivers see you only up close.')
      },

      explore: {
        intro: q('Con bấm đổi **đồ mặc** và **chỗ đứng** để xem tài xế bật đèn gần nhận ra bạn nhỏ từ xa bao nhiêu mét.',
          'Tap **clothes** and **spot** to see how far away a driver with low beams spots the child.'),
        widget: 's4-be-seen/night-road',
        tasks: [
          { id: 'try-dark', auto: true, text: q('Chọn áo tối ở chỗ tối. Xem thanh khoảng cách ngắn đến mức nào.', 'Pick dark clothes in a dark spot. See how short the distance bar is.') },
          { id: 'try-reflect', auto: true, text: q('Đổi sang áo có dải phản quang. Thanh khoảng cách dài ra thế nào?', 'Switch to a reflective strip. How much longer does the bar grow?') },
          { id: 'try-lamp', auto: true, text: q('Chọn đứng dưới đèn đường rồi so với chỗ tối.', 'Pick under the streetlamp and compare with the dark spot.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Vì sao trong đêm tối, có món đồ xe thấy từ xa, có món lại rất khó thấy?',
            'Why are some clothes seen far away at night while others are hard to spot?') },
          { type: 'chain', title: q('Vật phát sáng và vật được chiếu sáng', 'Light sources and lit objects'), items: [
            { svg: picEye, alt: q('Ánh sáng đi từ đèn tới vật rồi hắt vào mắt người nhìn.', 'Light goes from a lamp to an object and bounces to the eye.'),
              text: q('Ta thấy vật khi có ánh sáng từ vật đi vào mắt.', 'We see an object when light from it enters our eyes.') },
            { svg: picSource, alt: q('Đèn xe, đèn pin là vật phát sáng; áo, dải phản quang là vật được chiếu sáng.', 'Headlights and torches are light sources; coats and reflectors are lit objects.'),
              text: q('Đèn là **vật phát sáng**; áo và **dải phản quang** chỉ được chiếu sáng.', 'Lamps are **light sources**; coats and **reflective strips** need light.') },
            { svg: picBounce, alt: q('Tia đèn xe chiếu tới dải phản quang rồi hắt ngược thẳng về phía đèn xe.', 'Headlight beams hit a reflective strip and bounce straight back to the car.'),
              text: q('Dải phản quang hắt ánh sáng ngược thẳng về phía cái đèn xe.', 'A reflective strip bounces light straight back to the headlights.') }
          ] },
          { type: 'check', question: { id: 's4sn-c1', type: 'mcq', kind: 'explain',
            prompt: q('Dán dải phản quang lên cặp rồi vào ngõ tối không có đèn. Dải đó có sáng không?',
              'You stick a reflective strip on your bag and enter a pitch-dark alley with no lights. Does it glow?'),
            options: [
              { text: q('Không, vì nó không phải vật phát sáng', 'No, because it is not a light source'), correct: true,
                feedback: q('Đúng rồi! Dải phản quang không tự phát sáng, phải có ánh đèn chiếu vào mới sáng loá.', 'Right! A reflector makes no light; a lamp must shine on it first.') },
              { text: q('Có, vì dải phản quang tự phát sáng trong tối', 'Yes, reflective strips glow on their own'),
                feedback: q('Chưa đúng. Dải phản quang chỉ là vật được chiếu sáng, không tự phát sáng như đèn pin.', 'Not quite. A reflector is a lit object, not a light source like a torch.') },
              { text: q('Có, vì ban ngày nó đã hút sẵn ánh nắng', 'Yes, it stored sunlight during the day'),
                feedback: q('Nhầm với đồ dạ quang rồi. Dải phản quang trên áo, cặp chỉ hắt lại ánh đèn chiếu vào.', 'That is glow-in-the-dark material. Road reflectors bounce headlight beams back.') }
            ],
            explain: q('Dải phản quang là vật được chiếu sáng, cần có đèn chiếu vào mới hắt sáng.', 'A reflective strip is a lit object; it needs a beam shining on it.') } },
          { type: 'chain', title: q('Mặc gì và đứng ở đâu lúc trời tối?', 'What to wear and where to wait at night?'), items: [
            { svg: picDistBars, alt: q('Thanh tỉ lệ khoảng cách xe đèn gần nhận ra: áo tối 25 m, áo sáng 60 m, phản quang 125 m.', 'Proportional bars for low-beam sight: dark 25 m, light 60 m, reflector 125 m.'),
              text: q('Áo tối 25 m, áo sáng 60 m, phản quang 125 m.', 'Dark 25 m, light 60 m, reflector 125 m.') },
            { svg: picJoints, alt: q('Bạn nhỏ gắn dải phản quang ở chỗ hay cử động để dễ thấy từ nhiều hướng.', 'A child wearing reflective strips on moving spots visible from many angles.'),
              text: q('Gắn phản quang ở chỗ hay cử động để dễ thấy từ nhiều hướng.', 'Place strips on moving spots so cars notice from many angles.') },
            { svg: picWait, alt: q('Bên trái: chỗ sáng rõ, dễ quan sát. Bên phải: gạch chéo chỗ tối khuất, xe khó thấy.', 'Left: bright open spot, easy to see. Right: crossed out dark hidden spot, hard to spot.'),
              text: q('Chọn chỗ chờ sáng rõ, thoáng tầm nhìn, tránh chỗ tối khuất.', 'Pick a bright, open waiting spot away from dark blind spots.') }
          ] },
          { type: 'check', question: { id: 's4sn-c2', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao tài xế thấy dải phản quang rõ từ xa hơn nhiều so với áo trắng?',
              'Why does a driver spot a reflective strip from much farther away than a plain white shirt?'),
            options: [
              { text: q('Áo trắng không hắt lại chút ánh sáng nào cả', 'A white shirt bounces back no light at all'),
                feedback: q('Áo trắng vẫn hắt lại ánh sáng, nhưng hắt toả ra nhiều phía nên lượng về mắt tài xế ít hơn.', 'White shirts do bounce light, just spread in all directions so less reaches the driver.') },
              { text: q('Dải phản quang hắt phần lớn ánh sáng thẳng về đèn xe', 'The strip sends most light straight back to the car'), correct: true,
                feedback: q('Chính xác! Ánh sáng tập trung ngược về phía đèn và mắt tài xế nên sáng loá từ rất xa.', 'Yes! Light returns straight toward the headlights and driver, so it shines from afar.') },
              { text: q('Dải phản quang có pin nhỏ bên trong tự phát đèn', 'The strip hides tiny batteries inside to light up'),
                feedback: q('Dải phản quang không cần pin và không tự phát sáng, nó chỉ hắt ngược ánh đèn xe.', 'Reflective strips have no batteries; they simply return light from the headlights.') }
            ],
            explain: q('Áo sáng hắt ánh sáng toả nhiều hướng, còn dải phản quang hắt tập trung ngược về phía đèn xe.', 'Light clothes scatter light widely; reflective strips send it straight back to the headlights.') } },
          { type: 'callout', kind: 'myth', text: q('**“Áo trắng là đủ.”** Chưa đâu! Theo NTF Thuỵ Điển 2016, đèn gần thấy áo sáng khoảng 60 m, còn phản quang tới 125 m.',
            '**“White clothes are enough.”** Not quite! Per NTF Sweden 2016, low beams spot light cloth at ~60 m, reflectors at ~125 m.') },
          { type: 'callout', kind: 'warning', text: q('Xe đạp đi đêm phải có đèn hoặc vật phát sáng (Luật 36/2024/QH15, Điều 20). Khi gặp nguy hiểm, gọi người lớn và số **112**, **114** hoặc **115**.',
            'Under Vietnam’s Law 36/2024/QH15, Art. 20, bicycles at night must have a light or glowing signal. In danger, alert an adult and call **112**, **114**, or **115**.') }
        ]
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Ba dải tóm tắt: vật phát sáng khác vật được chiếu sáng; thanh khoảng cách 25 m, 60 m, 125 m theo NTF Thuỵ Điển 2016; gắn phản quang nhiều hướng và chọn chỗ chờ sáng.', 'Three summary bands: light sources vs lit objects; 25 m, 60 m, 125 m bars per NTF Sweden 2016; wear strips for all angles and pick bright open spots.'),
          caption: q('Ba điều cần nhớ khi đi bộ lúc trời tối.', 'Three key rules for walking after dark.') },
        keyPoints: [
          { svg: picSource, alt: q('Đèn là vật phát sáng, còn áo và dải phản quang là vật được chiếu sáng.', 'Lamps are light sources; clothes and reflectors are lit objects.'),
            text: q('Đèn tự phát sáng; áo cần đèn chiếu.', 'Lamps make light; clothes need light.') },
          { svg: picBounce, alt: q('Dải phản quang hắt ngược ánh sáng về phía đèn xe.', 'A reflective strip bounces light back to the headlights.'),
            text: q('Phản quang hắt sáng ngược về đèn xe.', 'Reflectors bounce light back to headlights.') },
          { svg: picJoints, alt: q('Gắn phản quang ở chỗ hay cử động để dễ thấy từ nhiều hướng.', 'Reflectors on moving spots visible from many angles.'),
            text: q('Gắn phản quang ở chỗ dễ thấy.', 'Place strips where beams hit.') },
          { svg: picWait, alt: q('Chọn chỗ chờ sáng rõ, thoáng tầm nhìn, tránh chỗ tối khuất.', 'Pick a bright, open waiting spot away from dark blind spots.'),
            text: q('Chờ ở chỗ sáng, thoáng tầm nhìn.', 'Wait in a bright, open spot.') }
        ],
        links: [
          { lesson: 's3-school-route', note: q('Ở lớp 3 con chọn đường đến trường có vỉa hè; bài này thêm cách giúp xe thấy con khi về muộn lúc trời tối.', 'Grade 3 chose safe routes with sidewalks; this lesson adds how to be seen when walking after dark.') },
          { lesson: 'p7-light-shadow', note: q('Lên lớp 7 con sẽ học sâu hơn về tia sáng truyền thẳng và cách tạo bóng tối.', 'In grade 7 you will study straight light rays and shadows in more detail.') }
        ]
      },

      practice: {
        questions: [
          { id: 's4sn-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Minh mặc áo xanh đậm đứng bên đường tối và nói: “Tớ thấy đèn xe máy rõ lắm, chắc bác lái xe cũng thấy tớ rồi.” Minh nhầm ở đâu?',
              'Minh wears a dark blue coat by a dark road and says: “I see the motorbike lamp clearly, so the rider sees me too.” What is Minh’s mistake?'),
            options: [
              { text: q('Đèn xe tự phát sáng nên dễ thấy, còn áo tối hắt rất ít sáng', 'Headlights glow bright; dark cloth reflects little'), correct: true,
                feedback: q('Đúng rồi! Con thấy đèn vì đèn tự phát sáng, không có nghĩa là tài xế đã thấy con trong áo tối.', 'Yes! You see the lamp because it makes light; that does not mean the rider sees your dark coat.') },
              { text: q('Đèn xe máy chỉ chiếu sang hai bên chứ không chiếu phía trước', 'Motorbike headlights only shine sideways, not ahead'),
                feedback: q('Đèn xe chiếu về phía trước, nhưng áo tối hắt lại quá ít ánh sáng về mắt người lái.', 'Headlights shine forward, yet dark cloth bounces too little light back to the rider.') },
              { text: q('Ban đêm mắt người lái xe không thể nhìn thấy bất kì ai', 'At night riders cannot see anyone on the road at all'),
                feedback: q('Người lái vẫn thấy người đi bộ nếu có đèn đường, áo sáng hoặc dải phản quang.', 'Riders can see pedestrians when there are streetlamps, light clothes or reflectors.') }
            ],
            explain: q('Thấy đèn xe không đồng nghĩa tài xế thấy con, vì đèn tự phát sáng còn con chỉ được chiếu sáng.', 'Seeing headlights does not mean drivers see you: lamps glow, while you only reflect light.') },

          { id: 's4sn-p2', type: 'classify', kind: 'explain',
            prompt: q('Xếp từng vật trên đường buổi tối vào đúng nhóm.', 'Sort each nighttime road item into the right group.'),
            buckets: [
              { id: 'src', label: q('Vật phát sáng', 'Light source') },
              { id: 'lit', label: q('Vật được chiếu sáng', 'Lit object') }
            ],
            items: [
              { text: q('Đèn pha ô tô đang bật', 'Car headlights turned on'), bucket: 'src', feedback: q('Đèn pha tự phát ra ánh sáng.', 'Headlights produce their own light.') },
              { text: q('Đèn pin cầm tay đang bật', 'A switched-on torch'), bucket: 'src', feedback: q('Đèn pin tự phát sáng khi bật.', 'A switched-on torch emits light.') },
              { text: q('Đèn nháy đỏ gắn sau xe đạp', 'A glowing red bike tail light'), bucket: 'src', feedback: q('Đèn nháy có pin tự phát ra ánh sáng.', 'A powered tail light emits its own light.') },
              { text: q('Dải phản quang trên ba lô', 'Reflective strip on a backpack'), bucket: 'lit', feedback: q('Dải phản quang chỉ hắt lại ánh đèn, không tự phát sáng.', 'A reflector bounces lamp light; it does not glow alone.') },
              { text: q('Áo khoác màu trắng', 'A white jacket'), bucket: 'lit', feedback: q('Áo trắng chỉ sáng lên khi có đèn chiếu vào.', 'A white jacket is seen only when light hits it.') },
              { text: q('Biển báo phản quang bên đường', 'A reflective road sign'), bucket: 'lit', feedback: q('Biển báo phản quang hắt lại ánh đèn xe chiếu tới.', 'Reflective signs bounce headlight beams back.') }
            ],
            explain: q('Đèn đang bật tự phát sáng; áo, ba lô, dải phản quang và biển báo chỉ được chiếu sáng.', 'Switched-on lamps make light; clothes, reflectors and signs are lit objects.') },

          { id: 's4sn-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu tan học lúc 18 giờ và trời đã tối, con đứng chờ mẹ ở cổng trường chỗ nào an toàn nhất?',
              'If school ends at 6 pm and it is already dark, where is the safest spot to wait for Mum?'),
            options: [
              { text: q('Đứng sát sau đuôi một chiếc ô tô đang đỗ cho đỡ gió', 'Right behind a parked car to block the wind'),
                feedback: q('Nguy hiểm lắm! Tài xế lùi xe không thấy con đứng phía sau đuôi xe.', 'Dangerous! A reversing driver cannot see you behind the car.') },
              { text: q('Đứng dưới cột đèn sáng, trên vỉa hè và cách mép đường', 'Under a streetlamp, on the sidewalk back from the curb'), correct: true,
                feedback: q('Chuẩn rồi! Chỗ sáng trên vỉa hè giúp mẹ và các xe đều thấy con từ xa.', 'Great! Waiting in bright light on the sidewalk lets Mum and drivers see you early.') },
              { text: q('Đứng dưới lòng đường gần cổng để mẹ tới đón nhanh hơn', 'Step onto the road by the gate so Mum picks you up fast'),
                feedback: q('Đứng dưới lòng đường lúc trời tối rất dễ bị xe đi qua không thấy kịp.', 'Standing on the road after dark puts you right in the path of cars.') }
            ],
            explain: q('Lúc trời tối, luôn đứng chờ ở chỗ có đèn sáng, trên vỉa hè và tránh sau xe đang đỗ.', 'After dark, wait under a light on the sidewalk and never behind a parked car.') },

          { id: 's4sn-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Lan chỉ dán một miếng phản quang ở mặt sau ba lô rồi bảo: “Vậy xe từ hướng nào tới cũng thấy tớ.” Lan sai ở đâu?',
              'Lan sticks one reflector on the back of her backpack and says: “Now cars from any direction see me.” What is wrong?'),
            options: [
              { text: q('Xe đi ngược chiều phía trước không chiếu tới mặt sau ba lô', 'Oncoming cars ahead cannot shine light on the back of the bag'), correct: true,
                feedback: q('Đúng rồi! Dải phản quang chỉ sáng khi đèn chiếu trúng nó, nên cần gắn cả mặt trước, sau và cổ tay, cổ chân.', 'Yes! A reflector works only where headlights hit it, so wear strips front, back, wrists and ankles.') },
              { text: q('Dải phản quang dán trên vải ba lô sẽ không thể hắt sáng được', 'Reflective strips stuck on backpack cloth cannot bounce light'),
                feedback: q('Dán trên ba lô vẫn hắt sáng tốt nếu có đèn chiếu vào mặt đó.', 'Strips on a backpack work fine whenever headlights shine on that side.') },
              { text: q('Một miếng phản quang quá nhỏ nên đèn ô tô không chiếu tới', 'One strip is too small for car headlights to ever reach'),
                feedback: q('Vấn đề chính là hướng chiếu: xe đi từ phía trước không chiếu được vào sau lưng con.', 'The main issue is direction: cars coming from ahead do not light up your back.') }
            ],
            explain: q('Cần gắn phản quang cả mặt trước, mặt sau và ở chỗ hay cử động như cổ tay, cổ chân.', 'Wear reflectors on front, back and moving parts like wrists and ankles.') },

          { id: 's4sn-p5', type: 'order', kind: 'explain',
            prompt: q('Con muốn thử ở nhà xem dải trên cặp có phải phản quang thật không. Xếp bốn bước theo đúng thứ tự.',
              'You want to test at home if a strip on your bag is truly reflective. Put the four steps in order.'),
            items: [
              { text: q('Đặt cặp cách vài bước rồi tắt đèn phòng cho tối', 'Set the bag a few steps away and switch off the room light') },
              { text: q('Cầm đèn pin đưa sát ngang tầm mắt rồi bật đèn', 'Hold the torch right beside your eye and switch it on') },
              { text: q('Chiếu thẳng tia đèn vào dải trên cặp sách', 'Aim the beam straight at the strip on the bag') },
              { text: q('Quan sát xem dải có sáng loá ngược về mắt không', 'Watch if the strip shines brightly back at your eye') }
            ],
            wrongFeedback: q('Tắt đèn phòng và đặt cặp trước, rồi đưa đèn pin sát mắt bật lên, sau đó mới chiếu vào dải và quan sát.', 'Set the bag and switch off the room light first, then hold and switch on the torch by your eye before aiming and observing.'),
            explain: q('Đưa đèn pin sát mắt mô phỏng vị trí mắt tài xế ngay gần đèn xe.', 'Holding the torch beside your eye mimics a driver sitting right behind the headlights.') }
        ]
      },

      apply: {
        intro: q('Con dùng kiến thức ánh sáng ban đêm để chọn cách đi về nhà an toàn nhất nhé.',
          'Use what you know about light at night to make the safest choices on the way home.'),
        questions: [
          { id: 's4sn-a1', type: 'mcq', kind: 'connect',
            figure: { svg: picConnect, alt: q('Sơ đồ nối bài Đường đến trường với bài Đi bộ lúc trời tối: so sánh đèn hậu và tấm phản quang.', 'Diagram linking School route with Walking after dark: comparing a tail light and a reflector.') },
            prompt: q('Nối bài Đường đến trường: 18 giờ 30 trời tối, con cùng bố đi xe đạp qua đoạn đường không có đèn đường. So với tấm phản quang sau yên, vì sao xe đạp cần có thêm đèn hậu đang bật?',
              'Link to School route: at 6:30 pm after dark, you ride with Dad on an unlit road. Compared with a rear reflector, why does the bike also need a switched-on tail light?'),
            options: [
              { text: q('Đèn hậu tự phát sáng, còn phản quang cần đèn xe chiếu tới', 'A tail light glows by itself; a reflector needs headlights'), correct: true,
                feedback: q('Đúng rồi! Đèn hậu là vật phát sáng nên báo hiệu liên tục; tấm phản quang là vật được chiếu sáng, cần có đèn chiếu vào mới hắt sáng.', 'Right! A tail light is a light source that glows on its own; a reflector is a lit object that needs another beam.') },
              { text: q('Tấm phản quang không hắt lại được ánh sáng từ đèn xe đi phía sau', 'A rear reflector cannot bounce back light from cars behind you'),
                feedback: q('Tấm phản quang vẫn hắt sáng tốt khi có đèn chiếu tới, nhưng nếu đường tối chưa có đèn chiếu vào thì nó không tự sáng.', 'Reflectors do bounce headlights well, yet in darkness without a beam shining on them they stay dark.') },
              { text: q('Đèn hậu giúp chiếu sáng rõ mặt đường phía sau để bố nhìn khi đạp', 'A tail light lights up the road behind so Dad can see behind him'),
                feedback: q('Đèn hậu màu đỏ dùng để xe phía sau nhận ra xe đạp từ xa, không phải để soi đường đi.', 'A red tail light warns drivers behind you from afar; it is not meant to light the road.') }
            ],
            explain: q('Đèn hậu là vật phát sáng (Luật 36/2024/QH15, Điều 20 yêu cầu xe thô sơ đi đêm có đèn hoặc vật phát sáng), còn tấm phản quang chỉ là vật được chiếu sáng.', 'A tail light is a light source (Vietnam’s Law 36/2024/QH15, Art. 20 requires night bikes to have a light or glowing signal), while a reflector is a lit object.') },

          { id: 's4sn-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử đoạn đường quê không đèn cần tài xế thấy con từ ít nhất 80 m. Dựa theo mốc đèn gần (áo tối 25 m, áo sáng 60 m, phản quang 125 m), con chọn gì?',
              'Suppose an unlit country road needs drivers to spot you at least 80 m away. Using low-beam distances (dark 25 m, light 60 m, reflector 125 m), what do you wear?'),
            options: [
              { text: q('Mặc áo khoác màu trắng là đủ vì áo sáng trông rất nổi', 'A plain white coat is enough because light clothes stand out'),
                feedback: q('Áo sáng chỉ khoảng 60 m, vẫn nhỏ hơn 80 m nên chưa đủ xa cho đoạn đường này.', 'Light clothes reach ~60 m, still under 80 m, so not far enough here.') },
              { text: q('Mặc áo có dải phản quang để xe thấy từ khoảng 125 m', 'Clothes with reflective strips so cars see you at ~125 m'), correct: true,
                feedback: q('Chính xác! 125 m lớn hơn 80 m, cho tài xế đủ khoảng cách để nhận ra con.', 'Spot on! 125 m is well past 80 m, giving drivers plenty of room to see you.') },
              { text: q('Mặc áo tối màu rồi đi thật sát mép đường bên phải', 'Wear dark clothes and walk very close to the road edge'),
                feedback: q('Áo tối chỉ thấy ở khoảng 25 m, quá gần so với 80 m nên rất không an toàn.', 'Dark clothes are seen at ~25 m, far too close compared with 80 m.') }
            ],
            explain: q('So với mốc 80 m, chỉ dải phản quang (khoảng 125 m) giúp tài xế nhận ra con từ đủ xa.', 'Against an 80 m need, only reflective strips (~125 m) give drivers enough distance.') },

          { id: 's4sn-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Nam sắp đi bộ học thêm lúc 18 giờ 30 và chỉ nhắn: “Tớ mặc áo khoác trắng rồi.” Đã đủ thông tin để yên tâm đi chưa?',
              'Nam is walking to class at 6:30 pm and texts only: “I put on a white jacket.” Is that enough information to feel safe?'),
            options: [
              { text: q('Đủ rồi, áo trắng lúc nào cũng an toàn nhất ban đêm', 'Enough, because a white jacket is always safest at night'),
                feedback: q('Chưa đủ đâu! Áo trắng chỉ thấy ở khoảng 60 m và ta chưa biết đường có đèn hay Nam có phản quang không.', 'Not enough! White coats show at ~60 m, and we do not know if the road is lit or if Nam has reflectors.') },
              { text: q('Chưa đủ thông tin: cần biết đường có đèn và áo có phản quang không', 'Not enough info: check if the road is lit and if he has reflectors'), correct: true,
                feedback: q('Chuẩn xác! Cần hỏi thêm về đèn đường, dải phản quang hai mặt và có người lớn đi cùng không.', 'Exact! Check street lighting, reflectors on both sides, and whether an adult walks with him.') },
              { text: q('Chắc chắn nguy hiểm, buổi tối không ai được mặc áo trắng', 'Definitely unsafe; nobody should wear white after dark'),
                feedback: q('Áo trắng tốt hơn áo tối, nhưng ta cần thêm thông tin về đèn đường và dải phản quang để quyết định.', 'White is better than dark, yet we still need to know about streetlamps and reflectors.') }
            ],
            explain: q('Khi chưa biết đủ điều kiện ánh sáng trên đường và đồ phản quang, hãy hỏi và kiểm tra thêm trước khi đi.', 'When road lighting and reflector details are missing, check more before heading out.') }
        ],
        mission: q('**Thử ở nhà (cùng bố mẹ):**\n1. Mang áo khoác, cặp sách và một vật có dải phản quang vào phòng tối.\n2. Cầm đèn pin sát ngang mắt rồi chiếu lần lượt vào từng món, so độ sáng hắt lại.\n3. Kiểm tra cặp và áo đi học mùa đông của con xem đã có dải phản quang ở cả mặt trước và mặt sau chưa.',
          '**Try at home (with a parent):**\n1. Bring a coat, school bag and a reflective strip into a dark room.\n2. Hold a torch right beside your eye and shine it on each item to compare brightness.\n3. Check if your winter coat and bag have reflectors on both front and back.')
      },

      review: {
        cards: [
          { id: 's4sn-r1', front: q('Vật phát sáng và vật được chiếu sáng khác nhau thế nào?', 'How are a light source and a lit object different?'),
            back: q('Vật phát sáng tự phát ra ánh sáng (đèn xe, đèn pin). Vật được chiếu sáng cần có đèn chiếu vào mới thấy (áo, dải phản quang).', 'A light source makes its own light (headlights, torch). A lit object needs light on it (clothes, reflector).') },
          { id: 's4sn-r2', front: q('Vì sao con thấy rõ đèn xe nhưng tài xế có thể chưa thấy con?', 'Why can you see headlights clearly while the driver may not see you?'),
            back: q('Vì đèn xe tự phát sáng rất mạnh, còn quần áo tối màu hắt lại rất ít ánh sáng về mắt tài xế.', 'Headlights emit strong light, while dark clothes bounce very little light back to the driver.') },
          { id: 's4sn-r3', front: q('Dải phản quang có tự phát sáng trong bóng tối không?', 'Does a reflective strip glow on its own in total darkness?'),
            back: q('Không. Nó chỉ hắt ngược ánh sáng rất mạnh khi có đèn chiếu vào.', 'No. It bounces light strongly back only when a lamp shines on it.') },
          { id: 's4sn-r4', front: q('Nên gắn dải phản quang ở những vị trí nào trên người?', 'Where should you wear reflective strips?'),
            back: q('Gắn cả mặt trước, mặt sau và ở chỗ hay cử động như cổ tay, cổ chân.', 'On both front and back, plus moving spots like wrists and ankles.') },
          { id: 's4sn-r5', front: q('Chờ bố mẹ đón lúc trời tối nên đứng ở đâu?', 'Where should you wait for a ride after dark?'),
            back: q('Đứng dưới đèn sáng, trên vỉa hè, cách mép đường và không đứng sau xe đang đỗ.', 'Under a bright lamp, on the sidewalk back from the curb, never behind a parked car.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
