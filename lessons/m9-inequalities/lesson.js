/* m9-inequalities — Bất đẳng thức và bất phương trình bậc nhất một ẩn
 * (Toán 9 tập một, Chương II Bài 5–6, Kết nối tri thức; trang 32–43).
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

  /* 1. HOOK figure (distinct from all why figures): traffic speed limit signs */
  function picHook() {
    var s = T(180, 24, 'Biển báo giới hạn tốc độ (km/h)', 'Speed limit signs (km/h)', { size: 17, weight: 800 });
    s += '<circle cx="96" cy="108" r="42" fill="#ffffff" stroke="' + RED + '" stroke-width="8"/>';
    s += '<text x="96" y="118" text-anchor="middle" font-size="28" font-weight="800" fill="' + INK + '">60</text>';
    s += T(96, 174, 'Tối đa: v ≤ 60', 'Max: v ≤ 60', { size: 16, fill: RED });

    s += '<circle cx="264" cy="108" r="42" fill="' + BLUE + '" stroke="' + BLUE + '" stroke-width="4"/>';
    s += '<text x="264" y="118" text-anchor="middle" font-size="28" font-weight="800" fill="#ffffff">50</text>';
    s += T(264, 174, 'Tối thiểu: v ≥ 50', 'Min: v ≥ 50', { size: 16, fill: BLUE });
    return svgWrap(360, 210, s);
  }

  /* Why step 1: Cộng cùng một số giữ nguyên chiều */
  function picAddShift() {
    var s = T(180, 24, 'Cộng cùng số c: trượt cả hai điểm', 'Add c: both points shift equally', { size: 16, weight: 800 });
    s += '<line x1="24" y1="92" x2="336" y2="92" stroke="' + LINE + '" stroke-width="2.5"/>';
    s += '<circle cx="96" cy="92" r="7" fill="' + BLUE + '"/>';
    s += '<text x="96" y="76" text-anchor="middle" font-size="17" font-weight="800" fill="' + BLUE + '">a</text>';
    s += '<circle cx="176" cy="92" r="7" fill="' + ORANGE + '"/>';
    s += '<text x="176" y="76" text-anchor="middle" font-size="17" font-weight="800" fill="' + ORANGE + '">b</text>';

    s += '<path d="M104,104 Q146,126 184,104" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<path d="M184,104 Q226,126 264,104" fill="none" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += '<text x="146" y="132" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">+c</text>';
    s += '<text x="226" y="132" text-anchor="middle" font-size="16" font-weight="700" fill="' + ORANGE + '">+c</text>';

    s += '<line x1="24" y1="162" x2="336" y2="162" stroke="' + LINE + '" stroke-width="2.5"/>';
    s += '<circle cx="186" cy="162" r="7" fill="' + BLUE + '"/>';
    s += '<text x="186" y="186" text-anchor="middle" font-size="16" font-weight="800" fill="' + BLUE + '">a + c</text>';
    s += '<circle cx="266" cy="162" r="7" fill="' + ORANGE + '"/>';
    s += '<text x="266" y="186" text-anchor="middle" font-size="16" font-weight="800" fill="' + ORANGE + '">b + c</text>';
    return svgWrap(360, 206, s);
  }

  /* Why step 2: Nhân số âm đổi chiều (lật gương qua gốc 0) */
  function picNegFlip() {
    var s = T(180, 24, 'Nhân số âm: lật gương qua 0', 'Multiply by negative: mirror across 0', { size: 16, weight: 800, fill: RED });
    s += '<line x1="24" y1="98" x2="336" y2="98" stroke="' + LINE + '" stroke-width="2.5"/>';
    s += '<line x1="180" y1="84" x2="180" y2="112" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<text x="180" y="130" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">0</text>';
    s += '<circle cx="220" cy="98" r="7" fill="' + BLUE + '"/>';
    s += '<text x="220" y="80" text-anchor="middle" font-size="17" font-weight="800" fill="' + BLUE + '">2</text>';
    s += '<circle cx="280" cy="98" r="7" fill="' + ORANGE + '"/>';
    s += '<text x="280" y="80" text-anchor="middle" font-size="17" font-weight="800" fill="' + ORANGE + '">5</text>';

    s += '<circle cx="140" cy="98" r="7" fill="' + BLUE + '"/>';
    s += '<text x="140" y="80" text-anchor="middle" font-size="17" font-weight="800" fill="' + BLUE + '">−2</text>';
    s += '<circle cx="80" cy="98" r="7" fill="' + ORANGE + '"/>';
    s += '<text x="80" y="80" text-anchor="middle" font-size="17" font-weight="800" fill="' + ORANGE + '">−5</text>';

    s += '<rect x="26" y="148" width="308" height="46" rx="10" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += '<text x="180" y="177" text-anchor="middle" font-size="17" font-weight="800" fill="' + RED + '">2 < 5   nhưng   −2 > −5</text>';
    return svgWrap(360, 210, s);
  }

  /* Why step 3: Giải bất phương trình bậc nhất ax + b < 0 */
  function picSolveLinear() {
    var s = T(180, 24, 'Giải ax + b < 0 (a ≠ 0)', 'Solve ax + b < 0 (a ≠ 0)', { size: 17, weight: 800 });
    s += '<rect x="70" y="54" width="220" height="36" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="180" y="78" text-anchor="middle" font-size="17" font-weight="800" fill="' + BLUE + '">ax < −b</text>';
    s += '<path d="M126,90 L94,116 M234,90 L266,116" stroke="' + LINE + '" stroke-width="2.5"/>';

    s += '<rect x="16" y="118" width="154" height="66" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(93, 140, 'Nếu a > 0', 'If a > 0', { size: 16, fill: GREEN });
    s += '<text x="93" y="174" text-anchor="middle" font-size="17" font-weight="800" fill="' + INK + '">x < −b/a</text>';

    s += '<rect x="190" y="118" width="154" height="66" rx="10" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(267, 140, 'Nếu a < 0', 'If a < 0', { size: 16, fill: RED });
    s += '<text x="267" y="174" text-anchor="middle" font-size="17" font-weight="800" fill="' + RED + '">x > −b/a</text>';
    return svgWrap(360, 200, s);
  }

  /* Connect figure: m8-linear-eq (one point) vs m9-inequalities (ray) */
  function picConnectM8() {
    var s = T(180, 24, 'Phương trình vs Bất phương trình', 'Equation vs Inequality', { size: 17, weight: 800 });
    s += '<rect x="18" y="58" width="324" height="62" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="32" y="84" text-anchor="start" font-size="16" font-weight="800" fill="' + BLUE + '">2x − 6 = 0  →  x = 3</text>';
    s += '<line x1="36" y1="104" x2="324" y2="104" stroke="' + LINE + '" stroke-width="2"/>';
    s += '<circle cx="196" cy="104" r="6" fill="' + BLUE + '"/>';

    s += '<rect x="18" y="132" width="324" height="64" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<text x="32" y="158" text-anchor="start" font-size="16" font-weight="800" fill="' + GREEN + '">2x − 6 ≤ 0  →  x ≤ 3</text>';
    s += '<line x1="36" y1="180" x2="324" y2="180" stroke="' + LINE + '" stroke-width="2"/>';
    s += '<line x1="36" y1="180" x2="196" y2="180" stroke="' + GREEN + '" stroke-width="5"/>';
    s += '<circle cx="196" cy="180" r="6" fill="' + GREEN + '"/>';
    return svgWrap(360, 212, s);
  }

  /* Apply figure: taxi budget */
  function picTaxi() {
    var s = T(180, 24, 'Bài toán ngân sách đi taxi', 'Taxi budget problem', { size: 17, weight: 800 });
    s += '<rect x="18" y="60" width="324" height="44" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(180, 82, 'Mở cửa: 15 nghìn + 12 nghìn / km', 'Base: 15k + 12k per km', { size: 16, fill: BLUE });
    s += '<rect x="18" y="114" width="324" height="44" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<text x="180" y="142" text-anchor="middle" font-size="18" font-weight="800" fill="' + GREEN + '">15 + 12x ≤ 180</text>';
    s += T(180, 182, 'Có 180 nghìn, đi tối đa bao nhiêu km?', 'With 180k, max whole km?', { size: 16, fill: INK });
    return svgWrap(360, 214, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Cộng / trừ', 'Add / sub'), n: q('giữ nguyên chiều BĐT', 'keeps direction'), c: BLUE },
      { t: q('Nhân / chia > 0', 'Mul / div > 0'), n: q('giữ nguyên chiều BĐT', 'keeps direction'), c: GREEN },
      { t: q('Nhân / chia < 0', 'Mul / div < 0'), n: q('ĐỔI CHIỀU ngay lập tức', 'FLIPS direction'), c: RED },
      { t: q('Ngưỡng < vs ≤', 'Strict vs ≤'), n: q('chú ý điểm mút khi lấy nguyên', 'check endpoint for integers'), c: PURPLE }
    ];
    var s = T(180, 24, 'Sơ đồ bất đẳng thức & BPT', 'Inequalities overview', { size: 18, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 58 + i * 56;
      s += '<rect x="14" y="' + y + '" width="332" height="48" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(84, y + 20, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(244, y + 20, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 290, s);
  }

  KL.registerLesson({
    id: 'm9-inequalities',
    version: 1,
    minutes: 35,
    summary: q(
      'Vì sao nhân hai vế bất đẳng thức với số âm lại phải đảo chiều, còn cộng số âm thì không?',
      'Why does multiplying an inequality by a negative flip the sign, while adding a negative does not?'
    ),

    terms: [
      { vi: 'bất đẳng thức', en: 'inequality', note: q('hệ thức dạng a > b, a < b, a ≥ b hoặc a ≤ b biểu thị quan hệ thứ tự', 'a relation a > b, a < b, a ≥ b, or a ≤ b expressing order') },
      { vi: 'cùng chiều / ngược chiều', en: 'same / opposite direction', note: q('hai BĐT dùng cùng loại dấu (như < và <) là cùng chiều; trái loại là ngược chiều', 'two inequalities with matching signs are same direction; reversed are opposite') },
      { vi: 'tính chất bắc cầu', en: 'transitive property', note: q('nếu a < b và b < c thì a < c', 'if a < b and b < c, then a < c') },
      { vi: 'bất phương trình bậc nhất một ẩn', en: 'linear inequality in one variable', note: q('dạng ax + b < 0 (hoặc >, ≤, ≥) với a, b đã cho và a ≠ 0', 'form ax + b < 0 (or >, ≤, ≥) with a ≠ 0') },
      { vi: 'nghiệm của bất phương trình', en: 'solution of an inequality', note: q('giá trị x₀ thay vào làm bất phương trình trở thành khẳng định đúng', 'a value x₀ that makes the inequality a true statement') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Bất phương trình bậc nhất', en: 'Linear inequalities' }, url: 'https://www.youtube.com/watch?v=GdcsBcwKsUc' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Bất đẳng thức và tính chất', en: 'Inequalities and properties' }, url: 'https://www.youtube.com/watch?v=p1VVeAJS1Bs' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Giải bất phương trình', en: 'Solving inequalities' }, url: 'https://www.youtube.com/watch?v=s0LoDDS6cuU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Solving linear inequalities & flipping the sign (tiếng Anh)', 'Solving linear inequalities & flipping the sign (English)'), url: search('solving linear inequalities multiplying dividing negative flip sign') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Graphing inequalities on a number line (tiếng Anh)', 'Graphing inequalities on a number line (English)'), url: search('graphing linear inequalities on a number line algebra') }
    ],

    steps: {
      hook: {
        scenario: q('Trên cao tốc có biển tốc độ tối đa 60 km/h (viền đỏ) và biển tốc độ tối thiểu 50 km/h (nền xanh).',
          'A road shows a max speed sign of 60 km/h (red ring) and a min speed sign of 50 km/h (blue disc).'),
        figure: { svg: picHook(), alt: q('Biển báo tốc độ tối đa 60 (v ≤ 60) màu đỏ và biển tốc độ tối thiểu 50 (v ≥ 50) màu xanh.', 'Red max-speed 60 sign (v ≤ 60) and blue min-speed 50 sign (v ≥ 50).') },
        text: q('Nếu một xe chạy đúng 60 km/h thì có vi phạm biển tốc độ tối đa không?', 'If a car drives at exactly 60 km/h, does it violate the max-speed sign?'),
        prompt: q('Kí hiệu nào diễn tả đúng tốc độ v được phép với biển tối đa 60 km/h?', 'Which notation correctly describes allowed speeds v for max 60 km/h?'),
        options: [
          { text: q('v < 60 (không được bằng 60)', 'v < 60 (cannot equal 60)') },
          { text: q('v ≤ 60 (nhỏ hơn hoặc bằng 60)', 'v ≤ 60 (less than or equal to 60)') },
          { text: q('v ≥ 60 (từ 60 trở lên)', 'v ≥ 60 (60 or higher)') }
        ],
        answer: 1,
        reveal: q('"Tối đa 60" nghĩa là không vượt quá 60, tức v ≤ 60 — chạy đúng 60 km/h vẫn hợp lệ.',
          '"At most 60" means not exceeding 60, i.e. v ≤ 60 — driving at exactly 60 km/h is allowed.')
      },

      explore: {
        intro: q('Đổi hệ số a (dương sang âm) trên trục nghiệm để quan sát chiều bất đẳng thức lật ngược, rồi tìm nghiệm nguyên lớn nhất.',
          'Switch coefficient a between positive and negative to watch the ray flip, then find the largest integer solution.'),
        widget: 'm9-inequalities/ineq-ray',
        tasks: [
          { id: 'flip-neg', auto: true, text: q('Chọn một hệ số a < 0 (như a = −2) và quan sát dấu bất đẳng thức đổi chiều.', 'Pick a negative coefficient (like a = −2) and observe the sign flip.') },
          { id: 'max-int', auto: true, text: q('Chọn đúng số nguyên lớn nhất thỏa mãn 2x − 7 < 0.', 'Pick the largest integer satisfying 2x − 7 < 0.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Quy tắc thứ tự và cách giải bất phương trình bậc nhất', 'Order rules and solving linear inequalities'),
            items: [
              {
                svg: picAddShift(),
                alt: q('Hai điểm a, b trên trục số cùng trượt sang phải thêm c nên a + c vẫn đứng trái b + c.', 'Two points a and b shift right by c, keeping a + c to the left of b + c.'),
                text: q('Cộng (hoặc trừ) cùng một số vào hai vế chỉ trượt trục số, nên chiều BĐT không đổi.', 'Adding or subtracting the same number shifts the line, keeping the direction unchanged.')
              },
              {
                svg: picNegFlip(),
                alt: q('Trên trục số: 2 đứng trái 5, nhưng sau khi nhân −1 thì −2 đứng phải −5 nên −2 > −5.', 'On the number line 2 < 5, but multiplying by −1 mirrors them across 0 so −2 > −5.'),
                text: q('Nhân (hoặc chia) hai vế với số âm giống lật gương qua 0 nên phải ĐỔI CHIỀU ngay.', 'Multiplying or dividing by a negative mirrors across 0, so you must FLIP the sign.')
              },
              {
                svg: picSolveLinear(),
                alt: q('Sơ đồ giải ax + b < 0: chuyển vế ax < −b; nếu a > 0 thì x < −b/a, nếu a < 0 thì x > −b/a.', 'Diagram for ax + b < 0: ax < −b; if a > 0 then x < −b/a, if a < 0 then x > −b/a.'),
                text: q('Giải ax + b < 0: chuyển vế ax < −b, rồi chia cho a (chú ý đổi chiều nếu a < 0).', 'To solve ax + b < 0: write ax < −b, then divide by a (flipping the sign if a < 0).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Hai lỗi hay gặp nhất: quên đổi chiều khi chia cho hệ số âm, và nhầm dấu < với ≤ khi đếm nghiệm nguyên tại điểm mút.',
              'Two top pitfalls: forgetting to flip the sign when dividing by a negative, and confusing < with ≤ at an integer boundary.')
          },
          {
            type: 'check',
            question: {
              id: 'm9in-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Cho a < b. Khẳng định nào sau đây luôn ĐÚNG?',
                'Given a < b, which statement is ALWAYS true?'),
              options: [
                { text: q('−3a + 1 > −3b + 1', '−3a + 1 > −3b + 1'), correct: true, feedback: q('Đúng: nhân −3 đổi chiều thành −3a > −3b, cộng 1 giữ nguyên chiều.', 'Right: multiplying by −3 flips to −3a > −3b; adding 1 keeps the direction.') },
                { text: q('−3a + 1 < −3b + 1', '−3a + 1 < −3b + 1'), feedback: q('Nhân hai vế với số âm −3 phải đổi chiều từ < sang >.', 'Multiplying by negative −3 must flip < to >.') },
                { text: q('2a > 2b', '2a > 2b'), feedback: q('Nhân số dương 2 phải giữ nguyên chiều 2a < 2b.', 'Multiplying by positive 2 keeps 2a < 2b.') },
                { text: q('a − 5 > b − 5', 'a − 5 > b − 5'), feedback: q('Trừ cùng số 5 giữ nguyên chiều a − 5 < b − 5.', 'Subtracting 5 keeps a − 5 < b − 5.') }
              ],
              explain: q('Từ a < b, nhân −3 (âm) được −3a > −3b, rồi cộng 1 vào hai vế được −3a + 1 > −3b + 1.', 'From a < b, multiplying by −3 gives −3a > −3b, and adding 1 gives −3a + 1 > −3b + 1.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ 4 quy tắc bất đẳng thức và bất phương trình bậc nhất.', 'Overview map of 4 inequality rules.') },
        keyPoints: [
          { svg: picAddShift(), alt: q('Cộng cùng số giữ chiều.', 'Adding keeps sign.'), text: q('Cộng hoặc trừ cùng một số giữ nguyên chiều BĐT.', 'Adding or subtracting the same number keeps the sign.') },
          { svg: picNegFlip(), alt: q('Nhân số âm đổi chiều.', 'Negative flips sign.'), text: q('Nhân hay chia cho số âm bắt buộc đổi chiều BĐT.', 'Multiplying or dividing by a negative flips the sign.') },
          { svg: picSolveLinear(), alt: q('Giải BPT bậc nhất.', 'Solving linear inequality.'), text: q('Giải ax + b < 0: chuyển vế rồi chia cho a.', 'Solve ax + b < 0: move b, then divide by a.') }
        ],
        links: [
          { lesson: 'm8-linear-eq', note: q('So sánh nghiệm duy nhất của phương trình bậc nhất lớp 8 với miền nghiệm của bất phương trình lớp 9.', 'Compare the single root of a Grade 8 linear equation with an inequality’s ray of solutions.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9in-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Bất phương trình nào sau đây KHÔNG phải bất phương trình bậc nhất một ẩn x?',
              'Which of the following is NOT a linear inequality in one variable x?'),
            options: [
              { text: q('−4x + 9 ≥ 0', '−4x + 9 ≥ 0'), feedback: q('Có dạng ax + b ≥ 0 với a = −4 ≠ 0 nên là BPT bậc nhất.', 'Has form ax + b ≥ 0 with a = −4 ≠ 0, so it is linear.') },
              { text: q('0,5x − 3 < 0', '0.5x − 3 < 0'), feedback: q('Có hệ số a = 0,5 ≠ 0 nên là BPT bậc nhất.', 'Has a = 0.5 ≠ 0, so it is linear.') },
              { text: q('x² − 9 > 0', 'x² − 9 > 0'), correct: true, feedback: q('Đúng: x² − 9 là đa thức bậc hai, không phải bậc nhất.', 'Right: x² − 9 has degree 2, not degree 1.') },
              { text: q('−7x ≤ 0', '−7x ≤ 0'), feedback: q('Có dạng ax + b ≤ 0 với a = −7 ≠ 0, b = 0.', 'Has a = −7 ≠ 0 and b = 0, so it is linear.') }
            ],
            explain: q('BPT bậc nhất một ẩn có dạng ax + b < 0 (>, ≤, ≥) với a ≠ 0 và bậc của x là 1; x² − 9 có bậc 2.', 'A linear inequality has degree 1 in x; x² − 9 has degree 2.')
          },
          {
            id: 'm9in-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Giải bất phương trình −3x + 12 ≤ 0.',
              'Solve −3x + 12 ≤ 0.'),
            options: [
              { text: q('x ≤ 4', 'x ≤ 4'), feedback: q('Con quên đổi chiều khi chia hai vế của −3x ≤ −12 cho −3.', 'You forgot to flip the sign when dividing −3x ≤ −12 by −3.') },
              { text: q('x ≥ 4', 'x ≥ 4'), correct: true, feedback: q('Đúng: −3x ≤ −12 ⇒ x ≥ 4 (chia cho −3 đổi chiều).', 'Right: −3x ≤ −12 ⇒ x ≥ 4 (sign flips when dividing by −3).') },
              { text: q('x ≥ −4', 'x ≥ −4'), feedback: q('Chia (−12) cho (−3) ra dương 4, không phải −4.', '(−12) ÷ (−3) equals +4, not −4.') },
              { text: q('x ≤ −4', 'x ≤ −4'), feedback: q('Kiểm tra lại cả dấu thương (−12)/(−3) = 4 và chiều BĐT.', 'Recheck both (−12)/(−3) = 4 and the direction flip.') }
            ],
            explain: q('−3x + 12 ≤ 0 ⇒ −3x ≤ −12 ⇒ x ≥ (−12)/(−3) = 4.', '−3x + 12 ≤ 0 ⇒ −3x ≤ −12 ⇒ x ≥ 4.')
          },
          {
            id: 'm9in-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Giải bất phương trình 2x + 7 > 5x − 5.',
              'Solve 2x + 7 > 5x − 5.'),
            options: [
              { text: q('x < 4', 'x < 4'), correct: true, feedback: q('Đúng: 2x − 5x > −5 − 7 ⇒ −3x > −12 ⇒ x < 4.', 'Right: −3x > −12 ⇒ x < 4.') },
              { text: q('x > 4', 'x > 4'), feedback: q('Từ −3x > −12 chia cho −3 phải đổi chiều thành x < 4.', 'Dividing −3x > −12 by −3 flips > to <.') },
              { text: q('x < −4', 'x < −4'), feedback: q('(−12) : (−3) = 4, không phải −4.', '(−12) ÷ (−3) = 4, not −4.') },
              { text: q('x > −4', 'x > −4'), feedback: q('Thử x = 5: VT = 17, VP = 20, mà 17 > 20 là sai.', 'Test x = 5: 17 > 20 is false.') }
            ],
            explain: q('Chuyển vế: 2x − 5x > −5 − 7 ⇒ −3x > −12 ⇒ x < 4.', 'Collect terms: −3x > −12 ⇒ x < 4.')
          },
          {
            id: 'm9in-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bình giải −2x − 8 > 0 như sau: −2x > 8 ⇒ x > −4. Bình sai ở bước nào?',
              'Binh solves −2x − 8 > 0 as: −2x > 8 ⇒ x > −4. Where is Binh’s mistake?'),
            options: [
              { text: q('Chia cho −2 nhưng giữ nguyên dấu >, đáng lẽ phải đổi thành x < −4', 'Divided by −2 without flipping >, should be x < −4'), correct: true, feedback: q('Đúng: chia hai vế cho số âm −2 bắt buộc đổi chiều từ > sang <.', 'Right: dividing by negative −2 must flip > to <.') },
              { text: q('Chuyển −8 sang vế phải bị sai dấu', 'Moved −8 to the right with the wrong sign'), feedback: q('Cộng 8 vào hai vế được −2x > 8 là hoàn toàn đúng.', 'Adding 8 to both sides rightly gives −2x > 8.') },
              { text: q('8 chia cho −2 phải bằng 4', '8 divided by −2 should be 4'), feedback: q('8 : (−2) = −4 là đúng dấu thương.', '8 ÷ (−2) = −4 is correct.') }
            ],
            explain: q('Bước −2x > 8 đúng, nhưng khi chia hai vế cho −2 phải đổi chiều thành x < −4.', '−2x > 8 is right, but dividing by −2 must flip the inequality to x < −4.')
          },
          {
            id: 'm9in-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('So sánh hai bất phương trình x < 5 và x ≤ 5. Khi tìm số nguyên lớn nhất thỏa mãn, kết quả thay đổi thế nào?',
              'Compare x < 5 and x ≤ 5. How does the largest integer solution change?'),
            options: [
              { text: q('Với x < 5 là 4; với x ≤ 5 là 5', 'For x < 5 it is 4; for x ≤ 5 it is 5'), correct: true, feedback: q('Đúng: dấu < không lấy điểm mút 5, còn dấu ≤ có lấy 5.', 'Right: < excludes the endpoint 5, while ≤ includes 5.') },
              { text: q('Cả hai đều có số nguyên lớn nhất là 5', 'Both have largest integer 5'), feedback: q('5 < 5 là khẳng định sai nên 5 không thuộc nghiệm của x < 5.', '5 < 5 is false, so 5 is not a solution of x < 5.') },
              { text: q('Cả hai đều có số nguyên lớn nhất là 4', 'Both have largest integer 4'), feedback: q('5 ≤ 5 là đúng nên 5 là nghiệm của x ≤ 5.', '5 ≤ 5 is true, so 5 satisfies x ≤ 5.') }
            ],
            explain: q('Dấu < là so sánh ngặt (loại 5 → lớn nhất là 4), còn dấu ≤ nhận cả điểm mút 5.', '< is strict (excluding 5 → max integer 4), while ≤ includes 5.')
          },
          {
            id: 'm9in-p6',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectM8(), alt: q('So sánh 2x − 6 = 0 cho một điểm x = 3 với 2x − 6 ≤ 0 cho cả nửa trục x ≤ 3.', 'Comparing 2x − 6 = 0 (single point x = 3) with 2x − 6 ≤ 0 (shaded ray x ≤ 3).') },
            prompt: q('Nhìn hình so sánh 2x − 6 = 0 (lớp 8) và 2x − 6 ≤ 0 (lớp 9), khác biệt lớn nhất về tập nghiệm là gì?',
              'Looking at 2x − 6 = 0 (Grade 8) vs 2x − 6 ≤ 0 (Grade 9), what is the main difference in solutions?'),
            options: [
              { text: q('Phương trình có 1 điểm x = 3, còn BPT có vô số nghiệm trên cả nửa trục x ≤ 3', 'The equation gives one point x = 3, while the inequality gives infinitely many points x ≤ 3'), correct: true, feedback: q('Đúng: điểm x = 3 chính là ranh giới chia trục số thành miền đúng và miền sai.', 'Right: x = 3 is the boundary dividing the line into true and false regions.') },
              { text: q('Cả hai đều chỉ có đúng 1 nghiệm', 'Both have only 1 solution'), feedback: q('Mọi số nhỏ hơn hoặc bằng 3 (như 2, 0, −5...) đều thỏa 2x − 6 ≤ 0.', 'Every number ≤ 3 (like 2, 0, −5) satisfies 2x − 6 ≤ 0.') },
              { text: q('BPT không bao giờ chứa nghiệm của phương trình tương ứng', 'An inequality never contains the equation’s root'), feedback: q('Với dấu ≤ hoặc ≥, điểm mút x = 3 vẫn là nghiệm.', 'With ≤ or ≥, the boundary x = 3 is included.') }
            ],
            explain: q('Nghiệm của PT bậc nhất là 1 điểm ranh giới; nghiệm của BPT bậc nhất là cả một tia (vô số số thực).', 'A linear equation gives one boundary point; a linear inequality gives a whole ray of solutions.')
          }
        ]
      },

      apply: {
        intro: q('Dùng bất phương trình bậc nhất để tính quãng đường taxi tối đa và số tiền gửi tiết kiệm tối thiểu (chú ý quy tắc làm tròn nguyên).',
          'Use linear inequalities for taxi budgets and minimum savings deposits, watching whole-number rounding.'),
        figure: { svg: picTaxi(), alt: q('Bảng giá taxi: mở cửa 15 nghìn + 12 nghìn/km, ngân sách tối đa 180 nghìn dẫn đến 15 + 12x ≤ 180.', 'Taxi fare: 15k base + 12k/km, max budget 180k giving 15 + 12x ≤ 180.') },
        mission: q('Lập một bất phương trình cho kế hoạch mua sách vở trong ngân sách 150 nghìn của em và tìm số quyển tối đa.',
          'Write an inequality for buying notebooks on a 150k VND budget and find the maximum whole count.'),
        questions: [
          {
            id: 'm9in-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picTaxi(), alt: q('Bất phương trình ngân sách taxi 15 + 12x ≤ 180.', 'Taxi budget inequality 15 + 12x ≤ 180.') },
            prompt: q('Hãng taxi tính giá mở cửa 15 nghìn đồng và 12 nghìn đồng mỗi km. Với 180 nghìn đồng, hành khách đi được tối đa bao nhiêu km nguyên?',
              'A taxi charges 15k VND base plus 12k VND per km. With 180k VND, what is the maximum whole number of km you can travel?'),
            options: [
              { text: q('13 km', '13 km'), correct: true, feedback: q('Đúng: 15 + 12x ≤ 180 ⇒ x ≤ 165/12 = 13,75 → làm tròn xuống tối đa 13 km nguyên.', 'Right: 15 + 12x ≤ 180 ⇒ x ≤ 13.75 → round down to at most 13 whole km.') },
              { text: q('14 km', '14 km'), feedback: q('Đi 14 km tốn 15 + 12·14 = 183 nghìn, vượt quá 180 nghìn!', '14 km costs 183k VND, exceeding 180k!') },
              { text: q('15 km', '15 km'), feedback: q('Con quên trừ 15 nghìn tiền mở cửa trước khi chia cho 12.', 'You forgot to subtract the 15k base fare before dividing by 12.') },
              { text: q('12 km', '12 km'), feedback: q('12 km chỉ tốn 159 nghìn, vẫn đủ tiền đi thêm 1 km nữa.', '12 km costs only 159k, leaving enough for 1 more km.') }
            ],
            explain: q('15 + 12x ≤ 180 ⇒ 12x ≤ 165 ⇒ x ≤ 13,75. Vì không vượt quá 180 nghìn nên chỉ đi được tối đa 13 km nguyên.', '15 + 12x ≤ 180 ⇒ x ≤ 13.75, so at most 13 whole km fit within 180k.')
          },
          {
            id: 'm9in-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Ngân hàng trả lãi suất tiết kiệm 6%/năm. Muốn nhận tiền lãi hằng năm ít nhất 35 triệu đồng, cần gửi ít nhất bao nhiêu triệu đồng (làm tròn đến hàng triệu)?',
              'A bank pays 6% annual interest. To earn at least 35 million VND per year, what is the minimum deposit (rounded to the nearest million)?'),
            options: [
              { text: q('583 triệu đồng', '583 million VND'), feedback: q('583 × 0,06 = 34,98 triệu < 35 triệu; phải làm tròn LÊN để đạt "ít nhất".', '583 × 0.06 = 34.98M < 35M; must round UP for "at least".') },
              { text: q('584 triệu đồng', '584 million VND'), correct: true, feedback: q('Đúng: 0,06x ≥ 35 ⇒ x ≥ 583,33... → làm tròn lên thành 584 triệu đồng.', 'Right: 0.06x ≥ 35 ⇒ x ≥ 583.33... → round up to 584 million VND.') },
              { text: q('580 triệu đồng', '580 million VND'), feedback: q('580 × 0,06 = 34,8 triệu, chưa đủ 35 triệu.', '580 × 0.06 = 34.8M, short of 35M.') },
              { text: q('600 triệu đồng', '600 million VND'), feedback: q('600 triệu cho lãi 36 triệu, cao hơn mức tối thiểu cần tìm.', '600M yields 36M, higher than the minimum needed.') }
            ],
            explain: q('0,06x ≥ 35 ⇒ x ≥ 35 / 0,06 ≈ 583,33. Để lãi đạt ít nhất 35 triệu phải làm tròn lên: 584 triệu đồng.', '0.06x ≥ 35 ⇒ x ≥ 583.33..., so rounding up gives at least 584 million VND.')
          },
          {
            id: 'm9in-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Tại sao ở câu taxi (x ≤ 13,75) ta lấy 13 còn ở câu tiết kiệm (x ≥ 583,33) ta lại lấy 584, dù theo quy tắc làm tròn thông thường 13,75 gần 14 và 583,33 gần 583?',
              'Why did the taxi problem (x ≤ 13.75) round down to 13 while the savings problem (x ≥ 583.33) rounded up to 584, opposite to standard rounding?'),
            points: [
              q('Với tối đa (≤ 13,75), làm tròn lên 14 vượt tiền nên lấy 13', 'For at-most (≤ 13.75), 14 exceeds budget so take 13'),
              q('Với ít nhất (≥ 583,33), làm tròn xuống 583 thiếu lãi nên lấy 584', 'For at-least (≥ 583.33), 583 falls short so take 584')
            ],
            model: q('Làm tròn theo ràng buộc bất phương trình khác làm tròn gần nhất: với "tối đa" (x ≤ 13,75) phải làm tròn xuống 13 để không vượt tiền có sẵn; với "ít nhất" (x ≥ 583,33) phải làm tròn lên 584 để đảm bảo đạt đủ mục tiêu.',
              'Inequality rounding respects the bound: "at most" (x ≤ 13.75) rounds down to 13 so you stay within budget; "at least" (x ≥ 583.33) rounds up to 584 so you meet the target.'),
            explain: q('Luôn thay ngược số nguyên vừa chọn vào bất phương trình gốc để chắc chắn nó thỏa mãn ràng buộc thực tế.', 'Always plug your rounded integer back into the inequality to confirm it meets the real-world bound.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-add', front: q('Cộng hoặc trừ cùng một số vào hai vế bất đẳng thức có đổi chiều không?', 'Does adding or subtracting the same number flip an inequality?'), back: q('Không — cộng hay trừ bất kì số nào (dương hay âm) đều giữ nguyên chiều bất đẳng thức.', 'No — adding or subtracting any real number keeps the direction unchanged.'), figure: { svg: picAddShift(), alt: q('Cộng cùng số giữ nguyên chiều.', 'Adding keeps direction.') } },
          { id: 'r-mul', front: q('Khi nào phải đổi chiều bất đẳng thức?', 'When must you flip an inequality sign?'), back: q('Khi nhân hoặc chia cả hai vế cho cùng một số ÂM (c < 0).', 'Whenever you multiply or divide both sides by a NEGATIVE number (c < 0).'), figure: { svg: picNegFlip(), alt: q('Nhân số âm lật gương qua 0.', 'Multiplying by negative mirrors across 0.') } },
          { id: 'r-trans', front: q('Tính chất bắc cầu của bất đẳng thức phát biểu thế nào?', 'What is the transitive property of inequalities?'), back: q('Nếu a < b và b < c thì a < c (tương tự cho >, ≤, ≥).', 'If a < b and b < c, then a < c (similarly for >, ≤, ≥).'), figure: { svg: picMap(), alt: q('Sơ đồ tính chất bất đẳng thức.', 'Inequality rules map.') } },
          { id: 'r-lin', front: q('Nêu công thức nghiệm của bất phương trình ax + b < 0 (a ≠ 0).', 'What is the solution of ax + b < 0 (a ≠ 0)?'), back: q('Nếu a > 0 thì x < −b/a; nếu a < 0 thì x > −b/a.', 'If a > 0 then x < −b/a; if a < 0 then x > −b/a.'), figure: { svg: picSolveLinear(), alt: q('Sơ đồ giải ax + b < 0.', 'Diagram solving ax + b < 0.') } },
          { id: 'r-round', front: q('Giải bài toán thực tế có "tối đa" và "ít nhất" làm tròn nguyên ra sao?', 'How do you round integers for "at most" vs "at least" problems?'), back: q('"Tối đa" (≤) làm tròn xuống để không vượt ngưỡng; "ít nhất" (≥) làm tròn lên để đủ mục tiêu.', '"At most" (≤) rounds down; "at least" (≥) rounds up to meet the target.'), figure: { svg: picTaxi(), alt: q('Bài toán ngân sách taxi.', 'Taxi budget problem.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
