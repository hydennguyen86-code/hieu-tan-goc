/* p7-periscope - Làm kính tiềm vọng: đặt gương nghiêng bao nhiêu độ?
 * (Liên môn KHTN 7 Phản xạ ánh sáng x Toán 7 Góc, đường thẳng song song).
 * Original text, problems and exact-angle SVG figures; aligned with KHTN 7 KNTT & Toán 7 KNTT.
 * All mirror angles in student cardboard builds are assumed (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', TEAL = '#0f766e';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function line(x1, y1, x2, y2, color, w, extra) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }
  function mPts(cx, cy, deg, halfL) {
    var rad = (deg * Math.PI) / 180;
    return { x1: r1(cx - halfL * Math.cos(rad)), y1: r1(cy - halfL * Math.sin(rad)), x2: r1(cx + halfL * Math.cos(rad)), y2: r1(cy + halfL * Math.sin(rad)) };
  }

  /* Hook figure (400 x 268): 30° mirror (exact 60° reflected ray) vs 45° mirror (exact 90° straight down). No answer text! */
  var figHook = (function () {
    var m30 = mPts(132, 114, 30, 26);
    var m45 = mPts(326, 114, 45, 26);
    return card(
      '<rect x="10" y="10" width="184" height="244" rx="12" fill="#fff" stroke="#fca5a5" stroke-width="2"/>' +
      B(102, 34, 'Gương trên 30°', 'Top mirror 30°', 18, RED) +
      '<path d="M24,94 L162,94 L162,210 M24,134 L102,134 L102,210" fill="none" stroke="#94a3b8" stroke-width="3"/>' +
      line(28, 114, 132, 114, '#eab308', 3.5, 'data-hook-in30="1"') +
      line(m30.x1, m30.y1, m30.x2, m30.y2, BLUE, 6, 'data-hook-m30="1"') +
      B(102, 232, 'Ống thử 1 (giả sử)', 'Test 1 (assumed)', 18, INK) +

      '<rect x="206" y="10" width="184" height="244" rx="12" fill="#fff" stroke="#86efac" stroke-width="2"/>' +
      B(298, 34, 'Gương trên 45°', 'Top mirror 45°', 18, GREEN) +
      '<path d="M220,94 L356,94 L356,210 M220,134 L296,134 L296,210" fill="none" stroke="#94a3b8" stroke-width="3"/>' +
      line(224, 114, 326, 114, '#eab308', 3.5, 'data-hook-in45="1"') +
      line(m45.x1, m45.y1, m45.x2, m45.y2, BLUE, 6, 'data-hook-m45="1"') +
      B(298, 232, 'Ống thử 2 (giả sử)', 'Test 2 (assumed)', 18, INK),
      268
    );
  })();

  /* Why picture 1: Two-mirror periscope path (M1 = 45° down to M2 = 45° out horizontally) */
  var picMirror45 = (function () {
    var m1 = mPts(196, 86, 45, 32);
    var m2 = mPts(196, 186, 45, 32);
    return card(
      '<rect x="12" y="12" width="376" height="236" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
      B(200, 36, 'Đường tia qua hai gương 45°', 'Ray path across two 45° mirrors', 18, BLUE) +
      line(42, 86, 196, 86, '#eab308', 3.5) +
      line(196, 86, 196, 186, '#f59e0b', 3.5) +
      line(196, 186, 354, 186, GREEN, 3.5) +
      line(m1.x1, m1.y1, m1.x2, m1.y2, BLUE, 6) +
      line(m2.x1, m2.y1, m2.x2, m2.y2, TEAL, 6) +
      F(286, 92, 'M1: 45°', BLUE, 18) +
      F(108, 192, 'M2: 45°', TEAL, 18) +
      B(200, 224, 'Phản xạ hai lần liên tiếp', 'Two consecutive reflections', 18, INK),
      262
    );
  })();

  /* Why picture 2: Mirror tilt x° shifts exit ray by 2x° */
  var picParallel = (function () {
    var cx = 196, cy = 176;
    var m2 = mPts(cx, cy, 55, 34); // M2 off by 10° -> exit tilts 20°
    var rad20 = (20 * Math.PI) / 180;
    var ox = r1(cx + 136 * Math.cos(rad20));
    var oy = r1(cy + 136 * Math.sin(rad20));
    return card(
      '<rect x="12" y="12" width="376" height="236" rx="12" fill="#fff" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
      B(200, 36, 'Gương lệch x° → tia ló lệch 2x°', 'Mirror off x° -> exit off 2x°', 18, ORANGE) +
      line(cx, 72, cx, cy, '#f59e0b', 3.5) +
      line(cx, cy, 348, cy, '#94a3b8', 2, 'stroke-dasharray="5 4"') +
      line(cx, cy, ox, oy, RED, 3.5) +
      line(m2.x1, m2.y1, m2.x2, m2.y2, TEAL, 6) +
      B(112, 150, 'M2 lệch x°', 'M2 off x°', 18, TEAL) +
      F(318, 200, '2x°', RED, 18) +
      B(200, 224, 'Song song thì độ lệch = 0°', 'Parallel gives 0° tilt', 18, INK),
      262
    );
  })();

  /* Connect figure for p7ps-p1: M1 // M2 both at 49° -> reflected ray at 98° (exact 82° inside Z-turn!) */
  var picConnect = (function () {
    var c1x = 204, c1y = 84;
    var rad98 = (98 * Math.PI) / 180;
    var c2x = r1(c1x + 102 * Math.cos(rad98)); // 189.8
    var c2y = r1(c1y + 102 * Math.sin(rad98)); // 185.0
    var m1 = mPts(c1x, c1y, 49, 30);
    var m2 = mPts(c2x, c2y, 49, 30);
    return card(
      '<rect x="12" y="12" width="376" height="224" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
      B(200, 36, 'Phản xạ & Đường song song', 'Reflection & Parallel Lines', 18, BLUE) +
      line(46, c1y, c1x, c1y, '#eab308', 3.5) +
      line(c1x, c1y, c2x, c2y, '#f59e0b', 3.5, 'data-conn-mid="1"') +
      line(c2x, c2y, 354, c2y, GREEN, 3.5) +
      line(m1.x1, m1.y1, m1.x2, m1.y2, BLUE, 6) +
      line(m2.x1, m2.y1, m2.x2, m2.y2, TEAL, 6) +
      F(166, 114, '?°', RED, 18) +
      F(228, 168, '?°', RED, 18) +
      B(304, 86, 'M1 // M2 (49°)', 'M1 // M2 (49°)', 18, BLUE),
      250
    );
  })();

  /* Apply figure: 3 assumed cardboard periscopes (Mẫu 1: 45°/45°, Mẫu 2: 35°/35°, Mẫu 3: 45°/50°) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="240" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="54" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, '3 mẫu kính tiềm vọng (giả sử)', '3 periscope builds (assumed)', 18, GREEN) +
    line(12, 66, 388, 66, GREEN, 2) +
    line(12, 130, 388, 130, '#cbd5e1', 1.5) +
    line(12, 192, 388, 192, '#cbd5e1', 1.5) +
    B(200, 92, 'Mẫu 1: M1 = 45° · M2 = 45°', 'Build 1: M1 = 45° · M2 = 45°', 18, GREEN) +
    B(200, 154, 'Mẫu 2: M1 = 35° · M2 = 35°', 'Build 2: M1 = 35° · M2 = 35°', 18, ORANGE) +
    B(200, 216, 'Mẫu 3: M1 = 45° · M2 = 50°', 'Build 3: M1 = 45° · M2 = 50°', 18, RED),
    264
  );

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'KÍNH TIỀM VỌNG: PHẢN XẠ & SONG SONG', 'PERISCOPE: REFLECTION & PARALLEL LINES', { size: 18, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, BLUE) + B(122, 140, 'Đường tia 2 gương', 'Two-mirror path', 18, BLUE) +
      B(122, 196, 'Phản xạ tại M1, M2', 'Reflects at M1, M2', 18, INK) +
      B(122, 252, 'Đi thẳng dọc ống', 'Goes down the tube', 18, BLUE);
    s += cell(245, 100, GREEN) + B(357, 140, 'Gương nghiêng 45°', '45° tilted mirror', 18, GREEN) +
      B(357, 196, 'Đưa tia thẳng xuống', 'Sends ray straight', 18, INK) +
      B(357, 252, 'Không đập thành ống', 'Clears tube walls', 18, GREEN);
    s += cell(10, 322, TEAL) + B(122, 362, 'Hai gương song song', 'Parallel mirrors', 18, TEAL) +
      B(122, 418, 'So le trong bằng nhau', 'Equal alt. interior', 18, INK) +
      B(122, 474, 'Tia ló // tia tới', 'Exit // incoming', 18, TEAL);
    s += cell(245, 322, ORANGE) + B(357, 362, 'Khi gương đặt lệch', 'When mirror tilts', 18, ORANGE) +
      B(357, 418, 'Gương lệch x độ', 'Mirror off by x°', 18, INK) +
      B(357, 474, 'Tia ló lệch 2x độ', 'Exit tilts 2x°', 18, RED);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'Gương lệch x° làm tia lệch 2x°, không x°!', 'Mirror off x° tilts ray 2x°, not x°!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (all fonts >= 18) */
  var kp45 = card(B(200, 64, 'Gương 45° đưa tia thẳng xuống', '45° mirror sends light down', 18, BLUE) +
    B(200, 134, 'Không để tia đập thành ống', 'Keeps rays off tube walls', 18, INK), 210);
  var kpPar = card(B(200, 64, 'Hai gương M1 và M2 song song', 'Mirrors M1 and M2 parallel', 18, TEAL) +
    B(200, 134, 'Giữ tia ló song song tia vào', 'Keeps exit ray parallel', 18, INK), 210);
  var kpRay = card(B(200, 64, 'Tia sáng phản xạ qua 2 gương', 'Light reflects off 2 mirrors', 18, GREEN) +
    B(200, 134, 'Gương trên M1 xuống gương M2', 'Top mirror M1 down to M2', 18, INK), 210);
  var kpTilt = card(B(200, 64, 'Gương lệch x° → tia lệch 2x°', 'Mirror off x° -> ray off 2x°', 18, ORANGE) +
    B(200, 134, 'Lệch góc làm ảnh nhìn bị nghiêng', 'Tilt shifts the exit view', 18, INK), 210);

  KL.registerLesson({
    id: 'p7-periscope',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Vì sao kính tiềm vọng dùng hai gương phẳng nghiêng 45° và song song nhau để nhìn qua bức tường cao?',
      en: 'Why does a periscope use two parallel plane mirrors tilted at 45° to see over a tall wall?'
    },

    terms: [
      { vi: 'kính tiềm vọng', en: 'periscope', note: { vi: 'ống quang học dùng hai gương phẳng đặt song song ở hai đầu để quan sát qua vật cản', en: 'optical tube using two parallel plane mirrors at opposite ends to see over obstacles' } },
      { vi: 'độ lệch tia ló', en: 'exit ray tilt', note: { vi: 'góc lệch của tia sáng ra khỏi phương ngang; khi một gương lệch x° thì tia ló lệch 2x°', en: 'angle by which the exit ray deviates from horizontal; a mirror tilt of x° shifts the exit ray by 2x°' } },
      { vi: 'góc so le trong', en: 'alternate interior angles', note: { vi: 'hai góc nằm hai phía đường cắt giữa hai đường song song; khi bằng nhau thì hai đường thẳng song song', en: 'angles on opposite sides of a transversal; when equal, the two lines are parallel' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Kính tiềm vọng và phản xạ ánh sáng KHTN 7', en: 'Periscope and light reflection (Grade 7)' },
        url: 'https://www.youtube.com/watch?v=hcsHpURKdyg' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Khoa học kì thú: chế tạo kính tiềm vọng', en: 'Fun science: building a periscope' },
        url: 'https://www.youtube.com/watch?v=Psusa4eD14Q' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Làm kính tiềm vọng STEM từ vật liệu tái chế', en: 'DIY STEM periscope from recycled materials' },
        url: 'https://www.youtube.com/watch?v=1VJcYGzgx6M' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách hoạt động của kính tiềm vọng và gương 45 độ (tiếng Anh)', en: 'How does a periscope work reflection 45 degrees' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how does a periscope work reflection 45 degrees') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Góc so le trong và hai đường thẳng song song lớp 7 (tiếng Anh)', en: 'Alternate interior angles parallel lines grade 7' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('alternate interior angles parallel lines grade 7') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Nhóm An làm kính tiềm vọng bằng hộp sữa để nhìn qua bức tường. Khi dán gương trên nghiêng 30° (giả sử), nhìn vào ống dưới chỉ thấy tối om; đổi sang nghiêng 45° thì thấy rõ cảnh bên kia tường.',
          en: 'An’s team built a milk-carton periscope to look over a wall. With the top mirror at 30° (assumed), the eyepiece stayed dark; switching to 45° showed the scene clearly.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'So sánh hai ống thử kính tiềm vọng giả sử: ống 1 đặt gương trên 30 độ, ống 2 đặt gương trên 45 độ.', en: 'Comparing two assumed periscope tests: test 1 with a 30-degree top mirror, test 2 with a 45-degree top mirror.' }
        },
        prompt: { vi: 'Vì sao gương trên đặt 30° lại khiến người nhìn ở dưới không thấy ảnh?', en: 'Why did placing the top mirror at 30° leave the bottom eyepiece dark?' },
        options: [
          { text: { vi: 'Gương nghiêng 30° không thể phản xạ tia sáng mặt trời', en: 'A 30° mirror cannot reflect incoming sunlight at all' } },
          { text: { vi: 'Ánh sáng bị chặn ngay trước khi chạm tới gương phía trên', en: 'Light gets blocked before it reaches the upper mirror' } },
          { text: { vi: 'Tia phản xạ không đi thẳng xuống mà chạm vào thành ống', en: 'The reflected ray misses straight down and hits the wall' } }
        ],
        answer: 2,
        reveal: {
          vi: '**Đúng rồi!** Với gương nghiêng 30°, tia phản xạ lệch 60° so với phương ngang nên **đập thẳng vào thành ống** thay vì đi xuống gương dưới. Chỉ khi gương nghiêng **45°**, tia sáng mới bẻ đúng **90°** thẳng xuống dọc thân ống.',
          en: '**Right!** At 30°, the reflected ray goes 60° below horizontal and **hits the tube wall** instead of the bottom mirror. Only at **45°** does it turn an exact **90°** straight down.'
        }
      },

      explore: {
        intro: {
          vi: 'Xoay gương trên M1 và gương dưới M2 (bấm trực tiếp vào gương hoặc nút ±5°) để đưa tia sáng đi thẳng dọc ống rồi ló ra ngang, sau đó làm hai nhiệm vụ.',
          en: 'Rotate top mirror M1 and bottom mirror M2 (click the mirrors or ±5° buttons) to send light straight down and out horizontally, then complete both tasks.'
        },
        widget: 'p7-periscope/periscope-lab',
        tasks: [
          { id: 'try-m1', auto: true, text: { vi: 'Thử xoay gương trên M1 để quan sát tia phản xạ đổi hướng.', en: 'Rotate top mirror M1 to see the reflected ray shift direction.' } },
          { id: 'try-align', auto: true, text: { vi: 'Xoay hai gương để tia sáng đi thẳng dọc ống và ló ra ngang.', en: 'Rotate both mirrors so light goes straight down and exits level.' } },
          { id: 'check-inc', auto: true, text: { vi: 'Hoàn thành Nhiệm vụ 1: tính độ lệch tia ló khi M2 lệch 10°.', en: 'Finish Task 1: find the exit ray tilt when M2 is off by 10°.' } },
          { id: 'check-par', auto: true, text: { vi: 'Hoàn thành Nhiệm vụ 2: chọn cách đặt hai gương cho kính tiềm vọng.', en: 'Finish Task 2: choose how both mirrors must be placed.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Kính tiềm vọng kết hợp hai lần phản xạ liên tiếp với tính chất hai đường thẳng song song để đổi cao độ tia sáng mà giữ nguyên hướng nhìn.',
            en: 'A periscope combines two reflections with parallel-line geometry to shift a light beam’s height while keeping its viewing direction.'
          } },
          { type: 'chain', title: { vi: 'Đường tia qua hai gương và quy tắc lệch 2x°', en: 'Two-mirror path and the 2x° tilt rule' }, items: [
            { svg: picMirror45, alt: { vi: 'Tia sáng phản xạ lần lượt tại gương trên M1 nghiêng 45 độ rồi xuống gương dưới M2 nghiêng 45 độ.', en: 'Light reflects off top 45-degree mirror M1 down to bottom 45-degree mirror M2.' },
              text: { vi: 'Tia sáng phản xạ **hai lần liên tiếp** qua gương trên **M1** và gương dưới **M2**.', en: 'Light reflects **twice in a row** off top mirror **M1** and bottom mirror **M2**.' } },
            { svg: picParallel, alt: { vi: 'Khi gương dưới M2 đặt lệch x độ so với 45 độ, tia ló lệch khỏi phương ngang 2x độ.', en: 'When bottom mirror M2 tilts x degrees from 45 degrees, the exit ray tilts 2x degrees from horizontal.' },
              text: { vi: 'Nếu một gương lệch **x°**, tia ló lệch **2x°**; hai gương **song song** có độ lệch **0°**.', en: 'A mirror off by **x°** tilts the exit ray **2x°**; **parallel** mirrors give **0°** tilt.' } }
          ] },
          { type: 'check', question: { id: 'p7ps-c1', type: 'mcq',
            prompt: { vi: 'Trong kính tiềm vọng giả sử, gương trên M1 đặt 45° nhưng gương dưới M2 bị đặt lệch 7° so với M1. Tia ló lệch khỏi phương ngang bao nhiêu?', en: 'In an assumed periscope, M1 is at 45° but M2 is tilted 7° away from M1. By how much does the exit ray tilt from horizontal?' },
            options: [
              { text: { vi: '14°', en: '14°' }, correct: true, feedback: { vi: 'Chính xác! Gương lệch 7° làm cả góc tới và góc phản xạ cùng đổi 7°, nên tia ló lệch 2 × 7° = 14°.', en: 'Exact! A 7° mirror offset shifts both incidence and reflection angles by 7°, tilting the exit ray 2 × 7° = 14°.' } },
              { text: { vi: '7°', en: '7°' }, feedback: { vi: 'Tia ló luôn lệch gấp đôi độ lệch của gương (2 × 7°), không phải 7°.', en: 'The exit ray tilts twice the mirror offset (2 × 7°), not 7°.' } },
              { text: { vi: '21°', en: '21°' }, feedback: { vi: 'Tia ló lệch gấp đôi độ lệch gương (2 × 7° = 14°), không phải gấp ba.', en: 'The exit ray tilts twice the mirror offset (2 × 7° = 14°), not three times.' } },
              { text: { vi: '45°', en: '45°' }, feedback: { vi: '45° là góc đặt gương chuẩn, còn độ lệch tia ló chỉ phụ thuộc phần gương đặt lệch (7°).', en: '45° is the standard mirror angle; exit tilt depends on the 7° offset.' } }
            ],
            explain: { vi: 'Một gương đặt lệch 7° làm tia ló lệch khỏi phương ngang 2 × 7° = 14°.', en: 'A 7° mirror offset tilts the exit ray from horizontal by 2 × 7° = 14°.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo lắp ráp:** Dùng thước đo góc vạch hai khe **song song nhau** ở góc 45° trước khi dán gương để ảnh nhìn không bị nghiêng lên trời hay chúi xuống đất.',
            en: '**Build tip:** Mark two **parallel** 45° slots with a protractor before gluing mirrors so your view never tilts skyward or downward.'
          } },
          { type: 'check', question: { id: 'p7ps-c2', type: 'mcq',
            prompt: { vi: 'Trong kính tiềm vọng, vì sao cần đặt hai gương phẳng song song với nhau?', en: 'In a periscope, why must the two plane mirrors be placed parallel to each other?' },
            options: [
              { text: { vi: 'Để hướng nhìn ra khớp hướng vào', en: 'Match exit direction with entry' }, correct: true, feedback: { vi: 'Đúng! Hai gương song song tạo cặp góc so le trong bằng nhau nên tia ló song song tia vào.', en: 'Right! Parallel mirrors make equal alternate interior angles, keeping the exit ray parallel to the incoming ray.' } },
              { text: { vi: 'Để ánh sáng xuyên thẳng qua mặt gương', en: 'Let light pass straight through mirrors' }, feedback: { vi: 'Gương phẳng phản xạ ánh sáng chứ không cho ánh sáng đi xuyên qua.', en: 'Plane mirrors reflect light rather than letting it pass through.' } },
              { text: { vi: 'Để phóng đại vật lên gấp đôi kích thước', en: 'Magnify the object to double its real size' }, feedback: { vi: 'Gương phẳng tạo ảnh ảo bằng vật, không phóng đại ảnh.', en: 'Plane mirrors form same-sized virtual images, not magnified ones.' } },
              { text: { vi: 'Để ánh sáng chỉ cần phản xạ đúng một lần', en: 'Make light reflect only one time inside' }, feedback: { vi: 'Kính tiềm vọng luôn cần hai lần phản xạ ở gương trên và gương dưới.', en: 'A periscope always uses two reflections, one at each mirror.' } }
            ],
            explain: { vi: 'Hai gương song song tạo hai góc so le trong bằng nhau, nhờ đó tia ló ra mắt song song với tia tới ban đầu.', en: 'Parallel mirrors form equal alternate interior angles, ensuring the exit ray is parallel to the incoming ray.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: Đường tia 2 gương, Gương nghiêng 45 độ, Hai gương song song, và Khi gương đặt lệch.', en: 'Four-box map: Two-mirror path, 45-degree mirror, Parallel mirrors, and Tilted mirror effect.' },
          caption: { vi: 'Tóm tắt đường truyền ánh sáng và hình học song song của kính tiềm vọng.', en: 'Summary of light path and parallel-line geometry in a periscope.' }
        },
        keyPoints: [
          { svg: kp45, alt: { vi: 'Gương 45 độ đưa tia thẳng xuống.', en: 'A 45-degree mirror sends light straight down.' },
            text: { vi: 'Gương 45° đưa tia nằm ngang đi thẳng xuống dọc ống.', en: 'A 45° mirror sends horizontal light straight down.' } },
          { svg: kpPar, alt: { vi: 'Hai gương song song giữ tia ló ngang.', en: 'Parallel mirrors keep the exit ray horizontal.' },
            text: { vi: 'Hai gương song song giữ tia ló song song tia vào.', en: 'Parallel mirrors keep the exit ray parallel to entry.' } },
          { svg: kpRay, alt: { vi: 'Tia sáng phản xạ qua 2 gương.', en: 'Light reflects across two mirrors.' },
            text: { vi: 'Tia sáng phản xạ liên tiếp qua gương trên và dưới.', en: 'Light reflects sequentially off top and bottom mirrors.' } },
          { svg: kpTilt, alt: { vi: 'Gương lệch x độ làm tia lệch 2x độ.', en: 'Mirror off x degrees tilts exit ray 2x degrees.' },
            text: { vi: 'Một gương đặt lệch x° làm tia ló lệch khỏi ngang 2x°.', en: 'Tilting one mirror by x° shifts the exit ray by 2x°.' } }
        ],
        links: [
          { lesson: 'p7-reflection', note: { vi: 'Bài Phản xạ ánh sáng ôn lại định luật phản xạ trên gương phẳng.', en: 'Reflection of light reviews the law of reflection on plane mirrors.' } },
          { lesson: 'm7-parallel', note: { vi: 'Bài Đường thẳng song song ôn lại dấu hiệu nhận biết hai đường thẳng song song qua cặp góc so le trong.', en: 'Parallel lines reviews proving parallel lines using equal alternate interior angles.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'p7ps-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Sơ đồ nối Phản xạ ánh sáng và Đường thẳng song song: hai gương song song cùng nghiêng 49 độ tạo cặp góc so le trong bằng nhau đánh dấu hỏi độ.', en: 'Linked diagram: two parallel mirrors at 49 degrees form equal alternate interior angles marked with question marks.' }
            },
            prompt: { vi: 'Nhìn sơ đồ nối bài Phản xạ ánh sáng và Đường thẳng song song (giả sử): hai gương song song cùng nghiêng 49° (tăng 4° so với 45°). Biết mỗi 1° tăng thêm làm góc trong giữa hai tia giảm 2° từ 90°. Mỗi góc ?° ở vị trí so le trong bằng bao nhiêu?', en: 'Look at the linked diagram (assumed): two parallel mirrors both tilt 49° (4° above 45°). Each 1° increase reduces the interior angle between rays by 2° from 90°. What is each ?° alternate interior angle?' },
            options: [
              { text: { vi: '82°', en: '82°' }, correct: true, feedback: { vi: 'Chuẩn! Gương tăng 4° nên góc trong giảm 2 × 4° = 8°, còn 90° − 8° = 82° ở cả hai gương song song.', en: 'Spot on! Increasing mirror tilt by 4° reduces the interior angle by 8°, giving 90° − 8° = 82° at both parallel mirrors.' } },
              { text: { vi: '86°', en: '86°' }, feedback: { vi: '90° − 4° = 86° mới trừ một lần 4°; tia phản xạ giảm góc gấp đôi độ tăng của gương.', en: '90° − 4° = 86° subtracts 4° once; the reflected ray shifts twice the mirror change.' } },
              { text: { vi: '94°', en: '94°' }, feedback: { vi: 'Góc trong giảm đi chứ không tăng lên so với 90° khi gương dốc hơn 45°.', en: 'The interior angle decreases below 90° when the mirror is steeper than 45°.' } },
              { text: { vi: '98°', en: '98°' }, feedback: { vi: '98° là góc kề bù phía ngoài (180° − 82°), không phải góc nhọn ?° đánh dấu bên trong.', en: '98° is the obtuse supplementary angle (180° − 82°), not the acute ?° angle marked inside.' } }
            ],
            explain: { vi: 'Mỗi góc ở vị trí so le trong bằng 90° − 2 × 4° = 82°, và vì hai góc bằng nhau nên tia ló song song tia vào.', en: 'Each alternate interior angle is 90° − 2 × 4° = 82°, keeping the exit ray parallel to the incoming ray.' } },

          { id: 'p7ps-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Trong một ống kính tiềm vọng giả sử, gương trên M1 đặt 45° nhưng gương dưới M2 đặt 39° (lệch 6°). Tia ló ra khỏi ống bị lệch khỏi phương ngang bao nhiêu độ?', en: 'In an assumed periscope, top mirror M1 is at 45° but bottom mirror M2 is at 39° (off by 6°). By how many degrees does the exit ray tilt from horizontal?' },
            answer: 12, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 6, feedback: { vi: '6° là độ lệch của mặt gương; tia ló luôn lệch gấp đôi độ lệch gương.', en: '6° is the mirror offset; the exit ray tilts twice the mirror offset.' } }
            ],
            wrongFeedback: { vi: 'Gương M2 lệch 45° − 39° = 6°; nhân đôi độ lệch gương để ra độ lệch tia ló.', en: 'Mirror M2 is off by 45° − 39° = 6°; double that for the exit ray tilt.' },
            explain: { vi: 'Độ lệch gương = 45° − 39° = 6° → độ lệch tia ló = 2 × 6° = 12°.', en: 'Mirror offset = 45° − 39° = 6° -> exit ray tilt = 2 × 6° = 12°.' } },

          { id: 'p7ps-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam lắp gương trên M1 = 45° và gương dưới M2 = 49° (lệch 4°), rồi đoán tia ló chỉ lệch đúng 4° khỏi phương ngang. Lỗi sai của Nam là gì?', en: 'Nam sets M1 = 45° and M2 = 49° (off by 4°), then predicts the exit ray tilts by 4° from horizontal. What is Nam’s mistake?' },
            options: [
              { text: { vi: 'Chưa nhân đôi góc lệch của gương dưới', en: 'Did not double the bottom mirror offset' }, correct: true, feedback: { vi: 'Chính xác! Gương lệch 4° làm cả góc tới và góc phản xạ cùng đổi 4°, nên tia ló lệch gấp đôi (8°).', en: 'Exact! A 4° mirror offset changes both incidence and reflection by 4°, tilting the exit ray by 8°.' } },
              { text: { vi: 'Chưa cộng thêm góc 45° của gương trên vào kết quả', en: 'Forgot to add the 45° top mirror angle to the result' }, feedback: { vi: 'Độ lệch tia ló chỉ phụ thuộc độ lệch giữa hai gương, không cộng thêm 45°.', en: 'Exit tilt depends only on the angle difference between mirrors, not adding 45°.' } },
              { text: { vi: 'Dùng gương phẳng thay vì thấu kính hội tụ ở đáy ống', en: 'Used a plane mirror instead of a lens at the bottom' }, feedback: { vi: 'Kính tiềm vọng dùng hai gương phẳng là đúng; lỗi ở chỗ chưa nhân đôi độ lệch gương.', en: 'Plane mirrors are right; the error is forgetting to double the mirror tilt.' } },
              { text: { vi: 'Chưa đo chiều dài thân ống kính tiềm vọng trước khi tính', en: 'Did not measure the length of the periscope tube first' }, feedback: { vi: 'Chiều dài thân ống không làm đổi độ lệch góc của tia ló.', en: 'Tube length does not change the angular tilt of the exit ray.' } }
            ],
            explain: { vi: 'Khi một gương lệch x°, tia phản xạ luôn lệch 2x° chứ không phải x°.', en: 'When a mirror tilts by x°, the reflected ray tilts by 2x°, not x°.' } },

          { id: 'p7ps-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Trong một ống kính tiềm vọng (giả sử), gương trên đặt đúng 45° nhưng gương dưới bị đặt lệch thành 54°. Tia ló sẽ lệch khỏi phương ngang bao nhiêu độ?', en: 'In an assumed periscope, the top mirror is at 45° but the bottom mirror is tilted to 54°. By how many degrees does the exit ray tilt from horizontal?' },
            answer: 18, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 9, feedback: { vi: 'Gương dưới lệch 9° làm cả góc tới và góc phản xạ cùng đổi 9°, nên tia ló lệch gấp đôi.', en: 'A 9° mirror tilt shifts both incidence and reflection angles by 9°, doubling the exit tilt.' } }
            ],
            wrongFeedback: { vi: 'Gương lệch 54° − 45° = 9°; nhân đôi độ lệch gương để ra độ lệch tia ló.', en: 'The mirror is off by 54° − 45° = 9°; double that offset for the exit ray.' },
            explain: { vi: 'Độ lệch gương = 54° − 45° = 9° → độ lệch tia ló = 2 × 9° = 18°.', en: 'Mirror offset = 54° − 45° = 9° -> exit ray tilt = 2 × 9° = 18°.' } },

          { id: 'p7ps-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu ta nối thân ống kính tiềm vọng dài gấp đôi nhưng vẫn giữ nguyên hai gương phẳng nghiêng 45° và song song nhau, tia ló sẽ thay đổi thế nào?', en: 'If you double the length of the periscope tube while keeping both mirrors at 45° and parallel, what happens to the exit ray?' },
            options: [
              { text: { vi: 'Tia ló vẫn ngang và song song tia vào', en: 'Exit ray stays level and parallel' }, correct: true, feedback: { vi: 'Đúng! Ánh sáng truyền thẳng dọc thân ống nên chiều dài ống không làm đổi các góc 45° hay tính song song.', en: 'Right! Light travels straight down the tube, so tube length does not change the 45° angles or parallelism.' } },
              { text: { vi: 'Tia ló bị lệch xuống dưới một góc 45° so với ngang', en: 'Exit ray tilts downward by 45° from horizontal' }, feedback: { vi: 'Chiều dài ống không làm đổi góc tới trên gương dưới nên tia ló không bị lệch.', en: 'Tube length does not change the incidence angle on M2, so the ray does not tilt.' } },
              { text: { vi: 'Ánh sáng tự dừng lại trước khi chạm vào gương dưới', en: 'Light stops halfway before reaching mirror M2' }, feedback: { vi: 'Trong không khí trong suốt, ánh sáng vẫn truyền thẳng xuống tới gương dưới.', en: 'In clear air, light continues straight down to the bottom mirror.' } },
              { text: { vi: 'Phải đổi cả hai gương sang 30° mới nhìn thấy ảnh', en: 'Both mirrors must change to 30° to see an image' }, feedback: { vi: 'Đổi sang 30° sẽ làm tia phản xạ đập vào thành ống; vẫn phải giữ 45°.', en: 'Switching to 30° sends the ray into the wall; 45° is still required.' } }
            ],
            explain: { vi: 'Vì ánh sáng truyền thẳng trong không khí, kéo dài ống không đổi góc 45° nên tia ló vẫn ngang và song song tia vào.', en: 'Because light travels straight in air, lengthening the tube preserves the 45° geometry and parallel exit ray.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát số liệu ba mẫu kính tiềm vọng bìa cứng giả sử trên hình rồi trả lời 3 câu hỏi.',
          en: 'Inspect the three assumed cardboard periscope builds above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Ba mẫu kính tiềm vọng giả sử: Mẫu 1 đặt 45 và 45 độ; Mẫu 2 đặt 35 và 35 độ; Mẫu 3 đặt 45 và 50 độ.', en: 'Three assumed periscope builds: Build 1 at 45/45°, Build 2 at 35/35°, Build 3 at 45/50°.' }
        },
        questions: [
          { id: 'p7ps-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Ở Mẫu 2, tia tới nằm ngang gặp gương trên M1 nghiêng 35° so với phương ngang. Tia phản xạ từ M1 hợp với phương ngang một góc bao nhiêu độ?', en: 'In Build 2, a horizontal ray hits top mirror M1 tilted 35° below horizontal. What angle does the reflected ray from M1 make with the horizontal?' },
            answer: 70, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 35, feedback: { vi: 'Tia phản xạ bẻ gấp đôi góc nghiêng của gương so với phương ngang (2 × 35°), không phải 35°.', en: 'The reflected ray turns by twice the mirror tilt from horizontal (2 × 35°), not 35°.' } }
            ],
            wrongFeedback: { vi: 'Góc giữa tia phản xạ từ M1 và phương ngang bằng 2 × 35°.', en: 'The angle of the reflected ray below horizontal is 2 × 35°.' },
            explain: { vi: '2 × 35° = 70° (chưa đạt 90° nên tia đập vào thành ống thay vì đi thẳng xuống M2).', en: '2 × 35° = 70° (short of 90°, so the ray hits the tube wall instead of going straight down).' } },

          { id: 'p7ps-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Ở Mẫu 3 (M1 = 45°, M2 = 50°), tia ló ra khỏi gương dưới bị lệch khỏi phương ngang bao nhiêu độ?', en: 'In Build 3 (M1 = 45°, M2 = 50°), by how many degrees does the exit ray tilt away from horizontal?' },
            answer: 10, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 5, feedback: { vi: 'Gương M2 lệch 5° so với 45°, nên tia ló lệch gấp đôi độ lệch gương.', en: 'Mirror M2 is off by 5° from 45°, so the exit ray tilts by twice that offset.' } }
            ],
            wrongFeedback: { vi: 'Gương M2 lệch 50° − 45° = 5°; nhân đôi độ lệch gương để tìm độ lệch tia ló.', en: 'Mirror M2 is off by 50° − 45° = 5°; double that for the exit tilt.' },
            explain: { vi: 'Độ lệch gương M2 = 50° − 45° = 5° → tia ló lệch 2 × 5° = 10°.', en: 'Mirror M2 offset = 50° − 45° = 5° -> exit ray tilts 2 × 5° = 10°.' } },

          { id: 'p7ps-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Mẫu kính tiềm vọng nào giúp người quan sát nhìn thẳng ngang qua bức tường rõ và chuẩn nhất?', en: 'Which periscope build lets the observer look straight horizontally over the wall most clearly?' },
            options: [
              { text: { vi: 'Mẫu 1, vì hai gương đều 45° và song song', en: 'Build 1, since both mirrors are parallel at 45°' }, correct: true, feedback: { vi: 'Chính xác! Mẫu 1 có hai gương cùng nghiêng 45° và song song nhau nên tia đi thẳng xuống rồi ló ra ngang.', en: 'Exact! Build 1 has both mirrors parallel at 45°, sending light straight down and out horizontally.' } },
              { text: { vi: 'Mẫu 2, vì hai gương đều nghiêng 35° và song song', en: 'Build 2, since both mirrors are parallel at 35°' }, feedback: { vi: 'Mẫu 2 đặt M1 ở 35° khiến tia phản xạ lệch 70° đập vào thành ống.', en: 'Build 2 tilts M1 at 35°, sending the reflected ray at 70° into the wall.' } },
              { text: { vi: 'Mẫu 3, vì gương trên đã đặt đúng góc 45° chuẩn', en: 'Build 3, since the top mirror sits at the exact 45°' }, feedback: { vi: 'Mẫu 3 có M2 lệch 50° nên tia ló bị nghiêng khỏi phương ngang.', en: 'Build 3 tilts M2 to 50°, angling the exit ray away from horizontal.' } },
              { text: { vi: 'Cả ba mẫu đều cho ảnh ngang rõ như nhau cả', en: 'All three builds give equally clear horizontal views' }, feedback: { vi: 'Chỉ mẫu đặt hai gương đúng 45° và song song mới đưa ảnh ngang thẳng vào mắt.', en: 'Only parallel 45° mirrors deliver a straight horizontal view.' } }
            ],
            explain: { vi: 'Mẫu 1 đặt M1 = 45° và M2 = 45° (song song nhau) nên tia sáng đi thẳng dọc ống và ló ra ngang.', en: 'Build 1 sets M1 = 45° and M2 = 45° (parallel), sending light straight down and out horizontally.' } }
        ],
        mission: {
          vi: 'Con có thể tận dụng vỏ hộp sữa dài và hai chiếc gương nhỏ (dùng thước đo góc vạch khe 45°) để tự làm một ống kính tiềm vọng nhìn qua bàn học nhé.',
          en: 'Try reusing a tall milk carton and two small mirrors (marking 45° slots with a protractor) to build your own desktop periscope.'
        }
      },

      review: {
        cards: [
          { id: 'p7ps-r1', front: { vi: 'Trong kính tiềm vọng, ánh sáng phản xạ qua mấy chiếc gương phẳng?', en: 'How many plane mirrors does light reflect off inside a periscope?' },
            back: { vi: 'Hai gương phẳng (gương trên M1 và gương dưới M2) đặt song song nhau ở hai đầu ống.', en: 'Two plane mirrors (top M1 and bottom M2) placed parallel at opposite ends.' } },
          { id: 'p7ps-r2', front: { vi: 'Nếu gương M2 đặt lệch 2° so với 45° (giả sử), tia ló lệch khỏi phương ngang bao nhiêu độ?', en: 'If mirror M2 is tilted 2° off from 45° (assumed), how much does the exit ray tilt?' },
            back: { vi: '4° (gấp đôi độ lệch của gương: 2 × 2° = 4°).', en: '4° (twice the mirror offset: 2 × 2° = 4°).' } },
          { id: 'p7ps-r3', front: { vi: 'Vì sao hai gương trong kính tiềm vọng phải đặt song song nhau?', en: 'Why must the two mirrors inside a periscope be parallel?' },
            back: { vi: 'Để hai cặp góc so le trong bằng nhau, giữ cho tia ló song song với tia tới ban đầu.', en: 'So the alternate interior angles match, keeping the exit ray parallel to the incoming ray.' } },
          { id: 'p7ps-r4', front: { vi: 'Kính tiềm vọng thường được ứng dụng ở đâu ngoài đời thực?', en: 'Where are periscopes used in real life?' },
            back: { vi: 'Trên tàu ngầm để quan sát mặt biển, trong hầm quan sát, hoặc nhìn qua tường cao và đám đông.', en: 'On submarines to view the surface, in observation posts, or to see over walls and crowds.' } },
          { id: 'p7ps-r5', front: { vi: 'Muốn tia ló song song tia vào, hai gương M1 và M2 phải thoả điều kiện gì?', en: 'What condition on M1 and M2 keeps the exit ray parallel to the incoming ray?' },
            back: { vi: 'Hai gương phải song song nhau (cùng góc nghiêng so với phương ngang).', en: 'Both mirrors must be parallel (identical tilt angle relative to horizontal).' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
