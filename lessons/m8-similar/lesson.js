/* [Gemini] Lô LO-1 — Toán 8 tập hai, Chương IX Bài 33–34 (KNTT). Tự soạn 100%. */
(function (root) {
  'use strict';
  var card = root.KL.svg.card;

  /** Shared label (same in both languages). */
  function tx(x, y, s, fill, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="21" font-weight="700" fill="' + (fill || '#0f172a') + '">' + s + '</text>';
  }
  /** Vietnamese line with the English line under it. */
  function two(x, y, vi, en, fill) {
    var a = '" x="' + x + '" text-anchor="middle" font-weight="700" fill="' + fill + '" y="';
    return '<g class="bi-svg"><text class="vi' + a + y + '" font-size="21">' + vi + '</text><text class="en' + a + (y + 24) + '" font-size="18">' + en + '</text></g>';
  }
  /** Triangle from its corners [[x, y], ...]. */
  function tri(p, fill, stroke, w) {
    return '<polygon points="' + p.map(function (q) { return q.join(','); }).join(' ') + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (w || 2.8) + '"/>';
  }
  /** n arcs at corner i of triangle p: the same number of arcs marks equal angles. r = radius of the inner arc. */
  function arcs(p, i, n, r, col) {
    var V = p[i], P = p[(i + 1) % 3], Q = p[(i + 2) % 3], out = '';
    var a = Math.atan2(P[1] - V[1], P[0] - V[0]), b = Math.atan2(Q[1] - V[1], Q[0] - V[0]);
    if (b - a > Math.PI) b -= 2 * Math.PI;
    if (a - b > Math.PI) b += 2 * Math.PI;
    for (var j = 0; j < n; j++) {
      var line = [];
      for (var k = 0; k <= 8; k++) {
        var t = a + (b - a) * k / 8, s = r + 4.5 * j;
        line.push((V[0] + s * Math.cos(t)).toFixed(1) + ',' + (V[1] + s * Math.sin(t)).toFixed(1));
      }
      out += '<polyline points="' + line.join(' ') + '" fill="none" stroke="' + col + '" stroke-width="2.2"/>';
    }
    return out;
  }

  /* 1. Hook figure: exact 3-4-5 and 6-8-10 triangles (1 cm = 14 px, k = 2).
   * Left: A(30,168), B(100,168), C(55.2,134.4) => AB=70(5), AC=42(3), BC=56(4).
   * Right: A'(210,168), B'(350,168), C'(260.4,100.8) => A'B'=140(10), A'C'=84(6), B'C'=112(8). */
  var picHook = card(
    tri([[30, 168], [100, 168], [55.2, 134.4]], '#dbeafe', '#1d4ed8') +
    tx(65, 192, '5', '#1e3a8a') + tx(32, 146, '3', '#1e3a8a') + tx(88, 142, '4', '#1e3a8a') +
    tri([[210, 168], [350, 168], [260.4, 100.8]], '#dcfce7', '#15803d') +
    tx(280, 192, '10', '#14532d') + tx(220, 128, '6', '#14532d') + tx(320, 126, '8', '#14532d'),
    214
  );

  /* 2. Why chain 1: Definition: exact k = 2, equal angles carry the same number of arcs */
  var defA = [[34, 152], [118, 152], [70, 88]], defB = [[200, 152], [368, 152], [272, 24]];
  var picDef = card(
    tri(defA, '#eff6ff', '#1d4ed8') + arcs(defA, 0, 1, 14, '#dc2626') + arcs(defA, 1, 2, 12, '#dc2626') + arcs(defA, 2, 3, 9, '#dc2626') +
    tri(defB, '#ecfdf5', '#059669') + arcs(defB, 0, 1, 14, '#dc2626') + arcs(defB, 1, 2, 12, '#dc2626') + arcs(defB, 2, 3, 9, '#dc2626') +
    tx(28, 160, 'A', '', 'end') + tx(124, 160, 'B', '', 'start') + tx(70, 80, 'C') +
    tx(194, 160, 'A\'', '', 'end') + tx(373, 160, 'B\'', '', 'start') + tx(272, 18.5, 'C\'') +
    tx(76, 184, '△ABC', '#1d4ed8') + tx(284, 184, '△A\'B\'C\'', '#047857') + tx(200, 216, 'A\'B\' / AB = k', '#1e293b'),
    232
  );

  /* 3. Why chain 2: Parallel line cuts two sides (Thales link) */
  var picParallel = card(
    tri([[185, 28], [85, 172], [315, 172]], '#f8fafc', '#1d4ed8') +
    '<line x1="135" y1="100" x2="250" y2="100" stroke="#c2410c" stroke-width="3.2"/>' +
    tx(185, 20, 'A', '#1e293b') + tx(68, 180, 'B', '#1e293b') + tx(332, 180, 'C', '#1e293b') +
    tx(114, 106, 'M', '#c2410c') + tx(270, 106, 'N', '#c2410c') +
    tx(200, 212, 'MN // BC ⇒ △AMN ∽ △ABC', '#9a3412'),
    232
  );

  /* 4. Why chain 3: Three similarity criteria, each pair with exact scale factor 1.25 */
  function pair(x) { return [[[x, 142], [x + 44, 142], [x + 18.4, 98]], [[x + 56, 142], [x + 111, 142], [x + 79, 87]]]; }
  function twoSides(p) { return '<polyline points="' + [p[2], p[0], p[1]].map(function (q) { return q.join(','); }).join(' ') + '" fill="none" stroke="#059669" stroke-width="3.4"/>'; }
  var sss = pair(10), sas = pair(144), aa = pair(278);
  var picCases = card(
    tri(sss[0], '#eff6ff', '#1d4ed8', 3) + tri(sss[1], '#dbeafe', '#1d4ed8', 3) +
    two(65, 178, 'c.c.c', 'SSS', '#1d4ed8') +
    '<line x1="133" y1="24" x2="133" y2="214" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 3"/>' +
    sas.map(function (p) { return tri(p, '#ecfdf5', '#94a3b8', 1.8) + twoSides(p) + arcs(p, 0, 1, 14, '#dc2626'); }).join('') +
    two(199, 178, 'c.g.c', 'SAS', '#047857') +
    '<line x1="266" y1="24" x2="266" y2="214" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 3"/>' +
    aa.map(function (p) { return tri(p, '#fff7ed', '#c2410c', 2.2) + arcs(p, 0, 1, 14, '#dc2626') + arcs(p, 1, 2, 10, '#2563eb'); }).join('') +
    two(333, 178, 'g.g', 'AA', '#c2410c'),
    222
  );

  /* 5. Summary diagram: exact k = 1.75, arrows for k and 1/k */
  var picSummary = card(
    tri([[32, 150], [116, 150], [68, 86]], '#dbeafe', '#1d4ed8') + tri([[214, 150], [361, 150], [277, 38]], '#dcfce7', '#059669') +
    '<polyline points="126,104 146,94 166,90 186,94 204,104" fill="none" stroke="#1d4ed8" stroke-width="2.6"/>' +
    '<polyline points="198,94 206,105 193,106" fill="none" stroke="#1d4ed8" stroke-width="2.6"/>' + tx(166, 80, '× k', '#1d4ed8') +
    '<polyline points="204,130 186,140 166,144 146,140 126,130" fill="none" stroke="#059669" stroke-width="2.6"/>' +
    '<polyline points="132,140 124,129 137,128" fill="none" stroke="#059669" stroke-width="2.6"/>' + tx(166, 170, '× 1/k', '#047857') +
    tx(74, 176, '△ABC', '#1d4ed8') + tx(290, 176, '△A\'B\'C\'', '#047857') +
    two(200, 208, 'c.c.c · c.g.c · g.g', 'SSS · SAS · AA', '#1e293b'),
    248
  );

  /* 6. Connect figure (m8sm-p1): AB = 5, BC = 7 and NP = 7 at 18 px per cm; M is not drawn. */
  var picConnect = card(
    tri([[36, 160], [162, 160], [84.9, 84.4]], '#dbeafe', '#1d4ed8', 2.6) +
    tx(84.9, 74, 'A') + tx(28, 180, 'B', '', 'end') + tx(168, 180, 'C', '', 'start') + tx(50, 118, '5', '#1d4ed8', 'end') + tx(99, 184, '7', '#1d4ed8') +
    '<line x1="230" y1="160" x2="356" y2="160" stroke="#047857" stroke-width="3.2"/>' +
    '<line x1="230" y1="160" x2="246" y2="136" stroke="#047857" stroke-width="2" stroke-dasharray="4 3"/>' +
    '<line x1="356" y1="160" x2="334" y2="138" stroke="#047857" stroke-width="2" stroke-dasharray="4 3"/>' +
    tx(222, 180, 'N', '', 'end') + tx(362, 180, 'P', '', 'start') + tx(293, 184, '7', '#047857') + tx(293, 106, 'M ?', '#c2410c'),
    206
  );

  /* 7. Practice find-error figure: exact Law-of-Cosines coords (1 unit = 14 px).
   * Left (50° NOT included): B(34,166), C(142.2,166), A(70.0,123.1) => AB=4, AC=6, ∠B=50°, ∠A=99.3° (obtuse).
   * Right (50° included): P(228,166), Q(354,166), R(282.0,101.7) => PQ=9, PR=6, ∠P=50°, ∠R=88.3° (acute). */
  var niA = [[34, 166], [142.2, 166], [70, 123.1]], niB = [[228, 166], [354, 166], [282, 101.7]];
  var picNotIncluded = card(
    tri(niA, '#fff7ed', '#c2410c') + arcs(niA, 0, 1, 22, '#dc2626') + tx(38, 138, '4', '#9a3412') + tx(118, 136, '6', '#9a3412') + tx(62, 160, '50°', '#dc2626', 'start') +
    tri(niB, '#eff6ff', '#1d4ed8') + arcs(niB, 0, 1, 22, '#dc2626') + tx(291, 192, '9', '#1e3a8a') + tx(242, 124, '6', '#1e3a8a') + tx(256, 160, '50°', '#dc2626', 'start'),
    214
  );

  /* 8. Nursery figure (m8sm-a1): OA=18, OB=21, AB=15, OC=6, OD=7, CD=5 m at 11 px per m; AC and BD cross at O(264,79.6). */
  var picNursery = card(
    '<ellipse cx="70" cy="122" rx="20" ry="58" fill="#bbf7d0" stroke="#15803d" stroke-width="2" stroke-dasharray="3 3"/>' +
    '<line x1="70" y1="40" x2="70" y2="205" stroke="#c2410c" stroke-width="2.6" stroke-dasharray="6 4"/>' +
    '<line x1="70" y1="40" x2="328.7" y2="92.8" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="70" y1="205" x2="328.7" y2="37.8" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="328.7" y1="92.8" x2="328.7" y2="37.8" stroke="#047857" stroke-width="3"/>' +
    '<circle cx="264" cy="79.6" r="4" fill="#0f172a"/>' +
    tx(60, 40, 'A', '', 'end') + tx(60, 214, 'B', '', 'end') + tx(338, 112, 'C', '', 'start') + tx(338, 36, 'D', '', 'start') + tx(264, 60, 'O') +
    tx(44, 130, '? m', '#c2410c', 'end') + tx(170, 46, '18 m', '#1d4ed8') + tx(180, 162, '21 m', '#1d4ed8', 'start') +
    tx(296, 116, '6 m', '#1d4ed8') + tx(294, 36, '7 m', '#1d4ed8') + tx(338, 72, '5 m', '#047857', 'start'),
    232
  );

  root.KL.registerLesson({
    id: 'm8-similar',
    version: 2,
    minutes: 25,
    summary: {
      vi: 'Vì sao hai tam giác to nhỏ khác nhau vẫn giữ nguyên dáng, và cần ít nhất bao nhiêu dữ kiện để kết luận đồng dạng?',
      en: 'Why do scaled triangles keep the same shape, and what is the least data needed to prove similarity?'
    },
    terms: [
      { vi: 'tam giác đồng dạng', en: 'similar triangles' },
      { vi: 'tỉ số đồng dạng', en: 'scale factor' },
      { vi: 'góc xen giữa', en: 'included angle' },
      { vi: 'đỉnh tương ứng', en: 'corresponding vertices' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16', title: { vi: 'Hai tam giác đồng dạng', en: 'Similar triangles' }, url: 'https://www.youtube.com/watch?v=DSaKTM_Kv-0' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16', title: { vi: 'Ba trường hợp đồng dạng của tam giác', en: 'Three similarity tests for triangles' }, url: 'https://www.youtube.com/watch?v=Cg2oc7-0UIw' },
      { kind: 'video', lang: 'vi', source: 'Thầy An', verified: '2026-12-16', title: { vi: 'Lí thuyết và ví dụ tam giác đồng dạng', en: 'Theory and examples of similar triangles' }, url: 'https://www.youtube.com/watch?v=DjcQ3NwiAOg' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Ba trường hợp đồng dạng SSS SAS AA', en: 'Similar triangles SSS SAS AA' },
        url: 'https://www.youtube.com/results?search_query=similar+triangles+SSS+SAS+AA+grade+8'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tỉ số đồng dạng và tìm cạnh chưa biết', en: 'Scale factor and missing sides of similar triangles' },
        url: 'https://www.youtube.com/results?search_query=scale+factor+missing+sides+similar+triangles'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Giả sử Lan cắt hai tam giác giấy: một tam giác có ba cạnh 3 cm, 4 cm, 5 cm và một tam giác lớn hơn có ba cạnh 6 cm, 8 cm, 10 cm.',
          en: 'Suppose Lan cuts two paper triangles: one with sides 3 cm, 4 cm, 5 cm and a larger one with sides 6 cm, 8 cm, 10 cm.'
        },
        prompt: {
          vi: 'Khi đặt chồng từng góc tương ứng của hai tam giác này lên nhau, con dự đoán điều gì xảy ra?',
          en: 'When you place corresponding corners of these two triangles on top of each other, what happens?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Hai tam giác có cạnh 3, 4, 5 và 6, 8, 10 vẽ đúng tỉ lệ cạnh.',
            en: 'Two triangles with sides 3, 4, 5 and 6, 8, 10 drawn to scale.'
          }
        },
        options: [
          { text: { vi: 'Các góc tương ứng khớp khít bằng nhau', en: 'Corresponding angles match and are equal' } },
          { text: { vi: 'Các góc tam giác lớn gấp đôi tam giác nhỏ', en: 'Angles of the big triangle are doubled' } },
          { text: { vi: 'Chỉ có một góc bằng nhau, hai góc kia lệch', en: 'Only one angle matches; the other two differ' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Đặt chồng từng đỉnh thấy ba góc khớp khít dù mọi cạnh đều gấp đôi — đó là hai tam giác đồng dạng theo tỉ số k = 2 (tam giác lớn so với tam giác nhỏ).',
          en: 'Stacking each corner shows all three angles fit tightly even though every side doubled — the larger triangle is similar to the smaller one with k = 2.'
        }
      },
      explore: {
        intro: {
          vi: 'Kéo thanh tỉ số k để phóng to hoặc thu nhỏ tam giác và kiểm tra ba trường hợp đồng dạng c.c.c, c.g.c và g.g.',
          en: 'Drag the scale factor k to resize the triangle and inspect the three similarity criteria: SSS, SAS, and AA.'
        },
        widget: 'm8-similar/triangle-scaler',
        tasks: [
          { id: 't-scale', text: { vi: 'Kéo thanh k để thấy cạnh đổi tỉ lệ còn góc giữ nguyên.', en: 'Drag k to see sides scale while angles stay fixed.' }, auto: true },
          { id: 't-k1', text: { vi: 'Đưa k về đúng 1 rồi so sánh từng cặp cạnh.', en: 'Set k to exactly 1, then compare each pair of sides.' }, auto: true },
          { id: 't-cgc', text: { vi: 'Bấm Kiểm tra c.g.c để xem hai cạnh và góc xen giữa.', en: 'Click Check SAS to inspect two sides and the included angle.' }, auto: true },
          { id: 't-gg', text: { vi: 'Bấm Kiểm tra g.g để thấy hai góc bằng nhau đã đủ.', en: 'Click Check AA to see two equal angles suffice.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: '△A\'B\'C\' ∽ △ABC (k = A\'B\'/AB): góc tương ứng bằng nhau, cạnh tỉ lệ k.', en: '△A\'B\'C\' ∽ △ABC (k = A\'B\'/AB): corresponding angles match and side ratios equal k.' },
                alt: { vi: 'Hai tam giác đồng dạng ABC và A phẩy B phẩy C phẩy có góc bằng nhau và cạnh tỉ lệ k.', en: 'Similar triangles ABC and A prime B prime C prime with equal angles and ratio k.' },
                svg: picDef
              },
              {
                text: { vi: 'Đường thẳng song song một cạnh cắt hai cạnh kia tạo ra tam giác mới đồng dạng với tam giác đã cho.', en: 'A line parallel to one side cutting the other two forms a new triangle similar to the original.' },
                alt: { vi: 'Tam giác ABC có đoạn MN song song với BC tạo nên tam giác AMN đồng dạng tam giác ABC.', en: 'Triangle ABC with segment MN parallel to BC forming triangle AMN similar to ABC.' },
                svg: picParallel
              },
              {
                text: { vi: 'Không cần đo đủ 6 yếu tố: chỉ cần c.c.c, c.g.c (góc xen giữa) hoặc g.g là đủ kết luận đồng dạng.', en: 'You need not measure all 6 parts: SSS, SAS (included angle), or AA is enough.' },
                alt: { vi: 'Ba cặp tam giác minh hoạ ba trường hợp đồng dạng: c.c.c, c.g.c và g.g.', en: 'Three triangle pairs illustrating similarity cases: SSS, SAS, and AA.' },
                svg: picCases
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Hai cạnh tỉ lệ và một góc bất kì bằng nhau là đủ c.g.c.** Sai. Góc bằng nhau bắt buộc phải xen giữa hai cạnh tỉ lệ đó.',
              en: '**Two proportional sides and any equal angle give SAS.** Wrong. The equal angle must lie between those two sides.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Thứ tự đỉnh rất quan trọng: viết △A\'B\'C\' ∽ △ABC theo tỉ số k = A\'B\'/AB thì △ABC ∽ △A\'B\'C\' theo tỉ số 1/k.',
              en: 'Vertex order matters: if △A\'B\'C\' ∽ △ABC with k = A\'B\'/AB, then △ABC ∽ △A\'B\'C\' with ratio 1/k.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8sm-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: '△MNP có góc M = 55°, góc N = 60°. △XYZ có góc X = 55°. Biết thêm điều nào thì chắc chắn △MNP ∽ △XYZ?',
                en: '△MNP has angle M = 55° and angle N = 60°. △XYZ has angle X = 55°. Which extra fact makes it certain that △MNP ∽ △XYZ?'
              },
              explain: {
                vi: 'Đã có góc M = góc X. Thêm góc Y = góc N = 60° là có hai cặp góc bằng nhau nên △MNP ∽ △XYZ (g.g). Hai điều kia chưa đủ để giữ hình dạng của △XYZ.',
                en: 'Angle M already equals angle X. Adding Y = N = 60° gives two pairs of equal angles, so △MNP ∽ △XYZ (AA). The other two facts do not fix the shape of △XYZ.'
              },
              options: [
                {
                  text: { vi: 'Góc Y = 60°', en: 'Angle Y = 60°' },
                  correct: true,
                  feedback: { vi: 'Đúng! Hai cặp góc bằng nhau, M với X và N với Y, là đủ theo g.g.', en: 'Correct! Two pairs of equal angles, M with X and N with Y, are enough by AA.' }
                },
                {
                  text: { vi: 'Cạnh YZ = NP', en: 'Side YZ = NP' },
                  feedback: { vi: 'Một cặp góc bằng nhau và một cặp cạnh bằng nhau chưa đủ: góc Y vẫn có thể khác 60°.', en: 'One pair of equal angles and one pair of equal sides are not enough: angle Y could still differ from 60°.' }
                },
                {
                  text: { vi: 'XY = 2 · MN', en: 'XY = 2 · MN' },
                  feedback: { vi: 'Mới biết một tỉ số cạnh. Muốn dùng c.g.c thì cạnh XZ cũng phải bằng 2 · MP.', en: 'That gives only one side ratio. To use SAS, side XZ must also equal 2 · MP.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Hai tam giác đồng dạng với chiều tỉ số k và 1/k cùng ba trường hợp c.c.c, c.g.c, g.g.',
            en: 'Similar triangles showing k and 1/k scaling directions with SSS, SAS, and AA.'
          }
        },
        keyPoints: [
          { text: { vi: 'Hai tam giác đồng dạng có góc bằng nhau, cạnh tỉ lệ k.', en: 'Similar triangles have equal angles and side ratio k.' }, svg: picDef, alt: { vi: 'Hai tam giác đồng dạng góc bằng nhau và cạnh tỉ lệ k.', en: 'Two similar triangles with equal angles and scale factor k.' } },
          { text: { vi: 'Đường song song một cạnh, cắt hai cạnh kia tạo tam giác đồng dạng.', en: 'A parallel to one side, cutting the other two, forms a similar triangle.' }, svg: picParallel, alt: { vi: 'Tam giác ABC có MN song song BC tạo tam giác AMN đồng dạng.', en: 'Triangle ABC with MN parallel to BC forming similar triangle AMN.' } },
          { text: { vi: 'Ba trường hợp đồng dạng: c.c.c, c.g.c (góc xen giữa), g.g.', en: 'Three criteria: SSS, SAS (included angle), and AA.' }, svg: picCases, alt: { vi: 'Ba cặp tam giác minh hoạ c.c.c, c.g.c và g.g.', en: 'Three triangle pairs illustrating SSS, SAS, and AA.' } }
        ],
        links: [
          {
            lesson: 'm7-congruent-triangles',
            note: {
              vi: 'Ôn lại ba trường hợp bằng nhau của tam giác (c.c.c, c.g.c, g.c.g) và cách viết đúng thứ tự đỉnh tương ứng.',
              en: 'Review the three congruence cases (SSS, SAS, ASA) and how to write matching vertices in the right order.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm8sm-p1',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Tam giác ABC có AB = 5 cm, BC = 7 cm; bên phải là cạnh NP = 7 cm của tam giác MNP, đỉnh M chưa vẽ',
                en: 'Triangle ABC with AB = 5 cm and BC = 7 cm; on the right, side NP = 7 cm of triangle MNP with vertex M not drawn'
              }
            },
            prompt: {
              vi: 'Nối với hình học lớp 7: cho △MNP ∽ △ABC, biết AB = 5 cm, BC = 7 cm và NP = 7 cm. Kết luận nào chắc chắn đúng?',
              en: 'Connecting to Grade 7 geometry: △MNP ∽ △ABC with AB = 5 cm, BC = 7 cm and NP = 7 cm. Which conclusion must be true?'
            },
            explain: {
              vi: '△MNP ∽ △ABC theo tỉ số k = NP / BC = 7 / 7 = 1. Mọi cặp cạnh tương ứng bằng nhau, mọi cặp góc tương ứng bằng nhau, nên hai tam giác bằng nhau.',
              en: '△MNP ∽ △ABC with scale factor k = NP / BC = 7 / 7 = 1. All matching sides and all matching angles are equal, so the triangles are congruent.'
            },
            options: [
              {
                text: { vi: 'Hai tam giác bằng nhau', en: 'The triangles are congruent' },
                correct: true,
                feedback: { vi: 'Đúng! NP tương ứng với BC nên tỉ số đồng dạng là 7 / 7 = 1, mọi cạnh tương ứng bằng nhau.', en: 'Correct! NP matches BC, so the scale factor is 7 / 7 = 1 and all matching sides are equal.' }
              },
              {
                text: { vi: 'Hai tam giác khác cỡ', en: 'The triangles differ in size' },
                feedback: { vi: 'Đồng dạng không bắt buộc phải khác cỡ. Hãy tính tỉ số NP / BC.', en: 'Similar triangles need not differ in size. Work out the ratio NP / BC.' }
              },
              {
                text: { vi: 'Chưa tính được cạnh MN', en: 'Side MN cannot be found yet' },
                feedback: { vi: 'Tính được: MN / AB = NP / BC = 7 / 7 nên MN = AB = 5 cm.', en: 'It can be found: MN / AB = NP / BC = 7 / 7, so MN = AB = 5 cm.' }
              }
            ]
          },
          {
            id: 'm8sm-p2',
            type: 'mcq',
            kind: 'find-error',
            figure: {
              svg: picNotIncluded,
              alt: {
                vi: 'Tam giác trái: cạnh 4 và cạnh đáy không ghi số tạo góc 50 độ, cạnh còn lại là 6. Tam giác phải: cạnh 6 và cạnh đáy 9 tạo góc 50 độ',
                en: 'Left triangle: side 4 and an unlabelled base form a 50-degree angle, and the third side is 6. Right triangle: side 6 and base 9 form a 50-degree angle'
              }
            },
            prompt: {
              vi: 'Hai tam giác trên hình có tỉ số hai cặp cạnh 4 : 6 = 6 : 9 = 2/3 và cùng có một góc 50°. Nam kết luận chúng đồng dạng theo c.g.c. Nam nhầm chỗ nào?',
              en: 'The two triangles shown have side ratios 4 : 6 = 6 : 9 = 2/3 and both have a 50° angle. Nam concludes they are similar by SAS. Where is Nam’s mistake?'
            },
            explain: {
              vi: 'Ở tam giác bên trái, góc 50° nằm giữa cạnh 4 và cạnh đáy, không nằm giữa hai cạnh 4 và 6. Vì vậy không dùng được c.g.c.',
              en: 'In the left triangle, the 50° angle lies between side 4 and the base, not between sides 4 and 6. So SAS cannot be used.'
            },
            options: [
              {
                text: { vi: 'Góc 50° bên trái không xen giữa 4 và 6', en: 'Left 50° angle is not between 4 and 6' },
                correct: true,
                feedback: { vi: 'Đúng! c.g.c đòi hỏi góc bằng nhau phải xen giữa hai cạnh tỉ lệ ở cả hai tam giác.', en: 'Correct! SAS needs the equal angle to lie between the two proportional sides in both triangles.' }
              },
              {
                text: { vi: 'Hai tỉ số 4 : 6 và 6 : 9 không bằng nhau', en: 'Ratios 4 : 6 and 6 : 9 are not equal' },
                feedback: { vi: 'Cả 4 : 6 và 6 : 9 đều bằng 2/3. Hãy xem lại vị trí của góc 50°.', en: 'Both 4 : 6 and 6 : 9 equal 2/3. Look again at where the 50° angle is.' }
              },
              {
                text: { vi: 'Phải biết đủ tỉ số của cả ba cặp cạnh', en: 'All three side ratios must be known first' },
                feedback: { vi: 'Với c.g.c thì hai cặp cạnh là đủ, miễn là góc bằng nhau nằm xen giữa chúng.', en: 'For SAS, two pairs of sides are enough, provided the equal angle lies between them.' }
              }
            ]
          },
          {
            id: 'm8sm-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Cho △A\'B\'C\' ∽ △ABC theo tỉ số k = A\'B\'/AB = 3/2. Biết cạnh AB = 8 cm, độ dài cạnh tương ứng A\'B\' bằng bao nhiêu?',
              en: 'Given △A\'B\'C\' ∽ △ABC with scale factor k = A\'B\'/AB = 3/2 and AB = 8 cm, what is the corresponding side A\'B\'?'
            },
            explain: {
              vi: 'Vì A\'B\' / AB = k = 3/2 nên A\'B\' = 8 · (3/2) = 12 cm.',
              en: 'Since A\'B\' / AB = k = 3/2, we get A\'B\' = 8 · (3/2) = 12 cm.'
            },
            options: [
              {
                text: { vi: '12 cm', en: '12 cm' },
                correct: true,
                feedback: { vi: 'Đúng! A\'B\' = (3/2) · 8 = 12 cm.', en: 'Correct! A\'B\' = (3/2) · 8 = 12 cm.' }
              },
              {
                text: { vi: '16/3 cm', en: '16/3 cm' },
                feedback: { vi: '16/3 cm là nhân với 2/3, tỉ số của △ABC so với △A\'B\'C\'.', en: '16/3 cm multiplies by 2/3, the ratio of △ABC to △A\'B\'C\'.' }
              },
              {
                text: { vi: '9,5 cm', en: '9.5 cm' },
                feedback: { vi: '9,5 cm là lấy 8 + 3/2. Tỉ số đồng dạng dùng để nhân, không dùng để cộng.', en: '9.5 cm is 8 + 3/2. A scale factor multiplies; it is not added.' }
              }
            ]
          },
          {
            id: 'm8sm-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Biết △DEF ∽ △ABC, DE = 9 cm và AB = 12 cm. Nếu viết đổi lại thành △ABC ∽ △DEF thì tỉ số đồng dạng bằng bao nhiêu?',
              en: '△DEF ∽ △ABC with DE = 9 cm and AB = 12 cm. If we rewrite this as △ABC ∽ △DEF, what is the scale factor?'
            },
            explain: {
              vi: 'Tỉ số đồng dạng lấy cạnh của tam giác viết trước chia cho cạnh tương ứng của tam giác viết sau. Với △ABC ∽ △DEF, tỉ số là AB / DE = 12 / 9 = 4/3.',
              en: 'The scale factor is a side of the triangle written first divided by the matching side of the triangle written second. For △ABC ∽ △DEF it is AB / DE = 12 / 9 = 4/3.'
            },
            options: [
              {
                text: { vi: '4/3', en: '4/3' },
                correct: true,
                feedback: { vi: 'Đúng! △ABC đứng trước nên lấy AB / DE = 12 / 9 = 4/3.', en: 'Correct! △ABC comes first, so take AB / DE = 12 / 9 = 4/3.' }
              },
              {
                text: { vi: '3/4', en: '3/4' },
                feedback: { vi: '3/4 = DE / AB là tỉ số khi △DEF đứng trước.', en: '3/4 = DE / AB is the ratio when △DEF comes first.' }
              },
              {
                text: { vi: '3', en: '3' },
                feedback: { vi: '3 là hiệu 12 − 9. Tỉ số đồng dạng là thương của hai cạnh tương ứng.', en: '3 is the difference 12 − 9. A scale factor is a quotient of matching sides.' }
              }
            ]
          },
          {
            id: 'm8sm-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: '△ABC có góc A = 40°, góc B = 75°. △DEF có góc D = 40°, góc E = 65°. Kết luận nào đúng?',
              en: '△ABC has angle A = 40° and angle B = 75°. △DEF has angle D = 40° and angle E = 65°. Which conclusion is true?'
            },
            explain: {
              vi: 'Góc C = 180° − 40° − 75° = 65° = góc E, góc A = góc D = 40°. Vậy A ứng với D, B ứng với F, C ứng với E: △ABC ∽ △DFE (g.g).',
              en: 'C = 180° − 40° − 75° = 65° = E, and A = D = 40°. So A matches D, B matches F, C matches E: △ABC ∽ △DFE (AA).'
            },
            options: [
              {
                text: { vi: '△ABC ∽ △DFE', en: '△ABC ∽ △DFE' },
                correct: true,
                feedback: { vi: 'Đúng! Góc B = góc F = 75° và góc C = góc E = 65°.', en: 'Correct! B = F = 75° and C = E = 65°.' }
              },
              {
                text: { vi: '△ABC ∽ △DEF', en: '△ABC ∽ △DEF' },
                feedback: { vi: 'Viết vậy thì B ứng với E, nhưng góc B = 75° còn góc E = 65°.', en: 'That pairs B with E, but B = 75° while E = 65°.' }
              },
              {
                text: { vi: 'Chúng không đồng dạng', en: 'They are not similar' },
                feedback: { vi: 'Đừng dừng ở 75° và 65°. Hãy tính góc còn lại của mỗi tam giác rồi so sánh.', en: 'Do not stop at 75° and 65°. Find the remaining angle of each triangle, then compare.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng hai tam giác đồng dạng để tìm khoảng cách không đi thẳng tới được và đọc kích thước từ mô hình.',
          en: 'Use similar triangles to find a distance you cannot walk directly and to read real sizes from a model.'
        },
        questions: [
          {
            id: 'm8sm-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: picNursery,
              alt: {
                vi: 'Hai đoạn AC và BD cắt nhau tại O. OA = 18 m, OB = 21 m, OC = 6 m, OD = 7 m, CD = 5 m; vườn ươm có rào nằm giữa A và B',
                en: 'Segments AC and BD cross at O. OA = 18 m, OB = 21 m, OC = 6 m, OD = 7 m, CD = 5 m; a fenced nursery lies between A and B'
              }
            },
            prompt: {
              vi: 'Giả sử vườn ươm có rào nằm giữa A và B. Từ O ngoài rào, kéo dài AO đến C, BO đến D: OA = 18 m, OB = 21 m, OC = 6 m, OD = 7 m, CD = 5 m. Tính AB.',
              en: 'Suppose a fenced nursery lies between A and B. From O outside the fence, extend AO to C and BO to D: OA = 18 m, OB = 21 m, OC = 6 m, OD = 7 m, CD = 5 m. Find AB.'
            },
            explain: {
              vi: 'OA / OC = 18 / 6 = 3 và OB / OD = 21 / 7 = 3. Góc AOB = góc COD (đối đỉnh) xen giữa hai cạnh tỉ lệ nên △OAB ∽ △OCD (c.g.c). Vậy AB = 3 · CD = 15 m.',
              en: 'OA / OC = 18 / 6 = 3 and OB / OD = 21 / 7 = 3. Angles AOB and COD are equal (vertically opposite) and lie between the proportional sides, so △OAB ∽ △OCD (SAS). So AB = 3 · CD = 15 m.'
            },
            options: [
              {
                text: { vi: '15 m', en: '15 m' },
                correct: true,
                feedback: { vi: 'Đúng! △OAB ∽ △OCD theo tỉ số 3 nên AB = 3 · 5 = 15 m.', en: 'Correct! △OAB ∽ △OCD with scale factor 3, so AB = 3 · 5 = 15 m.' }
              },
              {
                text: { vi: '10 m', en: '10 m' },
                feedback: { vi: '10 m là nhân 5 với (18 − 6) : 6 = 2. Tỉ số đồng dạng là OA : OC = 18 : 6 = 3.', en: '10 m multiplies 5 by (18 − 6) : 6 = 2. The scale factor is OA : OC = 18 : 6 = 3.' }
              },
              {
                text: { vi: '17 m', en: '17 m' },
                feedback: { vi: '17 m là cộng hiệu 18 − 6 = 12 vào CD. Các cạnh tương ứng tỉ lệ, không hơn kém nhau một số cố định.', en: '17 m adds the difference 18 − 6 = 12 to CD. Matching sides are proportional; they do not differ by a fixed amount.' }
              }
            ]
          },
          {
            id: 'm8sm-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử một tấm buồm tam giác mô hình có ba cạnh 12 cm, 15 cm, 18 cm đồng dạng với tấm buồm thật có cạnh ngắn nhất dài 2,4 m. Cạnh dài nhất của tấm buồm thật là bao nhiêu?',
              en: 'Suppose a model triangular sail has sides 12 cm, 15 cm, 18 cm and is similar to a real sail whose shortest side is 2.4 m. What is the real sail’s longest side?'
            },
            explain: {
              vi: 'Đổi 2,4 m = 240 cm. Tỉ số đồng dạng của buồm thật so với mô hình là k = 240 : 12 = 20. Cạnh dài nhất thật là 18 · 20 = 360 cm = 3,6 m.',
              en: 'Convert 2.4 m = 240 cm. Scale factor of real sail to model is k = 240 : 12 = 20. Longest real side = 18 · 20 = 360 cm = 3.6 m.'
            },
            options: [
              {
                text: { vi: '3,6 m', en: '3.6 m' },
                feedback: { vi: 'Chuẩn rồi: 240 : 12 = 20, nên 18 cm · 20 = 360 cm = 3,6 m.', en: 'Exact: 240 : 12 = 20, so 18 cm · 20 = 360 cm = 3.6 m.' },
                correct: true
              },
              {
                text: { vi: '3,0 m', en: '3.0 m' },
                feedback: { vi: '3,0 m là độ dài cạnh giữa (15 cm · 20), đề hỏi cạnh dài nhất ứng với 18 cm.', en: '3.0 m corresponds to the 15 cm side, not the longest 18 cm side.' }
              },
              {
                text: { vi: '2,46 m', en: '2.46 m' },
                feedback: { vi: 'Không cộng thêm 6 cm vào 2,4 m; mọi cạnh phải phóng to cùng tỉ số 20.', en: 'Multiply by scale factor 20 rather than adding 6 cm.' }
              }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'm8sm-r1',
            front: { vi: 'Hai tam giác đồng dạng có đặc điểm gì?', en: 'What defines two similar triangles?' },
            back: { vi: 'Các góc tương ứng bằng nhau và các cạnh tương ứng tỉ lệ. Với △A\'B\'C\' ∽ △ABC, tỉ số đồng dạng là k = A\'B\'/AB.', en: 'Corresponding angles are equal and corresponding sides are proportional. For △A\'B\'C\' ∽ △ABC, the scale factor is k = A\'B\'/AB.' }
          },
          {
            id: 'm8sm-r2',
            front: { vi: 'Nếu △A\'B\'C\' ∽ △ABC theo tỉ số k thì ngược lại tỉ số là mấy?', en: 'If △A\'B\'C\' ∽ △ABC has ratio k, what is the reverse ratio?' },
            back: { vi: '△ABC ∽ △A\'B\'C\' theo tỉ số nghịch đảo 1/k.', en: '△ABC ∽ △A\'B\'C\' with the reciprocal scale factor 1/k.' }
          },
          {
            id: 'm8sm-r3',
            front: { vi: 'Ba dấu hiệu rút gọn để chứng minh hai tam giác thường đồng dạng là gì?', en: 'What are the three shorthand tests for general triangle similarity?' },
            back: { vi: 'Ba cạnh tỉ lệ (c.c.c), hai cạnh tỉ lệ cùng góc xen giữa bằng nhau (c.g.c), và hai góc bằng nhau (g.g).', en: 'Three proportional sides (SSS), two proportional sides with equal included angle (SAS), and two equal angles (AA).' }
          },
          {
            id: 'm8sm-r4',
            front: { vi: 'Vì sao hai cạnh tỉ lệ cùng một góc 50° chưa chắc kết luận được đồng dạng c.g.c?', en: 'Why are two proportional sides plus a 50° angle not always enough for SAS similarity?' },
            back: { vi: 'Góc 50° bắt buộc phải nằm xen giữa đúng hai cạnh tỉ lệ đó; nếu nằm ở vị trí khác thì hai tam giác có thể khác hẳn hình dạng.', en: 'The 50° angle must lie between those two proportional sides; otherwise the two triangles can have completely different shapes.' }
          },
          {
            id: 'm8sm-r5',
            front: { vi: 'Đường thẳng song song BC cắt AB, AC tại M, N cho kết luận gì?', en: 'What does a line parallel to BC cutting AB, AC at M, N give?' },
            back: { vi: 'Tạo tam giác mới đồng dạng với tam giác ban đầu: △AMN ∽ △ABC.', en: 'It forms a new triangle similar to the original: △AMN ∽ △ABC.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
