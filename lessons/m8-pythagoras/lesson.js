/* [GPT] Đợt 7. Hình và câu hỏi tự soạn. */
(function (root) {
  'use strict';
  /* Added 12/12/2026 (nguồn mở đợt 3 nhóm N; words and pictures our own): two question figures, both drawn to scale */
  var card = root.KL.svg.card;
  function W(svg) { return '<g stroke="#f8fafc" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + svg + '</g>'; }
  function N(x, y, txt, opts) {
    opts = opts || {};
    var fs = opts.size || 20;
    var anchor = opts.anchor || 'middle';
    var fill = opts.fill || '#1e293b';
    var w = opts.weight ? ' font-weight="' + opts.weight + '"' : '';
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '"' + w + ' fill="' + fill + '">' + txt + '</text>';
  }
  function BI(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 21;
    var enFs = Math.max(18, opts.enSize || 18);
    var gap = Math.ceil(fs * 1.2);
    var anchor = opts.anchor || 'middle';
    var fill = opts.fill || '#1e293b';
    var w = opts.weight ? ' font-weight="' + opts.weight + '"' : '';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '"' + w + ' fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '"' + w + ' fill="' + fill + '">' + en + '</text>' +
      '</g>';
  }

  /** Tam giác vuông có hai cạnh góc vuông p (thẳng đứng), q (nằm ngang), góc vuông ở (x, y), u px mỗi đơn vị */
  function legs(p, q, u, x, y) {
    return '<path class="tri" d="M' + x + ',' + r2(y - p * u) + ' V' + y + ' H' + r2(x + q * u) + ' Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>';
  }
  function r2(v) { return +v.toFixed(2); }
  /** Ba hình vuông dựng trên ba cạnh của tam giác đó; labels: chữ trong hình trên cạnh p, cạnh q, cạnh huyền */
  function squares(p, q, u, x, y, labels) {
    var a = r2(p * u), b = r2(q * u), top = r2(y - a), right = r2(x + b);
    return '<rect class="sq-p" x="' + r2(x - a) + '" y="' + top + '" width="' + a + '" height="' + a + '" fill="#dbeafe" stroke="#0369a1" stroke-width="2"/>' +
      '<rect class="sq-q" x="' + x + '" y="' + y + '" width="' + b + '" height="' + b + '" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
      '<polygon class="sq-c" points="' + [[x, top], [right, y], [r2(right + a), r2(y - b)], [r2(x + a), r2(top - b)]].join(' ') + '" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>' +
      legs(p, q, u, x, y) +
      N(r2(x - a / 2), r2(y - a / 2 + 8), labels[0], { size: 22, weight: 700 }) + N(r2(x + b / 2), r2(y + b / 2 + 8), labels[1], { size: 22, weight: 700 }) +
      N(r2(x + (a + b) / 2), r2(y - (a + b) / 2 + 8), labels[2], { size: 22, weight: 700, fill: '#9a3412' });
  }
  var corner = function (x, y) { return '<path class="right" d="M' + x + ',' + (y - 16) + ' h16 v16" fill="none" stroke="#0369a1" stroke-width="2.5"/>'; };
  /* chuỗi 1: tam giác 3-4-5 (28 px mỗi đơn vị) và ba hình vuông của nó (22 px mỗi đơn vị) */
  var picSides = card(legs(3, 4, 28, 144, 152) + corner(144, 152) +
    N(126, 117, '3', { size: 22, weight: 700 }) + N(200, 180, '4', { size: 22, weight: 700 }) + N(214, 104, '5', { size: 22, weight: 700, fill: '#b45309' }), 200);
  var picSquares = card(squares(3, 4, 22, 156, 164, ['9', '16', '25']) + corner(156, 164), 262);

  /* Hook: a steep ladder, 60 px per metre: foot 0.7 m from the wall, top 2.4 m up (the lengths are asked later, so none is written here) */
  var picHook = card(
    '<rect x="110" y="40" width="48" height="219" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>' +
    '<line x1="60" y1="259" x2="340" y2="259" stroke="#64748b" stroke-width="3"/>' +
    '<path d="M158 115 V259 H200 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M158 245 h14 v14" fill="none" stroke="#0369a1" stroke-width="2.5"/>' +
    '<line class="ladder" x1="200" y1="259" x2="158" y2="115" stroke="#b45309" stroke-width="6" stroke-linecap="round"/>' +
    [0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map(function (t) {      // bậc thang vuông góc với thân thang
      var X = 200 - 42 * t, Y = 259 - 144 * t;
      return '<line x1="' + X.toFixed(1) + '" y1="' + Y.toFixed(1) + '" x2="' + (X + 11.52).toFixed(1) + '" y2="' + (Y - 3.36).toFixed(1) + '" stroke="#92400e" stroke-width="3"/>';
    }).join('') +
    '<line x1="211.5" y1="255.6" x2="169.5" y2="111.6" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>' +
    BI(62, 150, 'Tường', 'Wall', { size: 21, weight: 700, fill: '#475569' }) +
    BI(236, 190, 'Thang', 'Ladder', { size: 21, weight: 700, fill: '#92400e', anchor: 'start' }) +
    BI(280, 286, 'Mặt đất', 'Ground', { size: 21, weight: 700, fill: '#475569' }),
    324
  );

  /* check-hypotenuse: rotated right triangle MNP right-angled at N.
   * N=(180,58), M=(116,154) [vec NM=(-64,96)], P=(276,122) [vec NP=(96,64)]. Dot product = -6144+6144 = 0! */
  var picCheckMNP = card(
    '<polygon class="tri-mnp" points="116,154 180,58 276,122" fill="#e0f2fe" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>' +
    '<polyline points="171.13,71.31 184.44,80.18 193.31,66.87" fill="none" stroke="#0369a1" stroke-width="2.5"/>' +
    W(N(180, 44, 'N', { size: 22, weight: 800, fill: '#0369a1' }) +
      N(96, 166, 'M', { size: 22, weight: 800, fill: '#1e293b' }) +
      N(298, 130, 'P', { size: 22, weight: 800, fill: '#1e293b' })),
    200
  );

  /* Why block 2 item 0: real 3-4-5 right triangle drawn to scale (24 px/unit: 72 x 96) + equation */
  var picConverseYes = card(
    '<polygon class="tri-345" points="48,162 48,90 144,162" fill="#dcfce7" stroke="#15803d" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M48 148 h14 v14" fill="none" stroke="#15803d" stroke-width="2.5"/>' +
    W(N(32, 132, '3', { size: 20, weight: 700, fill: '#14532d' }) +
      N(96, 186, '4', { size: 20, weight: 700, fill: '#14532d' }) +
      N(108, 118, '5', { size: 20, weight: 700, fill: '#14532d' })) +
    N(286, 98, '3² + 4² = 5²', { size: 22, weight: 700, fill: '#14532d' }) +
    N(286, 146, '9 + 16 = 25', { size: 22, weight: 700, fill: '#15803d' }),
    210
  );

  /* Why block 2 item 1: real 4-5-6 non-right triangle drawn to scale (22 px/unit: base 6=132, 4=88, 5=110)
   * A=(34,164), B=(166,164), C=(34+2.25*22, 164-3.3072*22)=(83.5, 91.24). Angle C ≈ 82.8° ≠ 90°. */
  var picConverseNo = card(
    '<polygon class="tri-456" points="34,164 166,164 83.5,91.24" fill="#fee2e2" stroke="#b91c1c" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M74,104 A16,16 0 0,0 96,102" fill="none" stroke="#b91c1c" stroke-width="2"/>' +
    W(N(44, 124, '4', { size: 20, weight: 700, fill: '#7f1d1d' }) +
      N(138, 120, '5', { size: 20, weight: 700, fill: '#7f1d1d' }) +
      N(100, 188, '6', { size: 20, weight: 700, fill: '#7f1d1d' })) +
    N(286, 98, '4² + 5² ≠ 6²', { size: 22, weight: 700, fill: '#991b1b' }) +
    N(286, 146, '16 + 25 ≠ 36', { size: 22, weight: 700, fill: '#b91c1c' }),
    210
  );

  /* Summary map: three cards, small picture on the left, words on the right */
  function mapCard(y, pic, vi, en) {
    return '<path d="M20 ' + (y + 36) + ' H36" stroke="#64748b" stroke-width="2"/>' +
      '<rect x="36" y="' + y + '" width="340" height="72" rx="10" fill="#fff" stroke="#cbd5e1"/>' + '<g transform="translate(60,' + y + ')">' + pic + '</g>' + BI(172, y + 31, vi, en, { size: 21, weight: 700, anchor: 'start' });
  }
  var picSummary = card(
    '<path d="M84 41 H20 V282" fill="none" stroke="#64748b" stroke-width="2"/>' +
    '<rect x="84" y="8" width="232" height="66" rx="12" fill="#ddd6fe"/>' +
    BI(200, 36, 'Định lí Pythagore', 'Pythagoras’ theorem', { size: 21, weight: 700 }) +
    mapCard(86, '<path d="M8 15 V57 H64 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/><path d="M8 47 h10 v10" fill="none" stroke="#0369a1" stroke-width="2"/><path d="M8 15 L64 57" stroke="#c2410c" stroke-width="4" stroke-linecap="round"/>', 'Cạnh huyền', 'Hypotenuse') +
    mapCard(166, '<rect x="18" y="26" width="18" height="18" fill="#dbeafe" stroke="#0369a1"/><rect x="36" y="44" width="24" height="24" fill="#dcfce7" stroke="#15803d"/><path d="M36 26 l24 18 l18 -24 l-24 -18 Z" fill="#ffedd5" stroke="#c2410c"/>', 'Diện tích', 'Areas') +
    mapCard(246, '<polygon points="8,57 8,15 64,57" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/><path d="M8 47 h10 v10" fill="none" stroke="#15803d" stroke-width="2"/><path d="M80 34 l7 8 l14 -18" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', 'Định lí đảo', 'Converse'),
    330
  );

  /* converse: squares of areas 20, 25 and "?" (45) on a triangle, 14 px per cm; no rule and no right-angle mark on the picture */
  var picConverseConnect = card(squares(Math.sqrt(20), 5, 14, 158, 146, ['20', '25', '?']), 232);

  /* practice what-if: board 40 cm by 9 cm at 6 px per cm (240 x 54 px); the diagonal is "? cm", written outside the board with a pointer */
  var picScreen20 = card('<rect class="screen" data-w="40" data-h="9" x="80" y="70" width="240" height="54" fill="#e0f2fe" stroke="#1d4ed8" stroke-width="3"/>' +
    '<path d="M80,112 h12 v12" fill="none" stroke="#1d4ed8" stroke-width="2"/>' +
    '<line class="diag" x1="80" y1="124" x2="320" y2="70" stroke="#c2410c" stroke-width="3" stroke-dasharray="8 6"/>' +
    '<path d="M218,152 L203,101" fill="none" stroke="#c2410c" stroke-width="2"/>' +
    N(200, 56, '40 cm', { size: 21, weight: 800, fill: '#1d4ed8' }) + N(68, 104, '9 cm', { size: 21, weight: 800, fill: '#1d4ed8', anchor: 'end' }) +
    N(222, 172, '? cm', { size: 21, weight: 800, fill: '#c2410c' }), 194);

  /* apply: a 50-120-130 cm frame at 1.6 px per cm, the 130 cm strip lying flat so the corner opposite it is not drawn square to the page;
   * C is placed by the sides alone: foot at 50²/130 cm from A, height 50 · 120 / 130 cm */
  var picFrame = (function () {
    var k = 1.6, A = [96, 172], B = [96 + 130 * k, 172], C = [+(96 + 2500 / 130 * k).toFixed(2), +(172 - 6000 / 130 * k).toFixed(2)];
    function seg(cls, P, Q) { return '<line class="' + cls + '" x1="' + P[0] + '" y1="' + P[1] + '" x2="' + Q[0] + '" y2="' + Q[1] + '" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>'; }
    return card(seg('s130', A, B) + seg('s50', A, C) + seg('s120', C, B) +
      W(N(200, 200, '130 cm', { size: 20, weight: 800, fill: '#92400e' }) + N(100, 128, '50 cm', { size: 20, weight: 800, fill: '#92400e', anchor: 'end' }) +
        N(226, 118, '120 cm', { size: 20, weight: 800, fill: '#92400e', anchor: 'start' }) + N(C[0], C[1] - 14, '?', { size: 24, weight: 800, fill: '#c2410c' })), 220);
  })();

  root.KL.registerLesson({
    "id": "m8-pythagoras",
    "version": 7,
    "minutes": 25,
    "summary": {
      "vi": "Chiếc thang, bức tường và mặt đất tạo thành một tam giác. Từ hai cạnh đã biết, con có thể tìm cạnh thứ ba.",
      "en": "A ladder, a wall and the ground form a triangle. Find the third side."
    },
    "terms": [
      { "vi": "cạnh huyền", "en": "hypotenuse" },
      { "vi": "cạnh góc vuông", "en": "leg" },
      { "vi": "định lí đảo", "en": "converse" }
    ],
    "videos": [
      {
        "kind": "video", "lang": "vi", "source": "Học trực tuyến OLM", "verified": "2026-12-16",
        "title": { "vi": "Vận dụng định lí Pythagore đo độ dài và khoảng cách", "en": "Apply the Pythagorean theorem to real-life distances" },
        "url": "https://www.youtube.com/watch?v=SA6AEkZpPb8"
      },
      {
        "kind": "video", "lang": "vi", "source": "Học trực tuyến OLM", "verified": "2026-12-16",
        "title": { "vi": "Định lí Pythagore thuận và đảo trong tam giác vuông", "en": "Pythagorean theorem and its converse in right triangles" },
        "url": "https://www.youtube.com/watch?v=_Z5XDBxQPA4"
      },
      {
        "kind": "video", "lang": "vi", "source": "Học trực tuyến OLM", "verified": "2026-12-16",
        "title": { "vi": "Thực hành tính chiều cao và khoảng cách bằng Pythagore", "en": "Practice finding real-world heights with Pythagoras" },
        "url": "https://www.youtube.com/watch?v=f5O_OTCRMA8"
      },
      {
        "kind": "search", "lang": "en", "source": "YouTube",
        "title": { "vi": "Định lí Pythagore và ứng dụng", "en": "Pythagoras’ theorem" },
        "url": "https://www.youtube.com/results?search_query=Pythagoras%E2%80%99%20theorem"
      }
    ],
    "steps": {
      "hook": {
        "scenario": {
          "vi": "Một người lớn dựng thang tựa tường, nền phẳng và chắc. Tường và mặt đất tạo góc vuông.",
          "en": "An adult leans a ladder against a wall on flat, firm ground. The wall is at right angles to the ground."
        },
        "prompt": {
          "vi": "Trong tam giác vuông, cạnh nào là cạnh huyền?",
          "en": "Which side is the hypotenuse?"
        },
        "figure": {
          "alt": {
            "vi": "Chiếc thang dựng dốc tựa vào tường, tường vuông góc với mặt đất.",
            "en": "A steep ladder against a wall that is at right angles to the ground."
          },
          "svg": picHook
        },
        "options": [
          { "text": { "vi": "Cạnh đối diện góc vuông", "en": "The side opposite the right angle" } },
          { "text": { "vi": "Cạnh thẳng đứng trên hình", "en": "The vertical side of the diagram" } },
          { "text": { "vi": "Một trong hai cạnh góc vuông", "en": "Either side forming the right angle" } }
        ],
        "answer": 0,
        "reveal": {
          "vi": "Cạnh huyền nằm đối diện góc 90°.",
          "en": "The hypotenuse is opposite the 90° angle."
        }
      },
      "explore": {
        "intro": {
          "vi": "Con đổi độ dài hai cạnh góc vuông. Rồi thử xem ba cạnh cho sẵn có tạo góc vuông không.",
          "en": "Change the two legs. Then test whether three given lengths make a right angle."
        },
        "widget": "m8-pythagoras/triangle-lab",
        "tasks": [
          { "id": "change", "text": { "vi": "Tăng một cạnh góc vuông.", "en": "Increase one leg." }, "auto": true },
          { "id": "converse", "text": { "vi": "Thử bộ cạnh 4, 5, 6.", "en": "Test lengths 4, 5 and 6." }, "auto": true }
        ]
      },
      "why": {
        "blocks": [
          {
            "type": "chain",
            "items": [
              {
                "text": { "vi": "Cạnh đối diện góc vuông là cạnh huyền.", "en": "The side opposite the right angle is the hypotenuse." },
                "alt": { "vi": "Tam giác vuông có ba cạnh 3, 4, 5; cạnh 5 đối diện góc vuông.", "en": "A right triangle with sides 3, 4 and 5; the side 5 is opposite the right angle." },
                "svg": picSides
              },
              {
                "text": { "vi": "Hai ô vuông dựng trên hai cạnh góc vuông có tổng diện tích bằng ô vuông trên cạnh huyền.", "en": "The squares on the two legs together have the same area as the square on the hypotenuse." },
                "alt": { "vi": "Ba ô vuông dựng trên ba cạnh tam giác vuông, diện tích ghi 9, 16 và 25.", "en": "Squares on the three sides of a right triangle, with areas 9, 16 and 25." },
                "svg": picSquares
              }
            ]
          },
          {
            "type": "chain",
            "items": [
              {
                "text": { "vi": "Nếu ba cạnh thoả hệ thức thì tam giác vuông.", "en": "If the sides satisfy this equation, the triangle is right-angled." },
                "alt": { "vi": "Tam giác vuông ba cạnh 3, 4, 5 thoả 3² + 4² = 5².", "en": "Right triangle with sides 3, 4, 5 satisfying 3² + 4² = 5²." },
                "svg": picConverseYes
              },
              {
                "text": { "vi": "Ba cạnh này tạo tam giác, nhưng không tạo góc vuông.", "en": "These sides form a triangle, but they do not form a right angle." },
                "alt": { "vi": "Tam giác ba cạnh 4, 5, 6 không có góc vuông vì 4² + 5² khác 6².", "en": "Triangle with sides 4, 5, 6 has no right angle because 4² + 5² ≠ 6²." },
                "svg": picConverseNo
              }
            ]
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "**Cộng hai cạnh góc vuông là ra cạnh huyền.** Sai. Phải cộng hai bình phương rồi mới lấy căn bậc hai.",
              "en": "**Adding the two legs gives the hypotenuse.** Wrong. Add the squares of the legs, then take the square root."
            }
          },
          {
            "type": "callout",
            "kind": "myth",
            "text": {
              "vi": "**Lấy cạnh nào làm cạnh huyền cũng được.** Sai. Muốn kiểm tra tam giác có vuông không, con lấy cạnh dài nhất.",
              "en": "**Any side can be the hypotenuse.** Wrong. To test for a right angle, use the longest side."
            }
          },
          {
            "type": "check",
            "question": {
              "id": "check-hypotenuse",
              "type": "mcq",
              "kind": "explain",
              "figure": {
                "svg": picCheckMNP,
                "alt": {
                  "vi": "Tam giác MNP xoay nghiêng có kí hiệu góc vuông tại đỉnh N.",
                  "en": "Rotated triangle MNP with a right-angle mark at vertex N."
                }
              },
              "prompt": {
                "vi": "Tam giác MNP vuông tại đỉnh N như hình vẽ. Cạnh nào là cạnh huyền của tam giác MNP?",
                "en": "Triangle MNP has a right angle at vertex N as shown. Which side is the hypotenuse?"
              },
              "explain": {
                "vi": "Góc vuông nằm tại đỉnh N nên cạnh đối diện góc N là cạnh MP — đó là cạnh huyền.",
                "en": "The right angle is at vertex N, so the side opposite N is MP — that is the hypotenuse."
              },
              "options": [
                {
                  "text": { "vi": "Cạnh MP", "en": "Side MP" },
                  "feedback": { "vi": "Chính xác! Cạnh MP nằm đối diện góc vuông tại N nên là cạnh huyền.", "en": "Correct! Side MP lies opposite the right angle at N, so it is the hypotenuse." },
                  "correct": true
                },
                {
                  "text": { "vi": "Cạnh MN", "en": "Side MN" },
                  "feedback": { "vi": "Cạnh MN kề với góc vuông tại N nên là một cạnh góc vuông.", "en": "Side MN meets the right angle at N, so it is a leg." }
                },
                {
                  "text": { "vi": "Cạnh NP", "en": "Side NP" },
                  "feedback": { "vi": "Cạnh NP kề với góc vuông tại N nên là một cạnh góc vuông.", "en": "Side NP meets the right angle at N, so it is a leg." }
                }
              ]
            }
          }
        ]
      },
      "summary": {
        "figure": {
          "alt": {
            "vi": "Sơ đồ: cạnh huyền, diện tích ba hình vuông, định lí đảo.",
            "en": "Map: the hypotenuse, the three square areas, the converse."
          },
          "svg": picSummary
        },
        "keyPoints": [
          {
            "text": { "vi": "Cạnh đối diện góc vuông là cạnh huyền.", "en": "The side opposite the right angle is the hypotenuse." },
            "alt": { "vi": "Tam giác vuông có ba cạnh 3, 4, 5; cạnh 5 đối diện góc vuông.", "en": "A right triangle with sides 3, 4 and 5; the side 5 is opposite the right angle." },
            "svg": picSides
          },
          {
            "text": { "vi": "Hai ô vuông nhỏ có tổng diện tích bằng ô vuông lớn.", "en": "The two smaller squares have the same total area as the large square." },
            "alt": { "vi": "Ba ô vuông dựng trên ba cạnh tam giác vuông, diện tích ghi 9, 16 và 25.", "en": "Squares on the three sides of a right triangle, with areas 9, 16 and 25." },
            "svg": picSquares
          },
          {
            "text": { "vi": "Nếu ba cạnh thoả hệ thức thì tam giác vuông.", "en": "If the sides satisfy this equation, the triangle is right-angled." },
            "alt": { "vi": "Tam giác vuông ba cạnh 3, 4, 5 thoả 3² + 4² = 5².", "en": "Right triangle with sides 3, 4, 5 satisfying 3² + 4² = 5²." },
            "svg": picConverseYes
          }
        ],
        "links": [
          {
            "lesson": "m3-perimeter-area",
            "note": {
              "vi": "Định lí Pythagore nối trực tiếp với diện tích hình vuông: hai ô vuông trên hai cạnh góc vuông ghép vừa bằng ô vuông trên cạnh huyền.",
              "en": "Pythagoras’ theorem links straight back to square area: the two squares on the legs match the square on the hypotenuse."
            }
          },
          {
            "lesson": "m7-angles",
            "note": {
              "vi": "Nhờ khái niệm góc vuông 90° đã học ở lớp 7, con nhận ra cạnh huyền là cạnh đối diện góc vuông.",
              "en": "Using the 90° right angle from grade 7, you spot the hypotenuse as the side opposite the right angle."
            }
          }
        ]
      },
      "practice": {
        "questions": [
          {
            "id": "hypotenuse",
            "type": "mcq",
            "kind": "explain",
            "prompt": {
              "vi": "Tam giác ABC vuông tại đỉnh B. Hệ thức Pythagore nào dưới đây viết đúng cho tam giác ABC?",
              "en": "Triangle ABC is right-angled at vertex B. Which Pythagorean equation is written correctly for triangle ABC?"
            },
            "explain": {
              "vi": "Vuông tại B nên cạnh đối diện góc B là cạnh huyền AC, do đó AC² = AB² + BC².",
              "en": "Right-angled at B means AC is the hypotenuse opposite B, so AC² = AB² + BC²."
            },
            "options": [
              {
                "text": { "vi": "AC² = AB² + BC²", "en": "AC² = AB² + BC²" },
                "feedback": { "vi": "Chuẩn rồi! AC đối diện góc vuông B nên bình phương của AC đứng một mình ở vế trái.", "en": "Spot on! AC is opposite right angle B, so AC² stands alone on one side." },
                "correct": true
              },
              {
                "text": { "vi": "AB² = AC² + BC²", "en": "AB² = AC² + BC²" },
                "feedback": { "vi": "AB là cạnh góc vuông kề đỉnh B, không thể là cạnh dài nhất AC.", "en": "AB is a leg meeting vertex B, not the longest side AC." }
              },
              {
                "text": { "vi": "BC² = AB² + AC²", "en": "BC² = AB² + AC²" },
                "feedback": { "vi": "BC cũng là cạnh góc vuông kề đỉnh B; cạnh huyền phải là AC.", "en": "BC is also a leg meeting vertex B; the hypotenuse must be AC." }
              }
            ]
          },
          {
            "id": "sum",
            "type": "mcq",
            "kind": "find-error",
            "prompt": {
              "vi": "Tam giác vuông có hai cạnh góc vuông 8 cm và 15 cm. An tính cạnh huyền bằng 23 cm. Lí do nào cho thấy An chắc chắn sai?",
              "en": "A right triangle has legs 8 cm and 15 cm. An says the hypotenuse is 23 cm. Which fact shows this must be wrong?"
            },
            "explain": {
              "vi": "23 cm là độ dài đường đi vòng theo hai cạnh góc vuông. Tính đúng: 8² + 15² = 64 + 225 = 289 = 17², nên cạnh huyền dài 17 cm.",
              "en": "23 cm is the way round along the two legs. The correct work: 8² + 15² = 64 + 225 = 289 = 17², so the hypotenuse is 17 cm."
            },
            "options": [
              {
                "text": { "vi": "Cạnh huyền phải ngắn hơn 8 + 15 cm", "en": "It must be shorter than 8 + 15 cm" },
                "feedback": { "vi": "Đúng. Đi thẳng giữa hai đỉnh luôn ngắn hơn đi vòng qua đỉnh góc vuông, mà đường vòng dài 8 + 15 = 23 cm.", "en": "Right. Going straight between two corners is shorter than going round by the right angle, and the way round is 8 + 15 = 23 cm." },
                "correct": true
              },
              {
                "text": { "vi": "Cạnh huyền phải ngắn hơn cạnh 15 cm", "en": "It must be shorter than the 15 cm leg" },
                "feedback": { "vi": "Cạnh huyền là cạnh dài nhất của tam giác vuông, nên phải dài hơn 15 cm.", "en": "The hypotenuse is the longest side of a right triangle, so it must be longer than 15 cm." }
              },
              {
                "text": { "vi": "Cạnh huyền phải bằng đúng 15 − 8 cm", "en": "It must equal exactly 15 − 8 cm" },
                "feedback": { "vi": "15 − 8 = 7 cm, ngắn hơn cả cạnh 8 cm. Cạnh huyền không thể ngắn như vậy.", "en": "15 − 8 = 7 cm, shorter even than the 8 cm leg. The hypotenuse cannot be that short." }
              }
            ]
          },
          {
            "id": "double",
            "type": "mcq",
            "kind": "what-if",
            "prompt": {
              "vi": "Nếu hai cạnh góc vuông cùng gấp đôi thì cạnh huyền thế nào?",
              "en": "What happens to the hypotenuse if both legs double?"
            },
            "explain": {
              "vi": "Tổng bình phương gấp bốn, nên căn bậc hai gấp đôi.",
              "en": "The sum of squares quadruples, so its square root doubles."
            },
            "options": [
              {
                "text": { "vi": "Cạnh huyền cũng gấp đôi", "en": "The hypotenuse also doubles" },
                "feedback": { "vi": "Tổng bình phương gấp bốn, nên căn bậc hai gấp đôi.", "en": "The sum of squares quadruples, so its square root doubles." },
                "correct": true
              },
              {
                "text": { "vi": "Cạnh huyền gấp bốn lần", "en": "The hypotenuse quadruples" },
                "feedback": { "vi": "Bình phương cạnh huyền mới gấp bốn.", "en": "It is the squared hypotenuse that quadruples." }
              },
              {
                "text": { "vi": "Cạnh huyền giữ nguyên", "en": "The hypotenuse stays the same" },
                "feedback": { "vi": "Cả hai cạnh góc vuông đều tăng nên cạnh huyền cũng tăng.", "en": "Both legs grow, so the hypotenuse grows as well." }
              }
            ]
          },
          {
            "id": "converse",
            "type": "mcq",
            "kind": "connect",
            "prompt": {
              "vi": "Ba hình vuông dựng trên ba cạnh một tam giác. Hai hình nhỏ có diện tích 20 cm² và 25 cm². Hình lớn phải có diện tích bao nhiêu để tam giác vuông?",
              "en": "Squares are drawn on the three sides of a triangle. The two smaller ones have areas 20 cm² and 25 cm². What must the largest area be for a right triangle?"
            },
            "figure": {
              "svg": picConverseConnect,
              "alt": { "vi": "Ba hình vuông trên ba cạnh tam giác, hai hình nhỏ ghi 20 và 25, hình lớn ghi dấu hỏi.", "en": "Squares on the three sides of a triangle: the smaller two say 20 and 25, the largest has a question mark." }
            },
            "explain": {
              "vi": "20 + 25 = 45. Theo định lí Pythagore đảo, khi đó tam giác vuông, góc vuông đối diện cạnh của hình vuông lớn.",
              "en": "20 + 25 = 45. By the converse of Pythagoras, the triangle is then right-angled, with the right angle opposite the side of the largest square."
            },
            "options": [
              {
                "text": { "vi": "45 cm²", "en": "45 cm²" },
                "feedback": { "vi": "Đúng. Diện tích mỗi hình vuông đã là bình phương của cạnh, nên chỉ cần 20 + 25 = 45.", "en": "Right. The area of each square is already the side squared, so 20 + 25 = 45 is all you need." },
                "correct": true
              },
              {
                "text": { "vi": "1 025 cm²", "en": "1,025 cm²" },
                "feedback": { "vi": "Con tính 20² + 25². Diện tích đã là bình phương của cạnh, không bình phương thêm lần nữa.", "en": "You did 20² + 25². An area is already a side squared, so do not square it again." }
              },
              {
                "text": { "vi": "Chưa đủ dữ kiện", "en": "Not enough data" },
                "feedback": { "vi": "Không cần biết độ dài cạnh. Diện tích hình vuông chính là bình phương của cạnh tam giác.", "en": "You do not need the side lengths. The area of a square is the side of the triangle squared." }
              }
            ]
          },
          /* Added 12/12/2026 (Tự soạn theo SGK Toán 8 KNTT, Chương IX, Bài 35, nguồn mở đợt 3 nhóm N; words and pictures our own) */
          {
            "id": "m8-py-whatif-screen-20",
            "type": "mcq",
            "kind": "what-if",
            "prompt": {
              "vi": "Tấm bảng nhỏ rộng 40 cm, cao 42 cm có đường chéo 58 cm. Giữ chiều rộng, hạ chiều cao còn 9 cm thì đường chéo mới dài bao nhiêu?",
              "en": "A small board 40 cm wide and 42 cm tall has a 58 cm diagonal. Keep the width and cut the height to 9 cm. How long is the new diagonal?"
            },
            "figure": {
              "svg": picScreen20,
              "alt": { "vi": "Tấm bảng hình chữ nhật đúng tỉ lệ, rộng 40 cm, cao 9 cm, đường chéo ghi dấu hỏi.", "en": "A board drawn to scale, 40 cm wide and 9 cm tall, with a question mark on the diagonal." }
            },
            "explain": {
              "vi": "Đường chéo mới là cạnh huyền của tam giác vuông có hai cạnh góc vuông 40 cm và 9 cm: 40² + 9² = 1 681 = 41², nên dài 41 cm.",
              "en": "The new diagonal is the hypotenuse of a right triangle with legs 40 cm and 9 cm: 40² + 9² = 1,681 = 41², so it is 41 cm."
            },
            "options": [
              {
                "text": { "vi": "41 cm", "en": "41 cm" },
                "feedback": { "vi": "Đúng. 40² + 9² = 1 600 + 81 = 1 681 = 41², nên đường chéo mới dài 41 cm.", "en": "Right. 40² + 9² = 1,600 + 81 = 1,681 = 41², so the new diagonal is 41 cm." },
                "correct": true
              },
              {
                "text": { "vi": "49 cm", "en": "49 cm" },
                "feedback": { "vi": "49 = 40 + 9. Đường chéo là cạnh huyền nên ngắn hơn tổng hai cạnh góc vuông.", "en": "49 = 40 + 9. The diagonal is the hypotenuse, so it is shorter than the sum of the legs." }
              },
              {
                "text": { "vi": "25 cm", "en": "25 cm" },
                "feedback": { "vi": "Con lấy 58 − 33 vì chiều cao giảm 33 cm. Nhưng đường chéo không thể ngắn hơn cạnh 40 cm.", "en": "You did 58 − 33 because the height drops by 33 cm. But the diagonal cannot be shorter than the 40 cm side." }
              }
            ]
          }
        ]
      },
      "apply": {
        "intro": {
          "vi": "Con thử dùng điều vừa học trong các tình huống sau.",
          "en": "Use what you learned in these situations."
        },
        "questions": [
          {
            "id": "ladder",
            "type": "mcq",
            "kind": "compute",
            "prompt": {
              "vi": "Một người lớn dựng thang trên nền phẳng, chắc. Chân thang cách tường 0,7 m, đầu thang chạm tường ở độ cao 2,4 m. Thang dài bao nhiêu?",
              "en": "An adult sets a ladder on flat, firm ground. Its foot is 0.7 m from the wall and its top touches the wall 2.4 m up. How long is it?"
            },
            "explain": {
              "vi": "Tường vuông góc với mặt đất nên thang là cạnh huyền: 0,7² + 2,4² = 6,25 = 2,5², vậy thang dài 2,5 m.",
              "en": "The wall is at right angles to the ground, so the ladder is the hypotenuse: 0.7² + 2.4² = 6.25 = 2.5², so it is 2.5 m long."
            },
            "options": [
              {
                "text": { "vi": "2,5 m", "en": "2.5 m" },
                "feedback": { "vi": "Đúng. 0,7² + 2,4² = 0,49 + 5,76 = 6,25 = 2,5².", "en": "Right. 0.7² + 2.4² = 0.49 + 5.76 = 6.25 = 2.5²." },
                "correct": true
              },
              {
                "text": { "vi": "3,1 m", "en": "3.1 m" },
                "feedback": { "vi": "3,1 = 0,7 + 2,4 là đường đi dọc đất rồi dọc tường, dài hơn chiếc thang.", "en": "3.1 = 0.7 + 2.4 is the way along the ground and up the wall, longer than the ladder." }
              },
              {
                "text": { "vi": "6,25 m", "en": "6.25 m" },
                "feedback": { "vi": "6,25 mới là bình phương của chiều dài thang. Con còn phải lấy căn bậc hai.", "en": "6.25 is the square of the ladder length. You still need the square root." }
              }
            ]
          },
          {
            "id": "screen",
            "type": "mcq",
            "kind": "compute",
            "prompt": {
              "vi": "Màn hình rộng 48 cm, cao 36 cm. Đường chéo dài bao nhiêu?",
              "en": "A screen is 48 cm wide and 36 cm tall. How long is its diagonal?"
            },
            "explain": {
              "vi": "Căn bậc hai của 48² + 36² bằng 60.",
              "en": "The square root of 48² + 36² is 60."
            },
            "options": [
              {
                "text": { "vi": "60 cm", "en": "60 cm" },
                "feedback": { "vi": "Căn bậc hai của 48² + 36² bằng 60.", "en": "The square root of 48² + 36² is 60." },
                "correct": true
              },
              {
                "text": { "vi": "84 cm", "en": "84 cm" },
                "feedback": { "vi": "Đường chéo không đi theo hai cạnh.", "en": "The diagonal does not follow the two edges." }
              },
              {
                "text": { "vi": "12 cm", "en": "12 cm" },
                "feedback": { "vi": "Hiệu hai cạnh không ra độ dài đường chéo.", "en": "The difference of the two edges does not give the diagonal." }
              }
            ]
          },
          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 8 "Pythagorean Theorem and Irrational Numbers", CC BY 4.0; words and pictures our own) */
          {
            "id": "m8-py-apply-carpenter-frame",
            "type": "mcq",
            "kind": "real-world",
            "prompt": {
              "vi": "Bác thợ mộc ghép 3 thanh gỗ dài 50 cm, 120 cm và 130 cm thành một khung tam giác để kê góc tường. Khung gỗ này có tạo được góc vuông không?",
              "en": "A carpenter joins three wooden strips of 50 cm, 120 cm, and 130 cm into a triangular frame for a wall corner. Does it form a right angle?"
            },
            "figure": {
              "svg": picFrame,
              "alt": {
                "vi": "Khung gỗ tam giác có ba thanh dài 50 cm, 120 cm và 130 cm kèm dấu hỏi tại góc đối diện thanh 130 cm.",
                "en": "Triangular wooden frame with sides 50 cm, 120 cm, and 130 cm, with a question mark at the corner opposite 130 cm."
              }
            },
            "explain": {
              "vi": "So sánh bình phương cạnh dài nhất: 50² + 120² = 16 900 = 130². Vậy khung có góc vuông đối diện thanh 130 cm.",
              "en": "Compare with the longest side squared: 50² + 120² = 16,900 = 130², so the right angle is opposite 130 cm."
            },
            "options": [
              {
                "text": { "vi": "Có, góc vuông nằm đối diện thanh 130 cm", "en": "Yes, the right angle is opposite the 130 cm strip" },
                "feedback": {
                  "vi": "Đúng! Vì 50² + 120² = 2 500 + 14 400 = 16 900 = 130², theo định lí đảo góc đối diện thanh 130 cm là 90°.",
                  "en": "Right! Since 50² + 120² = 2,500 + 14,400 = 16,900 = 130², the angle opposite 130 cm is 90°."
                },
                "correct": true
              },
              {
                "text": { "vi": "Không, vì 50 + 120 = 170 khác 130", "en": "No, because 50 + 120 = 170 does not equal 130" },
                "feedback": {
                  "vi": "Định lí đảo so sánh tổng hai bình phương (50² + 120²) với 130², không so sánh tổng độ dài 50 + 120.",
                  "en": "The converse compares 50² + 120² with 130², not the plain sum 50 + 120."
                }
              },
              {
                "text": { "vi": "Có, góc vuông nằm đối diện thanh 50 cm", "en": "Yes, the right angle is opposite the 50 cm strip" },
                "feedback": {
                  "vi": "Góc vuông luôn đối diện cạnh dài nhất (cạnh huyền); con xem thanh nào dài nhất trong ba thanh.",
                  "en": "The right angle is always opposite the longest side (the hypotenuse); check which of the three strips is longest."
                }
              }
            ]
          }
        ]
      },
      "review": {
        "cards": [
          { "id": "hyp", "front": { "vi": "Cạnh huyền nằm ở đâu?", "en": "Where is the hypotenuse?" }, "back": { "vi": "Cạnh huyền đối diện góc 90°.", "en": "It is opposite the 90° angle." } },
          { "id": "formula", "front": { "vi": "Ba cạnh tam giác vuông liên hệ thế nào?", "en": "How are the three sides related?" }, "back": { "vi": "Bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.", "en": "The square of the hypotenuse equals the sum of the squares of the legs." } },
          { "id": "reverse", "front": { "vi": "Kiểm tra góc vuông từ ba cạnh thế nào?", "en": "How can three sides reveal a right angle?" }, "back": { "vi": "So bình phương cạnh dài nhất với tổng hai bình phương còn lại.", "en": "Compare the longest side squared with the sum of the other two squares." } },
          { "id": "check", "front": { "vi": "Vì sao 4, 5, 6 không tạo tam giác vuông?", "en": "Why do 4, 5 and 6 not form a right triangle?" }, "back": { "vi": "Vì 4² + 5² = 41, khác 6² = 36.", "en": "Because 4² + 5² = 41, but 6² = 36." } },
          { "id": "screen", "front": { "vi": "Tìm đường chéo hình chữ nhật thế nào?", "en": "How do you find a rectangle’s diagonal?" }, "back": { "vi": "Xem hai cạnh kề là hai cạnh góc vuông rồi dùng định lí Pythagore.", "en": "Use the adjacent edges as the legs in Pythagoras’ theorem." } }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
