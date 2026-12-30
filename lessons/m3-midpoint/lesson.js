/* Lesson: m3-midpoint — Điểm ở giữa, trung điểm của đoạn thẳng (Toán 3 tập một · Bài 16) */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, t = KL.svg.t;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626', MUTED = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); }

  /* Helper: vẽ thước và đoạn thẳng đúng tỉ lệ từ toạ độ số */
  function rulerBar(x0, y, totalCm, scale, opts) {
    opts = opts || {};
    var w = totalCm * scale;
    var s = '<rect x="' + (x0 - 8) + '" y="' + (y + 18) + '" width="' + (w + 16) + '" height="34" rx="6" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>';
    for (var i = 0; i <= totalCm; i++) {
      var tx = x0 + i * scale;
      s += '<line x1="' + tx + '" y1="' + (y + 18) + '" x2="' + tx + '" y2="' + (y + (i % 2 === 0 ? 31 : 26)) + '" stroke="#475569" stroke-width="2"/>';
      if (opts.everyTwo ? i % 2 === 0 : true) {
        s += '<text x="' + tx + '" y="' + (y + 46) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#334155">' + i + '</text>';
      }
    }
    return s;
  }

  function figHook() {
    /* Thanh gỗ 12 cm: A ở 0, M ở 4 (lệch), B ở 12; tỉ lệ 26px/cm -> x0 = 44, xB = 356 */
    var x0 = 44, sc = 26, y = 78;
    var xA = x0, xM = x0 + 4 * sc, xB = x0 + 12 * sc;
    return card(
      '<rect x="10" y="10" width="380" height="222" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<line x1="' + xA + '" y1="' + y + '" x2="' + xB + '" y2="' + y + '" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="' + xA + '" cy="' + y + '" r="6" fill="' + BLUE + '"/>' +
      '<circle cx="' + xB + '" cy="' + y + '" r="6" fill="' + BLUE + '"/>' +
      '<circle cx="' + xM + '" cy="' + y + '" r="7" fill="' + ORANGE + '"/>' +
      '<line x1="' + xM + '" y1="' + y + '" x2="' + xM + '" y2="112" stroke="' + ORANGE + '" stroke-width="3"/>' +
      '<circle cx="' + xM + '" cy="126" r="14" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="3"/>' +
      '<text x="' + xA + '" y="56" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">A</text>' +
      '<text x="' + xM + '" y="56" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">M</text>' +
      '<text x="' + xB + '" y="56" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">B</text>' +
      '<text x="' + ((xA + xM) / 2) + '" y="102" text-anchor="middle" font-size="20" font-weight="800" fill="' + ORANGE + '">4 cm</text>' +
      '<text x="' + ((xM + xB) / 2) + '" y="102" text-anchor="middle" font-size="20" font-weight="800" fill="' + BLUE + '">8 cm</text>' +
      t(200, 174, 'ĐÈN TREO LỆCH', 'LANTERN OFF-Centre', { size: 22, weight: 800, fill: ORANGE, anchor: 'middle' }),
      242
    );
  }

  function figChainCollinear() {
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      /* Bên trái: thẳng hàng */
      '<line x1="34" y1="86" x2="174" y2="86" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="34" cy="86" r="5.5" fill="' + GREEN + '"/>' +
      '<circle cx="104" cy="86" r="6" fill="' + GREEN + '"/>' +
      '<circle cx="174" cy="86" r="5.5" fill="' + GREEN + '"/>' +
      '<text x="34" y="68" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">A</text>' +
      '<text x="104" y="68" text-anchor="middle" font-size="18" font-weight="800" fill="' + GREEN + '">M</text>' +
      '<text x="174" y="68" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">B</text>' +
      /* Bên phải: không thẳng hàng dù cách đều */
      '<line x1="226" y1="96" x2="366" y2="96" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6 5"/>' +
      '<line x1="226" y1="96" x2="296" y2="50" stroke="' + RED + '" stroke-width="3"/>' +
      '<line x1="296" y1="50" x2="366" y2="96" stroke="' + RED + '" stroke-width="3"/>' +
      '<circle cx="226" cy="96" r="5.5" fill="' + INK + '"/>' +
      '<circle cx="296" cy="50" r="6" fill="' + RED + '"/>' +
      '<circle cx="366" cy="96" r="5.5" fill="' + INK + '"/>' +
      '<text x="226" y="118" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">A</text>' +
      '<text x="296" y="38" text-anchor="middle" font-size="18" font-weight="800" fill="' + RED + '">N</text>' +
      '<text x="366" y="118" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">B</text>' +
      t(104, 154, 'THẲNG HÀNG', 'IN A LINE', { size: 20, weight: 800, fill: GREEN, anchor: 'middle' }) +
      t(296, 154, 'KHÔNG THẲNG', 'OFF THE LINE', { size: 20, weight: 800, fill: RED, anchor: 'middle' }),
      222
    );
  }

  function figChainMidpoint() {
    /* AB = 10 cm, tỉ lệ 32 px/cm, x0 = 40 -> xB = 360, M ở 5 cm -> xM = 200 */
    var x0 = 40, sc = 32, y = 78;
    var xA = x0, xM = x0 + 5 * sc, xB = x0 + 10 * sc;
    return card(
      '<rect x="10" y="10" width="380" height="210" rx="14" fill="#eff6ff" stroke="#60a5fa" stroke-width="2"/>' +
      '<line x1="' + xA + '" y1="' + y + '" x2="' + xB + '" y2="' + y + '" stroke="' + BLUE + '" stroke-width="5"/>' +
      '<line x1="' + ((xA + xM) / 2) + '" y1="' + (y - 9) + '" x2="' + ((xA + xM) / 2) + '" y2="' + (y + 9) + '" stroke="' + GREEN + '" stroke-width="3.5"/>' +
      '<line x1="' + ((xM + xB) / 2) + '" y1="' + (y - 9) + '" x2="' + ((xM + xB) / 2) + '" y2="' + (y + 9) + '" stroke="' + GREEN + '" stroke-width="3.5"/>' +
      '<circle cx="' + xA + '" cy="' + y + '" r="6" fill="' + BLUE + '"/>' +
      '<circle cx="' + xM + '" cy="' + y + '" r="7" fill="' + GREEN + '"/>' +
      '<circle cx="' + xB + '" cy="' + y + '" r="6" fill="' + BLUE + '"/>' +
      '<text x="' + xA + '" y="56" text-anchor="middle" font-size="20" font-weight="800" fill="' + BLUE + '">A</text>' +
      '<text x="' + xM + '" y="56" text-anchor="middle" font-size="20" font-weight="800" fill="' + GREEN + '">M</text>' +
      '<text x="' + xB + '" y="56" text-anchor="middle" font-size="20" font-weight="800" fill="' + BLUE + '">B</text>' +
      rulerBar(x0, y, 10, sc, {}) +
      t(200, 166, 'AM = MB = 5 cm', 'AM = MB = 5 cm', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' }),
      230
    );
  }

  function figChainFold() {
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#fefce8" stroke="#facc15" stroke-width="2"/>' +
      /* Băng giấy 10 cm mở ra */
      '<rect x="36" y="42" width="160" height="32" rx="4" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<line x1="116" y1="34" x2="116" y2="82" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 4"/>' +
      '<text x="36" y="96" text-anchor="middle" font-size="18" font-weight="800" fill="' + BLUE + '">A</text>' +
      '<text x="116" y="96" text-anchor="middle" font-size="18" font-weight="800" fill="' + ORANGE + '">M</text>' +
      '<text x="196" y="96" text-anchor="middle" font-size="18" font-weight="800" fill="' + BLUE + '">B</text>' +
      /* Mũi tên */
      '<path d="M214,58 L244,58 M236,51 L244,58 L236,65" fill="none" stroke="' + MUTED + '" stroke-width="3.5" stroke-linecap="round"/>' +
      /* Băng giấy gấp đôi khít A trùng B */
      '<rect x="262" y="42" width="80" height="32" rx="4" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<text x="262" y="96" text-anchor="middle" font-size="18" font-weight="800" fill="' + ORANGE + '">M</text>' +
      '<text x="342" y="96" text-anchor="middle" font-size="18" font-weight="800" fill="' + GREEN + '">A ≡ B</text>' +
      t(200, 152, 'GẤP ĐÔI TÌM TRUNG ĐIỂM', 'FOLD TO FIND MIDPOINT', { size: 20, weight: 800, fill: '#92400e', anchor: 'middle' }),
      222
    );
  }

  function figSummary() {
    return card(
      '<rect x="10" y="10" width="380" height="236" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<line x1="48" y1="74" x2="352" y2="74" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="124" y1="64" x2="124" y2="84" stroke="' + GREEN + '" stroke-width="3.5"/>' +
      '<line x1="276" y1="64" x2="276" y2="84" stroke="' + GREEN + '" stroke-width="3.5"/>' +
      '<circle cx="48" cy="74" r="6" fill="' + BLUE + '"/>' +
      '<circle cx="200" cy="74" r="7" fill="' + GREEN + '"/>' +
      '<circle cx="352" cy="74" r="6" fill="' + BLUE + '"/>' +
      '<text x="48" y="54" text-anchor="middle" font-size="20" font-weight="800" fill="' + BLUE + '">A</text>' +
      '<text x="200" y="54" text-anchor="middle" font-size="20" font-weight="800" fill="' + GREEN + '">M</text>' +
      '<text x="352" y="54" text-anchor="middle" font-size="20" font-weight="800" fill="' + BLUE + '">B</text>' +
      t(108, 130, '1. THẲNG HÀNG', '1. IN A LINE', { size: 20, weight: 800, fill: BLUE, anchor: 'middle' }) +
      t(292, 130, '2. AM = MB', '2. AM = MB', { size: 20, weight: 800, fill: GREEN, anchor: 'middle' }) +
      t(200, 198, 'ĐO CHIA ĐÔI · GẤP GIẤY', 'MEASURE HALF · FOLD PAPER', { size: 20, weight: 800, fill: INK, anchor: 'middle' }),
      256
    );
  }

  function figConnectMeasure() {
    /* Thước 0..10 cm, tỉ lệ 32 px/cm, x0 = 40; A ở 2 cm (104), B ở 10 cm (360) -> M ở 6 cm (232) */
    var x0 = 40, sc = 32, y = 70;
    var xA = x0 + 2 * sc, xB = x0 + 10 * sc;
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>' +
      '<line x1="' + xA + '" y1="' + y + '" x2="' + xB + '" y2="' + y + '" stroke="' + BLUE + '" stroke-width="5"/>' +
      '<circle cx="' + xA + '" cy="' + y + '" r="6" fill="' + BLUE + '"/>' +
      '<circle cx="' + xB + '" cy="' + y + '" r="6" fill="' + BLUE + '"/>' +
      '<text x="' + xA + '" y="50" text-anchor="middle" font-size="20" font-weight="800" fill="' + BLUE + '">A</text>' +
      '<text x="' + xB + '" y="50" text-anchor="middle" font-size="20" font-weight="800" fill="' + BLUE + '">B</text>' +
      '<text x="' + ((xA + xB) / 2) + '" y="50" text-anchor="middle" font-size="20" font-weight="800" fill="' + ORANGE + '">M = ?</text>' +
      rulerBar(x0, y, 10, sc, {}) +
      t(200, 158, 'A Ở VẠCH 2, B Ở VẠCH 10', 'A AT 2 cm, B AT 10 cm', { size: 20, weight: 800, fill: GREEN, anchor: 'middle' }),
      222
    );
  }

  function figConnectShapes() {
    /* Hình chữ nhật ABCD rộng 12 dm, M là trung điểm cạnh trên AB */
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
      '<rect x="64" y="48" width="272" height="84" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<polyline points="64,60 76,60 76,48" fill="none" stroke="' + RED + '" stroke-width="2.5"/>' +
      '<polyline points="324,48 324,60 336,60" fill="none" stroke="' + RED + '" stroke-width="2.5"/>' +
      '<circle cx="200" cy="48" r="6.5" fill="' + GREEN + '"/>' +
      '<line x1="132" y1="40" x2="132" y2="56" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<line x1="268" y1="40" x2="268" y2="56" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<text x="58" y="40" text-anchor="middle" font-size="18" font-weight="800" fill="' + BLUE + '">A</text>' +
      '<text x="200" y="36" text-anchor="middle" font-size="18" font-weight="800" fill="' + GREEN + '">M</text>' +
      '<text x="342" y="40" text-anchor="middle" font-size="18" font-weight="800" fill="' + BLUE + '">B</text>' +
      '<text x="200" y="102" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">AB = 12 dm</text>' +
      t(200, 162, 'M CÁCH MỖI GÓC VUÔNG?', 'DISTANCE TO EACH CORNER?', { size: 20, weight: 800, fill: '#1e3a8a', anchor: 'middle' }),
      222
    );
  }

  KL.registerLesson({
    id: 'm3-midpoint',
    version: 2,
    minutes: 25,
    summary: q(
      'Cứ nằm giữa hai đầu đoạn thẳng thì có phải là trung điểm không? Con hãy đo và gấp giấy thử nhé!',
      'Is any point between two ends a midpoint? Measure and fold paper to find out!'
    ),
    terms: [
      {
        vi: 'Ba điểm thẳng hàng',
        en: 'Collinear points',
        note: q('Ba điểm cùng nằm trên một đường thẳng.', 'Three points lying on the same straight line.')
      },
      {
        vi: 'Điểm ở giữa',
        en: 'Point in between',
        note: q('M nằm trên đoạn AB và ở giữa hai điểm A và B.', 'M lies on segment AB between endpoints A and B.')
      },
      {
        vi: 'Trung điểm của đoạn thẳng',
        en: 'Midpoint of a segment',
        note: q('Điểm ở giữa hai đầu đoạn thẳng và cách đều hai đầu đó (AM = MB).', 'A point between the endpoints that is equally far from both (AM = MB).')
      }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kèm Con', verified: '2026-12-16', title: q('Treo lồng đèn và gấp giấy tìm trung điểm', 'Hanging a lantern and folding paper to find a midpoint'), url: 'https://www.youtube.com/watch?v=lV-kS_aM5EE' },
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16', title: q('Điểm ở giữa và trung điểm qua hoạt hình', 'Points in between and midpoints, animated'), url: 'https://www.youtube.com/watch?v=LKtfGiPykH8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16', title: q('Đo đoạn thẳng, xác định trung điểm bằng thước', 'Measuring a segment and finding its midpoint with a ruler'), url: 'https://www.youtube.com/watch?v=7agqNpHVtPA' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Trung điểm đoạn thẳng cho tiểu học (EN)', 'Midpoint of a line segment for kids'), url: search('midpoint of a line segment for kids grade 3') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Đo đoạn thẳng bằng thước cm (EN)', 'Measuring line segments with a ruler for kids'), url: search('measuring line segments in cm for kids') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Nam muốn treo chiếc đèn lồng đúng chính giữa thanh tre AB dài 12 cm. Nam buộc dây ở điểm M cách đầu A là 4 cm và cách đầu B là 8 cm.',
          'Nam wants to hang a lantern right in the middle of a 12 cm bamboo stick AB. He ties it at M, 4 cm from A and 8 cm from B.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Thanh tre AB dài 12 cm, điểm M nằm trên thanh cách A 4 cm và cách B 8 cm, treo đèn bị lệch.', 'A 12 cm stick AB with point M at 4 cm from A and 8 cm from B, making the lantern hang off-centre.')
        },
        prompt: q('Điểm M đã phải là trung điểm của đoạn AB chưa?', 'Is point M the midpoint of segment AB?'),
        options: [
          { text: q('Rồi, vì M đang nằm giữa hai đầu A và B.', 'Yes, because M lies between ends A and B.') },
          { text: q('Chưa, vì hai đoạn AM và MB chưa bằng nhau.', 'No, because segments AM and MB are not equal.') },
          { text: q('Chưa, vì M không nằm trên cùng một thanh tre.', 'No, because M is not on the same bamboo stick.') }
        ],
        answer: 1,
        reveal: q(
          'M là điểm ở giữa A và B, nhưng AM = 4 cm còn MB = 8 cm nên chưa cách đều. Trung điểm phải cách đều hai đầu (AM = MB).',
          'M is between A and B, but AM = 4 cm while MB = 8 cm. A midpoint must be equally far from both ends (AM = MB).'
        )
      },
      explore: {
        intro: q('Con hãy dịch điểm M trên thước kẻ, thử cả lúc nhấc M lệch khỏi đường thẳng để thấy khi nào M là trung điểm nhé.', 'Move point M along the ruler and try lifting it off the line to see when M is a true midpoint.'),
        widget: 'm3-midpoint/find-midpoint',
        tasks: [
          { id: 't-between', auto: true, text: q('Đặt M nằm giữa A và B nhưng không phải trung điểm', 'Place M between A and B but not at the midpoint') },
          { id: 't-mid8', auto: true, text: q('Tìm đúng trung điểm của đoạn AB dài 10 cm', 'Find the exact midpoint of 10 cm segment AB') },
          { id: 't-mid12', auto: true, text: q('Chuyển sang đoạn CD dài 10 cm, đặt chỗ khác, và tìm trung điểm', 'Switch to 10 cm segment CD, placed elsewhere, and find its midpoint') },
          { id: 't-off', auto: true, text: q('Thử đưa M ra ngoài đoạn hoặc nhấc M lệch khỏi đường thẳng', 'Try moving M outside the segment or off the straight line') }
        ]
      },
      why: {
        blocks: [
          { type: 'text', text: q('Muốn là **trung điểm** của AB, điểm M phải thẳng hàng ở giữa và AM = MB.', 'To be the **midpoint** of AB, M must lie straight between A, B with AM = MB.') },
          {
            type: 'chain',
            title: q('Hai điều kiện và hai cách tìm trung điểm', 'Two rules and two ways to find a midpoint'),
            items: [
              {
                svg: figChainCollinear(),
                alt: q('Ba điểm A, M, B thẳng hàng so với điểm N nhấc lên trên đường thẳng dù cách đều A và B.', 'Collinear points A, M, B compared with point N lifted above the line even though NA equals NB.'),
                text: q('Ba điểm A, M, B thẳng hàng và M ở giữa.', 'A, M, B lie in a line with M between.')
              },
              {
                svg: figChainMidpoint(),
                alt: q('Đoạn AB dài 10 cm trên thước, điểm M ở vạch 5 cm chia thành hai đoạn AM = MB = 5 cm.', 'A 10 cm segment AB on a ruler with M at 5 cm splitting it into AM = MB = 5 cm.'),
                text: q('Đo AB rồi chia đôi: 10 : 2 = 5 cm.', 'Measure AB and halve it: 10 ÷ 2 = 5 cm.')
              },
              {
                svg: figChainFold(),
                alt: q('Băng giấy AB gấp đôi sao cho đầu A trùng khít đầu B, nếp gấp ở giữa là trung điểm M.', 'A paper strip AB folded so end A meets end B, making the crease the midpoint M.'),
                text: q('Không có thước, gấp đôi cho hai đầu chạm khít.', 'Without a ruler, fold so both ends meet cleanly.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('**“Cứ ở giữa là trung điểm.”** Không đúng! Một đoạn thẳng có rất nhiều điểm ở giữa, nhưng chỉ có đúng **1** trung điểm cách đều hai đầu.', '**“Any point in between is a midpoint.”** Not true! A segment has many points in between, but only **1** midpoint equally far from both ends.')
          },
          {
            type: 'check',
            question: {
              id: 'm3mp-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('P, O, Q thẳng hàng, O ở giữa và PO = OQ = 5 cm. O là gì?', 'P, O, Q lie in a line with O between and PO = OQ = 5 cm. What is O?'),
              options: [
                {
                  text: q('Trung điểm của đoạn thẳng PQ.', 'The midpoint of segment PQ.'),
                  feedback: q('Đúng rồi! O vừa ở giữa P, Q vừa có PO = OQ = 5 cm nên O là trung điểm.', 'Right! O is between P and Q and PO = OQ = 5 cm, so O is the midpoint.'),
                  correct: true
                },
                {
                  text: q('Điểm ở ngoài đoạn thẳng PQ.', 'A point outside segment PQ.'),
                  feedback: q('Đề cho O nằm giữa P và Q trên cùng một đường thẳng nên O nằm trên đoạn PQ.', 'The prompt states O lies straight between P and Q on segment PQ.'),
                  correct: false
                },
                {
                  text: q('Điểm ở giữa nhưng chưa cách đều.', 'A point in between, not equally far.'),
                  feedback: q('PO = 5 cm và OQ = 5 cm đã bằng nhau rồi nên O cách đều hai đầu.', 'PO = 5 cm and OQ = 5 cm are equal, so O is equally far from both ends.'),
                  correct: false
                }
              ],
              explain: q('O thẳng hàng ở giữa P, Q và PO = OQ = 5 cm nên O là trung điểm của đoạn thẳng PQ.', 'O lies straight between P and Q with PO = OQ = 5 cm, so O is the midpoint of PQ.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Tóm tắt hai điều kiện trung điểm: thẳng hàng và AM = MB; hai cách tìm là đo chia đôi hoặc gấp giấy.', 'Summary of the two midpoint rules: straight line and AM = MB; found by measuring half or folding.')
        },
        links: [
          {
            lesson: 'm3-measure',
            note: q('Dùng thước đo chính xác độ dài cm rồi chia đôi giúp con chấm đúng trung điểm.', 'Measuring lengths accurately in cm and halving them lets you mark midpoints.')
          },
          {
            lesson: 'm3-angles-shapes',
            note: q('Xác định trung điểm các cạnh giúp con chia đều hình chữ nhật và hình vuông.', 'Finding side midpoints helps you split rectangles and squares evenly.')
          }
        ],
        keyPoints: [
          { svg: figChainCollinear(), alt: q('Ba điểm thẳng hàng', 'Collinear points'), text: q('Phải thẳng hàng và ở giữa.', 'Must lie straight in between.') },
          { svg: figChainMidpoint(), alt: q('Cách đều hai đầu', 'Equal halves'), text: q('Hai đoạn bằng nhau: AM = MB.', 'Two equal halves: AM = MB.') },
          { svg: figChainFold(), alt: q('Gấp đôi băng giấy', 'Fold paper strip'), text: q('Đo chia đôi hoặc gấp đôi.', 'Measure half or fold in half.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm3mp-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Điểm N nằm phía trên đoạn thẳng AB sao cho NA = 5 cm và NB = 5 cm. Vì sao N không phải trung điểm của đoạn AB?', 'Point N sits above segment AB with NA = 5 cm and NB = 5 cm. Why is N not the midpoint of AB?'),
            figure: {
              svg: figChainCollinear(),
              alt: q('Điểm N nằm nhô lên phía trên đoạn AB không thẳng hàng với A và B.', 'Point N sitting above segment AB, not in a straight line with A and B.')
            },
            options: [
              {
                text: q('Vì ba điểm A, N, B không thẳng hàng.', 'Because points A, N, B are not collinear.'),
                feedback: q('Đúng! Dù NA = NB nhưng N không nằm trên đoạn AB nên không phải trung điểm.', 'Right! Even with NA = NB, N is off segment AB, so it is not the midpoint.'),
                correct: true
              },
              {
                text: q('Vì độ dài 5 cm là số lẻ không chia đôi được.', 'Because 5 cm is odd and cannot be halved.'),
                feedback: q('5 cm là độ dài NA và NB đã bằng nhau; lý do sai là N không nằm trên đoạn AB.', 'NA and NB are already equal; the issue is that N is not on segment AB.'),
                correct: false
              },
              {
                text: q('Vì điểm N phải nằm thấp hơn đoạn AB.', 'Because point N must sit below segment AB.'),
                feedback: q('Nằm trên hay nằm dưới đoạn AB đều không thẳng hàng; trung điểm phải nằm đúng trên đoạn AB.', 'Above or below is still off the line; the midpoint must lie right on AB.'),
                correct: false
              }
            ],
            explain: q('Trung điểm của đoạn AB bắt buộc phải thẳng hàng với A và B, đồng thời nằm giữa A và B.', 'The midpoint of AB must lie on segment AB, collinear with A and B.')
          },
          {
            id: 'm3mp-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Lan nói: “Điểm K nằm trên đoạn PQ ở giữa P và Q, nên K chắc chắn là trung điểm của PQ.” Lan sai ở đâu?', 'Lan says: “Point K sits on segment PQ between P and Q, so K must be the midpoint of PQ.” What is her mistake?'),
            options: [
              {
                text: q('Lan quên kiểm tra xem KP có bằng KQ không.', 'Lan forgot to check whether KP equals KQ.'),
                feedback: q('Chính xác! K có thể ở giữa nhưng gần P hơn Q, nên chưa chắc là trung điểm.', 'Exactly! K can lie between P and Q yet sit closer to P than Q.'),
                correct: true
              },
              {
                text: q('Lan quên kiểm tra xem ba điểm có thẳng hàng không.', 'Lan forgot to check if the points are collinear.'),
                feedback: q('K đã nằm trên đoạn PQ nên đã thẳng hàng rồi; điều còn thiếu là KP = KQ.', 'K is already on segment PQ, so it is collinear; the missing check is KP = KQ.'),
                correct: false
              },
              {
                text: q('Lan nói đúng vì đoạn thẳng chỉ có một điểm ở giữa.', 'Lan is right because a segment has only one point between.'),
                feedback: q('Một đoạn thẳng có vô số điểm ở giữa, nhưng chỉ có đúng 1 trung điểm.', 'A segment has many points in between, but only 1 midpoint.'),
                correct: false
              }
            ],
            explain: q('Điểm ở giữa chỉ là điều kiện đầu; cần thêm KP = KQ mới kết luận được là trung điểm.', 'Being in between is only the first condition; you also need KP = KQ.')
          },
          {
            id: 'm3mp-p3',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Đoạn thẳng AB dài 14 cm và M là trung điểm của đoạn thẳng AB. Đoạn AM dài bao nhiêu xăng-ti-mét?', 'Segment AB is 14 cm long and M is its midpoint. How many centimetres long is AM?'),
            answer: 7,
            tolerance: 0,
            unit: q('cm', 'cm'),
            commonErrors: [
              { value: 14, feedback: q('14 cm là độ dài cả đoạn AB. Trung điểm chia đôi AB nên con lấy 14 : 2.', '14 cm is the whole segment AB. Halve it: 14 ÷ 2.') },
              { value: 28, feedback: q('Con lại nhân đôi lên rồi. Tìm một nửa đoạn AB thì chia cho 2.', 'You doubled it instead. Divide by 2 to get half of AB.') }
            ],
            wrongFeedback: q('Trung điểm chia đoạn AB thành 2 phần bằng nhau: lấy 14 : 2.', 'The midpoint splits AB into 2 equal parts: compute 14 ÷ 2.'),
            explain: q('Vì M là trung điểm của AB nên AM = 14 : 2 = 7 cm.', 'Since M is the midpoint of AB, AM = 14 ÷ 2 = 7 cm.')
          },
          {
            id: 'm3mp-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Con gấp đôi một dải ruy-băng dài 16 cm một lần để tìm trung điểm, rồi lại gấp đôi phần vừa có thêm một lần nữa. Mỗi đoạn nhỏ nhất dài bao nhiêu?', 'You fold a 16 cm ribbon in half once to find the midpoint, then fold it in half one more time. How long is each smallest part?'),
            options: [
              {
                text: q('8 cm.', '8 cm.'),
                feedback: q('8 cm là độ dài sau lần gấp thứ nhất; gấp thêm một lần nữa thì chia đôi tiếp.', '8 cm is after the first fold; folding again halves it once more.'),
                correct: false
              },
              {
                text: q('4 cm.', '4 cm.'),
                feedback: q('Đúng! Lần 1 được 16 : 2 = 8 cm; lần 2 được 8 : 2 = 4 cm.', 'Right! First fold gives 8 cm; second fold gives 8 ÷ 2 = 4 cm.'),
                correct: true
              },
              {
                text: q('2 cm.', '2 cm.'),
                feedback: q('Gấp hai lần chia thành 4 phần bằng nhau, chưa phải 8 phần. Con tính 16 : 4 nhé.', 'Folding twice makes 4 equal parts, not 8. Work out 16 ÷ 4.'),
                correct: false
              }
            ],
            explain: q('Gấp đôi 2 lần liên tiếp chia dải dây 16 cm thành 4 đoạn bằng nhau, mỗi đoạn 4 cm.', 'Folding in half twice splits 16 cm into 4 equal parts of 4 cm each.')
          },
          {
            id: 'm3mp-p5',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Đo độ dài: trên thước kẻ, điểm A ở vạch 2 cm và điểm B ở vạch 10 cm. Trung điểm M của đoạn AB nằm ở vạch mấy xăng-ti-mét?', 'Connecting to Measuring: on a ruler, A is at 2 cm and B is at 10 cm. At which centimetre mark is midpoint M?'),
            figure: {
              svg: figConnectMeasure(),
              alt: q('Thước kẻ có điểm A ở vạch 2 cm và điểm B ở vạch 10 cm, hỏi vị trí trung điểm M.', 'A ruler showing A at 2 cm and B at 10 cm, asking for midpoint M.')
            },
            options: [
              {
                text: q('Vạch 5 cm.', 'At the 5 cm mark.'),
                feedback: q('Con lấy 10 : 2 = 5 nhưng quên rằng điểm A bắt đầu ở vạch 2 cm chứ không phải vạch 0.', 'You did 10 ÷ 2 = 5, forgetting that A starts at 2 cm, not 0.'),
                correct: false
              },
              {
                text: q('Vạch 6 cm.', 'At the 6 cm mark.'),
                feedback: q('Đúng! Đoạn AB dài 10 − 2 = 8 cm, một nửa là 4 cm; đi thêm 4 cm từ vạch 2 cm tới đúng vạch 6 cm.', 'Right! AB is 10 − 2 = 8 cm, half is 4 cm; moving 4 cm past the 2 cm mark lands on 6 cm.'),
                correct: true
              },
              {
                text: q('Vạch 4 cm.', 'At the 4 cm mark.'),
                feedback: q('4 cm mới là độ dài đoạn AM; trên thước phải tính từ vạch 2 cm tiến thêm 4 cm nữa.', '4 cm is only the length of AM; on the ruler count 4 cm forward from the 2 cm mark.'),
                correct: false
              }
            ],
            explain: q('Đoạn AB dài 10 − 2 = 8 cm nên AM dài 4 cm; từ vạch 2 cm tiến thêm 4 cm đến đúng vạch 6 cm.', 'AB is 10 − 2 = 8 cm, so AM is 4 cm; going 4 cm past the 2 cm mark reaches the 6 cm mark.')
          }
        ]
      },
      apply: {
        intro: q('Con hãy dùng kiến thức trung điểm để giải quyết các tình huống quen thuộc ở nhà và ở trường nhé.', 'Use midpoints to solve everyday tasks at home and at school.'),
        questions: [
          {
            id: 'm3mp-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Hà có băng giấy màu dài 20 cm và muốn chia thành 2 băng giấy bằng nhau (mỗi băng 10 cm) mà không có thước đo. Hà nên làm cách nào an toàn và chính xác?', 'Ha has a 20 cm paper strip and wants two equal 10 cm strips without a ruler. What is the safest accurate way?'),
            options: [
              {
                text: q('Gấp đôi cho hai đầu trùng khít rồi nhờ người lớn cắt theo nếp.', 'Fold ends together and ask an adult to cut along the crease.'),
                feedback: q('Đúng! Gấp đôi tìm đúng trung điểm 10 cm, và nhờ người lớn hỗ trợ khi dùng kéo rất an toàn.', 'Right! Folding finds the exact 10 cm midpoint, and asking a grown-up to help with scissors is safe.'),
                correct: true
              },
              {
                text: q('Nhắm chừng bằng mắt rồi tự dùng dao rọc giấy cắt nhanh một đường.', 'Guess by eye and quickly slice it alone with a box cutter.'),
                feedback: q('Nhắm bằng mắt dễ lệch, và học sinh lớp 3 không nên tự dùng dao rọc giấy sắc nhọn.', 'Guessing by eye is inaccurate, and sharp craft knives are unsafe for children.'),
                correct: false
              },
              {
                text: q('Gấp làm bốn phần bằng nhau rồi cắt bỏ hai phần ở hai đầu.', 'Fold into four equal parts and cut off both outer quarters.'),
                feedback: q('Gấp làm tư rồi cắt sẽ tạo ra đoạn 5 cm chứ không phải 2 băng 10 cm.', 'Folding into quarters makes 5 cm pieces, not two 10 cm strips.'),
                correct: false
              }
            ],
            explain: q('Gấp đôi hai đầu trùng khít nhau sẽ tạo nếp gấp đúng tại trung điểm, sau đó nhờ người lớn hỗ trợ cắt theo nếp gấp.', 'Folding both ends together creates a crease right at the midpoint, and a grown-up can help cut safely.')
          },
          {
            id: 'm3mp-a2',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Góc vuông và hình phẳng: bảng tin lớp hình chữ nhật có cạnh trên AB dài 12 dm. Cô giáo ghim tiêu đề ở trung điểm M của cạnh AB. Điểm M cách mỗi góc vuông A và B bao nhiêu đề-xi-mét?', 'Connecting to Angles and Shapes: a rectangular class board has top edge AB = 12 dm. The title sits at midpoint M of AB. How far is M from each right-angle corner A and B?'),
            figure: {
              svg: figConnectShapes(),
              alt: q('Bảng tin hình chữ nhật ABCD có cạnh trên AB dài 12 dm và trung điểm M chia đôi cạnh AB.', 'Rectangular board ABCD with top edge AB = 12 dm and midpoint M dividing AB in half.')
            },
            options: [
              {
                text: q('4 dm.', '4 dm.'),
                feedback: q('Nếu AM = 4 dm thì 4 + 4 = 8 dm, chưa đủ 12 dm.', 'If AM = 4 dm, then 4 + 4 = 8 dm, not 12 dm.'),
                correct: false
              },
              {
                text: q('6 dm.', '6 dm.'),
                feedback: q('Đúng! Trung điểm M chia cạnh AB thành hai đoạn bằng nhau: 12 : 2 = 6 dm.', 'Right! Midpoint M splits AB into two equal halves: 12 ÷ 2 = 6 dm.'),
                correct: true
              },
              {
                text: q('12 dm.', '12 dm.'),
                feedback: q('12 dm là độ dài cả cạnh AB từ góc A tới góc B.', '12 dm is the entire top edge from corner A to corner B.'),
                correct: false
              }
            ],
            explain: q('Vì M là trung điểm cạnh AB dài 12 dm nên M cách đều hai góc vuông A và B một khoảng 12 : 2 = 6 dm.', 'Since M is the midpoint of 12 dm edge AB, it is 12 ÷ 2 = 6 dm from each corner.')
          },
          {
            id: 'm3mp-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Một thanh bập bênh ở sân chơi dài 4 m. Để hai bạn cân nặng bằng nhau chơi bập bênh thăng bằng, trục đỡ phải đặt ở vị trí nào và con kiểm tra bằng cách nào?', 'A playground seesaw plank is 4 m long. Where should the pivot stand sit so two friends of equal weight balance, and how can you check?'),
            points: [
              { vi: 'Nêu trục đỡ đặt ở trung điểm của thanh dài 4 m.', en: 'State the pivot belongs at the midpoint of the 4 m plank.' },
              { vi: 'Tính đúng khoảng cách đến mỗi đầu là 4 : 2 = 2 m.', en: 'Compute 4 ÷ 2 = 2 m from each end.' },
              { vi: 'Nêu cách kiểm tra bằng thước dây đo hai bên đều bằng 2 m và nằm thẳng hàng trên thanh.', en: 'Explain checking with a measuring tape that both sides equal 2 m along the plank.' }
            ],
            model: q(
              'Trục đỡ phải đặt đúng ở trung điểm của thanh bập bênh, tức là cách mỗi đầu 4 : 2 = 2 m. Con có thể dùng thước dây đo từ trục ra hai đầu thanh: nếu cả hai bên đều đúng 2 m và thẳng hàng trên thanh thì trục đã nằm đúng trung điểm.',
              'The pivot should sit at the midpoint of the plank, 4 ÷ 2 = 2 m from each end. You can use a tape measure from the pivot to both ends: if both sides measure 2 m along the straight plank, it is at the midpoint.'
            ),
            explain: q('Đặt trục ở trung điểm (2 m mỗi bên) giúp thanh bập bênh cân bằng cho hai bạn có cân nặng bằng nhau.', 'Placing the pivot at the midpoint (2 m each side) balances the seesaw for equal weights.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'm3mp-r1', front: q('Khi nào ba điểm A, M, B gọi là thẳng hàng?', 'When are points A, M, B collinear?'), back: q('Khi cả ba điểm cùng nằm trên một đường thẳng.', 'When all three points lie on the same straight line.') },
          { id: 'm3mp-r2', front: q('Trung điểm của đoạn thẳng AB cần đủ mấy điều kiện?', 'How many conditions define the midpoint of AB?'), back: q('2 điều kiện: M nằm giữa A, B (thẳng hàng) và AM = MB.', '2 conditions: M lies straight between A and B, and AM = MB.') },
          { id: 'm3mp-r3', front: q('Một đoạn thẳng có bao nhiêu trung điểm?', 'How many midpoints does a segment have?'), back: q('Chỉ có duy nhất 1 trung điểm.', 'Exactly 1 midpoint.') },
          { id: 'm3mp-r4', front: q('Đoạn CD dài 18 cm, M là trung điểm. Đoạn CM dài mấy cm?', 'Segment CD is 18 cm with midpoint M. How long is CM?'), back: q('CM = 18 : 2 = 9 cm.', 'CM = 18 ÷ 2 = 9 cm.') },
          { id: 'm3mp-r5', front: q('Không có thước, làm sao tìm trung điểm một băng giấy?', 'How do you find a paper strip midpoint without a ruler?'), back: q('Gấp đôi băng giấy cho hai đầu chạm khít nhau; nếp gấp là trung điểm.', 'Fold the strip so both ends meet cleanly; the crease is the midpoint.') },
          { id: 'm3mp-r6', front: q('A ở vạch 2 cm, B ở vạch 10 cm. Trung điểm M ở vạch nào?', 'A is at 2 cm, B is at 10 cm. Which mark is midpoint M?'), back: q('Đoạn dài 8 cm, một nửa là 4 cm, nên M ở vạch 2 + 4 = 6 cm.', 'Length is 8 cm, half is 4 cm, so M is at 2 + 4 = 6 cm.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
