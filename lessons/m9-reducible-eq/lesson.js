/* m9-reducible-eq — Phương trình quy về phương trình bậc nhất một ẩn
 * (Toán 9 tập một, Chương II Bài 4, Kết nối tri thức; trang 27–31, 36–37).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', LINE = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', PURPLE = '#7c3aed', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r2(v) { return Math.round(v * 100) / 100; }

  /* Bilingual text helper for 360px-wide viewBox (14 * 360 / 340 = 14.82 -> VI >= 16, EN >= 15). */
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

  /* 1. HOOK figure (distinct from all why figures): two lockers whose product is 0 */
  function picHook() {
    var s = T(180, 24, 'Tích hai số bằng 0: A · B = 0', 'Product of two numbers is 0', { size: 17, weight: 800 });
    s += '<rect x="26" y="64" width="116" height="68" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<text x="84" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">x − 3</text>';
    s += '<text x="164" y="106" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">·</text>';
    s += '<rect x="184" y="64" width="116" height="68" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<text x="242" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">2x + 5</text>';
    s += '<text x="328" y="106" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">= 0</text>';
    s += T(180, 162, 'Ít nhất một thừa số phải bằng 0', 'At least one factor must be 0', { size: 16, fill: ORANGE });
    return svgWrap(360, 196, s);
  }

  /* Why step 1: Phương trình tích */
  function picProduct() {
    var s = T(180, 24, 'Phương trình tích', 'Product equation', { size: 18, weight: 800 });
    s += '<rect x="44" y="56" width="272" height="38" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="180" y="81" text-anchor="middle" font-size="18" font-weight="800" fill="' + BLUE + '">(ax + b)(cx + d) = 0</text>';
    s += '<path d="M120,94 L88,122 M240,94 L272,122" stroke="' + LINE + '" stroke-width="2.5"/>';
    s += '<rect x="18" y="124" width="150" height="58" rx="10" fill="#ffffff" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<text x="93" y="150" text-anchor="middle" font-size="17" font-weight="800" fill="' + GREEN + '">ax + b = 0</text>';
    s += '<text x="93" y="173" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">x = −b/a</text>';
    s += '<rect x="192" y="124" width="150" height="58" rx="10" fill="#ffffff" stroke="' + PURPLE + '" stroke-width="2"/>';
    s += '<text x="267" y="150" text-anchor="middle" font-size="17" font-weight="800" fill="' + PURPLE + '">cx + d = 0</text>';
    s += '<text x="267" y="173" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">x = −d/c</text>';
    return svgWrap(360, 198, s);
  }

  /* Why step 2: Đưa về phương trình tích bằng đặt nhân tử chung */
  function picFactorTrap() {
    var s = T(180, 24, 'Đừng chia hai vế cho ẩn x!', 'Never divide both sides by x!', { size: 17, weight: 800, fill: RED });
    s += '<rect x="16" y="58" width="156" height="122" rx="10" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(94, 80, 'Sai: chia cho x', 'Wrong: ÷ x', { size: 16, fill: RED });
    s += '<text x="94" y="122" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">x(x − 5) = 0</text>';
    s += '<text x="94" y="146" text-anchor="middle" font-size="16" font-weight="700" fill="' + RED + '">⇒ x = 5</text>';
    s += T(94, 168, 'Mất x = 0!', 'Lost x = 0!', { size: 15, fill: RED });

    s += '<rect x="188" y="58" width="156" height="122" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(266, 80, 'Đúng: chuyển vế', 'Right: factor', { size: 16, fill: GREEN });
    s += '<text x="266" y="122" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">x(x − 5) = 0</text>';
    s += '<text x="266" y="146" text-anchor="middle" font-size="16" font-weight="700" fill="' + GREEN + '">x = 0 ; x = 5</text>';
    s += T(266, 168, 'Đủ 2 nghiệm', 'Both roots', { size: 15, fill: GREEN });
    return svgWrap(360, 198, s);
  }

  /* Why step 3: 4 bước giải phương trình chứa ẩn ở mẫu */
  function picRationalSteps() {
    var steps = [
      { n: '1', vi: 'Tìm ĐKXĐ (mọi mẫu ≠ 0)', en: 'Find domain (denoms ≠ 0)', c: RED },
      { n: '2', vi: 'Quy đồng rồi khử mẫu', en: 'Common denom & clear', c: BLUE },
      { n: '3', vi: 'Giải phương trình nhận được', en: 'Solve resulting equation', c: PURPLE },
      { n: '4', vi: 'Đối chiếu ĐKXĐ → kết luận', en: 'Check domain → conclude', c: GREEN }
    ];
    var s = T(180, 24, '4 bước giải PT chứa ẩn ở mẫu', '4 steps for rational equations', { size: 17, weight: 800 });
    steps.forEach(function (st, i) {
      var y = 58 + i * 54;
      s += '<rect x="16" y="' + y + '" width="328" height="46" rx="10" fill="#ffffff" stroke="' + st.c + '" stroke-width="2"/>';
      s += '<circle cx="40" cy="' + (y + 23) + '" r="14" fill="' + st.c + '"/>';
      s += '<text x="40" y="' + (y + 29) + '" text-anchor="middle" font-size="17" font-weight="800" fill="#ffffff">' + st.n + '</text>';
      s += T(64, y + 20, st.vi, st.en, { size: 16, anchor: 'start', fill: INK });
    });
    return svgWrap(360, 282, s);
  }

  /* Connect figure: m8-linear-eq -> m9-reducible-eq */
  function picConnectM8() {
    var s = T(180, 24, 'Từ bậc nhất lớp 8 lên lớp 9', 'Grade 8 linear to Grade 9', { size: 17, weight: 800 });
    s += '<rect x="16" y="62" width="144" height="114" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(88, 86, 'Lớp 8', 'Grade 8', { size: 16, fill: BLUE });
    s += '<text x="88" y="130" text-anchor="middle" font-size="17" font-weight="800" fill="' + INK + '">ax + b = 0</text>';
    s += T(88, 152, '1 nhánh', '1 branch', { size: 15, fill: MUTED });

    s += '<path d="M166,118 H194" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<path d="M187,111 L196,118 L187,125" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';

    s += '<rect x="200" y="62" width="144" height="114" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(272, 86, 'Lớp 9', 'Grade 9', { size: 16, fill: GREEN });
    s += T(272, 128, 'Tách tích', 'Factor', { size: 15, fill: INK });
    s += T(272, 156, 'Khử mẫu', 'Clear denom', { size: 15, fill: GREEN });
    return svgWrap(360, 194, s);
  }

  /* Apply figure: river boat upstream/downstream */
  function picBoat() {
    var s = T(180, 24, 'Ca nô chạy trên sông (v nước = 3)', 'Boat on a river (current = 3)', { size: 16, weight: 800 });
    s += '<rect x="18" y="62" width="324" height="52" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(180, 84, 'Xuôi dòng: 36 km, vận tốc x + 3', 'Downstream: 36 km, speed x + 3', { size: 16, fill: BLUE });
    s += '<rect x="18" y="124" width="324" height="52" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += T(180, 146, 'Ngược dòng: 24 km, vận tốc x − 3', 'Upstream: 24 km, speed x − 3', { size: 16, fill: ORANGE });
    s += T(180, 198, 'Điều kiện: x > 3 (km/h)', 'Condition: x > 3 (km/h)', { size: 16, fill: GREEN });
    return svgWrap(360, 230, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('PT tích', 'Product eq'), n: q('tách từng nhân tử = 0', 'set each factor = 0'), c: BLUE },
      { t: q('Đặt nhân tử', 'Factoring'), n: q('chuyển vế, không chia cho x', 'move terms, never ÷ x'), c: ORANGE },
      { t: q('Ẩn ở mẫu', 'Rational eq'), n: q('ĐKXĐ → khử mẫu → đối chiếu', 'domain → clear → check'), c: GREEN }
    ];
    var s = T(180, 24, 'Sơ đồ PT quy về bậc nhất', 'Reducible equations map', { size: 18, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 60 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(78, y + 21, r.t.vi, r.t.en, { size: 16, fill: r.c });
      s += T(240, y + 21, r.n.vi, r.n.en, { size: 16, fill: INK });
    });
    return svgWrap(360, 250, s);
  }

  KL.registerLesson({
    id: 'm9-reducible-eq',
    version: 1,
    minutes: 35,
    summary: q(
      'Vì sao chia hai vế cho ẩn x làm mất nghiệm, còn quên kiểm tra mẫu bằng 0 lại nhận nhầm nghiệm ngoại lai?',
      'Why does dividing by x lose a root, while forgetting zero denominators accepts a fake one?'
    ),

    terms: [
      { vi: 'phương trình tích', en: 'product equation', note: q('dạng (ax + b)(cx + d) = 0, giải bằng cách cho từng nhân tử bằng 0', 'form (ax + b)(cx + d) = 0, solved by setting each factor to 0') },
      { vi: 'phương trình chứa ẩn ở mẫu', en: 'rational equation', note: q('phương trình có ẩn xuất hiện ở mẫu thức của ít nhất một phân thức', 'an equation where the unknown appears in at least one denominator') },
      { vi: 'điều kiện xác định (ĐKXĐ)', en: 'domain of definition', note: q('tất cả các giá trị của ẩn làm cho mọi mẫu thức trong phương trình đều khác 0', 'values of the unknown for which every denominator is non-zero') },
      { vi: 'khử mẫu', en: 'clearing denominators', note: q('quy đồng mẫu chung hai vế rồi bỏ mẫu; bước này có thể sinh nghiệm ngoại lai', 'multiplying through by a common denominator; may introduce extraneous roots') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Phương trình quy về bậc nhất', en: 'Equations that reduce to linear' }, url: 'https://www.youtube.com/watch?v=rduoKFhA9PM' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Phan Tiến', verified: '2026-12-17', title: { vi: 'Phương trình tích, ẩn ở mẫu', en: 'Product and fractional equations' }, url: 'https://www.youtube.com/watch?v=uJG8apUBFHQ' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 4 Chương II', en: 'Lesson 4, Chapter II' }, url: 'https://www.youtube.com/watch?v=Q19XxoVc5LE' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Zero product property & factoring equations (tiếng Anh)', 'Zero product property & factoring equations (English)'), url: search('zero product property solving factored equations algebra') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Rational equations and extraneous solutions (tiếng Anh)', 'Rational equations and extraneous solutions (English)'), url: search('solving rational equations extraneous solutions algebra') }
    ],

    steps: {
      hook: {
        scenario: q('Hai số bí mật có tích bằng 0: (x − 3)(2x + 5) = 0. Ta không cần nhân bung thành bậc hai vẫn tìm ngay được x.',
          'Two mystery expressions multiply to zero: (x − 3)(2x + 5) = 0. You can find x without expanding into a quadratic.'),
        figure: { svg: picHook(), alt: q('Hai khung biểu thức x − 3 và 2x + 5 nhân nhau bằng 0, kèm ghi chú ít nhất một thừa số bằng 0.', 'Two boxes (x − 3) and (2x + 5) multiplied to equal 0, noting at least one factor must be 0.') },
        text: q('Muốn tích hai số bằng 0 thì điều kiện cần và đủ là gì?', 'For a product of two numbers to equal 0, what must hold?'),
        prompt: q('Phát biểu nào đúng với (x − 3)(2x + 5) = 0?', 'Which statement holds for (x − 3)(2x + 5) = 0?'),
        options: [
          { text: q('Cả hai thừa số phải đồng thời bằng 0', 'Both factors must equal 0 at the same time') },
          { text: q('Ít nhất một trong hai thừa số bằng 0', 'At least one of the two factors equals 0') },
          { text: q('Tổng hai thừa số phải bằng 0', 'The sum of the two factors must equal 0') }
        ],
        answer: 1,
        reveal: q('Một tích bằng 0 khi và chỉ khi ít nhất một thừa số bằng 0: hoặc x − 3 = 0 (x = 3), hoặc 2x + 5 = 0 (x = −2,5).',
          'A product is 0 iff at least one factor is 0: either x − 3 = 0 (x = 3) or 2x + 5 = 0 (x = −2.5).')
      },

      explore: {
        intro: q('Thử từng giá trị x vào phương trình x/(x − 2) + 2/(x + 2) = (2x + 4)/(x² − 4) để thấy vì sao x = 2 bị loại dù khử mẫu ra (x + 4)(x − 2) = 0.',
          'Test values of x in x/(x − 2) + 2/(x + 2) = (2x + 4)/(x² − 4) to see why x = 2 fails even though clearing denominators yields (x + 4)(x − 2) = 0.'),
        widget: 'm9-reducible-eq/root-check',
        tasks: [
          { id: 'find-bad', auto: true, text: q('Thử một giá trị làm mẫu bằng 0 (x = 2 hoặc x = −2) để xem cảnh báo ĐKXĐ.', 'Test a value that zeroes a denominator (x = 2 or x = −2) to see the domain alert.') },
          { id: 'find-root', auto: true, text: q('Tìm và bấm giá trị x là nghiệm thật duy nhất của phương trình.', 'Find and test the unique true root of the equation.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai họ phương trình quy về bậc nhất', 'Two families that reduce to linear equations'),
            items: [
              {
                svg: picProduct(),
                alt: q('Sơ đồ tách (ax + b)(cx + d) = 0 thành hai phương trình bậc nhất ax + b = 0 hoặc cx + d = 0.', 'Diagram splitting (ax + b)(cx + d) = 0 into two linear equations ax + b = 0 or cx + d = 0.'),
                text: q('Phương trình tích (ax + b)(cx + d) = 0 tách thành hai phương trình bậc nhất riêng biệt.', 'A product equation (ax + b)(cx + d) = 0 splits into two separate linear equations.')
              },
              {
                svg: picFactorTrap(),
                alt: q('So sánh cách sai chia hai vế cho x (mất nghiệm x = 0) với cách đúng chuyển vế đặt nhân tử chung.', 'Comparing the wrong step of dividing by x (losing x = 0) with factoring out x.'),
                text: q('Chuyển hết sang một vế rồi đặt nhân tử chung; tuyệt đối không chia hai vế cho biểu thức chứa x.', 'Move all terms to one side and factor; never divide both sides by an expression containing x.')
              },
              {
                svg: picRationalSteps(),
                alt: q('Bốn bước giải phương trình chứa ẩn ở mẫu: 1 Tìm ĐKXĐ, 2 Quy đồng khử mẫu, 3 Giải PT, 4 Đối chiếu ĐKXĐ.', 'Four steps for rational equations: 1 Domain, 2 Common denominator and clear, 3 Solve, 4 Check domain.'),
                text: q('Với ẩn ở mẫu, luôn tìm ĐKXĐ trước và đối chiếu ở bước cuối để loại nghiệm làm mẫu bằng 0.', 'With unknowns in denominators, find the domain first and reject any root that zeroes a denominator.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Khi khử mẫu hai vế, phương trình mới chỉ là hệ quả chứ không tương đương với phương trình đầu — quên đối chiếu ĐKXĐ sẽ nhận nhầm nghiệm làm mẫu bằng 0.',
              'Clearing denominators produces a consequence, not an equivalent equation — skipping the domain check admits fake roots where a denominator is 0.')
          },
          {
            type: 'check',
            question: {
              id: 'm9re-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Điều kiện xác định (ĐKXĐ) của phương trình 3/(x − 4) + 1/(2x + 6) = 2 là gì?',
                'What is the domain of 3/(x − 4) + 1/(2x + 6) = 2?'),
              options: [
                { text: q('x ≠ 4 và x ≠ −3', 'x ≠ 4 and x ≠ −3'), correct: true, feedback: q('Đúng: x − 4 ≠ 0 cho x ≠ 4, và 2x + 6 ≠ 0 cho x ≠ −3.', 'Right: x − 4 ≠ 0 gives x ≠ 4, and 2x + 6 ≠ 0 gives x ≠ −3.') },
                { text: q('x ≠ −4 và x ≠ 3', 'x ≠ −4 and x ≠ 3'), feedback: q('Con đổi ngược dấu cả hai nghiệm của mẫu thức.', 'You flipped the sign of both denominator roots.') },
                { text: q('x ≠ 4 và x ≠ −6', 'x ≠ 4 and x ≠ −6'), feedback: q('Giải 2x + 6 = 0 phải chia cho 2 để được x = −3.', 'Solving 2x + 6 = 0 requires dividing by 2 to get x = −3.') },
                { text: q('Chỉ cần x ≠ 4', 'Only x ≠ 4'), feedback: q('Còn mẫu thứ hai 2x + 6 cũng chứa ẩn x nên phải đặt khác 0.', 'The second denominator 2x + 6 also contains x and cannot be 0.') }
              ],
              explain: q('Cho mọi mẫu khác 0: x − 4 ≠ 0 ⇒ x ≠ 4 và 2x + 6 ≠ 0 ⇒ x ≠ −3.', 'Set every denominator non-zero: x − 4 ≠ 0 ⇒ x ≠ 4 and 2x + 6 ≠ 0 ⇒ x ≠ −3.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ tóm tắt 3 mảng: PT tích, Đặt nhân tử chung, PT chứa ẩn ở mẫu.', 'Summary map of product equations, factoring, and rational equations.') },
        keyPoints: [
          { svg: picProduct(), alt: q('Phương trình tích.', 'Product equation.'), text: q('(ax + b)(cx + d) = 0 giải bằng hai PT bậc nhất.', '(ax + b)(cx + d) = 0 splits into two linear equations.') },
          { svg: picFactorTrap(), alt: q('Tránh chia cho ẩn x.', 'Avoid dividing by x.'), text: q('Chuyển vế đặt nhân tử chung, không chia hai vế cho ẩn.', 'Move terms and factor; never divide by an unknown.') },
          { svg: picRationalSteps(), alt: q('4 bước ẩn ở mẫu.', '4 steps rational.'), text: q('Ẩn ở mẫu: tìm ĐKXĐ, khử mẫu, giải, đối chiếu ĐKXĐ.', 'Rational eq: domain, clear, solve, check domain.') }
        ],
        links: [
          { lesson: 'm8-linear-eq', note: q('Ôn lại cách giải nhanh phương trình bậc nhất ax + b = 0 từ lớp 8.', 'Review solving linear equations ax + b = 0 from Grade 8.') },
          { lesson: 'm9-linear-systems', note: q('Kết hợp với hệ phương trình bậc nhất hai ẩn trong cùng Chương I–II lớp 9.', 'Connects with systems of linear equations in Grade 9.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9re-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Khi biến đổi phương trình (x − 1)(x + 4) = 3(x − 1) về phương trình tích, bước làm đúng đầu tiên là gì?',
              'To rewrite (x − 1)(x + 4) = 3(x − 1) as a product equation, what is the right first step?'),
            options: [
              { text: q('Chuyển 3(x − 1) sang vế trái rồi đặt (x − 1) làm nhân tử chung', 'Move 3(x − 1) to the left and factor out (x − 1)'), correct: true, feedback: q('Đúng: được (x − 1)(x + 4 − 3) = 0 hay (x − 1)(x + 1) = 0, giữ đủ 2 nghiệm.', 'Right: gives (x − 1)(x + 1) = 0, keeping both roots.') },
              { text: q('Chia ngay hai vế cho (x − 1) để gọn thành x + 4 = 3', 'Divide both sides by (x − 1) to get x + 4 = 3'), feedback: q('Chia cho (x − 1) sẽ làm mất nghiệm x = 1.', 'Dividing by (x − 1) loses the root x = 1.') },
              { text: q('Cộng thêm 3 vào cả hai vế', 'Add 3 to both sides'), feedback: q('Cộng 3 không làm xuất hiện nhân tử chung hay vế phải bằng 0.', 'Adding 3 neither creates a common factor nor zeroes the right side.') }
            ],
            explain: q('Chuyển hết sang một vế rồi đặt nhân tử chung giúp giữ nguyên mọi nghiệm của phương trình.', 'Moving all terms to one side and factoring preserves every root.')
          },
          {
            id: 'm9re-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Tìm tất cả các nghiệm của phương trình (2x − 6)(3x + 12) = 0.',
              'Find all roots of (2x − 6)(3x + 12) = 0.'),
            options: [
              { text: q('x = 3 hoặc x = −4', 'x = 3 or x = −4'), correct: true, feedback: q('Đúng: 2x − 6 = 0 ⇒ x = 3 và 3x + 12 = 0 ⇒ x = −4.', 'Right: 2x − 6 = 0 ⇒ x = 3 and 3x + 12 = 0 ⇒ x = −4.') },
              { text: q('x = −3 hoặc x = 4', 'x = −3 or x = 4'), feedback: q('Con chuyển vế sai dấu: 2x = 6 ⇒ x = 3, còn 3x = −12 ⇒ x = −4.', 'Check the signs: 2x = 6 ⇒ x = 3 and 3x = −12 ⇒ x = −4.') },
              { text: q('x = 6 hoặc x = −12', 'x = 6 or x = −12'), feedback: q('Con quên chia cho hệ số 2 và 3 trước x.', 'You forgot to divide by the coefficients 2 and 3.') },
              { text: q('Chỉ có x = 3', 'Only x = 3'), feedback: q('Phương trình có hai nhân tử bậc nhất khác nhau nên có 2 nghiệm.', 'There are two distinct linear factors, giving 2 roots.') }
            ],
            explain: q('Giải 2x − 6 = 0 được x = 3; giải 3x + 12 = 0 được x = −4.', 'Solving 2x − 6 = 0 gives x = 3; solving 3x + 12 = 0 gives x = −4.')
          },
          {
            id: 'm9re-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Giải phương trình 2/(x − 1) + 1/(x + 1) = 7/(x² − 1).',
              'Solve 2/(x − 1) + 1/(x + 1) = 7/(x² − 1).'),
            options: [
              { text: q('x = 2', 'x = 2'), correct: true, feedback: q('Đúng: ĐKXĐ x ≠ ±1; khử mẫu được 2(x + 1) + (x − 1) = 7 ⇒ 3x = 6 ⇒ x = 2 (thỏa ĐKXĐ).', 'Right: domain x ≠ ±1; clearing gives 2(x + 1) + (x − 1) = 7 ⇒ 3x = 6 ⇒ x = 2.') },
              { text: q('x = 1', 'x = 1'), feedback: q('x = 1 vi phạm ĐKXĐ vì làm mẫu x − 1 = 0.', 'x = 1 violates the domain because x − 1 = 0.') },
              { text: q('x = 3', 'x = 3'), feedback: q('Thay x = 3: 2/2 + 1/4 = 5/4 ≠ 7/8.', 'At x = 3: 1 + 1/4 = 5/4 ≠ 7/8.') },
              { text: q('Vô nghiệm', 'No solution'), feedback: q('Giá trị x = 2 thỏa mãn x ≠ ±1 nên là nghiệm hợp lệ.', 'x = 2 satisfies x ≠ ±1, so it is a valid root.') }
            ],
            explain: q('ĐKXĐ: x ≠ 1 và x ≠ −1. Quy đồng mẫu chung x² − 1 rồi khử mẫu: 2(x + 1) + (x − 1) = 7 ⇒ 3x + 1 = 7 ⇒ x = 2 (thỏa mãn).', 'Domain x ≠ ±1. Clearing (x² − 1): 2(x + 1) + (x − 1) = 7 ⇒ 3x = 6 ⇒ x = 2 (valid).')
          },
          {
            id: 'm9re-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('An giải phương trình x/(x − 3) = 3/(x − 3) bằng cách khử mẫu được x = 3 rồi kết luận "phương trình có nghiệm x = 3". An mắc lỗi gì?',
              'An clears denominators in x/(x − 3) = 3/(x − 3) to get x = 3 and concludes "x = 3 is a root". What is An’s error?'),
            options: [
              { text: q('Quên đối chiếu ĐKXĐ x ≠ 3 nên nhận nhầm nghiệm làm mẫu bằng 0', 'Skipped the domain check x ≠ 3 and kept a root that zeroes the denominator'), correct: true, feedback: q('Đúng: với x = 3 thì x − 3 = 0 nên loại; phương trình thực chất vô nghiệm.', 'Right: at x = 3 the denominator is 0, so the equation has no solution.') },
              { text: q('Khử mẫu sai, đáng lẽ phải ra x = −3', 'Cleared denominators wrongly; it should be x = −3'), feedback: q('Hai phân thức cùng mẫu x − 3 nên khử mẫu ra x = 3 là đúng phép biến đổi.', 'Both fractions share denominator x − 3, so clearing indeed gives x = 3.') },
              { text: q('Không được khử mẫu khi hai phân thức cùng mẫu', 'Cannot clear denominators when they are equal'), feedback: q('Được khử mẫu sau khi đã đặt ĐKXĐ x ≠ 3.', 'Clearing is valid once you state x ≠ 3.') }
            ],
            explain: q('ĐKXĐ là x ≠ 3, nên giá trị x = 3 bị loại; phương trình vô nghiệm.', 'The domain is x ≠ 3, so x = 3 is rejected and the equation has no solution.')
          },
          {
            id: 'm9re-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Xét phương trình x(x − 2) = m(x − 2). Nếu thay tham số m = 2, phương trình có bao nhiêu nghiệm phân biệt?',
              'Consider x(x − 2) = m(x − 2). If m = 2, how many distinct roots does the equation have?'),
            options: [
              { text: q('1 nghiệm duy nhất là x = 2', '1 unique root: x = 2'), correct: true, feedback: q('Đúng: khi m = 2, PT thành (x − 2)(x − 2) = 0 hay (x − 2)² = 0, chỉ có 1 nghiệm x = 2.', 'Right: for m = 2 it becomes (x − 2)² = 0, giving only 1 root x = 2.') },
              { text: q('2 nghiệm phân biệt là 0 và 2', '2 distinct roots: 0 and 2'), feedback: q('Khi chuyển vế: (x − 2)(x − m) = 0; với m = 2 hai nhân tử trùng nhau.', 'Factoring gives (x − 2)(x − m) = 0; when m = 2 both factors coincide.') },
              { text: q('Vô nghiệm', 'No solution'), feedback: q('Thay x = 2 vào hai vế đều bằng 0 nên x = 2 là nghiệm.', 'Substituting x = 2 makes both sides 0, so x = 2 is a root.') }
            ],
            explain: q('Chuyển vế được (x − 2)(x − m) = 0; khi m = 2 ta có (x − 2)² = 0 nên chỉ có một nghiệm x = 2.', 'Moving terms gives (x − 2)(x − m) = 0; at m = 2 this is (x − 2)² = 0, yielding one root x = 2.')
          },
          {
            id: 'm9re-p6',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectM8(), alt: q('Sơ đồ nối phương trình bậc nhất lớp 8 (ax + b = 0) với cách tách tích và khử mẫu ở lớp 9.', 'Diagram connecting Grade 8 linear equations to Grade 9 factoring and rational equations.') },
            prompt: q('Kĩ năng giải ax + b = 0 từ lớp 8 đóng vai trò gì trong bài lớp 9 này?',
              'What role does solving Grade 8 linear equations ax + b = 0 play in this Grade 9 lesson?'),
            options: [
              { text: q('Mọi PT tích hay PT ẩn ở mẫu đều đưa về giải một hoặc hai PT bậc nhất', 'Both product and rational equations reduce to solving one or two linear equations'), correct: true, feedback: q('Đúng: bước biến đổi lớp 9 chỉ là cầu nối đưa về dạng ax + b = 0 quen thuộc.', 'Right: Grade 9 algebra reduces the problem to familiar ax + b = 0 steps.') },
              { text: q('Không còn dùng nữa vì lớp 9 chỉ giải bậc hai', 'No longer used since Grade 9 only solves quadratics'), feedback: q('Chính tên bài là "quy về phương trình bậc nhất một ẩn".', 'The entire lesson reduces equations to linear ones.') },
              { text: q('Chỉ dùng để tìm ĐKXĐ chứ không dùng để tìm nghiệm', 'Only used for domains, not for roots'), feedback: q('Ta dùng ax + b = 0 cho cả hai việc: tìm ĐKXĐ và tìm nghiệm.', 'We use ax + b = 0 for both finding domains and finding roots.') }
            ],
            explain: q('Cốt lõi của bài là biến đổi (tách tích hoặc khử mẫu) để đưa về giải phương trình bậc nhất một ẩn.', 'The core strategy is transforming equations into one or more linear equations.')
          }
        ]
      },

      apply: {
        intro: q('Lập phương trình chứa ẩn ở mẫu cho bài toán chuyển động trên sông và chi phí xử lí môi trường, nhớ đối chiếu điều kiện thực tế.',
          'Set up rational equations for river motion and environmental cost problems, checking real-world constraints.'),
        figure: { svg: picBoat(), alt: q('Tóm tắt ca nô chạy xuôi dòng 36 km với vận tốc x + 3 và ngược dòng 24 km với vận tốc x − 3, điều kiện x > 3.', 'Summary of boat going 36 km downstream at x + 3 and 24 km upstream at x − 3, with x > 3.') },
        mission: q('Tự đặt một bài toán chuyển động hoặc năng suất có phân thức 1/x và giải đủ 4 bước kèm ĐKXĐ.',
          'Write your own speed or work-rate problem involving 1/x and solve all 4 steps including domain check.'),
        questions: [
          {
            id: 'm9re-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picBoat(), alt: q('Ca nô chạy xuôi dòng 36 km (vận tốc x + 3) và ngược dòng 24 km (vận tốc x − 3).', 'Boat going 36 km downstream (x + 3) and 24 km upstream (x − 3).') },
            prompt: q('Một ca nô đi xuôi dòng 36 km mất thời gian bằng đi ngược dòng 24 km. Biết vận tốc dòng nước là 3 km/h. Tìm vận tốc riêng x (km/h) của ca nô.',
              'A boat takes the same time to go 36 km downstream as 24 km upstream. Current speed is 3 km/h. Find the boat’s still-water speed x (km/h).'),
            options: [
              { text: q('12 km/h', '12 km/h'), feedback: q('Thử x = 12: xuôi 36/15 = 2,4 h còn ngược 24/9 ≈ 2,67 h, chưa bằng nhau.', 'At x = 12: 36/15 = 2.4 h vs 24/9 ≈ 2.67 h, not equal.') },
              { text: q('15 km/h', '15 km/h'), correct: true, feedback: q('Đúng: 36/(x + 3) = 24/(x − 3) ⇒ 3(x − 3) = 2(x + 3) ⇒ x = 15 km/h (thỏa x > 3).', 'Right: 36/(x + 3) = 24/(x − 3) ⇒ 3(x − 3) = 2(x + 3) ⇒ x = 15 km/h.') },
              { text: q('18 km/h', '18 km/h'), feedback: q('Thử x = 18: 36/21 ≠ 24/15.', 'At x = 18: 36/21 ≠ 24/15.') },
              { text: q('9 km/h', '9 km/h'), feedback: q('Thử x = 9: xuôi 36/12 = 3 h còn ngược 24/6 = 4 h.', 'At x = 9: 36/12 = 3 h vs 24/6 = 4 h.') }
            ],
            explain: q('Điều kiện x > 3. Phương trình 36/(x + 3) = 24/(x − 3) ⇒ 36(x − 3) = 24(x + 3) ⇒ 12x = 180 ⇒ x = 15 km/h.', 'Condition x > 3. 36/(x + 3) = 24/(x − 3) ⇒ 12x = 180 ⇒ x = 15 km/h.')
          },
          {
            id: 'm9re-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Chi phí lọc x% chất thải ở một hồ nước được ước tính bởi C(x) = 40x / (100 − x) (triệu đồng, 0 ≤ x < 100). Với 160 triệu đồng, ta lọc được bao nhiêu phần trăm?',
              'The cost to remove x% of waste from a lake is C(x) = 40x / (100 − x) million VND (0 ≤ x < 100). What percent can 160 million VND remove?'),
            options: [
              { text: q('75%', '75%'), feedback: q('Thay x = 75: C = 40·75 / 25 = 120 triệu đồng, chưa tới 160.', 'At x = 75: C = 3000/25 = 120 million, less than 160.') },
              { text: q('80%', '80%'), correct: true, feedback: q('Đúng: 40x/(100 − x) = 160 ⇒ x = 4(100 − x) ⇒ 5x = 400 ⇒ x = 80%.', 'Right: 40x/(100 − x) = 160 ⇒ 5x = 400 ⇒ x = 80%.') },
              { text: q('85%', '85%'), feedback: q('Thay x = 85: C = 3400/15 ≈ 226,7 triệu đồng, vượt 160.', 'At x = 85: C ≈ 226.7 million, over 160.') },
              { text: q('90%', '90%'), feedback: q('Thay x = 90: C = 3600/10 = 360 triệu đồng.', 'At x = 90: C = 360 million.') }
            ],
            explain: q('Giải 40x/(100 − x) = 160 (ĐKXĐ x ≠ 100): 40x = 160(100 − x) ⇒ 200x = 16000 ⇒ x = 80 (thỏa mãn).', '40x/(100 − x) = 160 ⇒ 200x = 16000 ⇒ x = 80% (valid).')
          },
          {
            id: 'm9re-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Vì sao trong công thức chi phí lọc rác C(x) = 40x / (100 − x), người ta ghi điều kiện 0 ≤ x < 100 mà không viết x ≤ 100? Giải thích bằng cả toán học và thực tế.',
              'Why does C(x) = 40x / (100 − x) require 0 ≤ x < 100 instead of x ≤ 100? Explain both mathematically and practically.'),
            points: [
              q('Toán học: khi x = 100 thì mẫu 100 − x = 0, phân thức không xác định', 'Math: at x = 100 the denominator 100 − x = 0, making C undefined'),
              q('Thực tế: x tiến sát 100% khiến chi phí tăng vọt, khó đạt sạch tuyệt đối', 'Reality: as x nears 100%, cost skyrockets beyond finite budgets')
            ],
            model: q('Về toán học, nếu x = 100 thì mẫu 100 − x = 0 nên biểu thức C(x) không xác định. Về thực tế, càng tiến gần 100% thì chi phí mỗi phần trăm cuối cùng càng tăng vọt lên vô cùng lớn, không ngân sách nào đáp ứng nổi.',
              'Mathematically, x = 100 makes the denominator 100 − x = 0, so C(x) is undefined. Practically, removing the last fraction of a percent drives costs arbitrarily high beyond any finite budget.'),
            explain: q('Điều kiện x < 100 vừa bảo đảm ĐKXĐ của mẫu thức, vừa phản ánh chi phí tăng vọt khi tiến tới lọc sạch tuyệt đối.', 'x < 100 enforces the domain and reflects skyrocketing costs near 100% removal.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-prod', front: q('Cách giải phương trình tích (ax + b)(cx + d) = 0?', 'How do you solve (ax + b)(cx + d) = 0?'), back: q('Giải riêng hai phương trình bậc nhất ax + b = 0 và cx + d = 0 rồi lấy tất cả các nghiệm tìm được.', 'Solve ax + b = 0 and cx + d = 0 separately and combine all solutions.'), figure: { svg: picProduct(), alt: q('Sơ đồ phương trình tích.', 'Product equation diagram.') } },
          { id: 'r-no-div', front: q('Vì sao không được chia hai vế phương trình cho biểu thức chứa ẩn x?', 'Why must you not divide both sides by an expression containing x?'), back: q('Vì biểu thức đó có thể bằng 0; chia cho nó sẽ làm mất ngay nghiệm làm biểu thức bằng 0.', 'Because that expression could be 0; dividing by it drops those roots.'), figure: { svg: picFactorTrap(), alt: q('Cảnh báo không chia cho ẩn x.', 'Warning against dividing by x.') } },
          { id: 'r-dkxd', front: q('Điều kiện xác định (ĐKXĐ) của phương trình chứa ẩn ở mẫu là gì?', 'What is the domain of a rational equation?'), back: q('Là tất cả giá trị của ẩn sao cho mọi mẫu thức trong phương trình đều khác 0.', 'All values of the unknown for which every denominator is non-zero.'), figure: { svg: picRationalSteps(), alt: q('Bốn bước giải PT chứa ẩn ở mẫu.', 'Four steps for rational equations.') } },
          { id: 'r-4steps', front: q('Nêu 4 bước giải phương trình chứa ẩn ở mẫu.', 'Name the 4 steps to solve a rational equation.'), back: q('1) Tìm ĐKXĐ; 2) Quy đồng mẫu hai vế rồi khử mẫu; 3) Giải phương trình nhận được; 4) Đối chiếu ĐKXĐ để kết luận.', '1) Find domain; 2) Clear denominators; 3) Solve; 4) Check against domain.'), figure: { svg: picRationalSteps(), alt: q('4 bước giải PT chứa ẩn ở mẫu.', '4 steps for rational equations.') } },
          { id: 'r-ext', front: q('Nghiệm tìm được sau khi khử mẫu nhưng vi phạm ĐKXĐ phải xử lí thế nào?', 'What if a root found after clearing denominators violates the domain?'), back: q('Phải loại bỏ vì nó làm mẫu thức bằng 0 khiến phương trình ban đầu vô nghĩa.', 'Reject it because it zeroes a denominator in the original equation.'), figure: { svg: picMap(), alt: q('Sơ đồ phương trình quy về bậc nhất.', 'Reducible equations overview.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
