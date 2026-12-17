/* m9-right-triangle — Hệ thức giữa cạnh và góc trong tam giác vuông
 * (Toán 9 tập một, Chương IV Bài 12, Kết nối tri thức; trang 75–82).
 * All numerical approximations explicitly state rounding rules per SGK Toán 9.
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', PURPLE = '#7c3aed', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r2(v) { return Math.round(v * 100) / 100; }

  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 17;
    var enSz = Math.max(15, Math.round(sz * 0.88));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r2(x) + '" y="' + r2(y + Math.round(sz * 1.05)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* 1. HOOK figure (distinct from all why figures): measuring tower height via sun shadow */
  function picHook() {
    var s = T(180, 24, 'Đo chiều cao không cần trèo lên!', 'Measure height without climbing!', { size: 16, weight: 800 });
    s += '<line x1="28" y1="184" x2="332" y2="184" stroke="#64748b" stroke-width="2.5"/>';
    /* Flagpole at x=86, height 100px, shadow to x=246 (angle ~ 32 deg) */
    s += '<line x1="86" y1="184" x2="86" y2="78" stroke="' + INK + '" stroke-width="5"/>';
    s += '<polygon points="86,78 118,90 86,102" fill="' + RED + '"/>';
    s += '<line x1="86" y1="78" x2="256" y2="184" stroke="' + ORANGE + '" stroke-width="2.5" stroke-dasharray="6 4"/>';
    s += '<line x1="86" y1="184" x2="256" y2="184" stroke="' + BLUE + '" stroke-width="4"/>';
    s += '<text x="72" y="138" text-anchor="end" font-size="18" font-weight="800" fill="' + RED + '">h = ?</text>';
    s += T(172, 206, 'Bóng 12 m', 'Shadow 12 m', { size: 15, fill: BLUE });
    s += '<text x="220" y="177" text-anchor="end" font-size="16" font-weight="800" fill="' + ORANGE + '">38°</text>';
    return svgWrap(360, 236, s);
  }

  /* Why step 1: Định lí 1 (biết cạnh huyền a) */
  function picThm1() {
    var s = T(180, 24, 'Định lí 1: Từ cạnh huyền a', 'Theorem 1: From hypotenuse a', { size: 17, weight: 800 });
    /* Exact 30-60-90 triangle: A(66,162), B(222,162), C(66,72) */
    s += '<polygon points="66,162 222,162 66,72" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<path d="M80,162 V148 H66" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += '<text x="54" y="168" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">A</text>';
    s += '<text x="234" y="168" text-anchor="start" font-size="16" font-weight="800" fill="' + INK + '">B</text>';
    s += '<text x="54" y="76" text-anchor="end" font-size="16" font-weight="800" fill="' + INK + '">C</text>';
    s += '<text x="50" y="122" text-anchor="end" font-size="17" font-weight="800" fill="' + ORANGE + '">b</text>';
    s += '<text x="144" y="182" text-anchor="middle" font-size="17" font-weight="800" fill="' + GREEN + '">c</text>';
    s += '<text x="158" y="108" text-anchor="start" font-size="17" font-weight="800" fill="' + BLUE + '">a</text>';
    s += '<rect x="18" y="192" width="324" height="38" rx="10" fill="#ffffff" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<text x="180" y="217" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">b = a · sin B = a · cos C</text>';
    return svgWrap(360, 242, s);
  }

  /* Why step 2: Định lí 2 (biết cạnh góc vuông kia) */
  function picThm2() {
    var s = T(180, 24, 'Định lí 2: Từ cạnh góc vuông kia', 'Theorem 2: From the other leg', { size: 17, weight: 800 });
    s += '<rect x="18" y="60" width="324" height="66" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="180" y="84" text-anchor="middle" font-size="17" font-weight="800" fill="' + BLUE + '">b = c · tan B = c · cot C</text>';
    s += T(180, 104, 'cạnh kia × tan góc đối', 'other leg × tan(opp)', { size: 15, fill: MUTED });
    s += '<rect x="18" y="136" width="324" height="66" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<text x="180" y="160" text-anchor="middle" font-size="17" font-weight="800" fill="' + GREEN + '">c = b · tan C = b · cot B</text>';
    s += T(180, 180, 'cạnh kia × cot góc kề', 'other leg × cot(adj)', { size: 15, fill: MUTED });
    return svgWrap(360, 214, s);
  }

  /* Why step 3: Giải tam giác vuông */
  function picSolveRight() {
    var s = T(180, 24, 'Bài toán giải tam giác vuông', 'Solving a right triangle', { size: 17, weight: 800 });
    s += '<rect x="16" y="60" width="156" height="122" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(94, 82, 'Biết 2 cạnh', 'Given 2 sides', { size: 16, fill: BLUE });
    s += T(94, 122, 'Pythagore → cạnh 3', 'Pythagoras → side 3', { size: 15, fill: INK });
    s += T(94, 158, 'sin/cos/tan → góc', 'trig ratio → angles', { size: 15, fill: INK });

    s += '<rect x="188" y="60" width="156" height="122" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(266, 82, 'Biết 1 cạnh + 1 góc', '1 side + 1 angle', { size: 15, fill: GREEN });
    s += T(266, 122, 'Góc kia = 90° − α', 'Other = 90° − α', { size: 15, fill: INK });
    s += T(266, 158, 'ĐL 1–2 → 2 cạnh', 'Thm 1–2 → 2 sides', { size: 15, fill: INK });
    return svgWrap(360, 198, s);
  }

  /* Connect figure: Pythagoras (2 sides) vs Trig (1 side + 1 angle) */
  function picConnectM8() {
    var s = T(180, 24, 'Pythagore lớp 8 vs Hệ thức lớp 9', 'Grade 8 Pythagoras vs Grade 9', { size: 16, weight: 800 });
    s += '<rect x="16" y="60" width="156" height="114" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += T(94, 84, 'Pythagore (L8)', 'Pythagoras (G8)', { size: 15, fill: ORANGE });
    s += T(94, 124, 'Cần biết 2 cạnh', 'Needs 2 sides', { size: 15, fill: INK });
    s += '<text x="94" y="160" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">a² = b² + c²</text>';

    s += '<rect x="188" y="60" width="156" height="114" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(266, 84, 'Lượng giác (L9)', 'Trig (G9)', { size: 15, fill: BLUE });
    s += T(266, 124, 'Chỉ cần 1 cạnh+góc', '1 side + 1 angle', { size: 15, fill: INK });
    s += '<text x="266" y="160" text-anchor="middle" font-size="16" font-weight="800" fill="' + BLUE + '">b = a · sin B</text>';
    return svgWrap(360, 190, s);
  }

  /* Apply figure: submarine diving at 20 deg */
  function picSubmarine() {
    /* Exact 20° slope: hyp = 220px -> dx = 206.7, dy = 75.2 */
    var x0 = 56, y0 = 84, x1 = r2(x0 + 220 * Math.cos(20 * Math.PI / 180)), y1 = r2(y0 + 220 * Math.sin(20 * Math.PI / 180));
    var s = T(180, 24, 'Tàu ngầm lặn góc 20°, quãng 300 m', 'Submarine dives at 20° for 300 m', { size: 16, weight: 800 });
    s += '<line x1="20" y1="' + y0 + '" x2="340" y2="' + y0 + '" stroke="' + BLUE + '" stroke-width="3"/>';
    s += '<polygon points="' + x0 + ',' + y0 + ' ' + x1 + ',' + y0 + ' ' + x1 + ',' + y1 + '" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y1 + '" stroke="' + ORANGE + '" stroke-width="3.5"/>';
    s += '<line x1="' + x1 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y1 + '" stroke="' + RED + '" stroke-width="3.5"/>';
    s += '<path d="M' + (x1 - 12) + ',' + y0 + ' V' + (y0 + 12) + ' H' + x1 + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += '<text x="116" y="' + (y0 + 20) + '" text-anchor="start" font-size="15" font-weight="800" fill="' + ORANGE + '">20°</text>';
    s += '<text x="148" y="' + r2((y0 + y1) / 2 + 22) + '" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">300 m</text>';
    s += '<text x="' + (x1 + 10) + '" y="' + r2((y0 + y1) / 2 + 6) + '" text-anchor="start" font-size="16" font-weight="800" fill="' + RED + '">h = ?</text>';
    s += T(180, 198, 'Mặt biển ở trên, độ sâu h là cạnh đối', 'Sea surface on top, depth h is opposite', { size: 15, fill: MUTED });
    return svgWrap(360, 228, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Biết huyền a', 'Given hyp a'), n: q('b = a·sin B = a·cos C', 'b = a·sin B = a·cos C'), c: BLUE },
      { t: q('Biết cạnh c', 'Given leg c'), n: q('b = c·tan B = c·cot C', 'b = c·tan B = c·cot C'), c: GREEN },
      { t: q('Giải TG vuông', 'Solve right △'), n: q('tìm đủ mọi cạnh & góc còn lại', 'find all remaining sides & angles'), c: ORANGE },
      { t: q('Máy tính', 'Calculator'), n: q('luôn để chế độ DEG & ghi làm tròn', 'keep DEG mode & state rounding'), c: RED }
    ];
    var s = T(180, 24, 'Hệ thức cạnh – góc tam giác vuông', 'Right triangle relations map', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 58 + i * 56;
      s += '<rect x="14" y="' + y + '" width="332" height="48" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(80, y + 20, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(242, y + 20, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 290, s);
  }

  KL.registerLesson({
    id: 'm9-right-triangle',
    version: 1,
    minutes: 35,
    summary: q(
      'Làm sao đo chiều cao cột cờ hay độ sâu tàu ngầm chỉ bằng một góc ngắm và một đoạn đo trên mặt đất?',
      'How can you find a flagpole’s height or a submarine’s depth using just one angle and one distance?'
    ),

    terms: [
      { vi: 'hệ thức cạnh – góc (Định lí 1)', en: 'leg–hypotenuse relation', note: q('mỗi cạnh góc vuông = cạnh huyền × sin góc đối = cạnh huyền × cos góc kề', 'each leg = hypotenuse × sin(opposite) = hypotenuse × cos(adjacent)') },
      { vi: 'hệ thức hai cạnh góc vuông (Định lí 2)', en: 'leg–leg relation', note: q('mỗi cạnh góc vuông = cạnh góc vuông kia × tan góc đối = cạnh kia × cot góc kề', 'each leg = other leg × tan(opposite) = other leg × cot(adjacent)') },
      { vi: 'giải tam giác vuông', en: 'solving a right triangle', note: q('tìm tất cả các cạnh và góc còn lại khi biết trước 2 cạnh hoặc 1 cạnh và 1 góc nhọn', 'finding all remaining sides and angles from 2 sides or 1 side and 1 acute angle') },
      { vi: 'chế độ DEG (độ)', en: 'DEG (degree) mode', note: q('chế độ góc tính bằng độ trên máy tính cầm tay; nhầm sang RAD sẽ cho kết quả sai', 'degree angle setting on a calculator; RAD mode produces wrong answers for degrees') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hệ thức cạnh và góc', en: 'Side–angle relations' }, url: 'https://www.youtube.com/watch?v=0Ycuu1dHA10' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Phan Tiến', verified: '2026-12-17', title: { vi: 'Giải tam giác vuông', en: 'Solving right triangles' }, url: 'https://www.youtube.com/watch?v=Nf_ktDfEqJI' },
      { kind: 'video', lang: 'vi', source: 'Lời giải hay - Loigiaihay', verified: '2026-12-17', title: { vi: 'Ứng dụng đo đạc', en: 'Measuring with trigonometry' }, url: 'https://www.youtube.com/watch?v=gelVZEph7xc' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Solving right triangles using sin, cos, tan (tiếng Anh)', 'Solving right triangles using sin, cos, tan (English)'), url: search('solving right triangles trigonometry find missing sides angles') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Angle of elevation and depression word problems (tiếng Anh)', 'Angle of elevation and depression word problems (English)'), url: search('angle of elevation depression trigonometry word problems') }
    ],

    steps: {
      hook: {
        scenario: q('Tia nắng mặt trời tạo với mặt đất góc 38° và bóng cột cờ trên sân dài 12 m.',
          'Sunlight hits the ground at 38° and casts a 12 m flagpole shadow.'),
        figure: { svg: picHook(), alt: q('Cột cờ cao h = ? vuông góc mặt đất, bóng dài 12 m, tia nắng nghiêng 38°.', 'Flagpole of unknown height h perpendicular to ground, 12 m shadow, sun ray at 38°.') },
        text: q('Với góc 38°, chiều cao h là cạnh đối còn bóng 12 m là cạnh kề. Ta dùng công thức nào?', 'For angle 38°, height h is opposite and shadow 12 m is adjacent. Which formula gives h?'),
        prompt: q('Chọn công thức đúng để tính chiều cao cột cờ h:', 'Pick the right formula for flagpole height h:'),
        options: [
          { text: q('h = 12 · sin 38°', 'h = 12 · sin 38°') },
          { text: q('h = 12 · tan 38°', 'h = 12 · tan 38°') },
          { text: q('h = 12 · cos 38°', 'h = 12 · cos 38°') }
        ],
        answer: 1,
        reveal: q('Vì tan 38° = h / 12 nên h = 12 · tan 38° ≈ 9,4 m (làm tròn đến chữ số thập phân thứ nhất) — đo ngay chiều cao mà không cần trèo lên!',
          'Since tan 38° = h / 12, h = 12 · tan 38° ≈ 9.4 m (1 d.p.) — no climbing needed!')
      },

      explore: {
        intro: q('Điều chỉnh khoảng cách đứng d và góc nâng α để đo chiều cao cây (tầm mắt 1,5 m) theo công thức H = 1,5 + d · tan α.',
          'Adjust standing distance d and elevation angle α to measure tree height (eye level 1.5 m) using H = 1.5 + d · tan α.'),
        widget: 'm9-right-triangle/tree-height',
        tasks: [
          { id: 'measure-45', auto: true, text: q('Chọn góc nâng 45° để thấy tan 45° = 1 giúp tính nhẩm ngay chiều cao cây.', 'Select 45° to see tan 45° = 1 make mental calculation effortless.') },
          { id: 'change-dist', auto: true, text: q('Đổi khoảng cách d sang 16 m hoặc 20 m và quan sát chiều cao thay đổi.', 'Change distance d to 16 m or 20 m and observe the updated height.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai định lí hệ thức và cách giải tam giác vuông', 'Two relation theorems and solving right triangles'),
            items: [
              {
                svg: picThm1(),
                alt: q('Tam giác vuông ABC với cạnh huyền a và hai cạnh góc vuông b, c; công thức b = a · sin B = a · cos C.', 'Right triangle ABC with hypotenuse a and legs b, c; formula b = a · sin B = a · cos C.'),
                text: q('Định lí 1: mỗi cạnh góc vuông bằng cạnh huyền nhân sin góc đối hoặc nhân cos góc kề.', 'Theorem 1: each leg equals the hypotenuse times sin(opposite) or cos(adjacent).')
              },
              {
                svg: picThm2(),
                alt: q('Định lí 2: b = c · tan B = c · cot C và c = b · tan C = b · cot B.', 'Theorem 2: b = c · tan B = c · cot C and c = b · tan C = b · cot B.'),
                text: q('Định lí 2: mỗi cạnh góc vuông bằng cạnh góc vuông kia nhân tan góc đối hoặc cot góc kề.', 'Theorem 2: each leg equals the other leg times tan(opposite) or cot(adjacent).')
              },
              {
                svg: picSolveRight(),
                alt: q('Hai hướng giải tam giác vuông: biết 2 cạnh dùng Pythagore và tỉ số LG; biết 1 cạnh và 1 góc dùng 90° − α và Định lí 1–2.', 'Two paths to solve a right triangle: 2 sides use Pythagoras + trig; 1 side + 1 angle use 90° − α + Theorems 1–2.'),
                text: q('Giải tam giác vuông là tìm đủ các cạnh và góc còn lại từ 2 yếu tố (có ít nhất 1 cạnh).', 'Solving a right triangle finds all remaining sides and angles from 2 givens (at least 1 side).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Nhớ hai bẫy lớn: 1) dùng nhầm sin thay vì cos cho góc kề; 2) quên chuyển máy tính về chế độ DEG (độ) khiến bấm sin 30 ra số âm!',
              'Watch two traps: 1) using sin instead of cos for the adjacent angle; 2) leaving your calculator in RAD instead of DEG mode!')
          },
          {
            type: 'check',
            question: {
              id: 'm9rt-w1',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picThm1(), alt: q('Tam giác vuông ABC tại A có cạnh huyền a, cạnh góc vuông b đối diện B và c đối diện C.', 'Right triangle ABC at A with hypotenuse a, leg b opposite B, leg c opposite C.') },
              prompt: q('Trong tam giác ABC vuông tại A (BC = a, AC = b, AB = c), hệ thức nào tính đúng cạnh kề c của góc B?',
                'In right triangle ABC at A (BC = a, AC = b, AB = c), which formula gives leg c adjacent to angle B?'),
              options: [
                { text: q('c = a · cos B', 'c = a · cos B'), correct: true, feedback: q('Đúng: c là cạnh kề góc B nên c = huyền × cos góc kề = a · cos B.', 'Right: c is adjacent to B, so c = hypotenuse × cos B = a · cos B.') },
                { text: q('c = a · sin B', 'c = a · sin B'), feedback: q('a · sin B cho cạnh đối b (AC), không phải cạnh kề c (AB).', 'a · sin B gives opposite leg b (AC), not adjacent leg c (AB).') },
                { text: q('c = b · tan B', 'c = b · tan B'), feedback: q('b = c · tan B, nên c = b · cot B (hoặc b / tan B).', 'b = c · tan B, so c = b · cot B.') },
                { text: q('c = a · tan B', 'c = a · tan B'), feedback: q('Không nhân cạnh huyền a với tan B; tan liên hệ hai cạnh góc vuông.', 'Never multiply hypotenuse a by tan B; tan links the two legs.') }
              ],
              explain: q('Cạnh AB = c là cạnh kề góc B nên theo Định lí 1: c = a · cos B (hoặc a · sin C).', 'Leg c is adjacent to B, so Theorem 1 gives c = a · cos B.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ tóm tắt Định lí 1, Định lí 2, Giải tam giác vuông và lưu ý chế độ DEG.', 'Overview map of Theorems 1–2, solving right triangles, and DEG mode.') },
        keyPoints: [
          { svg: picThm1(), alt: q('Định lí 1.', 'Theorem 1.'), text: q('Biết huyền a: b = a·sin B = a·cos C.', 'Given hyp a: b = a·sin B = a·cos C.') },
          { svg: picThm2(), alt: q('Định lí 2.', 'Theorem 2.'), text: q('Biết cạnh kia c: b = c·tan B = c·cot C.', 'Given leg c: b = c·tan B = c·cot C.') },
          { svg: picSolveRight(), alt: q('Giải tam giác vuông.', 'Solving right triangle.'), text: q('Giải tam giác vuông cần ít nhất 1 cạnh; máy tính để DEG.', 'Solving needs at least 1 side; keep calculator in DEG.') }
        ],
        links: [
          { lesson: 'm9-trig-ratios', note: q('Định lí 1 và 2 rút trực tiếp từ định nghĩa sin, cos, tan, cot ở bài trước.', 'Theorems 1 and 2 follow directly from sin, cos, tan, cot in the previous lesson.') },
          { lesson: 'm8-pythagoras', note: q('Kết hợp định lí Pythagore lớp 8 khi biết hai cạnh trong bài toán giải tam giác vuông.', 'Combine with Grade 8 Pythagoras when two sides are given.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9rt-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Để giải hoàn toàn một tam giác vuông (tìm hết các cạnh và góc còn lại), điều kiện nào sau đây KHÔNG đủ?',
              'To completely solve a right triangle (find all sides and angles), which given info is NOT enough?'),
            options: [
              { text: q('Biết cả hai góc nhọn B = 35° và C = 55°', 'Both acute angles B = 35° and C = 55°'), correct: true, feedback: q('Đúng: chỉ biết góc thì có vô số tam giác vuông đồng dạng cỡ lớn nhỏ khác nhau, không tìm được độ dài cạnh.', 'Right: angles alone give infinitely many similar triangles of any size.') },
              { text: q('Biết hai cạnh góc vuông b = 5 và c = 8', 'Both legs b = 5 and c = 8'), feedback: q('Biết 2 cạnh đủ tính cạnh huyền (Pythagore) và hai góc (tan).', 'Two legs determine hypotenuse (Pythagoras) and both angles (tan).') },
              { text: q('Biết cạnh huyền a = 10 và góc nhọn B = 42°', 'Hypotenuse a = 10 and angle B = 42°'), feedback: q('Biết 1 cạnh và 1 góc nhọn đủ tính C = 48° và hai cạnh b, c.', 'One side and one acute angle determine the whole triangle.') }
            ],
            explain: q('Giải tam giác vuông luôn cần biết ít nhất một độ dài cạnh để cố định kích thước tam giác.', 'Solving a right triangle always requires at least one side length to fix its scale.')
          },
          {
            id: 'm9rt-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Cho tam giác ABC vuông tại A có cạnh huyền BC = 10 cm và góc B = 30°. Tính độ dài cạnh AC.',
              'In right triangle ABC (right angle at A), hypotenuse BC = 10 cm and ∠B = 30°. Find AC.'),
            options: [
              { text: q('5 cm', '5 cm'), correct: true, feedback: q('Đúng: AC là cạnh đối góc B nên AC = BC · sin 30° = 10 · (1/2) = 5 cm.', 'Right: AC is opposite B, so AC = 10 · sin 30° = 5 cm.') },
              { text: q('5√3 cm', '5√3 cm'), feedback: q('5√3 cm là cạnh kề AB = 10 · cos 30°.', '5√3 cm is adjacent leg AB = 10 · cos 30°.') },
              { text: q('20 cm', '20 cm'), feedback: q('Cạnh góc vuông không thể dài hơn cạnh huyền 10 cm.', 'A leg cannot be longer than the 10 cm hypotenuse.') },
              { text: q('10/√3 cm', '10/√3 cm'), feedback: q('Ta dùng sin 30° vì đã biết cạnh huyền BC, không dùng tan 30°.', 'Use sin 30° with hypotenuse BC, not tan 30°.') }
            ],
            explain: q('Theo Định lí 1: AC = BC · sin B = 10 · sin 30° = 10 · 0,5 = 5 cm.', 'By Theorem 1: AC = BC · sin B = 10 · 0.5 = 5 cm.')
          },
          {
            id: 'm9rt-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Cho tam giác ABC vuông tại A có AB = 8 cm và góc B = 35°. Biết tan 35° ≈ 0,7002, tính AC (làm tròn đến chữ số thập phân thứ nhất).',
              'In right triangle ABC at A, AB = 8 cm and ∠B = 35°. Given tan 35° ≈ 0.7002, find AC (rounded to 1 decimal place).'),
            options: [
              { text: q('5,6 cm', '5.6 cm'), correct: true, feedback: q('Đúng: AC = AB · tan 35° ≈ 8 · 0,7002 = 5,6016 ≈ 5,6 cm.', 'Right: AC = 8 · tan 35° ≈ 5.6016 ≈ 5.6 cm.') },
              { text: q('4,6 cm', '4.6 cm'), feedback: q('4,6 cm là 8 · sin 35°; ở đây AB là cạnh góc vuông kề, không phải cạnh huyền.', '4.6 cm is 8 · sin 35°; AB is the adjacent leg, not the hypotenuse.') },
              { text: q('6,6 cm', '6.6 cm'), feedback: q('6,6 cm là 8 · cos 35°; hãy dùng Định lí 2 (tan 35°).', '6.6 cm is 8 · cos 35°; use Theorem 2 (tan 35°).') },
              { text: q('11,4 cm', '11.4 cm'), feedback: q('11,4 cm là 8 / tan 35°; cạnh đối AC = AB · tan 35°.', '11.4 cm is 8 / tan 35°; opposite AC = AB · tan 35°.') }
            ],
            explain: q('Theo Định lí 2: AC = AB · tan B = 8 · tan 35° ≈ 5,6016 ≈ 5,6 cm (làm tròn đến chữ số thập phân thứ nhất).', 'By Theorem 2: AC = 8 · tan 35° ≈ 5.6 cm (1 d.p.).')
          },
          {
            id: 'm9rt-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Lan tính sin 30° trên máy tính cầm tay nhưng màn hình hiện −0,988 thay vì 0,5. Nguyên nhân là gì?',
              'Lan presses sin(30) on her calculator and gets −0.988 instead of 0.5. What went wrong?'),
            options: [
              { text: q('Máy tính đang ở chế độ radian (RAD) thay vì độ (DEG)', 'The calculator is in radian (RAD) mode instead of degrees (DEG)'), correct: true, feedback: q('Đúng: sin(30 rad) ≈ −0,988! Luôn kiểm tra chữ D / DEG trên màn hình máy tính.', 'Right: sin(30 rad) ≈ −0.988! Always check for D / DEG on the screen.') },
              { text: q('sin 30° thực ra bằng −0,988', 'sin 30° actually equals −0.988'), feedback: q('sin góc nhọn luôn dương và nằm giữa 0 và 1; sin 30° = 0,5.', 'Sine of an acute angle is always positive; sin 30° = 0.5.') },
              { text: q('Phải bấm cos 30° mới ra 0,5', 'She should press cos 30° to get 0.5'), feedback: q('cos 30° = √3/2 ≈ 0,866, còn sin 30° = 0,5.', 'cos 30° ≈ 0.866, while sin 30° = 0.5.') }
            ],
            explain: q('Khi thấy sin góc nhọn ra số âm hoặc sai hẳn bảng 30°–45°–60°, hãy chuyển ngay máy tính từ RAD sang DEG.', 'If sin of an acute angle gives a negative or unexpected value, switch the calculator from RAD to DEG.')
          },
          {
            id: 'm9rt-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Giữ nguyên khoảng cách đứng d = 15 m từ gốc cây (bỏ qua tầm mắt). Nếu góc ngắm ngọn cây tăng từ 30° lên 60°, chiều cao cây thay đổi gấp mấy lần?',
              'Keeping distance d = 15 m fixed (ignoring eye height), if the elevation angle rises from 30° to 60°, by what factor does the tree height increase?'),
            options: [
              { text: q('Gấp 2 lần vì 60° = 2 × 30°', '2 times because 60° = 2 × 30°'), feedback: q('Chiều cao tỉ lệ theo tan α chứ không tỉ lệ theo số đo góc α!', 'Height scales with tan α, not linearly with angle α!') },
              { text: q('Gấp 3 lần vì tan 60° / tan 30° = √3 / (√3/3) = 3', '3 times because tan 60° / tan 30° = 3'), correct: true, feedback: q('Đúng: h₁ = 15·(√3/3) = 5√3 m, còn h₂ = 15·√3 m → gấp đúng 3 lần!', 'Right: h₁ = 5√3 m and h₂ = 15√3 m — exactly 3 times taller!') },
              { text: q('Gấp √3 lần', '√3 times'), feedback: q('tan 60° = √3 còn tan 30° = 1/√3, thương của chúng là √3 · √3 = 3.', 'tan 60° / tan 30° = √3 / (1/√3) = 3.') }
            ],
            explain: q('h(60°) / h(30°) = tan 60° / tan 30° = √3 / (1/√3) = 3 lần — góc tăng gấp đôi nhưng tan tăng gấp 3!', 'tan 60° / tan 30° = 3 — doubling the angle triples the height!')
          },
          {
            id: 'm9rt-p6',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectM8(), alt: q('So sánh Pythagore lớp 8 (cần 2 cạnh) với hệ thức lượng giác lớp 9 (chỉ cần 1 cạnh và 1 góc nhọn).', 'Comparing Grade 8 Pythagoras (needs 2 sides) with Grade 9 trig (needs 1 side and 1 acute angle).') },
            prompt: q('Hệ thức cạnh – góc lớp 9 giải được bài toán nào mà định lí Pythagore lớp 8 một mình không giải được?',
              'Which problem can Grade 9 trig relations solve that Grade 8 Pythagoras alone cannot?'),
            options: [
              { text: q('Chỉ biết 1 cạnh và 1 góc nhọn, cần tìm hai cạnh còn lại', 'Given only 1 side and 1 acute angle, find the other two sides'), correct: true, feedback: q('Đúng: Pythagore cần ít nhất 2 cạnh, còn lượng giác chỉ cần 1 cạnh kèm 1 góc nhọn.', 'Right: Pythagoras needs 2 sides, while trig needs only 1 side plus 1 acute angle.') },
              { text: q('Biết cả 3 cạnh, kiểm tra tam giác có vuông hay không', 'Given 3 sides, test whether the triangle is right-angled'), feedback: q('Việc này dùng định lí Pythagore đảo lớp 8 là gọn nhất.', 'That is handled directly by the converse of Pythagoras.') },
              { text: q('Biết 2 cạnh góc vuông, tính cạnh huyền', 'Given 2 legs, find the hypotenuse'), feedback: q('Pythagore lớp 8 giải thẳng a = √(b² + c²) không cần lượng giác.', 'Pythagoras already solves a = √(b² + c²) directly.') }
            ],
            explain: q('Hệ thức lượng giác mở rộng khả năng giải tam giác vuông sang trường hợp chỉ đo được 1 cạnh và 1 góc nhọn.', 'Trig relations unlock right triangles when you can measure only 1 side and 1 acute angle.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng Định lí 1 và 2 tính chiều cao cột cờ qua bóng nắng và độ sâu tàu ngầm (luôn ghi rõ mức làm tròn).',
          'Apply Theorems 1 and 2 to shadow heights and submarine dive depths, stating rounding precision clearly.'),
        figure: { svg: picSubmarine(), alt: q('Tàu ngầm lặn xuống theo đường thẳng nghiêng 20° dài 300 m, cần tìm độ sâu thẳng đứng h.', 'Submarine diving along a 300 m path angled 20° below the surface; find vertical depth h.') },
        mission: q('Đo bóng của một chiếc ghế hoặc cột ngoài sân vào lúc nắng xiên, dùng góc đo (hoặc ứng dụng la bàn trên điện thoại) tính thử chiều cao.',
          'Measure the shadow of a chair or pole outdoors and use an angle app to estimate its height.'),
        questions: [
          {
            id: 'm9rt-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picHook(), alt: q('Cột cờ có bóng dài 12 m và góc nắng 38°.', 'Flagpole with 12 m shadow and 38° sun angle.') },
            prompt: q('Bóng của một cột cờ trên mặt sân dài 12 m khi tia nắng tạo với mặt đất góc 38°. Biết tan 38° ≈ 0,7813, tính chiều cao cột cờ (làm tròn đến chữ số thập phân thứ nhất).',
              'A flagpole casts a 12 m shadow when sunlight hits the ground at 38°. Given tan 38° ≈ 0.7813, find its height (to 1 decimal place).'),
            options: [
              { text: q('9,4 m', '9.4 m'), correct: true, feedback: q('Đúng: h = 12 · tan 38° ≈ 12 · 0,7813 = 9,3756 ≈ 9,4 m.', 'Right: h = 12 · 0.7813 ≈ 9.3756 ≈ 9.4 m.') },
              { text: q('7,4 m', '7.4 m'), feedback: q('7,4 m là 12 · sin 38°; bóng 12 m là cạnh kề nên phải dùng tan 38°.', '7.4 m is 12 · sin 38°; the shadow is adjacent, so use tan 38°.') },
              { text: q('9,5 m', '9.5 m'), feedback: q('9,5 m là 12 · cos 38°; hãy kiểm tra lại: 12 · 0,7813 = 9,3756 → 9,4 m.', '9.5 m is 12 · cos 38°; 12 · 0.7813 = 9.3756 → 9.4 m.') },
              { text: q('15,4 m', '15.4 m'), feedback: q('15,4 m là 12 / tan 38° (bị chia ngược).', '15.4 m is 12 / tan 38° (divided instead of multiplied).') }
            ],
            explain: q('Theo Định lí 2: h = 12 · tan 38° ≈ 9,3756 ≈ 9,4 m (làm tròn đến chữ số thập phân thứ nhất).', 'By Theorem 2: h = 12 · tan 38° ≈ 9.4 m (1 d.p.).')
          },
          {
            id: 'm9rt-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picSubmarine(), alt: q('Tàu ngầm đi 300 m theo hướng nghiêng 20° so với mặt biển.', 'Submarine traveling 300 m at 20° below the sea surface.') },
            prompt: q('Một tàu ngầm bắt đầu lặn từ mặt biển theo đường thẳng tạo với mặt biển góc 20°. Sau khi đi được 300 m, tàu ở độ sâu bao nhiêu mét so với mặt biển (biết sin 20° ≈ 0,3420; làm tròn đến mét)?',
              'A submarine dives from the surface at 20° below horizontal. After traveling 300 m, how deep is it (given sin 20° ≈ 0.3420; round to the nearest meter)?'),
            options: [
              { text: q('103 m', '103 m'), correct: true, feedback: q('Đúng: h = 300 · sin 20° ≈ 300 · 0,3420 = 102,6 m ≈ 103 m.', 'Right: h = 300 · 0.3420 = 102.6 m ≈ 103 m.') },
              { text: q('282 m', '282 m'), feedback: q('282 m là 300 · cos 20° (quãng đường nằm ngang, không phải độ sâu thẳng đứng).', '282 m is 300 · cos 20° (horizontal distance, not depth).') },
              { text: q('109 m', '109 m'), feedback: q('109 m là 300 · tan 20°; 300 m là cạnh huyền nên phải dùng sin 20°.', '109 m is 300 · tan 20°; 300 m is the hypotenuse, so use sin 20°.') },
              { text: q('102 m', '102 m'), feedback: q('102,6 m làm tròn đến hàng đơn vị là 103 m (chữ số phần mười là 6 ≥ 5).', '102.6 m rounds to 103 m (tenths digit 6 ≥ 5).') }
            ],
            explain: q('Quãng đường 300 m là cạnh huyền, độ sâu h đối diện góc 20° ⇒ h = 300 · sin 20° ≈ 102,6 ≈ 103 m (làm tròn đến mét).', 'Hypotenuse = 300 m, depth h opposite 20° ⇒ h = 300 · sin 20° ≈ 102.6 ≈ 103 m.')
          },
          {
            id: 'm9rt-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Em đứng cách chân một tòa nhà 20 m, tầm mắt cao 1,5 m và dùng giác kế đo được góc nâng lên nóc nhà là 45°. Hãy trình bày từng bước tính chiều cao tòa nhà và nêu rõ vì sao không cần dùng máy tính.',
              'Standing 20 m from a building with eye height 1.5 m, you measure a 45° elevation angle to the roof. Show step-by-step how to find the building height without a calculator.'),
            points: [
              q('Gọi phần chiều cao phía trên tầm mắt là x; theo Định lí 2: x = 20 · tan 45°', 'Let height above eye level be x; by Theorem 2, x = 20 · tan 45°'),
              q('Vì 45° là góc đặc biệt có tan 45° = 1 nên x = 20 · 1 = 20 m (không cần máy tính)', 'Since tan 45° = 1 (special angle), x = 20 m without a calculator'),
              q('Cộng thêm chiều cao tầm mắt 1,5 m được tổng chiều cao tòa nhà H = 20 + 1,5 = 21,5 m', 'Add eye height 1.5 m to get total height H = 21.5 m')
            ],
            model: q('Xét tam giác vuông từ tầm mắt đến nóc tòa nhà: phần cao hơn tầm mắt là x = 20 · tan 45°. Vì 45° là góc đặc biệt có tan 45° = 1 nên x = 20 m, tính nhẩm ngay không cần máy tính. Cộng thêm tầm mắt 1,5 m, chiều cao tòa nhà là H = 20 + 1,5 = 21,5 m.',
              'Above eye level: x = 20 · tan 45°. Since tan 45° = 1 is an exact special value, x = 20 m mentally. Adding eye height 1.5 m gives H = 21.5 m.'),
            explain: q('Nhớ cộng chiều cao tầm mắt khi đặt giác kế ngang mắt, và tận dụng tan 45° = 1 để tính chính xác.', 'Remember to add eye height and use exact tan 45° = 1.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-thm1', front: q('Phát biểu Định lí 1 về cạnh góc vuông và cạnh huyền.', 'State Theorem 1 relating a leg to the hypotenuse.'), back: q('Mỗi cạnh góc vuông bằng cạnh huyền nhân sin góc đối hoặc nhân cos góc kề (b = a·sin B = a·cos C).', 'Each leg equals hypotenuse × sin(opposite) or hypotenuse × cos(adjacent).'), figure: { svg: picThm1(), alt: q('Định lí 1 tam giác vuông.', 'Theorem 1 right triangle.') } },
          { id: 'r-thm2', front: q('Phát biểu Định lí 2 về hai cạnh góc vuông.', 'State Theorem 2 relating the two legs.'), back: q('Mỗi cạnh góc vuông bằng cạnh góc vuông kia nhân tan góc đối hoặc nhân cot góc kề (b = c·tan B = c·cot C).', 'Each leg equals the other leg × tan(opposite) or × cot(adjacent).'), figure: { svg: picThm2(), alt: q('Định lí 2 tam giác vuông.', 'Theorem 2 right triangle.') } },
          { id: 'r-solve', front: q('Giải tam giác vuông cần biết tối thiểu những yếu tố nào?', 'What minimum data is needed to solve a right triangle?'), back: q('Biết 2 cạnh, hoặc biết 1 cạnh và 1 góc nhọn (phải có ít nhất 1 cạnh).', 'Either 2 sides, or 1 side and 1 acute angle (at least 1 side).'), figure: { svg: picSolveRight(), alt: q('Hai hướng giải tam giác vuông.', 'Two paths to solve a right triangle.') } },
          { id: 'r-deg', front: q('Trước khi bấm sin, cos, tan theo độ trên máy tính cầm tay cần kiểm tra gì?', 'What must you check on a calculator before pressing sin, cos, tan of degrees?'), back: q('Kiểm tra màn hình đang ở chế độ độ (D / DEG), không phải radian (R / RAD).', 'Verify the display shows D / DEG (degrees), not R / RAD (radians).'), figure: { svg: picMap(), alt: q('Lưu ý chế độ DEG.', 'DEG mode reminder.') } },
          { id: 'r-eye', front: q('Khi đo chiều cao cây hoặc tòa nhà bằng giác kế cầm tay, đừng quên bước cuối nào?', 'When measuring a tree or building with a handheld clinometer, what final step is easy to forget?'), back: q('Cộng thêm chiều cao từ mặt đất đến tầm mắt người đo (H = h_mắt + d · tan α).', 'Add the observer’s eye height above the ground (H = eye + d · tan α).'), figure: { svg: picHook(), alt: q('Đo chiều cao thực tế.', 'Measuring height in practice.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
