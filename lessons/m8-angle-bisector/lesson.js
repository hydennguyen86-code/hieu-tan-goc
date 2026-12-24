/* Lesson: m8-angle-bisector — Tính chất đường phân giác của tam giác (Toán 8 KNTT · Chương IV Bài 17). */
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
  /** Equal-angle marks at A for bisector AD: one arc with one tick in each half. Points are [x, y]. */
  function halves(A, B, D, C, r) {
    function dir(P) { return Math.atan2(P[1] - A[1], P[0] - A[0]); }
    function at(t, q) { return (A[0] + q * Math.cos(t)).toFixed(1) + ',' + (A[1] + q * Math.sin(t)).toFixed(1); }
    function mark(points) { return '<polyline points="' + points.join(' ') + '" fill="none" stroke="#dc2626" stroke-width="2.2"/>'; }
    return [[B, D], [D, C]].map(function (s) {
      var a = dir(s[0]), b = dir(s[1]), arc = [];
      for (var i = 0; i <= 8; i++) arc.push(at(a + (b - a) * i / 8, r));
      return mark(arc) + mark([at((a + b) / 2, r - 5), at((a + b) / 2, r + 5)]);
    }).join('');
  }

  /* Hook figure: triangular garden AB=7 m, AC=14 m, BC=15 m (1 m = 18 px).
   * Exact coords: B(60,174), C(330,174), A(106.8,57.0); bisector foot D(150,174) => DB=5 m, DC=10 m. */
  var picHook = card(
    '<polygon points="106.8,57.0 60,174 330,174" fill="#dcfce7" stroke="#15803d" stroke-width="2.6"/>' +
    '<line x1="106.8" y1="57.0" x2="150" y2="174" stroke="#b45309" stroke-width="3.2"/>' +
    '<circle cx="150" cy="174" r="4.5" fill="#b45309"/>' +
    halves([106.8, 57], [60, 174], [150, 174], [330, 174], 28) +
    tx(106.8, 42, 'A') + tx(44, 182, 'B') + tx(346, 182, 'C') + tx(150, 198, 'D', '#b45309') +
    tx(48, 114, '7 m', '#15803d') + tx(240, 104, '14 m', '#15803d') +
    tx(104, 164, '?', '#dc2626') + tx(240, 164, '?', '#dc2626') +
    two(200, 226, 'AD chia đôi góc A, BC = 15 m', 'AD bisects angle A, BC = 15 m', '#14532d'), 262);

  /* Chain 1: Angle bisector theorem on scalene A(148,30), B(56,166), C(344,166).
   * AB = 164.195, AC = 238.562 => D(173.4,166). */
  var picTheorem = card(
    '<polygon points="148,30 56,166 344,166" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="148" y1="30" x2="173.4" y2="166" stroke="#0f766e" stroke-width="3"/>' +
    '<circle cx="173.4" cy="166" r="4.5" fill="#0f766e"/>' +
    halves([148, 30], [56, 166], [173.4, 166], [344, 166], 28) +
    tx(148, 22, 'A') + tx(40, 174, 'B') + tx(360, 174, 'C') + tx(173.4, 190, 'D', '#0f766e') +
    tx(200, 224, 'DB / DC = AB / AC', '#1e3a8a'), 248);

  /* Chain 2: Proof via BE // AD meeting ray CA at E.
   * Exact coords: A(196,86), B(124,162), C(346,162), D(209.2,162), E(102.6,38.7).
   * AE = AB = 104.69 and BE // AD. */
  var picProof = card(
    '<polygon points="196,86 124,162 346,162" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>' +
    '<line x1="196" y1="86" x2="102.6" y2="38.7" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="5 3"/>' +
    '<line x1="124" y1="162" x2="102.6" y2="38.7" stroke="#0f766e" stroke-width="2.6"/>' +
    '<line x1="196" y1="86" x2="209.2" y2="162" stroke="#0f766e" stroke-width="2.8"/>' +
    '<circle cx="102.6" cy="38.7" r="4" fill="#7c3aed"/>' +
    '<circle cx="209.2" cy="162" r="4" fill="#0f766e"/>' +
    halves([196, 86], [124, 162], [209.2, 162], [346, 162], 24) +
    tx(86, 42, 'E', '#7c3aed') + tx(208, 78, 'A') + tx(108, 172, 'B') + tx(360, 172, 'C') + tx(209.2, 186, 'D', '#0f766e') +
    tx(200, 220, 'BE // AD ⇒ AE = AB', '#0f766e') +
    tx(200, 248, 'DB/DC = AE/AC = AB/AC', '#1e3a8a'), 266);

  /* Chain 3: Bisector vs Midpoint trap (scalene left vs isosceles right). */
  var picTrap = card(
    '<polygon points="68,38 30,156 174,156" fill="#fef2f2" stroke="#b91c1c" stroke-width="2.2"/>' +
    '<line x1="68" y1="38" x2="93.2" y2="156" stroke="#0f766e" stroke-width="2.6"/>' +
    '<circle cx="93.2" cy="156" r="3.5" fill="#0f766e"/>' +
    '<circle cx="102" cy="156" r="3.5" fill="#dc2626"/>' +
    halves([68, 38], [30, 156], [93.2, 156], [174, 156], 22) +
    tx(68, 28, 'A') + tx(18, 176, 'B') + tx(182, 176, 'C') + tx(84, 182, 'D', '#0f766e') + tx(112, 182, 'M', '#dc2626') +
    tx(100, 218, 'AB ≠ AC ⇒ D ≠ M', '#b91c1c') +
    '<line x1="200" y1="14" x2="200" y2="236" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>' +
    '<polygon points="300,38 232,156 368,156" fill="#ecfdf5" stroke="#0f766e" stroke-width="2.2"/>' +
    '<line x1="300" y1="38" x2="300" y2="156" stroke="#0f766e" stroke-width="2.8"/>' +
    '<circle cx="300" cy="156" r="4.5" fill="#0f766e"/>' +
    halves([300, 38], [232, 156], [300, 156], [368, 156], 22) +
    tx(300, 28, 'A') + tx(220, 176, 'B') + tx(380, 176, 'C') + tx(300, 182, 'D≡M', '#0f766e') +
    tx(300, 218, 'AB = AC ⇒ D ≡ M', '#0f766e'), 246);

  /* Connect figure (m8ab-p6): AB = 10 cm, AC = 14 cm, BC = 12 cm at 14 px per cm; D(186,176), midpoint M(200,176). */
  var picConnect = card(
    '<polygon points="144,38.8 116,176 284,176" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="144" y1="38.8" x2="186" y2="176" stroke="#0f766e" stroke-width="3"/>' +
    '<line x1="144" y1="38.8" x2="200" y2="176" stroke="#b45309" stroke-width="2.6" stroke-dasharray="6 4"/>' +
    '<circle cx="186" cy="176" r="4" fill="#0f766e"/>' +
    '<circle cx="200" cy="176" r="4" fill="#b45309"/>' +
    tx(144, 28, 'A') + tx(104, 184, 'B', '', 'end') + tx(296, 184, 'C', '', 'start') +
    tx(184, 200, 'D', '#0f766e', 'end') + tx(198, 200, 'M', '#b45309', 'start') +
    tx(118, 110, '10 cm', '#1d4ed8', 'end') + tx(226, 100, '14 cm', '#1d4ed8', 'start') +
    tx(200, 228, 'BC = 12 cm', '#1e3a8a'), 240);

  /* Summary figure: real geometric comparison (no text boxes). */
  var picSummary = card(
    '<polygon points="74,34 26,154 176,154" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="74" y1="34" x2="93.6" y2="154" stroke="#0f766e" stroke-width="3"/>' +
    '<circle cx="93.6" cy="154" r="4" fill="#0f766e"/>' +
    halves([74, 34], [26, 154], [93.6, 154], [176, 154], 24) +
    tx(74, 24, 'A') + tx(18, 176, 'B') + tx(182, 176, 'C') + tx(93.6, 178, 'D', '#0f766e') +
    tx(100, 212, 'DB/DC = AB/AC', '#1d4ed8') +
    '<line x1="202" y1="16" x2="202" y2="226" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>' +
    '<polygon points="300,34 230,154 370,154" fill="#ecfdf5" stroke="#0f766e" stroke-width="2.4"/>' +
    '<line x1="300" y1="34" x2="300" y2="154" stroke="#b45309" stroke-width="3"/>' +
    '<line x1="259" y1="90" x2="271" y2="98" stroke="#0f766e" stroke-width="2.2"/>' +
    '<line x1="329" y1="98" x2="341" y2="90" stroke="#0f766e" stroke-width="2.2"/>' +
    '<circle cx="300" cy="154" r="4" fill="#b45309"/>' +
    halves([300, 34], [230, 154], [300, 154], [370, 154], 24) +
    tx(300, 24, 'A') + tx(222, 176, 'B') + tx(380, 176, 'C') + tx(300, 178, 'D≡M', '#b45309') +
    tx(300, 212, 'AB = AC ⇔ D≡M', '#0f766e'), 236);

  root.KL.registerLesson({
    id: 'm8-angle-bisector',
    version: 2,
    minutes: 30,
    summary: {
      vi: 'Kẻ đường phân giác của góc giữa hai cạnh dài ngắn khác nhau: vì sao chân phân giác không ở chính giữa mà lệch về phía cạnh ngắn hơn?',
      en: 'Bisect the angle between two unequal sides of a triangle: why does it land closer to the shorter side, not at the midpoint?'
    },
    terms: [
      { vi: 'đường phân giác của tam giác', en: 'angle bisector of a triangle' },
      { vi: 'cạnh kề', en: 'adjacent side' },
      { vi: 'cạnh đối diện', en: 'opposite side' },
      { vi: 'đoạn thẳng tỉ lệ', en: 'proportional segments' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Tính chất đường phân giác', en: 'The angle bisector property' }, url: 'https://www.youtube.com/watch?v=PYQgGcftnJk' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng đường phân giác', en: 'Lesson on angle bisectors' }, url: 'https://www.youtube.com/watch?v=oNhO2uKsnq0' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Giải bài đường phân giác', en: 'Angle bisector exercises' }, url: 'https://www.youtube.com/watch?v=AtFMnEkpwuw' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Angle bisector theorem proof and examples', en: 'Angle bisector theorem proof and examples' },
        url: 'https://www.youtube.com/results?search_query=angle+bisector+theorem+proof+and+examples'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Triangle angle bisector theorem word problems', en: 'Triangle angle bisector theorem word problems' },
        url: 'https://www.youtube.com/results?search_query=triangle+angle+bisector+theorem+word+problems'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Giả sử một mảnh vườn hình tam giác ABC có AB = 7 m, AC = 14 m và BC = 15 m. Bác bảo vệ mở lối đi thẳng AD chia đôi góc A để ra tới hàng rào BC.',
          en: 'Suppose a triangular garden ABC has AB = 7 m, AC = 14 m, and BC = 15 m. A straight path AD bisects angle A to reach fence BC.'
        },
        prompt: {
          vi: 'Điểm D chia hàng rào BC (15 m) thành hai đoạn DB và DC dài bao nhiêu?',
          en: 'How does point D split the 15 m fence BC into DB and DC?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Mảnh vườn tam giác ABC có AB = 7 m, AC = 14 m, BC = 15 m và lối đi AD chia đôi góc A',
            en: 'Triangular garden ABC with AB = 7 m, AC = 14 m, BC = 15 m and path AD bisecting angle A'
          }
        },
        options: [
          { text: { vi: 'DB = 7,5 m và DC = 7,5 m', en: 'DB = 7.5 m and DC = 7.5 m' } },
          { text: { vi: 'DB = 5 m và DC = 10 m', en: 'DB = 5 m and DC = 10 m' } },
          { text: { vi: 'DB = 10 m và DC = 5 m', en: 'DB = 10 m and DC = 5 m' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Đúng là DB = 5 m và DC = 10 m! Đường phân giác AD chia BC theo tỉ số hai cạnh kề AB : AC = 7 : 14: DB chiếm một phần, DC chiếm hai phần. Vậy DB = 15 : 3 = 5 m và DC = 10 m (không chia đôi BC khi AB ≠ AC).',
          en: 'DB = 5 m and DC = 10 m! Angle bisector AD splits BC in the ratio of the adjacent sides AB : AC = 7 : 14: DB takes one part, DC takes two. So DB = 15 / 3 = 5 m and DC = 10 m (BC is not halved when AB ≠ AC).'
        }
      },

      explore: {
        intro: {
          vi: 'Kéo đỉnh A sang trái, sang phải và đặt tam giác cân để quan sát mối liên hệ giữa tỉ số AB / AC và DB / DC.',
          en: 'Drag vertex A left, right, and to the isosceles center to compare AB / AC with DB / DC.'
        },
        widget: 'm8-angle-bisector/bisector-drag',
        tasks: [
          {
            id: 'left',
            text: { vi: 'Kéo A sang trái (hoặc bấm "AB ngắn hơn AC") để thấy D lệch về phía B và DB/DC = AB/AC.', en: 'Move A left (or click "AB shorter than AC") to see D shift toward B while DB/DC = AB/AC.' },
            auto: true
          },
          {
            id: 'iso',
            text: { vi: 'Bấm "Đặt tam giác cân (AB = AC)" để thấy lúc nào D trùng trung điểm M.', en: 'Click "Set isosceles (AB = AC)" to see when D matches midpoint M.' },
            auto: true
          },
          {
            id: 'right',
            text: { vi: 'Kéo A sang phải (hoặc bấm "AB dài hơn AC") để kiểm chứng DB > DC và hai tỉ số vẫn bằng nhau.', en: 'Move A right (or click "AB longer than AC") to verify DB > DC while both ratios stay equal.' },
            auto: true
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'AD là đường phân giác của ΔABC (D thuộc BC) thì DB/DC = AB/AC: BC chia theo tỉ số hai cạnh kề.',
                  en: 'If AD bisects angle A of ΔABC (D on BC), then DB/DC = AB/AC: BC splits in the ratio of the adjacent sides.'
                },
                svg: picTheorem,
                alt: { vi: 'Đường phân giác AD của tam giác ABC chia BC theo tỉ số DB / DC = AB / AC', en: 'Angle bisector AD of triangle ABC dividing BC in ratio DB / DC = AB / AC' }
              },
              {
                text: {
                  vi: 'Kẻ BE // AD cắt tia CA tại E được AE = AB; theo Thalès trong ΔCEB: DB/DC = AE/AC = AB/AC.',
                  en: 'Draw BE // AD meeting ray CA at E so AE = AB; Thales in ΔCEB gives DB/DC = AE/AC = AB/AC.'
                },
                svg: picProof,
                alt: { vi: 'Chứng minh tính chất đường phân giác bằng cách kẻ BE song song AD và dùng định lí Thalès', en: 'Proof of the angle bisector theorem by drawing BE parallel to AD and applying Thales' }
              },
              {
                text: {
                  vi: 'Khi AB ≠ AC thì D lệch về cạnh ngắn hơn; D chỉ trùng trung điểm BC khi AB = AC.',
                  en: 'When AB ≠ AC, D shifts toward the shorter side; D matches the midpoint only when AB = AC.'
                },
                svg: picTrap,
                alt: { vi: 'So sánh tam giác thường có D khác trung điểm M với tam giác cân có D trùng M', en: 'Comparing a scalene triangle where D ≠ M with an isosceles triangle where D = M' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Chiều tỉ số: DB kề AB, DC kề AC nên DB/DC = AB/AC, đừng viết ngược. Chiều đảo: D nằm giữa B và C mà DB/DC = AB/AC (như 2/5 = 4/10) thì AD là đường phân giác của góc A.',
              en: 'Ratio order: DB is next to AB and DC is next to AC, so DB/DC = AB/AC; never flip it. Converse: if D is between B and C and DB/DC = AB/AC (such as 2/5 = 4/10), then AD bisects angle A.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8ab-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Trong ΔABC, AD là đường phân giác của góc A (D thuộc BC), DB = 6,4 cm và DC = 4 cm. Kết luận nào đúng về hai cạnh AB và AC?',
                en: 'In ΔABC, AD bisects angle A (D on BC), DB = 6.4 cm and DC = 4 cm. Which conclusion about sides AB and AC is true?'
              },
              explain: {
                vi: 'AD là đường phân giác của góc A nên AB / AC = DB / DC = 6,4 / 4 = 1,6. Chưa biết AB, AC dài bao nhiêu, chỉ biết AB gấp 1,6 lần AC.',
                en: 'AD bisects angle A, so AB / AC = DB / DC = 6.4 / 4 = 1.6. We do not know the lengths of AB and AC, only that AB is 1.6 times AC.'
              },
              options: [
                {
                  text: { vi: 'AB dài gấp 1,6 lần AC', en: 'AB is 1.6 times as long as AC' },
                  correct: true,
                  feedback: { vi: 'Đúng! AB / AC = DB / DC = 6,4 / 4 = 1,6.', en: 'Correct! AB / AC = DB / DC = 6.4 / 4 = 1.6.' }
                },
                {
                  text: { vi: 'AC dài gấp 1,6 lần AB', en: 'AC is 1.6 times as long as AB' },
                  feedback: { vi: 'DB kề cạnh AB và DB dài hơn DC, nên AB phải là cạnh dài hơn.', en: 'DB is next to AB, and DB is longer than DC, so AB must be the longer side.' }
                },
                {
                  text: { vi: 'AB dài hơn AC đúng 2,4 cm', en: 'AB is exactly 2.4 cm longer than AC' },
                  feedback: { vi: 'Tính chất này cho biết tỉ số, không cho biết hiệu. Ví dụ AB = 11,2 cm, AC = 7 cm thì hiệu là 4,2 cm.', en: 'The property gives a ratio, not a difference. For example, AB = 11.2 cm and AC = 7 cm differ by 4.2 cm.' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Hình đối chiếu chân phân giác D trên tam giác thường và tam giác cân', en: 'Visual comparison of bisector foot D in scalene and isosceles triangles' }
        },
        keyPoints: [
          {
            text: { vi: 'Phân giác AD chia BC theo tỉ số hai cạnh kề: DB/DC = AB/AC.', en: 'Bisector AD splits BC by adjacent sides: DB/DC = AB/AC.' },
            svg: picTheorem,
            alt: { vi: 'Tỉ lệ thức đường phân giác DB/DC = AB/AC', en: 'Angle bisector proportion DB/DC = AB/AC' }
          },
          {
            text: { vi: 'Chứng minh bằng cách kẻ đường song song và áp dụng định lí Thalès.', en: 'Proved by drawing a parallel line and applying Thales.' },
            svg: picProof,
            alt: { vi: 'Chứng minh qua BE song song AD', en: 'Proof via BE parallel to AD' }
          },
          {
            text: { vi: 'Khi AB ≠ AC, chân D lệch về phía cạnh ngắn hơn.', en: 'When AB ≠ AC, foot D shifts toward the shorter side.' },
            svg: picTrap,
            alt: { vi: 'Phân biệt chân phân giác và trung điểm', en: 'Bisector foot vs midpoint' }
          }
        ],
        links: [
          {
            lesson: 'm8-thales',
            note: {
              vi: 'Chứng minh tính chất đường phân giác dựa trực tiếp vào định lí Thalès sau khi kẻ BE // AD.',
              en: 'The angle bisector theorem is proved directly from Thales after drawing BE // AD.'
            }
          },
          {
            lesson: 'm7-triangle-medians-bisectors',
            note: {
              vi: 'Ôn lại khái niệm đường trung tuyến, đường phân giác lớp 7 để phân biệt rõ hai đường này.',
              en: 'Review Grade 7 medians and angle bisectors to clearly tell them apart.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm8ab-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Cho tam giác ABC có AD là đường phân giác góc A (D thuộc BC). Biết AB = 8 cm, AC = 12 cm và DB = 4 cm. Độ dài DC bằng bao nhiêu?',
              en: 'In triangle ABC, AD bisects angle A (D on BC). Given AB = 8 cm, AC = 12 cm, and DB = 4 cm, what is DC?'
            },
            explain: {
              vi: 'Theo tính chất đường phân giác: DB / DC = AB / AC ⇒ 4 / DC = 8 / 12 = 2 / 3 ⇒ DC = 4 × 3 : 2 = 6 cm.',
              en: 'By the angle bisector theorem: DB / DC = AB / AC ⇒ 4 / DC = 8 / 12 = 2 / 3 ⇒ DC = 6 cm.'
            },
            options: [
              {
                text: { vi: '6 cm', en: '6 cm' },
                correct: true,
                feedback: { vi: 'Chính xác! Vì 8 : 12 = 2 : 3 nên DC = 4 × 12 : 8 = 6 cm.', en: 'Correct! Since 8 : 12 = 2 : 3, DC = 4 × 12 : 8 = 6 cm.' }
              },
              {
                text: { vi: '8 cm', en: '8 cm' },
                feedback: { vi: 'Em đã lấy 4 + (12 − 8) = 8 thay vì nhân theo tỉ số 8 : 12.', en: 'You added the difference 12 − 8 = 4 instead of using the ratio 8 : 12.' }
              },
              {
                text: { vi: '4 cm', en: '4 cm' },
                feedback: { vi: '4 cm chỉ đúng nếu AB = AC, còn ở đây AC dài gấp rưỡi AB.', en: '4 cm would require AB = AC, while AC is 1.5 times AB.' }
              }
            ]
          },
          {
            id: 'm8ab-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Cho ΔABC có AB = 15 cm, AC = 20 cm, BC = 21 cm, đường phân giác AD (D thuộc BC). Huy viết: "DB / DC = 15 / 20 = 3 / 4 nên DB = 21 × 3 : 4 = 15,75 cm." Huy sai ở đâu?',
              en: 'In ΔABC, AB = 15 cm, AC = 20 cm, BC = 21 cm, and AD is an angle bisector (D on BC). Huy wrote: "DB / DC = 15 / 20 = 3 / 4, so DB = 21 × 3 / 4 = 15.75 cm." What is Huy’s error?'
            },
            explain: {
              vi: 'DB / DC = 3 / 4 nghĩa là BC gồm 3 + 4 = 7 phần bằng nhau và DB chiếm 3 phần. Vậy DB = 21 × 3 : 7 = 9 cm, DC = 12 cm.',
              en: 'DB / DC = 3 / 4 means BC has 3 + 4 = 7 equal parts and DB takes 3 of them. So DB = 21 × 3 / 7 = 9 cm and DC = 12 cm.'
            },
            options: [
              {
                text: { vi: 'Lấy 3/4 làm tỉ số DB / BC', en: 'Used 3/4 as the ratio DB / BC' },
                correct: true,
                feedback: { vi: 'Đúng! 3/4 là DB so với DC. So với cả BC thì DB chiếm 3/7, nên DB = 9 cm.', en: 'Correct! 3/4 compares DB with DC. Compared with all of BC, DB is 3/7, so DB = 9 cm.' }
              },
              {
                text: { vi: 'Viết ngược tỉ số AB / AC', en: 'Wrote the ratio AB / AC upside down' },
                feedback: { vi: 'DB kề AB, DC kề AC nên DB / DC = AB / AC = 15 / 20 là đúng chiều. Lỗi nằm ở bước tính DB.', en: 'DB is next to AB and DC is next to AC, so DB / DC = AB / AC = 15 / 20 is the right way round. The error is in finding DB.' }
              },
              {
                text: { vi: 'Không chia đôi BC để tính DB', en: 'Did not halve BC to find DB' },
                feedback: { vi: 'Chỉ chia đôi BC khi AB = AC, còn ở đây 15 cm khác 20 cm.', en: 'BC is halved only when AB = AC, but here 15 cm is not 20 cm.' }
              }
            ]
          },
          {
            id: 'm8ab-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Cho tam giác ABC có AB = 6 cm, AC = 10 cm và BC = 8 cm. Đường phân giác góc A cắt BC tại D. Độ dài đoạn DB bằng bao nhiêu?',
              en: 'Triangle ABC has AB = 6 cm, AC = 10 cm, and BC = 8 cm. The bisector of angle A meets BC at D. What is DB?'
            },
            explain: {
              vi: 'Ta có DB / DC = AB / AC = 6 / 10 = 3 / 5. Suy ra DB / (DB + DC) = 3 / (3 + 5) = 3 / 8 ⇒ DB = 8 × 3 : 8 = 3 cm.',
              en: 'DB / DC = AB / AC = 6 / 10 = 3 / 5, so DB / BC = 3 / (3 + 5) = 3 / 8 ⇒ DB = 3 cm.'
            },
            options: [
              {
                text: { vi: '3 cm', en: '3 cm' },
                correct: true,
                feedback: { vi: 'Tuyệt vời! DB chiếm 6 / (6 + 10) = 3/8 của 8 cm, tức 3 cm (còn DC = 5 cm).', en: 'Well done! DB is 6 / (6 + 10) = 3/8 of 8 cm, which is 3 cm (and DC = 5 cm).' }
              },
              {
                text: { vi: '4 cm', en: '4 cm' },
                feedback: { vi: '4 cm là một nửa BC, chỉ đúng khi AB = AC.', en: '4 cm is half of BC, which only holds if AB = AC.' }
              },
              {
                text: { vi: '5 cm', en: '5 cm' },
                feedback: { vi: '5 cm là độ dài đoạn DC (kề cạnh dài hơn AC = 10 cm), không phải DB.', en: '5 cm is segment DC (adjacent to longer AC = 10 cm), not DB.' }
              }
            ]
          },
          {
            id: 'm8ab-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Tam giác ABC có AB = AC = 14 cm, BC = 18 cm và đường phân giác AD. Nếu tăng AC lên 22 cm, giữ nguyên AB và BC, thì chân phân giác D dịch chuyển thế nào trên BC?',
              en: 'Triangle ABC has AB = AC = 14 cm, BC = 18 cm and angle bisector AD. If AC increases to 22 cm while AB and BC stay the same, how does D move along BC?'
            },
            explain: {
              vi: 'Lúc đầu AB = AC nên DB = 18 : 2 = 9 cm. Lúc sau DB / DC = 14 / 22 = 7 / 11 nên DB = 18 × 7 : 18 = 7 cm. D lại gần B thêm 9 − 7 = 2 cm.',
              en: 'At first AB = AC, so DB = 18 / 2 = 9 cm. Afterwards DB / DC = 14 / 22 = 7 / 11, so DB = 18 × 7 / 18 = 7 cm. D moves 9 − 7 = 2 cm closer to B.'
            },
            options: [
              {
                text: { vi: 'Lại gần B thêm 2 cm', en: '2 cm closer to B' },
                correct: true,
                feedback: { vi: 'Đúng! DB giảm từ 9 cm xuống 7 cm.', en: 'Correct! DB drops from 9 cm to 7 cm.' }
              },
              {
                text: { vi: 'Lại gần C thêm 2 cm', en: '2 cm closer to C' },
                feedback: { vi: 'AC dài ra thì đoạn kề DC cũng dài ra, nên D lùi xa C.', en: 'When AC grows, the segment DC next to it grows too, so D moves away from C.' }
              },
              {
                text: { vi: 'Đứng yên giữa cạnh BC', en: 'Stays midway on BC' },
                feedback: { vi: 'D chỉ ở giữa BC khi AB = AC; bây giờ AC = 22 cm.', en: 'D is midway only when AB = AC; now AC = 22 cm.' }
              }
            ]
          },
          {
            id: 'm8ab-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Cho tam giác ABC có AB = 12 cm, AC = 15 cm. Lấy điểm D nằm giữa B và C sao cho DB = 8 cm và DC = 10 cm. Khẳng định nào đúng về đoạn AD?',
              en: 'In triangle ABC with AB = 12 cm and AC = 15 cm, point D lies between B and C so that DB = 8 cm and DC = 10 cm. What is true about AD?'
            },
            explain: {
              vi: 'DB / DC = 8 / 10 = 4 / 5 và AB / AC = 12 / 15 = 4 / 5. Theo chú ý trong SGK, khi D thuộc đoạn BC và DB / DC = AB / AC thì AD là đường phân giác của góc A.',
              en: 'DB / DC = 8 / 10 = 4 / 5 and AB / AC = 12 / 15 = 4 / 5. By the note in the textbook, when D is on segment BC and DB / DC = AB / AC, AD bisects angle A.'
            },
            options: [
              {
                text: { vi: 'Góc BAD bằng đúng góc CAD', en: 'Angle BAD equals angle CAD' },
                correct: true,
                feedback: { vi: 'Chính xác! Vì D nằm giữa B, C và DB : DC = 4 : 5 = AB : AC nên AD là đường phân giác góc A.', en: 'Correct! With D between B and C and DB : DC = 4 : 5 = AB : AC, AD is the angle bisector of A.' }
              },
              {
                text: { vi: 'Đoạn AD đi qua trung điểm BC', en: 'AD meets the midpoint of BC' },
                feedback: { vi: 'DB = 8 cm khác DC = 10 cm nên D không phải trung điểm BC.', en: 'DB = 8 cm ≠ DC = 10 cm, so D is not the midpoint of BC.' }
              },
              {
                text: { vi: 'Đoạn AD vuông góc cạnh BC', en: 'AD is perpendicular to BC' },
                feedback: { vi: 'Tỉ số DB / DC = AB / AC chỉ cho biết tính chất phân giác, không suy ra góc vuông.', en: 'DB / DC = AB / AC identifies the angle bisector, not a right angle.' }
              }
            ]
          },
          {
            id: 'm8ab-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Tam giác ABC có AB = 10 cm, AC = 14 cm, BC = 12 cm; đường phân giác AD và đường trung tuyến AM cắt BC tại hai điểm D, M gần nhau',
                en: 'Triangle ABC with AB = 10 cm, AC = 14 cm, BC = 12 cm; angle bisector AD and median AM meet BC at two nearby points D and M'
              }
            },
            prompt: {
              vi: 'Nối với bài về đường trung tuyến ở lớp 7: tam giác ABC có AB = 10 cm, AC = 14 cm, BC = 12 cm, đường phân giác AD và đường trung tuyến AM (D, M thuộc BC). Đoạn DM dài bao nhiêu?',
              en: 'Connecting to Grade 7 medians: triangle ABC has AB = 10 cm, AC = 14 cm, BC = 12 cm, angle bisector AD and median AM (D and M on BC). How long is DM?'
            },
            explain: {
              vi: 'DB / DC = AB / AC = 10 / 14 = 5 / 7 nên DB = 12 × 5 : 12 = 5 cm. M là trung điểm BC nên MB = 6 cm. Vậy DM = 6 − 5 = 1 cm.',
              en: 'DB / DC = AB / AC = 10 / 14 = 5 / 7, so DB = 12 × 5 / 12 = 5 cm. M is the midpoint of BC, so MB = 6 cm. So DM = 6 − 5 = 1 cm.'
            },
            options: [
              {
                text: { vi: '1 cm', en: '1 cm' },
                correct: true,
                feedback: { vi: 'Đúng! DB = 5 cm còn MB = 6 cm, nên D và M cách nhau 1 cm.', en: 'Correct! DB = 5 cm and MB = 6 cm, so D and M are 1 cm apart.' }
              },
              {
                text: { vi: '0 cm', en: '0 cm' },
                feedback: { vi: '0 cm nghĩa là D trùng M. Điều đó chỉ xảy ra khi AB = AC.', en: '0 cm would mean D and M are the same point. That happens only when AB = AC.' }
              },
              {
                text: { vi: '2 cm', en: '2 cm' },
                feedback: { vi: '2 cm là hiệu DC − DB = 7 − 5. Hãy tính khoảng cách từ D đến trung điểm M.', en: '2 cm is the difference DC − DB = 7 − 5. Find the distance from D to the midpoint M.' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng tính chất đường phân giác vào công viên, khung diều và vẽ đường phân giác bằng thước kẻ có chia vạch.',
          en: 'Apply the angle bisector theorem to a park gate, a kite frame and drawing a bisector with a marked ruler.'
        },
        questions: [
          {
            id: 'm8ab-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử hàng rào quanh một công viên hình tam giác ABC dài tất cả 121 m, trong đó AB = 35 m, AC = 42 m. Lối đi thẳng AD chia đôi góc A, cổng D nằm trên cạnh BC. Cổng D cách B bao nhiêu mét?',
              en: 'Suppose the fence around a triangular park ABC is 121 m long in total, with AB = 35 m and AC = 42 m. A straight path AD bisects angle A, and gate D is on side BC. How far is gate D from B?'
            },
            explain: {
              vi: 'BC = 121 − 35 − 42 = 44 m. DB / DC = AB / AC = 35 / 42 = 5 / 6 nên DB = 44 × 5 : 11 = 20 m.',
              en: 'BC = 121 − 35 − 42 = 44 m. DB / DC = AB / AC = 35 / 42 = 5 / 6, so DB = 44 × 5 / 11 = 20 m.'
            },
            options: [
              {
                text: { vi: '20 m', en: '20 m' },
                correct: true,
                feedback: { vi: 'Đúng! BC = 44 m, chia theo tỉ số 5 : 6 thì DB = 20 m.', en: 'Correct! BC = 44 m, and splitting it 5 : 6 gives DB = 20 m.' }
              },
              {
                text: { vi: '22 m', en: '22 m' },
                feedback: { vi: '22 m là một nửa BC. D chỉ ở giữa BC khi AB = AC.', en: '22 m is half of BC. D is midway only when AB = AC.' }
              },
              {
                text: { vi: '24 m', en: '24 m' },
                feedback: { vi: '24 m là DC, đoạn kề cạnh AC dài hơn. Đề hỏi khoảng cách từ D đến B.', en: '24 m is DC, the segment next to the longer side AC. The question asks for the distance from D to B.' }
              }
            ]
          },
          {
            id: 'm8ab-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử khung diều hình tam giác ABC có AB = 21 cm, AC = 27 cm. Thanh nan AD chia đôi góc A, D nằm trên BC và BD = 7 cm. Cạnh BC dài bao nhiêu?',
              en: 'Suppose a triangular kite frame ABC has AB = 21 cm and AC = 27 cm. Strut AD bisects angle A, D is on BC, and BD = 7 cm. How long is side BC?'
            },
            explain: {
              vi: 'BD / DC = AB / AC = 21 / 27 = 7 / 9 nên DC = 9 cm. Vậy BC = 7 + 9 = 16 cm.',
              en: 'BD / DC = AB / AC = 21 / 27 = 7 / 9, so DC = 9 cm. So BC = 7 + 9 = 16 cm.'
            },
            options: [
              {
                text: { vi: '9 cm', en: '9 cm' },
                feedback: { vi: '9 cm mới là đoạn DC. Đề hỏi cả cạnh BC = BD + DC.', en: '9 cm is only segment DC. The question asks for all of BC = BD + DC.' }
              },
              {
                text: { vi: '16 cm', en: '16 cm' },
                correct: true,
                feedback: { vi: 'Đúng! DC = 9 cm nên BC = 7 + 9 = 16 cm.', en: 'Correct! DC = 9 cm, so BC = 7 + 9 = 16 cm.' }
              },
              {
                text: { vi: '14 cm', en: '14 cm' },
                feedback: { vi: '14 cm là coi DC cũng bằng 7 cm, điều chỉ đúng khi AB = AC.', en: '14 cm treats DC as 7 cm too, which is true only when AB = AC.' }
              }
            ]
          },
          {
            id: 'm8ab-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử em có tấm bìa hình tam giác ABC với AB = 12 cm, AC = 21 cm, BC = 22 cm và chỉ có một thước kẻ chia vạch, không có thước đo góc hay compa. Làm thế nào để tìm đúng điểm D trên BC rồi vẽ đường phân giác AD?',
              en: 'Suppose you have a cardboard triangle ABC with AB = 12 cm, AC = 21 cm, BC = 22 cm, and only a ruler with centimetre marks, no protractor or compass. How do you find point D on BC and draw angle bisector AD?'
            },
            explain: {
              vi: 'AB / AC = 12 / 21 = 4 / 7. Chia BC = 22 cm theo tỉ số 4 : 7 được DB = 8 cm, DC = 14 cm. Đo 8 cm từ B dọc theo BC, chấm điểm D rồi nối A với D.',
              en: 'AB / AC = 12 / 21 = 4 / 7. Splitting BC = 22 cm in the ratio 4 : 7 gives DB = 8 cm and DC = 14 cm. Measure 8 cm from B along BC, mark D, then join A to D.'
            },
            model: {
              vi: 'Em cần điểm D nằm giữa B và C sao cho DB / DC = AB / AC = 12 / 21 = 4 / 7. Vì DB + DC = 22 cm nên DB = 22 × 4 : 11 = 8 cm, DC = 14 cm. Em đặt thước dọc BC, đo 8 cm từ B, chấm điểm D rồi nối A với D. Vì D nằm giữa B, C và DB / DC = AB / AC nên AD là đường phân giác của góc A.',
              en: 'I need D between B and C with DB / DC = AB / AC = 12 / 21 = 4 / 7. Since DB + DC = 22 cm, DB = 22 × 4 / 11 = 8 cm and DC = 14 cm. I lay the ruler along BC, measure 8 cm from B, mark D and join A to D. D is between B and C and DB / DC = AB / AC, so AD bisects angle A.'
            },
            points: [
              { vi: 'Lập đúng tỉ số DB / DC = AB / AC = 12 / 21 = 4 / 7.', en: 'Set up DB / DC = AB / AC = 12 / 21 = 4 / 7.' },
              { vi: 'Tính đúng DB = 8 cm (và DC = 14 cm) từ BC = 22 cm.', en: 'Find DB = 8 cm (and DC = 14 cm) from BC = 22 cm.' },
              { vi: 'Đo 8 cm từ B trên cạnh BC để đánh dấu D rồi nối AD.', en: 'Measure 8 cm from B along BC to mark D, then draw AD.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm8ab-r1',
            front: { vi: 'Định lí tính chất đường phân giác trong tam giác ABC (AD phân giác góc A)?', en: 'Statement of the angle bisector theorem in ΔABC (AD bisects ∠A)?' },
            back: { vi: 'Đường phân giác chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề: DB / DC = AB / AC.', en: 'The bisector divides the opposite side proportionally to the adjacent sides: DB / DC = AB / AC.' }
          },
          {
            id: 'm8ab-r2',
            front: { vi: 'Ý tưởng chính để chứng minh DB / DC = AB / AC?', en: 'Key idea to prove DB / DC = AB / AC?' },
            back: { vi: 'Kẻ BE // AD cắt tia CA tại E để tạo ΔAEB cân (AE = AB), rồi dùng định lí Thalès trong ΔCEB.', en: 'Draw BE // AD meeting ray CA at E to get isosceles ΔAEB (AE = AB), then apply Thales in ΔCEB.' }
          },
          {
            id: 'm8ab-r3',
            front: { vi: 'Khi biết AB, AC và tổng cạnh đối BC, tính DB thế nào?', en: 'Given AB, AC, and total BC, how do you compute DB?' },
            back: { vi: 'DB = BC × AB / (AB + AC) (chia BC theo đúng tỉ số AB : AC).', en: 'DB = BC × AB / (AB + AC) (split BC in ratio AB : AC).' }
          },
          {
            id: 'm8ab-r4',
            front: { vi: 'Khi nào chân đường phân giác D trùng trung điểm cạnh đối BC?', en: 'When does angle bisector foot D match the midpoint of BC?' },
            back: { vi: 'Hai cạnh kề hai bên góc A phải có độ dài bằng nhau (AB = AC).', en: 'Both sides adjacent to angle A must have equal length (AB = AC).' }
          },
          {
            id: 'm8ab-r5',
            front: { vi: 'Chiều đảo để nhận biết đường phân giác cần đủ những điều kiện nào?', en: 'What conditions are needed for the angle bisector converse?' },
            back: { vi: 'Điểm D phải nằm giữa B và C đồng thời thoả mãn tỉ số DB / DC = AB / AC thì AD chia đôi góc A.', en: 'Point D must lie between B and C and satisfy DB / DC = AB / AC for AD to bisect angle A.' }
          },
          {
            id: 'm8ab-r6',
            front: { vi: 'Lỗi lập tỉ lệ hay gặp nhất với đường phân giác?', en: 'Most common mistake with the angle bisector theorem?' },
            back: { vi: 'Đảo ngược tỉ số thành DB / DC = AC / AB, hoặc tưởng lầm D luôn là trung điểm BC.', en: 'Inverting the ratio to DB / DC = AC / AB, or assuming D is always the midpoint.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
