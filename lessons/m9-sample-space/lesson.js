/* m9-sample-space — Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố
 * (Toán 9 tập hai, Chương VIII Bài 25–26, Kết nối tri thức; trang 56–66).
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
  function r2(v) { return Math.round(v * 100) / 100; }

  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 16;
    var enSz = Math.max(15, Math.round(sz * 0.92));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r2(x) + '" y="' + r2(y + Math.round(sz * 1.08)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* 1. Hook figure (distinct from all why figures): Two coins SS, SN, NS, NN */
  function picHook() {
    var s = T(180, 24, 'Tung hai đồng xu: 3 hay 4 kết quả?', 'Two fair coins: 3 or 4 outcomes?', { size: 16, weight: 800 });
    var boxes = [
      { x: 18, lbl: 'SS', fill: '#dbeafe', stroke: BLUE, txt: '#1d4ed8' },
      { x: 102, lbl: 'SN', fill: '#dcfce7', stroke: GREEN, txt: '#15803d' },
      { x: 186, lbl: 'NS', fill: '#dcfce7', stroke: GREEN, txt: '#15803d' },
      { x: 270, lbl: 'NN', fill: '#ffedd5', stroke: ORANGE, txt: '#c2410c' }
    ];
    boxes.forEach(function (b) {
      s += '<rect x="' + b.x + '" y="64" width="72" height="50" rx="8" fill="' + b.fill + '" stroke="' + b.stroke + '" stroke-width="2"/>';
      s += '<text x="' + (b.x + 36) + '" y="95" text-anchor="middle" font-size="18" font-weight="800" fill="' + b.txt + '">' + b.lbl + '</text>';
    });
    s += '<path d="M138 118 L138 134 L222 134 L222 118" fill="none" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(180, 158, 'SN và NS là hai kết quả khác nhau', 'HT and TH are two distinct outcomes', { size: 15, fill: '#15803d' });
    return svgWrap(360, 198, s);
  }

  /* Why step 1: Tree diagram (2 balls x 3 cards) */
  function picTree() {
    var s = T(180, 22, 'Sơ đồ cây: 2 màu bi × 3 thẻ', 'Tree diagram: 2 balls × 3 cards', { size: 16, weight: 800 });
    s += '<circle cx="28" cy="152" r="6" fill="' + BLUE + '"/>';
    s += '<line x1="34" y1="148" x2="90" y2="100" stroke="' + INK + '" stroke-width="2"/>';
    s += '<line x1="34" y1="156" x2="90" y2="206" stroke="' + INK + '" stroke-width="2"/>';
    s += '<rect x="90" y="80" width="66" height="40" rx="8" fill="#1e293b"/>';
    s += '<g class="bi-svg"><text class="vi" x="123" y="98" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">Đen</text><text class="en" x="123" y="114" text-anchor="middle" font-size="15" font-weight="600" fill="#cbd5e1">Black</text></g>';
    s += '<rect x="90" y="186" width="66" height="40" rx="8" fill="#ffffff" stroke="' + INK + '" stroke-width="1.8"/>';
    s += '<g class="bi-svg"><text class="vi" x="123" y="204" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Trắng</text><text class="en" x="123" y="220" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">White</text></g>';
    var ys1 = [72, 106, 140];
    var ys2 = [178, 212, 246];
    var cards = ['A', 'B', 'C'];
    for (var i = 0; i < 3; i++) {
      s += '<line x1="156" y1="100" x2="218" y2="' + ys1[i] + '" stroke="' + BLUE + '" stroke-width="1.8"/>';
      s += '<g class="bi-svg"><text class="vi" x="226" y="' + (ys1[i] - 1) + '" font-size="15" font-weight="700" fill="#1d4ed8">(Đen, ' + cards[i] + ')</text><text class="en" x="226" y="' + (ys1[i] + 14) + '" font-size="15" font-weight="600" fill="' + MUTED + '">(Black, ' + cards[i] + ')</text></g>';
      s += '<line x1="156" y1="206" x2="218" y2="' + ys2[i] + '" stroke="' + GREEN + '" stroke-width="1.8"/>';
      s += '<g class="bi-svg"><text class="vi" x="226" y="' + (ys2[i] - 1) + '" font-size="15" font-weight="700" fill="#15803d">(Trắng, ' + cards[i] + ')</text><text class="en" x="226" y="' + (ys2[i] + 14) + '" font-size="15" font-weight="600" fill="' + MUTED + '">(White, ' + cards[i] + ')</text></g>';
    }
    return svgWrap(360, 272, s);
  }

  /* Why step 2: Formula P(A) = n(A) / n(Ω) */
  function picFormula() {
    var s = T(180, 24, 'Công thức khi đồng khả năng', 'Formula for equally likely outcomes', { size: 16, weight: 800 });
    s += '<rect x="28" y="64" width="304" height="72" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<text x="180" y="108" text-anchor="middle" font-size="22" font-weight="800" fill="#1d4ed8">P(A) = n(A) / n(Ω)</text>';
    s += T(180, 160, '0 ≤ P(A) ≤ 1 với mọi biến cố A', '0 ≤ P(A) ≤ 1 for every event A', { size: 15, fill: INK });
    return svgWrap(360, 198, s);
  }

  /* Why step 3: Unequal spinner trap */
  function picUnequal() {
    var s = T(180, 22, 'Bẫy không đồng khả năng', 'Not-equally-likely trap', { size: 16, weight: 800, fill: RED });
    s += '<circle cx="104" cy="122" r="56" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += '<path d="M104 122 L104 66 A56 56 0 0 1 160 122 Z" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<text x="128" y="104" text-anchor="middle" font-size="17" font-weight="800" fill="#c2410c">A</text>';
    s += '<text x="84" y="140" text-anchor="middle" font-size="17" font-weight="800" fill="#1d4ed8">B</text>';
    s += '<text x="186" y="96" font-size="16" font-weight="700" fill="#c2410c">P(A) = 1/4</text>';
    s += '<text x="186" y="124" font-size="16" font-weight="700" fill="#1d4ed8">P(B) = 3/4</text>';
    s += T(256, 152, 'Không phải 1/2!', 'Not 1/2!', { size: 15, fill: RED });
    return svgWrap(360, 196, s);
  }

  /* Connect figure: 4x4 table spinning 1-4 twice */
  function picConnectTable() {
    var s = T(180, 22, 'Bảng 4×4 quay đĩa số 1–4 hai lần', '4×4 table spinning 1–4 twice', { size: 15, weight: 800 });
    var left = 54, top = 64, cw = 64, ch = 30;
    for (var r = 1; r <= 4; r++) {
      s += '<text x="' + (left - 14) + '" y="' + (top + (r - 1) * ch + 21) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">' + r + '</text>';
      s += '<text x="' + (left + (r - 1) * cw + cw / 2) + '" y="' + (top - 6) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">' + r + '</text>';
      for (var c = 1; c <= 4; c++) {
        var x = left + (c - 1) * cw;
        var y = top + (r - 1) * ch;
        var hit = (r + c === 5);
        s += '<rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (cw - 2) + '" height="' + (ch - 2) + '" rx="4" fill="' + (hit ? '#dcfce7' : '#ffffff') + '" stroke="' + (hit ? GREEN : '#cbd5e1') + '" stroke-width="' + (hit ? 2 : 1) + '"/>';
        s += '<text x="' + (x + cw / 2) + '" y="' + (y + 21) + '" text-anchor="middle" font-size="15" font-weight="' + (hit ? 700 : 400) + '" fill="' + (hit ? '#15803d' : '#475569') + '">(' + r + ',' + c + ')</text>';
      }
    }
    return svgWrap(360, 198, s);
  }

  /* Apply figure: 5 numbered cards */
  function picApplyCards() {
    var s = T(180, 24, 'Rút cùng lúc 2 thẻ từ 5 thẻ 1–5', 'Draw 2 cards at once from 1–5', { size: 15, weight: 800 });
    for (var i = 1; i <= 5; i++) {
      var x = 22 + (i - 1) * 65;
      var odd = i % 2 === 1;
      s += '<rect x="' + x + '" y="68" width="54" height="66" rx="8" fill="' + (odd ? '#dbeafe' : '#dcfce7') + '" stroke="' + (odd ? BLUE : GREEN) + '" stroke-width="2"/>';
      s += '<text x="' + (x + 27) + '" y="108" text-anchor="middle" font-size="22" font-weight="800" fill="' + (odd ? '#1d4ed8' : '#15803d') + '">' + i + '</text>';
    }
    s += T(180, 160, '10 cặp không kể thứ tự', '10 unordered pairs', { size: 15, fill: INK });
    return svgWrap(360, 196, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Không gian Ω', 'Space Ω'), n: q('liệt kê, bảng ô, sơ đồ cây', 'list, table, tree diagram'), c: BLUE },
      { t: q('Đồng khả năng', 'Equal chance'), n: q('kiểm tra trước khi tính tỉ số', 'verify before dividing'), c: ORANGE },
      { t: q('Xác suất P(A)', 'Prob P(A)'), n: q('P(A) = n(A) / n(Ω)', 'P(A) = n(A) / n(Ω)'), c: GREEN }
    ];
    var s = T(180, 24, 'Sơ đồ phép thử và xác suất', 'Experiment & probability map', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(84, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(244, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'm9-sample-space',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao tung hai đồng xu cân đối lại có 4 kết quả chứ không phải 3, và khi nào công thức P(A) = n(A)/n(Ω) mới đúng?',
      'Why do two fair coins have 4 outcomes rather than 3, and when is P(A) = n(A)/n(Ω) valid?'
    ),

    terms: [
      { vi: 'phép thử ngẫu nhiên', en: 'random experiment', note: q('hành động không biết trước kết quả nhưng biết tập mọi kết quả có thể xảy ra', 'an action whose outcome is unpredictable yet all possible outcomes are known') },
      { vi: 'không gian mẫu (Ω)', en: 'sample space (Ω)', note: q('tập hợp tất cả các kết quả có thể xảy ra của phép thử ngẫu nhiên', 'the set of all possible outcomes of a random experiment') },
      { vi: 'kết quả thuận lợi', en: 'favourable outcome', note: q('kết quả trong Ω làm cho biến cố A xảy ra', 'an outcome in Ω that makes event A occur') },
      { vi: 'đồng khả năng', en: 'equally likely', note: q('mọi phần tử của Ω có khả năng xảy ra như nhau', 'every element of Ω has the exact same chance of occurring') },
      { vi: 'xác suất P(A)', en: 'probability P(A)', note: q('tỉ số n(A) / n(Ω) khi các kết quả trong Ω đồng khả năng', 'ratio n(A) / n(Ω) when outcomes in Ω are equally likely') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Phép thử và không gian mẫu', en: 'Experiments and sample spaces' }, url: 'https://www.youtube.com/watch?v=B9SdS833xuQ' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Xác suất của biến cố', en: 'Probability of an event' }, url: 'https://www.youtube.com/watch?v=7nVZYTKrJTc' },
      { kind: 'video', lang: 'vi', source: 'Học Toán Cùng Thầy Kenka - Tiến Sĩ Trần Hoan', verified: '2026-12-17', title: { vi: 'Không gian mẫu, xác suất', en: 'Sample space and probability' }, url: 'https://www.youtube.com/watch?v=1cVwKvd4ORU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Sample space and tree diagrams (tiếng Anh)', 'Sample space and tree diagrams (English)'), url: search('sample space tree diagram two dice probability') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Equally likely outcomes probability (tiếng Anh)', 'Equally likely outcomes probability (English)'), url: search('equally likely outcomes probability explained') }
    ],

    steps: {
      hook: {
        scenario: q('Tung hai đồng xu cân đối một lần. An cho rằng chỉ có 3 khả năng (hai sấp, hai ngửa, một sấp một ngửa) nên xác suất ra một sấp một ngửa là 1/3. Bình bảo phải là 1/2.',
          'Flip two fair coins once. An thinks there are only 3 outcomes (HH, TT, one of each) so one-of-each has probability 1/3. Binh says 1/2.'),
        figure: { svg: picHook(), alt: q('Bốn kết quả đồng khả năng SS, SN, NS, NN khi tung hai đồng xu cân đối.', 'Four equally likely outcomes HH, HT, TH, TT for two fair coins.') },
        text: q('Theo em, xác suất để xuất hiện một mặt sấp và một mặt ngửa là bao nhiêu?', 'What is the true probability of getting one head and one tail?'),
        prompt: q('Ai nói đúng về xác suất ra một sấp một ngửa?', 'Who is right about the probability of one head and one tail?'),
        options: [
          { text: q('An đúng (1/3)', 'An is right (1/3)') },
          { text: q('Bình đúng (1/2)', 'Binh is right (1/2)') },
          { text: q('Cả hai đều sai (1/4)', 'Both are wrong (1/4)') }
        ],
        answer: 1,
        reveal: q('Bình đúng! Kết quả (S, N) và (N, S) khác nhau về thứ tự đồng xu, nên Ω = {SS, SN, NS, NN} có 4 kết quả đồng khả năng và xác suất bằng 2/4 = 1/2.',
          'Binh is right! (H, T) and (T, H) are distinct outcomes, so Ω has 4 equally likely outcomes and the probability is 2/4 = 1/2.')
      },

      explore: {
        intro: q('Chọn từng biến cố bên dưới để tô sáng các ô thuận lợi trong bảng 6×6 khi gieo hai con xúc xắc cân đối và xem xác suất P(A).',
          'Pick each event below to highlight favourable cells in the 6×6 two-dice table and inspect P(A).'),
        widget: 'm9-sample-space/two-dice',
        tasks: [
          { id: 'pick-sum7', auto: true, text: q('Chọn biến cố “Tổng hai mặt bằng 7” và xem có bao nhiêu ô được tô sáng.', 'Select “Sum of two faces is 7” and count the highlighted cells.') },
          { id: 'pick-other', auto: true, text: q('Thử thêm một biến cố khác (ví dụ “Hai mặt cùng số chấm” hoặc “Cả hai mặt đều chẵn”).', 'Try another event (such as “Same face” or “Both faces even”).') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ phép thử ngẫu nhiên đến công thức xác suất', 'From random experiment to probability'),
            items: [
              {
                svg: picTree(),
                alt: q('Sơ đồ cây gồm 6 nhánh cho 2 màu bi và 3 thẻ A, B, C.', 'Tree diagram with 6 branches for 2 ball colors and 3 cards A, B, C.'),
                text: q('Lập bảng ô hoặc vẽ sơ đồ cây giúp liệt kê đủ mọi phần tử của Ω, không bỏ sót hay đếm trùng.', 'Tables or tree diagrams list every element of Ω without missing or duplicating outcomes.')
              },
              {
                svg: picFormula(),
                alt: q('Công thức xác suất P(A) = n(A) chia n(Ω) nằm trong khung xanh.', 'Probability formula P(A) = n(A) / n(Ω) highlighted in blue.'),
                text: q('Khi mọi kết quả trong Ω đồng khả năng, xác suất biến cố A bằng tỉ số P(A) = n(A) / n(Ω).', 'When all outcomes in Ω are equally likely, P(A) = n(A) / n(Ω).')
              },
              {
                svg: picUnequal(),
                alt: q('Đĩa quay có phần A chiếm 1/4 và phần B chiếm 3/4 hình tròn.', 'Spinner with sector A taking 1/4 and sector B taking 3/4 of the circle.'),
                text: q('Nếu các kết quả không đồng khả năng (như hai phần đĩa rộng khác nhau), không được chia 1 cho 2.', 'If outcomes are not equally likely (unequal spinner sectors), never divide 1 by 2.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Đừng gộp cặp khác thứ tự như (2, 5) và (5, 2) thành một khi gieo hai xúc xắc, và luôn kiểm tra xem các phần tử của Ω có thật sự đồng khả năng không.',
              'Never merge ordered pairs like (2, 5) and (5, 2) when rolling two dice, and always verify equal likelihood first.')
          },
          {
            type: 'check',
            question: {
              id: 'm9ss-w1',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Rút ngẫu nhiên không hoàn lại 2 phiếu từ hộp có 4 phiếu ghi tên 4 khách hàng (không xét thứ tự). Không gian mẫu có bao nhiêu phần tử?',
                'Draw 2 slips without replacement from 4 customer slips (order ignored). How many outcomes are in Ω?'),
              options: [
                { text: q('6 cặp khách hàng', '6 customer pairs'), correct: true, feedback: q('Chính xác! Từ 4 người A, B, C, D có đúng 6 cặp: AB, AC, AD, BC, BD, CD.', 'Correct! Four people yield 6 unordered pairs: AB, AC, AD, BC, BD, CD.') },
                { text: q('12 cặp khách hàng', '12 customer pairs'), feedback: q('12 là số cặp có tính thứ tự (AB khác BA); vì không xét thứ tự nên chia đôi còn 6.', '12 counts ordered pairs; divide by 2 when order does not matter.') },
                { text: q('16 cặp khách hàng', '16 customer pairs'), feedback: q('16 là khi rút có hoàn lại và tính thứ tự (4 × 4).', '16 assumes replacement with order (4 × 4).') },
                { text: q('8 cặp khách hàng', '8 customer pairs'), feedback: q('Đừng nhân 4 × 2; hãy liệt kê từng cặp từ 4 phiếu sẽ ra 6 cặp.', 'Do not multiply 4 × 2; listing all unordered pairs gives 6.') }
              ],
              explain: q('Các cặp không kể thứ tự từ {A, B, C, D} là AB, AC, AD, BC, BD, CD → n(Ω) = 6.', 'Unordered pairs from {A, B, C, D} are AB, AC, AD, BC, BD, CD → n(Ω) = 6.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm9ss-w2',
              type: 'mcq',
              kind: 'find-error',
              prompt: q('Một túi có 3 bi đỏ và 1 bi xanh cùng kích thước. Minh viết Ω = {đỏ, xanh} rồi tính P(xanh) = 1/2. Minh sai ở đâu?',
                'A bag has 3 red balls and 1 blue ball of equal size. Minh writes Ω = {red, blue} and gets P(blue) = 1/2. What is Minh’s error?'),
              options: [
                { text: q('Đỏ và xanh không đồng khả năng', 'Red and blue are not equally likely'), correct: true, feedback: q('Chuẩn xác! Phải đánh số {Đ1, Đ2, Đ3, X} để 4 kết quả đồng khả năng, suy ra P(xanh) = 1/4.', 'Spot on! Label {R1, R2, R3, B} for 4 equally likely outcomes, giving P(blue) = 1/4.') },
                { text: q('Phải chia 1 cho 3 thay vì chia cho 2', 'Should divide 1 by 3 instead of 2'), feedback: q('Tổng số bi là 3 + 1 = 4 chứ không phải 3; xác suất đúng là 1/4.', 'Total balls is 3 + 1 = 4, not 3; probability is 1/4.') },
                { text: q('Minh tính đúng vì túi chỉ có hai màu bi', 'Minh is right because there are two colors'), feedback: q('Số bi đỏ gấp ba số bi xanh nên hai màu không thể có xác suất bằng nhau.', 'Red outnumbers blue 3 to 1, so the colors are not equally likely.') }
              ],
              explain: q('Vì 3 bi đỏ nhiều gấp ba 1 bi xanh nên phải xét 4 kết quả đồng khả năng: P(xanh) = 1/4.', 'With 3 red and 1 blue ball, 4 equally likely outcomes give P(blue) = 1/4.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ tóm tắt 3 ý: Không gian mẫu Ω, điều kiện đồng khả năng, công thức P(A).', 'Overview map of sample space Ω, equal likelihood, and P(A).') },
        keyPoints: [
          { svg: picTree(), alt: q('Sơ đồ cây đếm không gian mẫu.', 'Tree diagram for sample space.'), text: q('Không gian mẫu Ω là tập mọi kết quả có thể.', 'Sample space Ω is the set of all possible outcomes.') },
          { svg: picFormula(), alt: q('Công thức xác suất.', 'Probability formula.'), text: q('Khi đồng khả năng: P(A) = n(A) / n(Ω).', 'When equally likely: P(A) = n(A) / n(Ω).') },
          { svg: picUnequal(), alt: q('Kiểm tra đồng khả năng.', 'Check equal likelihood.'), text: q('Luôn kiểm tra đồng khả năng trước khi chia tỉ số.', 'Always verify equal likelihood before dividing.') }
        ],
        links: [
          { lesson: 'm8-probability', note: q('Ôn lại xác suất thực nghiệm và xác suất lí thuyết của biến cố ở lớp 8.', 'Review experimental and theoretical probability from Grade 8.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9ss-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Gieo một con xúc xắc cân đối hai lần liên tiếp. Số phần tử của không gian mẫu Ω là bao nhiêu?',
              'Roll a fair die twice in a row. How many elements are in the sample space Ω?'),
            options: [
              { text: q('36', '36'), correct: true, feedback: q('Đúng rồi! Mỗi lần gieo có 6 khả năng, hai lần liên tiếp tạo 6 × 6 = 36 cặp có thứ tự.', 'Right! 6 outcomes per roll give 6 × 6 = 36 ordered pairs.') },
              { text: q('12', '12'), feedback: q('6 + 6 = 12 là cộng nhầm; phải nhân 6 × 6 = 36.', '6 + 6 = 12 adds instead of multiplying 6 × 6 = 36.') },
              { text: q('24', '24'), feedback: q('Bảng 6 hàng × 6 cột có đúng 36 ô.', 'A 6-by-6 table has 36 cells.') },
              { text: q('18', '18'), feedback: q('Kiểm tra lại quy tắc nhân: 6 × 6 = 36.', 'Recheck the product: 6 × 6 = 36.') }
            ],
            explain: q('Mỗi kết quả lần 1 ghép với 6 kết quả lần 2 nên n(Ω) = 6 × 6 = 36.', 'Each first-roll outcome pairs with 6 second-roll outcomes: n(Ω) = 36.')
          },
          {
            id: 'm9ss-p2',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Gieo hai con xúc xắc cân đối. Xác suất để tổng số chấm trên hai mặt bằng 7 là bao nhiêu?',
              'Roll two fair dice. What is the probability that the sum of the two faces is 7?'),
            options: [
              { text: q('1/6', '1/6'), correct: true, feedback: q('Tuyệt vời! Có 6 cặp thuận lợi: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) nên P = 6/36 = 1/6.', 'Great! Six pairs work, so P = 6/36 = 1/6.') },
              { text: q('1/12', '1/12'), feedback: q('1/12 = 3/36 nghĩa là bạn bỏ sót các cặp đảo thứ tự như (6,1), (5,2), (4,3).', '1/12 = 3/36 misses reversed pairs.') },
              { text: q('5/36', '5/36'), feedback: q('5/36 là xác suất tổng bằng 6 hoặc 8; tổng 7 có đủ 6 cặp.', '5/36 is for sum 6 or 8; sum 7 has 6 pairs.') },
              { text: q('7/36', '7/36'), feedback: q('7 là giá trị tổng, không phải số cặp thuận lợi (6 cặp).', '7 is the sum, not the count of pairs (6).') }
            ],
            explain: q('Có 6 cặp có tổng bằng 7 trong 36 kết quả đồng khả năng ⇒ P = 6/36 = 1/6.', '6 of 36 equally likely pairs sum to 7 ⇒ P = 6/36 = 1/6.')
          },
          {
            id: 'm9ss-p3',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picConnectTable(), alt: q('Bảng 4x4 liệt kê 16 cặp số khi quay đĩa 1–4 hai lần, tô xanh 4 cặp có tổng bằng 5.', '4x4 table listing 16 pairs from spinning 1–4 twice, highlighting 4 pairs summing to 5.') },
            prompt: q('Quay đĩa tròn chia 4 phần đều ghi số 1, 2, 3, 4 hai lần liên tiếp (bảng 4×4). Xác suất để tổng hai số bằng 5 là bao nhiêu?',
              'Spin a fair 1–4 spinner twice (4×4 table). What is the probability that the sum is 5?'),
            options: [
              { text: q('1/4', '1/4'), correct: true, feedback: q('Chính xác! Trong 16 ô đồng khả năng có 4 ô tô xanh: (1,4), (2,3), (3,2), (4,1), nên P = 4/16 = 1/4.', 'Exact! Four of 16 cells are green, giving P = 4/16 = 1/4.') },
              { text: q('1/8', '1/8'), feedback: q('1/8 = 2/16 mới đếm (1,4) và (2,3), thiếu (3,2) và (4,1).', '1/8 misses (3,2) and (4,1).') },
              { text: q('3/16', '3/16'), feedback: q('3/16 là xác suất tích bằng 4; tổng bằng 5 có 4 ô.', '3/16 is for product 4; sum 5 has 4 cells.') },
              { text: q('5/16', '5/16'), feedback: q('Đếm số ô xanh trên bảng chỉ có 4 ô, không phải 5.', 'Count the green cells—there are 4, not 5.') }
            ],
            explain: q('Không gian mẫu có 16 cặp; biến cố tổng bằng 5 có 4 cặp ⇒ P = 4/16 = 1/4.', 'Ω has 16 pairs and 4 sum to 5 ⇒ P = 4/16 = 1/4.')
          },
          {
            id: 'm9ss-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Hoàng rút 1 bi từ túi {Đen, Trắng}, Hải rút 1 thẻ từ {A, B, C}. An nói xác suất ra bi Trắng và không rút thẻ A là 1/6 vì chỉ đếm một nhánh. An sai ở đâu?',
              'Hoang draws 1 ball from {Black, White} and Hai draws 1 card from {A, B, C}. An says P(White, not A) = 1/6 by counting one branch. What is An’s error?'),
            options: [
              { text: q('Thiếu một nhánh thuận lợi; có hai cặp hợp lệ nên xác suất bằng 1/3', 'Missed a favourable branch; two pairs work so the probability is 1/3'), correct: true, feedback: q('Chuẩn xác! Trong 6 nhánh có 2 nhánh thuận lợi là (Trắng, B) và (Trắng, C) nên P = 2/6 = 1/3.', 'Spot on! 2 of 6 outcomes work—(White, B) and (White, C)—so P = 1/3.') },
              { text: q('Đếm sai tổng số kết quả; không gian mẫu chỉ gồm 5 nhánh', 'Miscounted the total; the sample space has only 5 branches'), feedback: q('Quy tắc nhân cho 2 × 3 = 6 kết quả đồng khả năng.', '2 × 3 gives 6 equally likely outcomes.') },
              { text: q('Xác suất đúng phải bằng 1/2 vì trong túi chỉ có hai màu bi', 'Probability should be 1/2 since there are only two ball colors'), feedback: q('1/2 = 3/6 tính cả thẻ A, không thỏa điều kiện không rút thẻ A.', '1/2 includes card A.') },
              { text: q('An tính đúng vì mỗi màu bi chỉ ghép với duy nhất một thẻ', 'An is right because each ball pairs with only one card'), feedback: q('Bi trắng ghép được với cả thẻ B và thẻ C (2 cặp).', 'White pairs with both B and C (2 pairs).') }
            ],
            explain: q('Từ sơ đồ cây 2 × 3 = 6 nhánh, có 2 nhánh thuận lợi (Trắng, B), (Trắng, C) ⇒ P = 2/6 = 1/3.', '2 of 6 tree branches are favourable ⇒ P = 2/6 = 1/3.')
          },
          {
            id: 'm9ss-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu thay việc tung 2 đồng xu cân đối bằng tung 3 đồng xu cân đối, số phần tử của không gian mẫu Ω thay đổi thế nào?',
              'If we flip 3 fair coins instead of 2 fair coins, how does n(Ω) change?'),
            options: [
              { text: q('Tăng gấp đôi thành 8', 'Doubles to 8'), correct: true, feedback: q('Đúng bản chất! Mỗi nhánh cũ tách thêm 2 nhánh (S hoặc N) nên 2 × 2 × 2 = 8.', 'Exact! Each branch splits into 2 (H or T), giving 2³ = 8.') },
              { text: q('Tăng thêm 2 thành 6', 'Increases by 2 to 6'), feedback: q('Phải nhân 2 (không phải cộng 2) khi thêm một đồng xu.', 'Multiply by 2, do not add 2.') },
              { text: q('Tăng lên thành 9', 'Increases to 9'), feedback: q('9 là 3², còn mỗi đồng xu có 2 mặt nên là 2³ = 8.', 'Each coin has 2 faces, giving 2³ = 8, not 3².') },
              { text: q('Giữ nguyên là 4', 'Stays at 4'), feedback: q('Thêm một đồng xu làm số kết quả tăng gấp đôi.', 'Adding a coin doubles the outcomes.') }
            ],
            explain: q('Ba đồng xu tạo 2 × 2 × 2 = 8 kết quả đồng khả năng, gấp đôi so với 4 kết quả của hai đồng xu.', 'Three coins yield 2³ = 8 equally likely outcomes, double the 4 from two coins.')
          },
          {
            id: 'm9ss-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Vì sao khi gieo hai con xúc xắc khác màu (đỏ và xanh), ta coi (2, 5) và (5, 2) là hai phần tử riêng trong Ω?',
              'When rolling a red die and a blue die, why are (2, 5) and (5, 2) separate elements of Ω?'),
            options: [
              { text: q('Để mọi phần tử trong Ω đồng khả năng', 'So all elements of Ω stay equally likely'), correct: true, feedback: q('Chính xác! Nếu gộp (2, 5) và (5, 2), cặp khác số sẽ dễ ra gấp đôi cặp giống số như (3, 3).', 'Correct! Merging them would make unequal pairs twice as likely as doubles like (3, 3).') },
              { text: q('Vì phép cộng hai số tự nhiên không có tính giao hoán', 'Because addition of natural numbers is not commutative'), feedback: q('Phép cộng vẫn giao hoán, nhưng hai trạng thái vật lí (đỏ 2 xanh 5 khác đỏ 5 xanh 2) là riêng biệt.', 'Addition is commutative, yet the two physical outcomes are distinct.') },
              { text: q('Vì đề bài luôn ép số đầu phải nhỏ hơn số sau', 'Because the first number must be smaller'), feedback: q('Không có quy định đó; ta ghi đủ cả hai thứ tự.', 'No such rule; both orders must be listed.') }
            ],
            explain: q('Phân biệt hai xúc xắc giữ cho cả 36 cặp đều có cùng xác suất 1/36.', 'Distinguishing the two dice ensures all 36 pairs share probability 1/36.')
          }
        ]
      },

      apply: {
        intro: q('Áp dụng cách đếm không gian mẫu không bỏ sót vào rút thẻ cùng lúc và trò chơi bàn cờ gieo hai xúc xắc.',
          'Apply complete sample-space counting to simultaneous card draws and two-dice board games.'),
        figure: { svg: picApplyCards(), alt: q('Năm tấm thẻ đánh số 1, 2, 3, 4, 5 chia nhóm lẻ và chẵn.', 'Five cards numbered 1 to 5 grouped by odd and even.') },
        mission: q('Viết đủ 10 cặp thẻ từ {1, 2, 3, 4, 5} ra giấy nháp và khoanh tròn các cặp có tổng chẵn để tự kiểm chứng xác suất 2/5.',
          'List all 10 pairs from {1, 2, 3, 4, 5} on paper and circle the even-sum pairs to verify P = 2/5.'),
        questions: [
          {
            id: 'm9ss-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picApplyCards(), alt: q('Năm tấm thẻ đánh số 1, 2, 3, 4, 5.', 'Five numbered cards 1–5.') },
            prompt: q('Một hộp có 5 thẻ đánh số 1, 2, 3, 4, 5. Rút ngẫu nhiên cùng lúc 2 thẻ. Xác suất để tổng hai số trên hai thẻ là số chẵn bằng bao nhiêu?',
              'A box holds cards 1, 2, 3, 4, 5. Draw 2 cards at once. What is the probability their sum is even?'),
            options: [
              { text: q('2/5', '2/5'), correct: true, feedback: q('Hoàn toàn đúng! Trong 10 cặp có 4 cặp tổng chẵn: {1,3}, {1,5}, {3,5}, {2,4}, nên P = 4/10 = 2/5.', 'Exact! 4 of 10 pairs have an even sum—{1,3}, {1,5}, {3,5}, {2,4}—giving 2/5.') },
              { text: q('1/2', '1/2'), feedback: q('10 cặp không chia đều 5–5; chỉ có 4 cặp tổng chẵn và 6 cặp tổng lẻ.', 'Only 4 pairs have an even sum, while 6 have an odd sum.') },
              { text: q('3/5', '3/5'), feedback: q('3/5 = 6/10 là xác suất tổng là số lẻ (một chẵn, một lẻ).', '3/5 is the probability of an odd sum.') },
              { text: q('3/10', '3/10'), feedback: q('Bạn quên cặp hai số chẵn {2, 4} ngoài 3 cặp hai số lẻ.', 'You missed the even pair {2, 4}.') }
            ],
            explain: q('n(Ω) = 10 cặp; tổng chẵn gồm hai số cùng lẻ ({1,3}, {1,5}, {3,5}) hoặc cùng chẵn ({2,4}) ⇒ 4/10 = 2/5.', '10 unordered pairs; 4 even-sum pairs ⇒ P = 4/10 = 2/5.')
          },
          {
            id: 'm9ss-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Trong trò chơi bàn cờ gieo hai con xúc xắc cân đối, người chơi được đi thêm lượt nếu hai mặt cùng số chấm. Xác suất được đi thêm lượt là bao nhiêu?',
              'In a board game with two fair dice, you get an extra turn if both faces match. What is the probability?'),
            options: [
              { text: q('1/6', '1/6'), correct: true, feedback: q('Chính xác! Đường chéo chính bảng 6×6 có 6 cặp từ (1,1) đến (6,6), nên P = 6/36 = 1/6.', 'Correct! The 6 doubles (1,1) to (6,6) give P = 6/36 = 1/6.') },
              { text: q('1/36', '1/36'), feedback: q('1/36 chỉ là xác suất ra một cặp cụ thể như (6,6).', '1/36 is for one specific double like (6,6).') },
              { text: q('1/12', '1/12'), feedback: q('1/12 = 3/36 mới đếm một nửa số cặp giống nhau.', '1/12 counts only half of the doubles.') },
              { text: q('1/3', '1/3'), feedback: q('1/3 = 12/36 là quá lớn; chỉ có 6 ô trên đường chéo chính.', 'Only 6 cells have matching faces, not 12.') }
            ],
            explain: q('Có 6 cặp đồng chất trong 36 kết quả đồng khả năng ⇒ P = 6/36 = 1/6.', '6 doubles out of 36 equally likely outcomes ⇒ P = 1/6.')
          },
          {
            id: 'm9ss-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Một khóa vali mini dùng mật mã 2 chữ số lấy từ tập {1, 2, 3} (được lặp lại). Hãy mô tả không gian mẫu Ω và giải thích xác suất bấm ngẫu nhiên một lần mà mở được khóa.',
              'A mini suitcase lock uses a 2-digit code from {1, 2, 3} (repeats allowed). Describe Ω and explain the probability of guessing the code on one random try.'),
            points: [
              q('Liệt kê đủ 9 mật mã: Ω = {11, 12, 13, 21, 22, 23, 31, 32, 33}', 'List all 9 codes: Ω = {11, 12, 13, 21, 22, 23, 31, 32, 33}'),
              q('Khẳng định 9 kết quả là đồng khả năng (3 × 3 = 9)', 'State that all 9 outcomes are equally likely (3 × 3 = 9)'),
              q('Chỉ có 1 mật mã đúng nên P = 1/9 (≈ 11,1%)', 'Only 1 code opens the lock, so P = 1/9 (≈ 11.1%)')
            ],
            model: q('Không gian mẫu gồm 3 × 3 = 9 mật mã: Ω = {11, 12, 13, 21, 22, 23, 31, 32, 33}. Khi bấm ngẫu nhiên, 9 kết quả đồng khả năng và chỉ có 1 kết quả thuận lợi là mật mã đúng, nên xác suất mở được khóa bằng 1/9 (≈ 11,1%).',
              'The sample space has 3 × 3 = 9 codes: {11, 12, 13, 21, 22, 23, 31, 32, 33}. All 9 are equally likely and 1 is correct, so P = 1/9 (≈ 11.1%).'),
            explain: q('Vì có thứ tự và được lặp lại nên n(Ω) = 3² = 9 và P = 1/9.', 'Ordered with repetition gives n(Ω) = 3² = 9 and P = 1/9.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-ss-omega', front: q('Không gian mẫu Ω là gì?', 'What is the sample space Ω?'), back: q('Là tập hợp tất cả các kết quả có thể xảy ra của một phép thử ngẫu nhiên.', 'The set of all possible outcomes of a random experiment.'), figure: { svg: picTree(), alt: q('Sơ đồ cây 6 kết quả.', '6-outcome tree diagram.') } },
          { id: 'r-ss-formula', front: q('Công thức tính xác suất P(A) khi các kết quả đồng khả năng?', 'What is P(A) when all outcomes are equally likely?'), back: q('P(A) = n(A) / n(Ω), với n(A) là số kết quả thuận lợi cho A.', 'P(A) = n(A) / n(Ω), where n(A) counts favourable outcomes.'), figure: { svg: picFormula(), alt: q('Công thức P(A).', 'Formula P(A).') } },
          { id: 'r-ss-order', front: q('Vì sao khi tung hai đồng xu ta tách SN và NS thành 2 kết quả?', 'Why separate HT and TH when flipping two coins?'), back: q('Để cả 4 kết quả SS, SN, NS, NN đồng khả năng (mỗi kết quả xác suất 1/4).', 'So all 4 outcomes HH, HT, TH, TT are equally likely (1/4 each).'), figure: { svg: picHook(), alt: q('Bốn kết quả hai đồng xu.', 'Four two-coin outcomes.') } },
          { id: 'r-ss-trap', front: q('Khi nào KHÔNG được dùng công thức P(A) = n(A) / n(Ω)?', 'When can you NOT use P(A) = n(A) / n(Ω)?'), back: q('Khi các phần tử trong Ω không đồng khả năng (ví dụ đĩa quay chia phần không đều).', 'When elements of Ω are not equally likely (e.g., unequal spinner sectors).'), figure: { svg: picUnequal(), alt: q('Đĩa quay không đều.', 'Unequal spinner.') } },
          { id: 'r-ss-unorder', front: q('Rút cùng lúc 2 thẻ khác gì rút lần lượt có thứ tự?', 'How does drawing 2 cards at once differ from ordered draws?'), back: q('Rút cùng lúc không kể thứ tự ({1, 2} trùng {2, 1}), nên số cặp giảm đi một nửa.', 'Simultaneous draws ignore order ({1, 2} = {2, 1}), halving the number of pairs.'), figure: { svg: picApplyCards(), alt: q('Năm thẻ đánh số 1–5.', 'Five cards 1–5.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
