/* p6-weight-gravity — Khối lượng, trọng lượng và lực hấp dẫn
 * (KHTN 6, Chương VIII Bài 43, Kết nối tri thức; trang 154–156).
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

  /* 1. Hook figure: Astronaut on the Moon */
  function picHook() {
    var s = T(180, 22, 'Cùng bộ đồ 50 kg: sao trên Mặt Trăng nhẹ hơn?', 'Same 50 kg suit: why lighter on the Moon?', { size: 15, weight: 800 });
    s += '<rect x="16" y="60" width="150" height="108" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(91, 92, 'Trái Đất', 'Earth', { size: 15, fill: '#1d4ed8' });
    s += T(91, 134, 'Hút mạnh hơn', 'Stronger pull', { size: 15, fill: INK });
    s += '<rect x="194" y="60" width="150" height="108" rx="10" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2.2"/>';
    s += T(269, 92, 'Mặt Trăng', 'Moon', { size: 15, fill: '#c2410c' });
    s += T(269, 134, 'Hút yếu hơn', 'Weaker pull', { size: 15, fill: INK });
    return svgWrap(360, 186, s);
  }

  /* Why step 1: Mass vs Weight */
  function picMassWeight() {
    var s = T(180, 22, 'Phân biệt khối lượng và trọng lượng', 'Mass vs weight', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="114" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Khối lượng (m)', 'Mass (m)', { size: 15, fill: '#1d4ed8' });
    s += T(91, 134, 'kg · đo bằng cân', 'kg · scale', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="114" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(269, 90, 'Trọng lượng (P)', 'Weight (P)', { size: 15, fill: '#15803d' });
    s += T(269, 134, 'N · đo lực kế', 'N · spring scale', { size: 15, fill: INK });
    return svgWrap(360, 192, s);
  }

  /* Why step 2: Direction of Earth's gravity */
  function picGravityDir() {
    var s = T(180, 22, 'Lực hút của Trái Đất hướng thẳng xuống', 'Earth pulls vertically downward', { size: 15, weight: 800 });
    s += '<circle cx="110" cy="84" r="18" fill="#fecaca" stroke="' + RED + '" stroke-width="2.2"/>';
    s += '<line x1="110" y1="102" x2="110" y2="152" stroke="' + RED + '" stroke-width="3.2"/>';
    s += '<polygon points="103,146 117,146 110,160" fill="' + RED + '"/>';
    s += '<line x1="36" y1="168" x2="184" y2="168" stroke="#64748b" stroke-width="3"/>';
    s += T(260, 94, 'Phương thẳng đứng', 'Vertical line', { size: 15, fill: RED });
    s += T(260, 138, 'Chiều từ trên xuống', 'Downward', { size: 15, fill: INK });
    return svgWrap(360, 188, s);
  }

  /* Why step 3: Same 1 kg on 3 worlds (SGK Table 43.1) */
  function picPlanets() {
    var s = T(180, 22, 'Vật 1 kg có "trọng lượng" khác nhau', '1 kg has different weights', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Trái Đất', 'Earth'),   d: '9,8 N', c: BLUE },
      { x: 128, t: q('Hỏa tinh', 'Mars'),    d: '3,6 N', c: ORANGE },
      { x: 242, t: q('Mặt Trăng', 'Moon'),   d: '1,7 N', c: GREEN }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += '<text x="' + (c.x + 52) + '" y="146" text-anchor="middle" font-size="17" font-weight="800" fill="' + INK + '">' + c.d + '</text>';
    });
    return svgWrap(360, 186, s);
  }

  /* Connect figure: Measuring mass vs Measuring weight */
  function picConnectTools() {
    var s = T(180, 22, 'Cân đo khối lượng · Lực kế đo trọng lượng', 'Balance for mass · Spring scale for weight', { size: 15, weight: 800 });
    s += '<rect x="14" y="62" width="154" height="108" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(91, 92, 'Cân (Bài 5)', 'Balance', { size: 15, fill: '#1d4ed8' });
    s += T(91, 134, 'Đo m (kg, g)', 'Measures m', { size: 15, fill: INK });
    s += '<rect x="192" y="62" width="154" height="108" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(269, 92, 'Lực kế (Bài 42)', 'Spring scale', { size: 15, fill: '#15803d' });
    s += T(269, 134, 'Đo P (N)', 'Measures P', { size: 15, fill: INK });
    return svgWrap(360, 188, s);
  }

  /* Apply figure: P ≈ 10 m formula card */
  function picFormula() {
    var s = T(180, 24, 'Liên hệ gần đúng trên Trái Đất', 'Approximate Earth relation', { size: 16, weight: 800 });
    s += '<rect x="34" y="66" width="292" height="58" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += '<text x="180" y="103" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">P (N) ≈ 10 × m (kg)</text>';
    s += T(180, 152, 'Đổi gam ra kg trước khi nhân 10', 'Convert grams to kg first', { size: 15, fill: INK });
    return svgWrap(360, 188, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Khối lượng', 'Mass'),     n: q('lượng chất · kg · không đổi nơi đặt', 'amount of matter · kg · constant'), c: BLUE },
      { t: q('Trọng lượng', 'Weight'),  n: q('lực hút Trái Đất · N · P ≈ 10 m', 'Earth pull · N · P ≈ 10 m'),           c: GREEN },
      { t: q('Hấp dẫn', 'Gravity'),     n: q('mọi vật có khối lượng đều hút nhau', 'all masses attract each other'),      c: ORANGE }
    ];
    var s = T(180, 24, 'Sơ đồ Khối lượng & Trọng lượng', 'Mass, Weight & Gravity map', { size: 16, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'p6-weight-gravity',
    version: 1,
    minutes: 30,
    summary: q(
      'Cùng một bộ đồ phi hành gia nặng 50 kg, vì sao lên Mặt Trăng lại bước đi nhẹ nhàng hơn nhiều so với trên Trái Đất?',
      'Why does the same 50 kg spacesuit feel much lighter on the Moon than on Earth?'
    ),

    terms: [
      { vi: 'khối lượng', en: 'mass', note: q('số đo lượng chất của vật, đơn vị kilôgam (kg), đo bằng cân, không có phương chiều', 'measure of amount of matter in kilograms (kg), measured by a balance, no direction') },
      { vi: 'lực hấp dẫn', en: 'gravitational force', note: q('lực hút giữa mọi vật có khối lượng với nhau, phụ thuộc vào khối lượng các vật', 'attractive force between all objects with mass') },
      { vi: 'trọng lượng', en: 'weight', note: q('độ lớn lực hút của Trái Đất tác dụng lên vật, kí hiệu P, đơn vị niutơn (N), đo bằng lực kế', 'magnitude of Earth’s gravitational pull on an object, symbol P, unit newton (N)') },
      { vi: 'lực hút của Trái Đất', en: 'Earth’s gravitational pull', note: q('có phương thẳng đứng, chiều từ trên xuống dưới, làm mọi vật thả ra đều rơi xuống', 'acts vertically downward, causing released objects to fall') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Trọng lượng, lực hấp dẫn', en: 'Weight and gravity' }, url: 'https://www.youtube.com/watch?v=Pn5RoxtrmkI' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Khối lượng và trọng lượng', en: 'Mass and weight' }, url: 'https://www.youtube.com/watch?v=KGFOkIWiqro' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Lực hấp dẫn', en: 'Gravity' }, url: 'https://www.youtube.com/watch?v=voNLYr2HN2Q' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Mass vs weight on Earth and Moon for kids (tiếng Anh)', 'Mass vs weight (English)'), url: search('mass vs weight gravity Earth and Moon for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Measuring weight with a spring scale (tiếng Anh)', 'Spring scale weight (English)'), url: search('measuring weight in newtons spring scale kids') }
    ],

    steps: {
      hook: {
        scenario: q('Bộ trang phục của các nhà du hành vũ trụ có khối lượng khoảng 50 kg — rất nặng trên Trái Đất. Thế nhưng trên Mặt Trăng, họ lại có thể bước nhảy khá nhẹ nhàng!',
          'An astronaut’s spacesuit has a mass of about 50 kg—very heavy on Earth. Yet on the Moon, astronauts can hop around quite easily!'),
        figure: { svg: picHook(), alt: q('Lực hút của Trái Đất mạnh hơn nhiều so với lực hút của Mặt Trăng.', 'Earth’s gravitational pull is much stronger than the Moon’s.') },
        text: q('Điều gì đã thay đổi khi nhà du hành mang bộ đồ 50 kg từ Trái Đất lên Mặt Trăng?', 'What changed when the astronaut brought the 50 kg suit from Earth to the Moon?'),
        prompt: q('Khi lên Mặt Trăng, khối lượng và lực hút tác dụng lên bộ đồ 50 kg thay đổi thế nào?', 'On the Moon, how do the mass and gravitational pull on the 50 kg suit change?'),
        options: [
          { text: q('Khối lượng giảm đi nhưng lực hút giữ nguyên', 'Mass decreases while gravitational pull stays the same') },
          { text: q('Khối lượng vẫn là 50 kg; lực hút của Mặt Trăng nhỏ hơn nhiều', 'Mass stays 50 kg; the Moon’s pull is much weaker') },
          { text: q('Trên Mặt Trăng hoàn toàn không có lực hấp dẫn', 'The Moon has zero gravitational pull at all') }
        ],
        answer: 1,
        reveal: q('Lượng chất tạo nên bộ đồ không đổi nên khối lượng vẫn là 50 kg. Tuy nhiên lực hấp dẫn của Mặt Trăng nhỏ hơn nhiều so với Trái Đất nên trọng lượng giảm mạnh!',
          'The amount of matter stays 50 kg, so mass does not change. Because the Moon’s gravity is much weaker, the suit’s weight is far smaller!')
      },

      explore: {
        intro: q('Chọn các vật có khối lượng khác nhau treo lên lực kế để thấy mối liên hệ giữa trọng lượng P (N) và khối lượng m (kg).',
          'Pick objects of different masses to hang on the spring scale and observe how weight P (N) relates to mass m (kg).'),
        widget: 'p6-weight-gravity/spring-scale',
        tasks: [
          { id: 'try-two', auto: true, text: q('Treo thử ít nhất 2 vật có khối lượng khác nhau lên lực kế.', 'Hang at least 2 objects of different masses on the scale.') },
          { id: 'try-all', auto: true, text: q('Thử đủ cả 4 vật để kiểm chứng quy luật P ≈ 10 × m.', 'Test all 4 objects to verify the rule P ≈ 10 × m.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Khối lượng, trọng lượng và lực hấp dẫn', 'Mass, weight, and gravitational force'),
            items: [
              {
                svg: picMassWeight(),
                alt: q('Khối lượng đo lượng chất (kg, cân); trọng lượng là độ lớn lực hút Trái Đất (N, lực kế).', 'Mass measures matter (kg, balance); weight is Earth’s pull (N, spring scale).'),
                text: q('Khối lượng đo lượng chất (kg, bằng cân); trọng lượng là độ lớn lực hút Trái Đất (N, bằng lực kế).', 'Mass measures matter (kg, balance); weight is Earth’s gravitational pull (N, spring scale).')
              },
              {
                svg: picGravityDir(),
                alt: q('Lực hút của Trái Đất có phương thẳng đứng, chiều từ trên xuống dưới.', 'Earth’s gravity acts vertically downward.'),
                text: q('Lực hút Trái Đất có phương thẳng đứng, chiều từ trên xuống; trọng lượng P (N) gần bằng 10 lần khối lượng m (kg).', 'Earth pulls vertically downward; weight P (N) is approximately 10 times mass m (kg).')
              },
              {
                svg: picPlanets(),
                alt: q('Cùng vật 1 kg: trên Trái Đất 9,8 N, Hỏa tinh 3,6 N, Mặt Trăng 1,7 N.', 'Same 1 kg: Earth 9.8 N, Mars 3.6 N, Moon 1.7 N.'),
                text: q('Mọi vật có khối lượng đều hút nhau; vật 1 kg có trọng lượng khác nhau trên mỗi thiên thể.', 'All masses attract each other; a 1 kg object has different weights on each world.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Đừng nhầm khối lượng và trọng lượng là một! Khối lượng (kg) không đổi dù đặt vật ở Trái Đất hay Mặt Trăng; chỉ trọng lượng (N) thay đổi theo lực hút của thiên thể.',
              'Mass and weight are NOT the same! Mass (kg) stays unchanged on Earth or the Moon; only weight (N) changes with the celestial body’s pull.')
          },
          {
            type: 'check',
            question: {
              id: 'p6wg-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Khái niệm nào mô tả đúng trọng lượng của một vật trên Trái Đất?',
                'Which statement accurately defines an object’s weight on Earth?'),
              options: [
                { text: q('Độ lớn lực hút của Trái Đất tác dụng lên vật', 'The magnitude of Earth’s gravitational pull on the object'), correct: true, feedback: q('Chính xác! Trọng lượng P là độ lớn lực hút của Trái Đất tác dụng lên vật, đo bằng niutơn (N).', 'Correct! Weight P is the magnitude of Earth’s pull on the object, measured in newtons (N).') },
                { text: q('Số đo lượng chất chứa bên trong vật tính theo đơn vị kilôgam', 'The amount of matter inside an object measured in kilograms'), feedback: q('Số đo lượng chất tính bằng kilôgam là khối lượng, không phải trọng lượng.', 'Amount of matter in kilograms is mass, not weight.') },
                { text: q('Thể tích không gian mà vật đó chiếm chỗ khi thả chìm vào nước', 'The volume of space an object occupies when submerged in water'), feedback: q('Đó là thể tích, không phải trọng lượng.', 'That is volume, not weight.') }
              ],
              explain: q('Trọng lượng là độ lớn lực hút của Trái Đất tác dụng lên vật, đơn vị niutơn (N).', 'Weight is the magnitude of Earth’s gravitational pull on an object, measured in newtons (N).')
            }
          },
          {
            type: 'check',
            question: {
              id: 'p6wg-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Lực hút của Trái Đất tác dụng lên một quả táo đang rơi có phương và chiều như thế nào?',
                'What are the line of action and direction of Earth’s gravitational pull on a falling apple?'),
              options: [
                { text: q('Phương thẳng đứng, chiều từ trên xuống dưới', 'Vertical line, pointing downward'), correct: true, feedback: q('Chuẩn xác! Mọi vật thả rơi tự do đều rơi thẳng xuống nhờ lực hút Trái Đất hướng thẳng đứng từ trên xuống.', 'Spot on! Earth’s pull acts vertically downward.') },
                { text: q('Phương nằm ngang, chiều hướng từ trái sang phải', 'Horizontal line, pointing from left to right'), feedback: q('Vật rơi thẳng xuống đất chứ không bay ngang.', 'Objects fall straight down, not sideways.') },
                { text: q('Phương thẳng đứng, chiều hướng từ dưới lên trên trời', 'Vertical line, pointing upward into the sky'), feedback: q('Lực hút của Trái Đất kéo vật xuống dưới, không đẩy lên trên.', 'Gravity pulls objects downward, not upward.') }
              ],
              explain: q('Lực hút của Trái Đất có phương thẳng đứng, chiều từ trên xuống dưới.', 'Earth’s gravitational pull is vertical and directed downward.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ tóm tắt khối lượng, trọng lượng và lực hấp dẫn.', 'Overview map of mass, weight, and gravity.') },
        keyPoints: [
          { svg: picMassWeight(), alt: q('Khối lượng và trọng lượng.', 'Mass vs weight.'), text: q('Khối lượng (kg, cân) khác trọng lượng (N, lực kế).', 'Mass (kg, balance) differs from weight (N, spring scale).') },
          { svg: picGravityDir(), alt: q('Chiều lực hút.', 'Direction of gravity.'), text: q('Lực hút Trái Đất thẳng đứng xuống; P ≈ 10 m.', 'Earth pulls vertically down; P ≈ 10 m.') },
          { svg: picPlanets(), alt: q('Lực hấp dẫn trên thiên thể.', 'Weight on worlds.'), text: q('Mọi vật có khối lượng đều hút nhau (hấp dẫn).', 'All masses attract each other via gravity.') }
        ],
        links: [
          { lesson: 'p6-spring', note: q('Ôn lại Bài 40–42 (Lực kế và đơn vị lực niutơn) để đọc đúng số chỉ trọng lượng P trên lực kế.', 'Review Lessons 40–42 (Spring scale and newtons) to read weight P accurately.') },
          { lesson: 'p6-measuring', note: q('Liên hệ phép đo khối lượng bằng cân (kg, g) để phân biệt rõ với phép đo trọng lượng bằng lực kế.', 'Connect mass measurement with a balance (kg, g) to contrast with weight.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p6wg-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectTools(), alt: q('Cân đo khối lượng (kg, g); lực kế đo trọng lượng (N).', 'Balance measures mass (kg, g); spring scale measures weight (N).') },
            prompt: q('Liên hệ Bài đo khối lượng và Bài lực kế: cặp dụng cụ — đại lượng — đơn vị nào sau đây ghép ĐÚNG?',
              'Connecting mass measurement and spring scales: which tool — quantity — unit match is CORRECT?'),
            options: [
              { text: q('Lực kế — Trọng lượng — niutơn (N)', 'Spring scale — Weight — newton (N)'), correct: true, feedback: q('Đúng rồi! Cân đo khối lượng (kg), còn lực kế đo trọng lượng (N).', 'Right! A balance measures mass (kg), while a spring scale measures weight (N).') },
              { text: q('Lực kế — Khối lượng — kilôgam (kg) và không có chiều', 'Spring scale — Mass — kilogram (kg) with no direction'), feedback: q('Lực kế dùng để đo lực (trọng lượng tính bằng N), còn cân mới đo khối lượng (kg).', 'A spring scale measures force/weight in N; a balance measures mass in kg.') },
              { text: q('Cân đĩa — Trọng lượng — niutơn (N) hướng thẳng xuống', 'Pan balance — Weight — newton (N) pointing down'), feedback: q('Cân đo khối lượng (đơn vị kg, g), không đo trực tiếp bằng đơn vị niutơn.', 'A balance measures mass in kg or g, not weight in newtons.') },
              { text: q('Thước mét — Trọng lượng — niutơn (N) theo phương ngang', 'Metre ruler — Weight — newton (N) horizontally'), feedback: q('Thước mét đo chiều dài, không đo trọng lượng.', 'A metre ruler measures length, not weight.') }
            ],
            explain: q('Cân đo khối lượng (kg); lực kế đo trọng lượng (N).', 'Balances measure mass (kg); spring scales measure weight (N).')
          },
          {
            id: 'p6wg-p2',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picFormula(), alt: q('Công thức gần đúng P ≈ 10 × m (với m tính bằng kg).', 'Approximate relation P ≈ 10 × m (with m in kg).') },
            prompt: q('Một chồng sách có khối lượng 1,5 kg. Dùng liên hệ gần đúng trong SGK, trọng lượng của chồng sách trên Trái Đất gần bằng bao nhiêu?',
              'A stack of books has a mass of 1.5 kg. Using the textbook relation, what is its approximate weight on Earth?'),
            options: [
              { text: q('15 N', '15 N'), correct: true, feedback: q('Tuyệt vời! P ≈ 10 × 1,5 = 15 N.', 'Great! P ≈ 10 × 1.5 = 15 N.') },
              { text: q('1,5 N', '1.5 N'), feedback: q('Bạn quên nhân 10 rồi: số đo trọng lượng (N) gần bằng 10 lần số đo khối lượng (kg).', 'You forgot to multiply by 10: weight in N is about 10 times mass in kg.') },
              { text: q('150 N', '150 N'), feedback: q('Bạn nhân nhầm với 100; trên Trái Đất chỉ nhân gần đúng với 10 (10 × 1,5 = 15 N).', 'You multiplied by 100 by mistake; multiply by 10 (10 × 1.5 = 15 N).') },
              { text: q('0,15 N', '0.15 N'), feedback: q('Không chia cho 10; trọng lượng P ≈ 10 × m = 15 N.', 'Do not divide by 10; P ≈ 10 × m = 15 N.') }
            ],
            explain: q('Với m = 1,5 kg, trọng lượng P ≈ 10 × 1,5 = 15 N.', 'For m = 1.5 kg, weight P ≈ 10 × 1.5 = 15 N.')
          },
          {
            id: 'p6wg-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn Minh nói: "Một tảng đá nặng 12 kg trên Trái Đất, nếu đưa lên Mặt Trăng thì khối lượng của nó chỉ còn khoảng 2 kg." Minh nhầm ở đâu?',
              'Minh says: "A 12 kg rock on Earth will have a mass of only about 2 kg on the Moon." What is Minh’s mistake?'),
            options: [
              { text: q('Khối lượng vẫn là 12 kg; chỉ trọng lượng (lực hút) mới giảm đi', 'Mass stays 12 kg; only weight (gravitational pull) decreases'), correct: true, feedback: q('Rất tốt! Lượng chất trong tảng đá không đổi khi đổi nơi đặt, nên khối lượng luôn giữ nguyên.', 'Well done! The amount of matter does not change with location, so mass remains unchanged.') },
              { text: q('Khối lượng tảng đá sẽ tăng gấp nhiều lần khi lên Mặt Trăng', 'The rock’s mass increases many times on the Moon'), feedback: q('Khối lượng không tăng cũng không giảm khi đưa tới thiên thể khác.', 'Mass neither increases nor decreases on another celestial body.') },
              { text: q('Tảng đá trên Mặt Trăng không còn chịu bất kì lực hấp dẫn nào', 'The rock experiences zero gravity on the Moon'), feedback: q('Mặt Trăng vẫn có lực hấp dẫn (khoảng 1,7 N cho mỗi 1 kg), chỉ yếu hơn Trái Đất.', 'The Moon still exerts gravity (1.7 N per 1 kg), just weaker than Earth.') },
              { text: q('Minh nói đúng vì đơn vị của trọng lượng chính là kilôgam (kg)', 'Minh is right because weight is measured in kilograms (kg)'), feedback: q('Đơn vị của trọng lượng là niutơn (N), còn kilôgam (kg) là đơn vị của khối lượng.', 'Weight is in newtons (N); kilograms (kg) measure mass.') }
            ],
            explain: q('Khối lượng không đổi theo vị trí; lên Mặt Trăng chỉ có trọng lượng giảm do lực hấp dẫn nhỏ hơn.', 'Mass is invariant with location; only weight decreases on the Moon due to weaker gravity.')
          },
          {
            id: 'p6wg-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Một túi nho có khối lượng 300 g. Trọng lượng của túi nho đó trên Trái Đất gần bằng bao nhiêu niutơn?',
              'A bag of grapes has a mass of 300 g. What is its approximate weight on Earth in newtons?'),
            options: [
              { text: q('3 N', '3 N'), correct: true, feedback: q('Chuẩn xác! Đổi 300 g = 0,3 kg, suy ra P ≈ 10 × 0,3 = 3 N.', 'Spot on! Convert 300 g = 0.3 kg, so P ≈ 10 × 0.3 = 3 N.') },
              { text: q('3 000 N', '3 000 N'), feedback: q('Bạn quên đổi gam sang kilôgam trước khi nhân 10 rồi! 300 g = 0,3 kg.', 'Remember to convert grams to kilograms first: 300 g = 0.3 kg.') },
              { text: q('30 N', '30 N'), feedback: q('30 N tương ứng với vật có khối lượng 3 kg, không phải 300 g.', '30 N corresponds to 3 kg, not 300 g.') },
              { text: q('0,3 N', '0.3 N'), feedback: q('0,3 là khối lượng tính bằng kg; cần nhân 10 để ra trọng lượng 3 N.', '0.3 is the mass in kg; multiply by 10 to get 3 N.') }
            ],
            explain: q('Đổi 300 g = 0,3 kg → P ≈ 10 × 0,3 = 3 N.', 'Convert 300 g = 0.3 kg → P ≈ 10 × 0.3 = 3 N.')
          },
          {
            id: 'p6wg-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Theo Bảng 43.1 SGK, vật 1 kg chịu lực hấp dẫn 9,8 N trên Trái Đất, 3,6 N trên Hỏa tinh và 1,7 N trên Mặt Trăng. Nếu đưa cùng một hộp dụng cụ từ Trái Đất sang Hỏa tinh thì số chỉ lực kế sẽ thay đổi thế nào?',
              'Per Textbook Table 43.1, 1 kg weighs 9.8 N on Earth, 3.6 N on Mars, and 1.7 N on the Moon. If you move a toolbox from Earth to Mars, how does the spring-scale reading change?'),
            options: [
              { text: q('Giảm xuống nhỏ hơn trên Trái Đất nhưng vẫn lớn hơn trên Mặt Trăng', 'Drops below the Earth reading, yet stays larger than on the Moon'), correct: true, feedback: q('Hoàn toàn đúng! Vì 1,7 N < 3,6 N < 9,8 N nên lực hút trên Hỏa tinh nhỏ hơn Trái Đất nhưng lớn hơn Mặt Trăng.', 'Exactly! Since 1.7 N < 3.6 N < 9.8 N, Mars’s pull is weaker than Earth’s but stronger than the Moon’s.') },
              { text: q('Giữ nguyên y hệt như trên Trái Đất vì khối lượng hộp không đổi', 'Stays identical to Earth because the toolbox’s mass is unchanged'), feedback: q('Khối lượng không đổi nhưng lực hấp dẫn của Hỏa tinh yếu hơn Trái Đất nên số chỉ lực kế giảm.', 'Mass stays constant, but Mars pulls less strongly, so weight drops.') },
              { text: q('Tăng vọt lớn hơn cả trên Trái Đất do Hỏa tinh ở xa Mặt Trời hơn', 'Increases above Earth’s reading because Mars is farther from the Sun'), feedback: q('Lực hút trên Hỏa tinh (3,6 N/kg) nhỏ hơn trên Trái Đất (9,8 N/kg).', 'Mars’s gravity (3.6 N/kg) is weaker than Earth’s (9.8 N/kg).') },
              { text: q('Giảm về đúng bằng 0 N nên hộp dụng cụ lơ lửng không rơi', 'Drops to exactly 0 N so the toolbox floats without falling'), feedback: q('Hỏa tinh vẫn hút vật với lực 3,6 N cho mỗi 1 kg.', 'Mars still pulls with 3.6 N per 1 kg.') }
            ],
            explain: q('Trọng lượng trên Hỏa tinh (3,6 N/kg) nhỏ hơn Trái Đất (9,8 N/kg) nhưng lớn hơn Mặt Trăng (1,7 N/kg).', 'Weight on Mars (3.6 N/kg) is smaller than on Earth (9.8 N/kg) but larger than on the Moon (1.7 N/kg).')
          },
          {
            id: 'p6wg-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Trái Đất hút quả táo làm quả táo rơi xuống. Quả táo có tác dụng lực hấp dẫn hút lại Trái Đất không?',
              'Earth pulls an apple downward. Does the apple also exert a gravitational pull on Earth?'),
            options: [
              { text: q('Có, vì mọi vật có khối lượng đều hút lẫn nhau', 'Yes, because all objects with mass attract each other'), correct: true, feedback: q('Chính xác! Mọi vật có khối lượng đều hút lẫn nhau (lực hấp dẫn); quả táo cũng hút Trái Đất.', 'Correct! All objects with mass attract one another; the apple pulls Earth too.') },
              { text: q('Không, chỉ những hành tinh khổng lồ mới tạo ra lực hấp dẫn', 'No, only giant planets can exert gravitational force'), feedback: q('Mọi vật có khối lượng đều có lực hấp dẫn hút nhau, dù rất nhỏ.', 'Every object with mass exerts gravitational attraction.') },
              { text: q('Không, quả táo chỉ bị đẩy xuống nhờ gió thổi từ trên cây', 'No, the apple is only pushed down by wind from the tree'), feedback: q('Quả táo rơi nhờ lực hút của Trái Đất (lực hấp dẫn).', 'The apple falls due to Earth’s gravitational pull.') },
              { text: q('Chỉ khi quả táo chạm đất thì mới bắt đầu xuất hiện lực hấp dẫn', 'Gravity only begins after the apple touches the ground'), feedback: q('Lực hấp dẫn là lực không tiếp xúc, luôn tồn tại giữa các vật có khối lượng.', 'Gravity is a non-contact force present even while the apple is in mid-air.') }
            ],
            explain: q('Mọi vật có khối lượng đều hút lẫn nhau bằng lực hấp dẫn, nên quả táo cũng hút Trái Đất.', 'All objects with mass attract each other via gravity, so the apple also attracts Earth.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng kiến thức về khối lượng, trọng lượng và lực hấp dẫn để giải thích tình huống đời sống và chọn dụng cụ đo phù hợp.',
          'Apply mass, weight, and gravity to real-world situations and choosing the right measuring instrument.'),
        figure: { svg: picPlanets(), alt: q('So sánh lực hấp dẫn lên vật 1 kg ở Trái Đất, Hỏa tinh và Mặt Trăng.', 'Comparing gravitational pull on 1 kg on Earth, Mars, and the Moon.') },
        mission: q('Xem nhãn khối lượng tịnh (tính bằng g hoặc kg) trên 2 món đồ ở bếp rồi ước lượng trọng lượng P (N) của chúng trên Trái Đất.',
          'Read the net mass label (g or kg) on 2 kitchen items and estimate their weight P (N) on Earth.'),
        questions: [
          {
            id: 'p6wg-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picFormula(), alt: q('Công thức ước lượng P ≈ 10 × m.', 'Estimating weight P ≈ 10 × m.') },
            prompt: q('Em có một lực kế giới hạn đo 5 N. Em có nên treo một chai nước đầy có khối lượng 1 kg vào lực kế này không? Vì sao?',
              'You have a spring scale with a 5 N maximum limit. Should you hang a full 1 kg water bottle on it? Why?'),
            options: [
              { text: q('Không nên, vì trọng lượng chai nước khoảng 10 N, vượt quá giới hạn 5 N', 'No, because the bottle weighs about 10 N, exceeding the 5 N limit'), correct: true, feedback: q('Rất tinh ý! Vật 1 kg có trọng lượng gần bằng 10 N, treo vào lực kế 5 N có thể làm hỏng lò xo.', 'Smart! A 1 kg bottle weighs ~10 N, which exceeds 5 N and can damage the spring.') },
              { text: q('Nên treo, vì số 1 nhỏ hơn số 5 nên hoàn toàn nằm trong giới hạn đo', 'Yes, because 1 is smaller than 5 so it fits well inside the limit'), feedback: q('Cẩn thận đơn vị! 1 kg ứng với khoảng 10 N, lớn gấp đôi giới hạn 5 N.', 'Watch the units! 1 kg corresponds to ~10 N, double the 5 N limit.') },
              { text: q('Nên treo, vì lực kế chỉ đo khối lượng chứ không chịu tác dụng của lực hút', 'Yes, because a spring scale only measures mass and ignores gravity'), feedback: q('Lực kế đo trọng lượng (độ lớn lực hút Trái Đất) tính bằng niutơn.', 'A spring scale measures weight (gravitational pull) in newtons.') },
              { text: q('Không nên, vì nước lỏng bên trong chai hoàn toàn không có trọng lượng', 'No, because liquid water inside a bottle has zero weight'), feedback: q('Nước có khối lượng nên vẫn chịu lực hút của Trái Đất và có trọng lượng.', 'Water has mass, so Earth pulls on it and gives it weight.') }
            ],
            explain: q('Chai nước 1 kg có trọng lượng khoảng 10 N > 5 N, vượt quá giới hạn đo của lực kế.', 'A 1 kg bottle weighs about 10 N > 5 N, exceeding the spring scale’s limit.')
          },
          {
            id: 'p6wg-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Khi một chiếc thuyền bị nước tràn vào đầy khoang và chìm dần xuống đáy sông, lực nào đã kéo chiếc thuyền đi xuống?',
              'When water floods a boat and it sinks toward the riverbed, which force pulls the boat downward?'),
            options: [
              { text: q('Lực hút của Trái Đất', 'Earth’s gravitational pull'), correct: true, feedback: q('Chuẩn luôn! Lực kéo vật chìm thẳng xuống dưới là lực hút của Trái Đất.', 'Right on! The downward pull sinking the flooded boat is Earth’s gravity.') },
              { text: q('Lực đẩy của dòng nước chảy theo phương nằm ngang', 'The horizontal push of the flowing river current'), feedback: q('Dòng nước đẩy thuyền trôi ngang, còn lực hút Trái Đất kéo thuyền xuống dưới.', 'The river current pushes sideways; gravity pulls downward.') },
              { text: q('Lực đàn hồi của mái chèo gỗ đặt ở trên khoang thuyền', 'The elastic force of wooden oars resting inside the boat'), feedback: q('Lực hút của Trái Đất mới kéo thuyền nặng nước chìm xuống.', 'Earth’s gravitational pull drags the heavy boat down.') },
              { text: q('Lực gió thổi từ dưới đáy sông hướng thẳng lên mặt nước', 'Wind blowing upward from the riverbed to the surface'), feedback: q('Không có gió từ đáy sông; chính lực hút Trái Đất kéo thuyền xuống.', 'Earth’s gravity pulls the boat downward.') }
            ],
            explain: q('Lực hút của Trái Đất kéo chiếc thuyền ngập nước chìm xuống dưới.', 'Earth’s gravitational pull draws the waterlogged boat downward.')
          },
          {
            id: 'p6wg-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Nêu 2 điểm khác nhau giữa khối lượng và trọng lượng của một vật (về ý nghĩa, đơn vị hoặc dụng cụ đo) và giải thích vì sao nhà du hành mặc đồ 50 kg vẫn đi lại dễ dàng trên Mặt Trăng.',
              'State 2 differences between mass and weight (meaning, unit, or tool) and explain why an astronaut in a 50 kg suit moves easily on the Moon.'),
            points: [
              q('Khối lượng: lượng chất, đơn vị kg, đo bằng cân; trọng lượng: lực hút Trái Đất, N, lực kế', 'Mass: matter, kg, balance; weight: Earth’s pull, N, spring scale'),
              q('Lên Mặt Trăng khối lượng bộ đồ vẫn là 50 kg (không đổi)', 'On the Moon, the suit’s mass stays 50 kg (unchanged)'),
              q('Lực hấp dẫn của Mặt Trăng nhỏ hơn Trái Đất nên trọng lượng nhẹ hơn nhiều', 'Moon’s gravity is weaker than Earth’s, so weight is much smaller')
            ],
            model: q('Khối lượng là lượng chất (đơn vị kg, đo bằng cân), còn trọng lượng là độ lớn lực hút của Trái Đất (đơn vị N, đo bằng lực kế). Lên Mặt Trăng, khối lượng bộ đồ vẫn là 50 kg nhưng lực hấp dẫn của Mặt Trăng nhỏ hơn nhiều nên trọng lượng giảm mạnh, giúp nhà du hành đi lại dễ dàng.',
              'Mass measures matter (kg, balance), whereas weight is Earth’s gravitational pull (N, spring scale). On the Moon, the suit’s mass stays 50 kg, but the Moon’s weaker gravity makes its weight much smaller, so astronauts move easily.'),
            explain: q('Phân biệt khối lượng (kg, cân, không đổi) với trọng lượng (N, lực kế, phụ thuộc lực hấp dẫn).', 'Distinguish mass (kg, balance, invariant) from weight (N, spring scale, depends on gravity).')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-wg-mass', front: q('Khối lượng là gì? Đơn vị và dụng cụ đo?', 'What is mass? Its unit and measuring tool?'), back: q('Số đo lượng chất của vật; đơn vị kilôgam (kg); đo bằng cân; không có phương chiều.', 'Amount of matter in an object; unit kilogram (kg); measured with a balance; no direction.'), figure: { svg: picMassWeight(), alt: q('Khối lượng và trọng lượng.', 'Mass vs weight.') } },
          { id: 'r-wg-wgt', front: q('Trọng lượng là gì? Kí hiệu, đơn vị và dụng cụ đo?', 'What is weight? Symbol, unit, and tool?'), back: q('Độ lớn lực hút của Trái Đất tác dụng lên vật; kí hiệu P; đơn vị niutơn (N); đo bằng lực kế.', 'Magnitude of Earth’s gravitational pull; symbol P; unit newton (N); measured with a spring scale.'), figure: { svg: picConnectTools(), alt: q('Cân và lực kế.', 'Balance and spring scale.') } },
          { id: 'r-wg-dir', front: q('Lực hút của Trái Đất có phương và chiều như thế nào?', 'What are the line and direction of Earth’s gravitational pull?'), back: q('Phương thẳng đứng, chiều từ trên xuống dưới.', 'Vertical line, directed downward.'), figure: { svg: picGravityDir(), alt: q('Chiều lực hút Trái Đất.', 'Direction of Earth gravity.') } },
          { id: 'r-wg-rel', front: q('Mối liên hệ gần đúng giữa trọng lượng P và khối lượng m trên Trái Đất?', 'What is the approximate relation between weight P and mass m on Earth?'), back: q('P (tính bằng N) ≈ 10 × m (tính bằng kg). Nhớ đổi g ra kg trước khi tính.', 'P (in N) ≈ 10 × m (in kg). Convert grams to kg first.'), figure: { svg: picFormula(), alt: q('Công thức P ≈ 10m.', 'Formula P ≈ 10m.') } },
          { id: 'r-wg-grav', front: q('Lực hấp dẫn là gì? Trọng lượng trên Trái Đất và Mặt Trăng giống hay khác nhau?', 'What is gravitational force? Is weight the same on Earth and the Moon?'), back: q('Lực hút giữa mọi vật có khối lượng. Cùng vật 1 kg: Trái Đất 9,8 N, Hỏa tinh 3,6 N, Mặt Trăng 1,7 N.', 'Attraction between all masses. For 1 kg: Earth 9.8 N, Mars 3.6 N, Moon 1.7 N.'), figure: { svg: picPlanets(), alt: q('Trọng lượng trên các thiên thể.', 'Weight on celestial bodies.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
