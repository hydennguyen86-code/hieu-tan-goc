/* p6-friction-drag — Lực ma sát và lực cản của nước
 * (KHTN 6, Chương VIII Bài 44–45, Kết nối tri thức; trang 157–161).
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

  /* 1. Hook figure: Wet floor slip vs Grip shoe */
  function picHook() {
    var s = T(180, 22, 'Vì sao đi trên sàn ướt dễ bị trượt ngã?', 'Why do people slip easily on a wet floor?', { size: 15, weight: 800 });
    s += '<rect x="16" y="60" width="150" height="108" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += T(91, 92, 'Sàn ướt trơn', 'Wet floor', { size: 15, fill: RED });
    s += T(91, 134, 'Ma sát quá nhỏ', 'Too little grip', { size: 15, fill: INK });
    s += '<rect x="194" y="60" width="150" height="108" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(269, 92, 'Đế giày rãnh', 'Grooved sole', { size: 15, fill: '#15803d' });
    s += T(269, 134, 'Tăng bám đường', 'Better grip', { size: 15, fill: INK });
    return svgWrap(360, 186, s);
  }

  /* Why step 1: Static vs Sliding friction */
  function picTwoFriction() {
    var s = T(180, 22, 'Ma sát nghỉ và ma sát trượt', 'Static vs sliding friction', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Ma sát nghỉ', 'Static friction', { size: 15, fill: '#1d4ed8' });
    s += T(91, 134, 'Giữ vật đứng yên', 'Keeps box still', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.2"/>';
    s += T(269, 90, 'Ma sát trượt', 'Sliding friction', { size: 15, fill: '#c2410c' });
    s += T(269, 134, 'Khi vật đang trượt', 'While sliding', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Why step 2: Helpful vs Harmful friction */
  function picRolesFriction() {
    var s = T(180, 22, 'Ma sát có lợi và ma sát có hại', 'Helpful and harmful friction', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Có lợi (tăng)', 'Helpful (increase)', { size: 15, fill: '#15803d' });
    s += T(91, 134, 'Đi bộ, phanh, lốp', 'Walk, brake, tyre', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += T(269, 90, 'Có hại (giảm)', 'Harmful (reduce)', { size: 15, fill: RED });
    s += T(269, 134, 'Mòn trục → ổ bi', 'Wear → bearings', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Why step 3: Water and air drag + streamlined shape */
  function picDrag() {
    var s = T(180, 22, 'Lực cản của nước và hình khí động học', 'Water drag and streamlined shape', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += '<rect x="64" y="84" width="54" height="24" rx="4" fill="#fca5a5" stroke="' + RED + '" stroke-width="2"/>';
    s += T(91, 136, 'Mặt cản lớn', 'Wide front', { size: 15, fill: RED });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += '<ellipse cx="269" cy="96" rx="36" ry="12" fill="#86efac" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(269, 136, 'Thuôn gọn (ít cản)', 'Streamlined', { size: 15, fill: '#15803d' });
    return svgWrap(360, 190, s);
  }

  /* Connect figure: Contact force + Spring scale experiment */
  function picConnectExp() {
    var s = T(180, 22, 'Kéo xe có tấm cản bằng lực kế (Bài 42)', 'Pulling a cart with a spring scale', { size: 15, weight: 800 });
    s += '<rect x="14" y="62" width="154" height="108" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(91, 92, 'Chưa đổ nước', 'No water', { size: 15, fill: '#1d4ed8' });
    s += T(91, 134, 'Số chỉ nhỏ hơn', 'Smaller reading', { size: 15, fill: INK });
    s += '<rect x="192" y="62" width="154" height="108" rx="10" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += T(269, 92, 'Khi đổ nước', 'With water', { size: 15, fill: '#c2410c' });
    s += T(269, 134, 'Số chỉ lớn hơn', 'Larger reading', { size: 15, fill: INK });
    return svgWrap(360, 188, s);
  }

  /* Apply figure: Road safety tyres & speed */
  function picRoadSafety() {
    var s = T(180, 22, 'Ma sát giúp an toàn giao thông', 'Friction keeps road travel safe', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Khía rãnh', 'Treads'),   d: q('Bám mặt đường', 'Road grip'),     c: GREEN },
      { x: 128, t: q('Phanh xe', 'Brakes'),    d: q('Dừng an toàn', 'Stop safely'),    c: BLUE },
      { x: 242, t: q('Đường trơn', 'Wet road'), d: q('Đi chậm lại', 'Slow down'),       c: RED }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Ma sát', 'Friction'),   n: q('lực tiếp xúc · nghỉ và trượt', 'contact force · static & sliding'),        c: BLUE },
      { t: q('Lợi / Hại', 'Effects'), n: q('tăng: rãnh lốp · giảm: ổ bi', 'increase: treads · reduce: bearings'),      c: GREEN },
      { t: q('Lực cản', 'Drag'),      n: q('nước, khí · mặt cản lớn → cản mạnh', 'water, air · larger area → more drag'), c: ORANGE }
    ];
    var s = T(180, 24, 'Sơ đồ Lực ma sát và Lực cản', 'Friction & Drag overview map', { size: 16, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'p6-friction-drag',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao sàn nhà ướt lại dễ trượt ngã, còn cá mập dưới biển có thân hình thuôn nhọn?',
      'Why do we slip on wet floors, and why do sharks have streamlined bodies underwater?'
    ),

    terms: [
      { vi: 'lực ma sát', en: 'friction', note: q('lực tiếp xúc xuất hiện ở bề mặt tiếp xúc giữa hai vật do sự gồ ghề của bề mặt', 'contact force between touching surfaces caused by microscopic roughness') },
      { vi: 'lực ma sát nghỉ', en: 'static friction', note: q('lực giữ cho vật đứng yên ngay cả khi vật đang bị kéo hoặc đẩy', 'force keeping an object at rest even while pushed or pulled') },
      { vi: 'lực ma sát trượt', en: 'sliding friction', note: q('lực xuất hiện khi một vật trượt trên bề mặt của vật khác', 'force opposing motion when an object slides across a surface') },
      { vi: 'lực cản của nước / không khí', en: 'water / air resistance (drag)', note: q('lực cản trở vật chuyển động trong nước hoặc không khí; diện tích mặt cản càng lớn thì lực cản càng mạnh', 'opposing force on objects moving through water or air; increases with frontal area') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Lực ma sát', en: 'Friction' }, url: 'https://www.youtube.com/watch?v=dV1YIWn1AEo' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Lực cản của nước', en: 'Water resistance' }, url: 'https://www.youtube.com/watch?v=e7RegaRUNL0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Ma sát nghỉ, ma sát trượt', en: 'Static and sliding friction' }, url: 'https://www.youtube.com/watch?v=QBf13Gm3BoE' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Static and sliding friction for kids (tiếng Anh)', 'Friction for kids (English)'), url: search('static and sliding friction helpful harmful for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Water resistance and streamlined shapes kids (tiếng Anh)', 'Water resistance (English)'), url: search('water resistance air resistance streamlined shape for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Khi đi trên nền gạch khô ta bước vững vàng, nhưng bước vào sàn nhà tắm trơn ướt lại rất dễ trượt ngã. Nhiều bạn vẫn nghĩ lực ma sát chỉ toàn cản trở và có hại!',
          'Walking on dry tiles feels steady, yet stepping on a wet bathroom floor easily makes you slip. Many kids still think friction is always harmful!'),
        figure: { svg: picHook(), alt: q('Sàn ướt làm giảm ma sát gây trượt ngã; đế giày có rãnh tăng ma sát bám sàn.', 'Wet floors reduce friction causing slips; grooved soles increase grip.') },
        text: q('Khi đi bộ, lực ma sát giữa bàn chân và mặt sàn đóng vai trò gì?', 'When walking, what role does friction between your feet and the floor play?'),
        prompt: q('Nhận xét nào đúng về lực ma sát trong đời sống?', 'Which statement is true about friction in everyday life?'),
        options: [
          { text: q('Lực ma sát lúc nào cũng có hại nên cần xóa bỏ hoàn toàn', 'Friction is always harmful and should be removed completely') },
          { text: q('Lực ma sát vừa có thể cản trở vừa có thể thúc đẩy chuyển động', 'Friction can both oppose and help drive motion') },
          { text: q('Lực ma sát là lực không tiếp xúc giống lực hút Trái Đất', 'Friction is a non-contact force like gravity') }
        ],
        answer: 1,
        reveal: q('Không có ma sát, chân ta sẽ trượt tại chỗ không bước đi được và xe cũng không phanh lại được! Ma sát có lúc có lợi (cần tăng), có lúc có hại (cần giảm).',
          'Without friction, feet would slip in place and brakes would fail! Friction can be helpful (worth increasing) or harmful (worth reducing).')
      },

      explore: {
        intro: q('Chọn các bề mặt sàn (băng trơn, gỗ, thảm nhám) để so sánh độ lớn lực đẩy cần thiết giúp chiếc hộp bắt đầu trượt.',
          'Pick different floor surfaces (smooth ice, wood, rough carpet) to compare the push needed to start sliding the box.'),
        widget: 'p6-friction-drag/push-box',
        tasks: [
          { id: 'try-two', auto: true, text: q('Thử đẩy hộp trên ít nhất 2 bề mặt khác nhau.', 'Try pushing the box on at least 2 different surfaces.') },
          { id: 'try-all', auto: true, text: q('So sánh đủ cả 3 bề mặt: băng trơn, sàn gỗ và thảm nhám.', 'Compare all 3 surfaces: smooth ice, wood floor, and rough carpet.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Lực ma sát và lực cản của nước, không khí', 'Friction and water/air resistance'),
            items: [
              {
                svg: picTwoFriction(),
                alt: q('Ma sát nghỉ giữ vật đứng yên khi bị đẩy; ma sát trượt xuất hiện khi vật đang trượt.', 'Static friction holds a pushed object still; sliding friction acts while it slides.'),
                text: q('Ma sát là lực tiếp xúc do bề mặt gồ ghề tạo ra, gồm ma sát nghỉ và ma sát trượt.', 'Friction is a contact force from surface roughness: static and sliding friction.')
              },
              {
                svg: picRolesFriction(),
                alt: q('Ma sát có lợi ở đế giày, lốp xe, phanh; có hại làm mòn trục quay nên dùng ổ bi.', 'Friction helps walking, tyres, brakes; harmful axle wear is reduced by ball bearings.'),
                text: q('Ma sát vừa cản trở vừa thúc đẩy chuyển động: tăng ở lốp, phanh; giảm ở trục bằng ổ bi.', 'Friction can oppose or drive motion: increase grip on tyres/brakes; reduce axle wear using bearings.')
              },
              {
                svg: picDrag(),
                alt: q('Mặt cản lớn chịu lực cản mạnh; hình thuôn gọn khí động học giúp giảm lực cản.', 'Wide fronts face strong drag; streamlined shapes reduce drag.'),
                text: q('Vật chuyển động trong nước hay không khí chịu lực cản; diện tích mặt cản càng lớn thì lực cản càng mạnh.', 'Objects moving in water or air feel drag; a larger frontal area produces stronger drag.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Đừng nhầm vật đứng yên thì không có ma sát! Khi em đẩy mạnh chiếc tủ mà tủ vẫn đứng im, chính lực ma sát nghỉ đang giữ cho tủ không trượt.',
              'An object at rest CAN have friction! When you push hard on a cabinet and it does not budge, static friction is holding it still.')
          },
          {
            type: 'check',
            question: {
              id: 'p6fd-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Một bạn ra sức đẩy chiếc thùng gỗ nặng trên sàn nhưng thùng vẫn đứng yên. Loại lực ma sát nào đang cản trở lực đẩy của bạn đó?',
                'A student pushes hard on a heavy wooden crate on the floor, yet it stays still. Which type of friction opposes the push?'),
              options: [
                { text: q('Lực ma sát nghỉ', 'Static friction'), correct: true, feedback: q('Chính xác! Lực ma sát nghỉ giữ cho vật đứng yên ngay cả khi bị đẩy hoặc kéo.', 'Correct! Static friction holds an object still even while pushed or pulled.') },
                { text: q('Lực ma sát trượt xuất hiện khi vật đã lướt nhanh trên sàn', 'Sliding friction occurring when the crate slides fast'), feedback: q('Thùng vẫn đang đứng yên chưa trượt nên đó là ma sát nghỉ, không phải ma sát trượt.', 'The crate has not started sliding yet, so it is static friction.') },
                { text: q('Lực cản của nước biển tác dụng vào thành thùng gỗ', 'Water resistance pushing against the crate walls'), feedback: q('Thùng đang đặt trên mặt sàn khô, không chuyển động trong nước.', 'The crate is on a dry floor, not moving through water.') }
              ],
              explain: q('Lực ma sát nghỉ giữ cho vật đứng yên ngay cả khi bị đẩy hoặc kéo.', 'Static friction keeps an object at rest when pushed or pulled.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'p6fd-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Khi búng nhẹ miếng gỗ cho trượt trên mặt bàn, miếng gỗ chuyển động chậm dần rồi dừng lại nhờ lực nào?',
                'When you flick a wooden block across a desk, which force slows it down until it stops?'),
              options: [
                { text: q('Lực ma sát trượt giữa miếng gỗ và mặt bàn', 'Sliding friction between the block and desk'), correct: true, feedback: q('Chuẩn xác! Khi miếng gỗ trượt trên mặt bàn, lực ma sát trượt ngược chiều chuyển động làm nó chậm dần rồi dừng.', 'Spot on! Sliding friction opposes the sliding motion and brings the block to a stop.') },
                { text: q('Lực hấp dẫn kéo miếng gỗ bay ngược lên trên không trung', 'Gravitational force lifting the block up into the air'), feedback: q('Lực hấp dẫn hướng thẳng xuống dưới; lực làm miếng gỗ trượt chậm dần là ma sát trượt.', 'Gravity acts downward; sliding friction slows the sliding block.') },
                { text: q('Lực đàn hồi do chiếc bàn tự uốn cong đẩy miếng gỗ chạy nhanh hơn', 'Elastic force from the desk bending to speed up the block'), feedback: q('Miếng gỗ chạy chậm dần rồi dừng lại vì lực ma sát trượt cản trở.', 'The block slows down and stops because of sliding friction.') }
              ],
              explain: q('Lực ma sát trượt xuất hiện ngược chiều chuyển động làm miếng gỗ trượt chậm dần rồi dừng lại.', 'Sliding friction opposes motion, slowing the sliding block until it stops.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ lực ma sát nghỉ, ma sát trượt và lực cản của nước, không khí.', 'Overview map of static/sliding friction and water/air drag.') },
        keyPoints: [
          { svg: picTwoFriction(), alt: q('Ma sát nghỉ và trượt.', 'Static vs sliding.'), text: q('Ma sát là lực tiếp xúc: gồm ma sát nghỉ và ma sát trượt.', 'Friction is a contact force: static and sliding.') },
          { svg: picRolesFriction(), alt: q('Lợi và hại của ma sát.', 'Helpful vs harmful.'), text: q('Tăng ma sát khi cần bám; giảm ma sát ở trục bằng ổ bi.', 'Increase grip when needed; reduce axle friction with bearings.') },
          { svg: picDrag(), alt: q('Lực cản nước và khí.', 'Water and air drag.'), text: q('Diện tích mặt cản càng lớn thì lực cản nước, khí càng mạnh.', 'Larger frontal area creates stronger water or air drag.') }
        ],
        links: [
          { lesson: 'p6-spring', note: q('Ôn lại Bài 40–42 (Lực tiếp xúc và lực kế) để thấy ma sát, lực cản là lực tiếp xúc và đo được bằng lực kế.', 'Review Lessons 40–42 (Contact forces and spring scales) used to measure friction and drag.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p6fd-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectExp(), alt: q('Kéo xe lăn gắn tấm cản bằng lực kế khi chưa có nước và khi đổ nước.', 'Pulling a cart with a baffle using a spring scale without water vs with water.') },
            prompt: q('Liên hệ bài Lực và lực kế: trong thí nghiệm kéo xe gắn tấm cản bằng lực kế, vì sao khi đổ nước vào hộp thì số chỉ lực kế lớn hơn khi chưa đổ nước?',
              'Connecting to the lesson on forces and spring scales: why is the spring-scale reading larger after water is poured into the tank?'),
            options: [
              { text: q('Vì tấm cản chuyển động trong nước chịu thêm lực cản lớn của nước', 'Because the plate moving in water experiences strong water drag'), correct: true, feedback: q('Đúng rồi! Lực cản của nước lớn hơn nhiều so với không khí nên cần lực kéo lớn hơn.', 'Right! Water resistance is much stronger than air resistance, requiring a larger pull.') },
              { text: q('Vì nước làm chiếc lực kế bằng kim loại tự biến dạng dài ra gấp đôi', 'Because water makes the metal spring scale stretch twice as long by itself'), feedback: q('Lực kế đặt bên ngoài hộp; số chỉ tăng lên vì có lực cản của nước tác dụng lên tấm cản.', 'The spring scale is outside the tank; the extra pull overcomes water drag.') },
              { text: q('Vì nước đẩy xe lăn tự chạy nhanh về phía trước không cần kéo dây', 'Because water pushes the cart forward automatically without pulling'), feedback: q('Nước cản trở chuyển động của tấm cản nên số chỉ lực kế mới tăng lên.', 'Water resists the plate’s motion, increasing the scale reading.') },
              { text: q('Vì khi có nước thì lực ma sát nghỉ giữ chặt bánh xe không cho quay', 'Because water locks the wheels with static friction so they cannot turn'), feedback: q('Xe vẫn chuyển động ổn định; lực tăng thêm chính là lực cản của nước.', 'The cart keeps moving steadily; the extra force is water resistance.') }
            ],
            explain: q('Vật chuyển động trong nước chịu lực cản lớn hơn trong không khí nên số chỉ lực kế tăng.', 'Moving through water creates stronger drag than air, raising the spring-scale reading.')
          },
          {
            id: 'p6fd-p2',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Nguyên nhân chính gây ra lực ma sát giữa hai bề mặt tiếp xúc (dù nhìn bằng mắt thường có vẻ nhẵn) là gì?',
              'What is the main cause of friction between two touching surfaces even when they look smooth?'),
            options: [
              { text: q('Khi phóng đại lên, cả hai bề mặt đều gồ ghề và cản trở nhau', 'Under magnification, both surfaces are rough and interlock'), correct: true, feedback: q('Tuyệt vời! Ngay cả mặt gỗ hay mặt bàn trông nhẵn nhưng khi phóng đại vẫn gồ ghề, tạo ra lực ma sát.', 'Great! Even smooth-looking surfaces are microscopically rough, creating friction.') },
              { text: q('Do lực hút tĩnh điện giữa các ngôi sao từ ngoài vũ trụ chiếu xuống', 'Due to electrical attraction from distant stars shining down'), feedback: q('Lực ma sát xuất hiện trực tiếp tại hai bề mặt tiếp xúc do độ gồ ghề của chúng.', 'Friction arises directly from microscopic roughness between touching surfaces.') },
              { text: q('Do không khí xung quanh luôn đẩy hai vật dính chặt lại bằng keo', 'Because surrounding air glues the two objects together permanently'), feedback: q('Nguyên nhân chính là sự tương tác giữa các chỗ gồ ghề trên hai bề mặt tiếp xúc.', 'The main cause is interaction between rough spots on both surfaces.') },
              { text: q('Do hai vật có màu sắc khác nhau nên tự đẩy nhau ra xa', 'Because two objects of different colours push each other apart'), feedback: q('Màu sắc không tạo ra ma sát; độ gồ ghề của hai bề mặt tiếp xúc mới tạo ra ma sát.', 'Colour does not cause friction; surface roughness does.') }
            ],
            explain: q('Khi phóng đại, bề mặt hai vật đều gồ ghề; sự tương tác giữa chúng tạo ra lực ma sát.', 'Microscopic roughness on touching surfaces interacts to produce friction.')
          },
          {
            id: 'p6fd-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Lan nói: "Lực ma sát luôn có hại vì nó cản trở mọi chuyển động; khi đi bộ cũng không cần ma sát." Lan sai ở đâu?',
              'Lan says: "Friction is always harmful because it opposes every motion; walking does not need friction." What is Lan’s mistake?'),
            options: [
              { text: q('Khi đi bộ, ma sát giữa chân và mặt đường giúp thúc đẩy người tiến về phía trước', 'While walking, friction between foot and road pushes us forward'), correct: true, feedback: q('Rất tốt! Chân đạp mặt đường về sau làm xuất hiện ma sát hướng về trước, thúc đẩy ta bước đi.', 'Well done! Pushing back on the road creates forward friction that propels us.') },
              { text: q('Khi đi bộ, chân người hoàn toàn không tiếp xúc với mặt đường bao giờ', 'When walking, human feet never touch the road surface at all'), feedback: q('Chân tiếp xúc trực tiếp với mặt đường nên mới có lực ma sát giúp bước đi.', 'Feet touch the road directly, creating the friction needed to walk.') },
              { text: q('Lực ma sát chỉ tồn tại ở trên Mặt Trăng chứ không tồn tại trên Trái Đất', 'Friction exists only on the Moon and not on Earth'), feedback: q('Lực ma sát xuất hiện khắp nơi trên Trái Đất mỗi khi hai bề mặt tiếp xúc và tương tác.', 'Friction acts everywhere on Earth whenever surfaces touch and interact.') },
              { text: q('Lan nói đúng vì đi trên sàn nhà trơn ướt luôn nhanh và vững hơn sàn khô', 'Lan is right because walking on wet floors is faster and steadier'), feedback: q('Sàn ướt giảm ma sát làm ta rất dễ trượt ngã.', 'Wet floors reduce friction and make slipping much more likely.') }
            ],
            explain: q('Lực ma sát có thể thúc đẩy chuyển động, ví dụ lực ma sát giữa chân và mặt đường giúp ta đi bộ.', 'Friction can drive motion, such as foot-to-ground friction enabling walking.')
          },
          {
            id: 'p6fd-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Vận động viên đua xe đạp đang chạy nhanh bỗng dựng thẳng lưng lên thay vì cúi gập người xuống (SGK Hình 45.2). Lực cản của không khí tác dụng lên người sẽ thay đổi thế nào?',
              'A racing cyclist sits upright instead of crouching low (Textbook Fig. 45.2). How does air resistance change?'),
            options: [
              { text: q('Tăng lên vì diện tích mặt cản đối diện luồng gió lớn hơn', 'Increases because the frontal area facing the wind is larger'), correct: true, feedback: q('Hoàn toàn đúng! Diện tích mặt cản càng lớn thì lực cản của không khí càng mạnh, làm xe khó tăng tốc.', 'Exactly! Larger frontal area produces stronger air drag, slowing the cyclist.') },
              { text: q('Giảm về bằng không vì gió chỉ thổi sát mặt đường nhựa', 'Drops to zero because air only flows right along the asphalt'), feedback: q('Ngồi thẳng làm diện tích cản gió lớn hơn nên lực cản không khí tăng lên.', 'Sitting upright increases frontal area, so air drag increases.') },
              { text: q('Không thay đổi vì không khí hoàn toàn không gây lực cản nào', 'Stays unchanged because air creates zero resistance'), feedback: q('Không khí cũng tác dụng lực cản lên vật chuyển động và phụ thuộc diện tích mặt cản.', 'Air resists motion too, and its drag depends on frontal area.') },
              { text: q('Đổi chiều đẩy mạnh giúp xe đạp chạy nhanh gấp đôi ngay lập tức', 'Reverses direction to push the bicycle twice as fast immediately'), feedback: q('Lực cản của không khí luôn cản trở chuyển động tiến tới của xe.', 'Air resistance always opposes the cyclist’s forward motion.') }
            ],
            explain: q('Dựng thẳng người làm diện tích mặt cản tăng nên lực cản của không khí tăng lên.', 'Sitting upright increases frontal area, which increases air resistance.')
          },
          {
            id: 'p6fd-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Tại sao các trục quay ở bánh xe đạp hay quạt điện thường được lắp thêm ổ bi (SGK Hình 44.5)?',
              'Why are ball bearings installed on bicycle wheel axles or fan shafts (Textbook Fig. 44.5)?'),
            options: [
              { text: q('Để giảm lực ma sát có hại, giúp trục quay nhẹ nhàng và ít bị mòn', 'To reduce harmful friction so axles spin smoothly with less wear'), correct: true, feedback: q('Quá chuẩn! Ổ bi giúp giảm lực ma sát ở trục quay để bánh xe quay trơn tru và bền hơn.', 'Spot on! Ball bearings cut friction at the axle for smoother rotation and less wear.') },
              { text: q('Để tăng thật mạnh lực ma sát trượt làm bánh xe không thể quay được', 'To boost sliding friction so the bicycle wheel cannot spin at all'), feedback: q('Ở trục quay ta cần giảm ma sát, không phải khóa cứng bánh xe.', 'Axles need less friction so wheels rotate freely.') },
              { text: q('Để tăng diện tích mặt cản giúp xe đạp chịu nhiều gió hơn khi chạy', 'To enlarge frontal area so the bike catches more wind'), feedback: q('Ổ bi nằm trong trục quay để giảm ma sát, không liên quan đến cản gió.', 'Bearings sit inside axles to reduce friction, not catch wind.') },
              { text: q('Chỉ để trang trí bên trong trục vì không ai nhìn thấy được', 'Only for hidden decoration inside the axle'), feedback: q('Ổ bi có công dụng kĩ thuật quan trọng là giảm ma sát có hại.', 'Ball bearings serve the vital engineering purpose of reducing harmful friction.') }
            ],
            explain: q('Ổ bi giúp giảm lực ma sát có hại ở các trục quay.', 'Ball bearings reduce harmful friction in rotating axles.')
          },
          {
            id: 'p6fd-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Tại sao nhiều động vật sống dưới nước như cá mập, cá kiếm, cá ngừ có thân hình thuôn nhọn (gần hình khí động học), còn voi hay gấu trên cạn thì không cần?',
              'Why do sharks, swordfish, and tuna have streamlined bodies, while land animals like elephants and bears do not need them?'),
            options: [
              { text: q('Vì lực cản của nước lớn hơn nhiều so với lực cản của không khí', 'Because water resistance is much greater than air resistance'), correct: true, feedback: q('Chính xác! Nước gây lực cản rất lớn nên cá thích nghi thân thuôn nhọn để giảm lực cản khi bơi.', 'Correct! Water exerts huge drag, so fast fish evolved streamlined shapes to cut drag.') },
              { text: q('Vì dưới nước hoàn toàn không có lực hấp dẫn nên cá tự dài ra', 'Because there is zero gravity underwater so fish stretch out'), feedback: q('Dưới nước vẫn có lực hấp dẫn; thân thuôn nhọn giúp cá giảm lực cản rất lớn của nước.', 'Gravity still acts underwater; streamlined shapes specifically reduce strong water drag.') },
              { text: q('Vì voi và gấu không bao giờ di chuyển trong không khí trên cạn', 'Because elephants and bears never move through air on land'), feedback: q('Động vật trên cạn di chuyển trong không khí nhưng lực cản không khí nhỏ hơn nhiều so với nước.', 'Land animals move through air, where drag is far smaller than in water.') },
              { text: q('Vì cá mập cần tăng diện tích mặt cản càng lớn càng tốt để bơi nhanh', 'Because sharks need the largest possible frontal area to swim fast'), feedback: q('Ngược lại, thân thuôn nhọn giúp thu nhỏ diện tích mặt cản để giảm lực cản.', 'On the contrary, streamlined bodies shrink frontal area to reduce drag.') }
            ],
            explain: q('Lực cản của nước rất lớn nên động vật dưới nước có thân hình thuôn gọn để giảm lực cản.', 'Water resistance is very large, so aquatic animals have streamlined shapes to reduce drag.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng kiến thức về ma sát và lực cản để giữ an toàn khi tham gia giao thông và xử lí tình huống đời sống.',
          'Apply friction and drag to road safety and everyday problem solving.'),
        figure: { svg: picRoadSafety(), alt: q('Lốp có khía rãnh, phanh xe và giảm tốc khi đường trơn giúp an toàn giao thông.', 'Grooved tyres, brakes, and slowing on wet roads keep traffic safe.') },
        mission: q('Quan sát đế giày thể thao và lốp xe đạp của con xem các khía rãnh còn sâu rõ không; nếu đã mòn nhẵn thì báo người lớn kiểm tra.',
          'Inspect the treads on your sneakers and bicycle tyres to check if they are still deep and clear, or worn smooth.'),
        questions: [
          {
            id: 'p6fd-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picRoadSafety(), alt: q('Khía rãnh trên lốp giúp tăng ma sát bám mặt đường.', 'Tyre treads increase friction and road grip.') },
            prompt: q('Tại sao đi xe đạp hoặc xe máy mà lốp đã bị mòn hết khía rãnh trên đường mưa ướt lại rất nguy hiểm?',
              'Why is riding a bicycle or motorbike with worn-out smooth tyres on a wet rainy road very dangerous?'),
            options: [
              { text: q('Ma sát giữa lốp và mặt đường giảm mạnh, xe dễ trượt ngã và khó phanh dừng', 'Friction between tyre and road drops sharply, causing skids and longer braking'), correct: true, feedback: q('Rất tinh ý! Khía rãnh trên lốp giúp tăng ma sát bám đường; lốp mòn gặp đường ướt cực kì dễ trượt ngã.', 'Smart! Tyre treads provide grip; smooth tyres on wet roads skid easily and brake poorly.') },
              { text: q('Lốp mòn làm lực ma sát tăng quá mạnh khiến bánh xe không thể quay nổi', 'Worn tyres make friction so huge that the wheels cannot turn'), feedback: q('Lốp mòn làm giảm độ bám (giảm ma sát), khiến xe rất dễ trượt khi phanh hoặc vào cua.', 'Worn tyres reduce grip (friction), making the vehicle skid easily.') },
              { text: q('Lốp mòn làm tăng lực cản của không khí khiến xe bị thổi bay lên trời', 'Worn tyres increase air drag and blow the vehicle into the air'), feedback: q('Nguy hiểm chính của lốp mòn là giảm ma sát giữa lốp và mặt đường.', 'The real danger of worn tyres is lost road friction.') },
              { text: q('Thực ra lốp càng mòn nhẵn đi trời mưa càng bám đường và an toàn hơn', 'Actually smoother tyres grip better and are safer in the rain'), feedback: q('Sai hoàn toàn! Cần thay lốp khi khía rãnh đã mòn để đảm bảo an toàn giao thông.', 'False! Worn tyres lose grip and must be replaced for road safety.') }
            ],
            explain: q('Lốp mòn mất khía rãnh làm giảm ma sát với mặt đường ướt, khiến xe dễ trượt ngã và khó phanh.', 'Worn tyres lose grip on wet roads, increasing skidding and braking danger.')
          },
          {
            id: 'p6fd-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Một chiếc ô tô bị sa lầy trên đoạn đường bùn trơn: máy vẫn nổ, bánh xe vẫn quay tít nhưng xe không tiến lên được (SGK Hình 44.6d). Cách xử lí nào đúng về mặt vật lí?',
              'A car is stuck in slippery mud: the wheels spin fast but the car does not move (Textbook Fig. 44.6d). Which physics-based solution works?'),
            options: [
              { text: q('Lót thêm ván gỗ, cành cây hoặc cát đá dưới bánh xe để tăng ma sát', 'Place wooden boards, branches, or gravel under the tyres to increase friction'), correct: true, feedback: q('Chuẩn luôn! Bùn trơn làm ma sát quá nhỏ; lót vật nhám dưới bánh xe giúp tăng ma sát đẩy xe thoát lầy.', 'Right on! Slippery mud has too little friction; rough boards or gravel restore grip.') },
              { text: q('Đổ thêm dầu nhớt trơn xuống dưới bánh xe để bánh quay nhanh hơn nữa', 'Pour slippery oil under the tyres so they spin even faster'), feedback: q('Dầu nhớt làm giảm ma sát thêm nữa khiến xe càng trượt tại chỗ.', 'Oil reduces friction even further, making the wheels spin worse.') },
              { text: q('Xối thật nhiều nước lên bùn để mặt đường trơn bóng như mặt băng', 'Spray lots of water on the mud to make it as slick as ice'), feedback: q('Xe cần tăng ma sát giữa bánh xe và mặt đường, không phải làm trơn hơn.', 'The tyres need more friction, not a slicker surface.') },
              { text: q('Tháo hết khía rãnh trên lốp cao su cho thật nhẵn phẳng', 'Shave all treads off the rubber tyres to make them flat'), feedback: q('Khía rãnh giúp bám đường; tháo bỏ sẽ càng làm giảm ma sát.', 'Treads provide grip; removing them reduces friction.') }
            ],
            explain: q('Lót ván gỗ, cát đá hoặc cành cây giúp tăng lực ma sát giữa bánh xe và mặt đường để xe thoát sa lầy.', 'Placing boards, gravel, or branches increases tyre friction so the car can move out of mud.')
          },
          {
            id: 'p6fd-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Nêu 1 ví dụ về lực ma sát có lợi (cần tăng), 1 ví dụ về lực ma sát có hại (cần giảm) và giải thích vì sao tàu ngầm chạy chậm hơn máy bay.',
              'Give 1 example of helpful friction (to increase), 1 of harmful friction (to reduce), and explain why submarines travel slower than aeroplanes.'),
            points: [
              q('Ma sát có lợi: khía rãnh lốp xe, đế giày hoặc má phanh giúp bám đường, dừng xe', 'Helpful friction: tyre/shoe treads or brakes for grip and stopping'),
              q('Ma sát có hại: ma sát ở trục quay gây mòn, cần lắp ổ bi hoặc tra dầu mỡ', 'Harmful friction: axle wear, reduced with ball bearings or oil'),
              q('Tàu ngầm chậm hơn máy bay vì lực cản của nước lớn hơn nhiều so với không khí', 'Submarines are slower because water drag is much greater than air drag')
            ],
            model: q('Ma sát có lợi như khía rãnh lốp xe và đế giày giúp bám đường, tránh trượt ngã. Ma sát có hại làm mòn trục bánh xe nên ta lắp ổ bi để giảm ma sát. Tàu ngầm chạy chậm hơn máy bay vì lực cản của nước lớn hơn nhiều so với lực cản của không khí.',
              'Helpful friction includes tyre and shoe treads for safe grip. Harmful friction wears down wheel axles, so ball bearings are used to reduce it. Submarines move slower than aeroplanes because water resistance is far stronger than air resistance.'),
            explain: q('Biết tăng ma sát có lợi, giảm ma sát có hại và nhận ra lực cản của nước lớn hơn không khí.', 'Increase helpful friction, reduce harmful friction, and recognise water drag exceeds air drag.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-fd-def', front: q('Lực ma sát là gì và nguyên nhân chính gây ra lực ma sát?', 'What is friction and its main cause?'), back: q('Lực tiếp xúc xuất hiện ở bề mặt tiếp xúc giữa hai vật, chủ yếu do sự gồ ghề của hai bề mặt.', 'A contact force between touching surfaces, mainly caused by surface roughness.'), figure: { svg: picHook(), alt: q('Ma sát tiếp xúc.', 'Contact friction.') } },
          { id: 'r-fd-two', front: q('Phân biệt lực ma sát nghỉ và lực ma sát trượt.', 'Distinguish static friction from sliding friction.'), back: q('Ma sát nghỉ giữ vật đứng yên khi bị kéo/đẩy; ma sát trượt xuất hiện khi vật đang trượt trên bề mặt khác.', 'Static keeps a pushed/pulled object still; sliding acts while an object slides across a surface.'), figure: { svg: picTwoFriction(), alt: q('Ma sát nghỉ và trượt.', 'Static vs sliding.') } },
          { id: 'r-fd-role', front: q('Nêu cách tăng ma sát có lợi và giảm ma sát có hại.', 'How do we increase helpful friction and reduce harmful friction?'), back: q('Tăng: tạo khía rãnh trên lốp xe, đế giày, lót cát khi sa lầy. Giảm: lắp ổ bi ở trục quay, làm nhẵn bề mặt.', 'Increase: tyre/shoe treads, gravel in mud. Reduce: ball bearings in axles, smoother surfaces.'), figure: { svg: picRolesFriction(), alt: q('Tăng giảm ma sát.', 'Increasing and reducing friction.') } },
          { id: 'r-fd-safe', front: q('Vì sao cần thay lốp xe đã mòn khía rãnh và giảm tốc khi trời mưa?', 'Why replace worn tyres and slow down in the rain?'), back: q('Lốp mòn trên đường ướt làm giảm mạnh ma sát bám đường, khiến xe dễ trượt ngã và khó phanh dừng.', 'Worn tyres on wet roads sharply reduce grip, causing skids and longer stopping distances.'), figure: { svg: picRoadSafety(), alt: q('An toàn giao thông.', 'Road safety.') } },
          { id: 'r-fd-drag', front: q('Lực cản của nước và không khí phụ thuộc yếu tố nào? Làm sao để giảm lực cản?', 'What affects water/air drag and how is it reduced?'), back: q('Diện tích mặt cản càng lớn thì lực cản càng mạnh. Giảm lực cản bằng thiết kế hình khí động học thuôn gọn (như cá mập, cúi gập khi đua xe).', 'Larger frontal area means stronger drag. Streamlined shapes (sharks, crouching cyclists) reduce drag.'), figure: { svg: picDrag(), alt: q('Lực cản và hình khí động học.', 'Drag and streamlined shape.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
