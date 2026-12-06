/* Shared skill codes for the math learning path (Toán 3 and Toán 7). Pure data, no views.
 *   KL.skillMap.toan3: the skills of every Toán 3 lesson, each listing the question ids (checks, practice, apply) that test it.
 *     (The Toán 7 skills live in js/today.js, SKILLS; both tables use the same shape and the same ids everywhere.)
 *   KL.skillMap.tags: questions outside the lessons that test one of those skills:
 *     'exam:<mock exam id>' -> { <question key>: <skill id> }   (exams/*.js, own questions; borrowed ones keep their lesson's skill)
 *     'luyen-<drill set id>' -> { <question id>: <skill id> }    (drills/toan7-skills.js)
 *   A question that is not tagged stays untagged on purpose: its topic has no lesson yet (see docs/LO-TRINH-TOAN.md, "Vùng thiếu").
 *   KL.skillMap.clusters: the groups "Con đang ở đâu?" (js/today-path.js) asks about first, per course.
 * tests/skill-map.test.js checks every id here against the real lessons, exams and drill sets.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  function S(id, lesson, vi, en, qs) { return { id: id, lesson: lesson, name: { vi: vi, en: en }, qs: qs.split(' ') }; }

  var toan3 = [
    S('md-meaning', 'm3-mul-div', 'ý nghĩa của phép nhân, phép chia', 'what multiplying and dividing mean', 'c-turn p-array p-error p-inverse'),
    S('md-rem', 'm3-mul-div', 'phép chia có dư', 'division with a remainder', 'c-rem p-whatif p-remsize p-order p-twodiv p-quotient a-bus a-sort a-share'),
    S('fr-equal', 'm3-fractions', 'một phần mấy: các phần phải bằng nhau', 'unit fractions: the parts must be equal', 'c-equal p-which p-error p-sort a-pizza'),
    S('fr-compare', 'm3-fractions', 'so sánh một phần hai, một phần ba, một phần tư', 'comparing a half, a third and a quarter', 'c-small p-whatif p-order a-compare a-size'),
    S('fr-of', 'm3-fractions', 'tìm một phần mấy của một số', 'finding a fraction of a number', 'p-connect p-number a-group'),
    S('pa-peri', 'm3-perimeter-area', 'chu vi hình chữ nhật, hình vuông', 'the perimeter of rectangles and squares', 'c-peri p-error p-square p-number a-fence'),
    S('pa-area', 'm3-perimeter-area', 'diện tích hình chữ nhật', 'the area of a rectangle', 'c-area p-whatif p-connect p-order a-tiles a-units'),
    S('pa-which', 'm3-perimeter-area', 'khi nào tính chu vi, khi nào tính diện tích', 'when to find the perimeter and when the area', 'p-which p-sort a-garden'),
    S('mo-count', 'm3-money', 'đếm và so sánh tiền', 'counting and comparing money', 'c-more p-order p-error p-enough p-fewest p-mul a-compare'),
    S('mo-change', 'm3-money', 'tính tiền trả lại', 'working out the change', 'c-change p-whatif a-change a-canteen'),
    S('ck-read', 'm3-clock', 'cách xem giờ trên đồng hồ', 'reading the time on a clock', 'c-minute c-hour p-read p-error p-whatif a-24h'),
    S('ck-dur', 'm3-clock', 'cách tính khoảng thời gian', 'working out how long something takes', 'c-dur p-order p-dur a-school a-film'),
    S('ck-cal', 'm3-clock', 'ngày, tháng, năm trên tờ lịch', 'days, months and years on a calendar', 'p-cal p-month a-feb'),
    S('ms-convert', 'm3-measure', 'đổi đơn vị mi-li-mét, gam, mi-li-lít', 'converting millimetres, grams and millilitres', 'c-mm c-kg c-ml p-cm-mm p-connect a-bag'),
    S('ms-unit', 'm3-measure', 'chọn đơn vị và đọc dụng cụ đo', 'choosing a unit and reading a measuring tool', 'p-sort p-error p-whatif p-heavy p-order a-balance a-fever a-sort'),
    S('dt-read', 'm3-data-tables', 'tìm đúng ô trong bảng số liệu', 'finding the right cell in a data table', 'c-address p-apple p-swap p-move p-sort p-equal-two p-add a-pick a-limit'),
    S('dt-calc', 'm3-data-tables', 'đếm vạch và tính với số liệu trong bảng', 'counting tallies and working with table data', 'c-tally p-total p-fives a-diff a-total'),
    S('ch-kind', 'm3-chance', 'chắc chắn, có thể hay không thể', 'certain, possible or impossible', 'c-kind c-spin p-kind p-few p-spin p-cards p-sort a-prize a-yellow'),
    S('ch-make', 'm3-chance', 'đổi đồ vật để được khả năng cần có', 'changing the box to get the chance you want', 'c-make p-make p-whatif p-remove a-fair a-self'),
    S('n4-read', 'm3-numbers-10000', 'đọc, viết và phân tích số có bốn chữ số', 'reading, writing and splitting four-digit numbers', 'c-trade p-read p-write p-expand p-whatif a-money'),
    S('n4-compare', 'm3-numbers-10000', 'so sánh, sắp xếp số có bốn chữ số', 'comparing and ordering four-digit numbers', 'c-compare p-compare p-order a-steps'),
    S('n4-round', 'm3-numbers-10000', 'làm tròn số đến hàng chục, hàng trăm', 'rounding to the nearest ten or hundred', 'c-round p-round-sort p-round-tens a-school'),
    S('o4-addsub', 'm3-ops-10000', 'đặt tính cộng, trừ trong phạm vi 10 000', 'written adding and subtracting within 10 000', 'c-align p-reverse p-carry p-connect a-money a-check'),
    S('o4-muldiv', 'm3-ops-10000', 'nhân, chia số có bốn chữ số cho số có một chữ số', 'multiplying and dividing a four-digit number by a one-digit number', 'c-zero p-sort p-whatif p-order p-zero p-mental a-boxes a-factory'),
    S('n5-read', 'm3-numbers-100000', 'đọc, viết số có năm chữ số và giá trị của từng chữ số', 'reading and writing five-digit numbers and the value of each digit', 'c-trade c-cards c-value p-read p-write p-value p-expand a-connect a-line'),
    S('n5-compare', 'm3-numbers-100000', 'so sánh, sắp xếp số có năm chữ số', 'comparing and ordering five-digit numbers', 'c-compare p-compare p-order a-stadium'),
    S('n5-round', 'm3-numbers-100000', 'làm tròn số đến hàng nghìn, hàng chục nghìn', 'rounding to the nearest thousand or ten thousand', 'c-round p-round-sort p-whatif a-crowd a-library'),
    S('o5-add', 'm3-ops-100000', 'phép cộng có nhớ trong phạm vi 100 000', 'adding with carrying within 100 000', 'c-carry c-align p-add p-add-error p-whatif a-connect'),
    S('o5-sub', 'm3-ops-100000', 'phép trừ có nhớ, trừ từ số tròn nghìn', 'subtracting with borrowing, also from round thousands', 'c-zero p-sub-zero p-sub-error p-mental a-tickets a-check'),
    S('o5-story', 'm3-ops-100000', 'chọn phép cộng hay phép trừ cho bài toán có lời văn', 'choosing adding or subtracting in a word problem', 'c-sign c-story p-choose p-choose-sort a-two-step a-missing'),
    S('m5-mul', 'm3-muldiv-100000', 'nhân số có năm chữ số với số có một chữ số', 'multiplying a five-digit number by a one-digit number', 'c-mul p-mul p-mul-error p-whatif a-connect'),
    S('m5-div', 'm3-muldiv-100000', 'chia số có năm chữ số cho số có một chữ số', 'dividing a five-digit number by a one-digit number', 'c-zero c-mental p-div-zero p-div-error p-rem p-mental a-eggs a-check'),
    S('m5-story', 'm3-muldiv-100000', 'bài toán nhân, chia có hai bước', 'two-step word problems with multiplying and dividing', 'c-story p-choose-sort a-two-step'),
    S('ro-read', 'm3-roman', 'đọc, viết số La Mã', 'reading and writing Roman numerals', 'c-four c-order p-read p-error p-whatif p-yes p-sum a-next a-sort'),
    S('ro-clock', 'm3-roman', 'số La Mã trên mặt đồng hồ', 'Roman numerals on a clock face', 'p-connect a-clock'),
    S('km-convert', 'm3-km', 'đổi ki-lô-mét, mét, mi-li-mét', 'converting kilometres, metres and millimetres', 'c-km-m c-mm c-order p-km-m p-error p-yes a-way'),
    S('km-unit', 'm3-km', 'chọn đơn vị đo độ dài cho hợp lý', 'choosing a sensible unit of length', 'p-unit p-whatif p-mm p-connect a-sign a-est a-sort'),
    S('sy-axis', 'm3-symmetry', 'đường đối xứng của một hình', 'lines of symmetry of a shape', 'c-most p-diag p-error p-size p-many p-total p-grid a-letter a-cut'),
    S('sy-solid', 'm3-symmetry', 'khối lập phương, khối hộp, khối trụ, khối cầu', 'cubes, cuboids, cylinders and spheres', 'c-solid p-solid p-corners a-stack')
  ];

  function T(map) { var o = {}; Object.keys(map).forEach(function (skill) { map[skill].split(' ').forEach(function (q) { o[q] = skill; }); }); return o; }
  var tags = {
    'exam:toan3-t1': T({ 'n4-read': 't3-blocks t3-read t3-write t3-expand t3-next', 'n4-compare': 't3-compare t3-biggest t3-order t3-digits',
      'ro-clock': 't3-roman-clock t3-roman-half', 'ro-read': 't3-roman-read t3-roman-write', 'n4-round': 't3-round-ten t3-round-half t3-round-farm',
      'mo-count': 't3-money', 'ms-unit': 't3-scale' }),
    'exam:toan3-t2': T({ 'pa-peri': 't3-per-tri t3-per-quad t3-per-rect t3-per-square t3-fence', 'pa-area': 't3-area-grid t3-area-compare t3-area-rect t3-area-square t3-area-units',
      'o4-addsub': 't3-add t3-sub t3-library t3-missing', 'o4-muldiv': 't3-mul t3-trucks t3-div t3-div-rem' }),
    'exam:toan3-t3': T({ 'n5-read': 't3-cards5 t3-write5 t3-digit t3-expand5 t3-line5 t3-next', 'n5-compare': 't3-compare5 t3-largest t3-stores',
      'n5-round': 't3-round1000 t3-round10000', 'o5-add': 't3-add5 t3-mental', 'o5-sub': 't3-sub5 t3-rice', 'o5-story': 't3-missing5 t3-weeks t3-sign-sum' }),
    'exam:toan3-t4': T({ 'ck-read': 't3-clock-kem t3-clock-digital', 'ck-dur': 't3-clock-duration', 'ck-cal': 't3-cal-8 t3-cal-apr t3-month30 t3-august',
      'mo-count': 't3-wallet t3-tickets', 'mo-change': 't3-change', 'm5-mul': 't3-mul5 t3-tanks', 'm5-div': 't3-div5 t3-div-rem5 t3-seedlings t3-check-div' }),
    'exam:toan3-t5': T({ 'dt-read': 't3-trees-most', 'dt-calc': 't3-trees-total t3-trees-diff t3-tally t3-toys', 'n5-read': 't3-read-num t3-prev',
      'n5-compare': 't3-order5', 'm5-div': 't3-notebooks', 'pa-area': 't3-area-review', 'pa-peri': 't3-square-review', 'ms-convert': 't3-bottles',
      'ch-kind': 't3-certain t3-impossible t3-possible' }),
    'exam:toan7-t1': T({ 'prop-cross': 'm7-is-prop m7-find-x m7-from-product m7-solve-dec m7-lemonade m7-swap', 'prop-share': 'm7-sum m7-diff m7-books m7-chain m7-ages',
      'pq-direct': 'm7-k-direct m7-table m7-oranges m7-cakes m7-iron', 'pq-kind': 'm7-which-direct m7-which-inverse',
      'pq-inverse': 'm7-k-inverse m7-inverse-y m7-workers m7-car m7-gears' }),
    'exam:toan7-t2': T({ 'poly-value': 'm7-value m7-value-two', 'poly-collect': 'm7-is-poly m7-degree m7-coefficients m7-arrange', 'poly-root': 'm7-root m7-no-root',
      'pop-addsub': 'm7-add m7-sub m7-find-r', 'pop-mul': 'm7-mono-mul m7-distribute m7-binomial m7-area-expr' }),
    'exam:toan7-t3': T({ 'prob-kind': 'm7-ev-sure m7-ev-seven m7-ev-twelve m7-ev-which m7-ev-spinner m7-p-streak',
      'prob-value': 'm7-p-die m7-p-spinner m7-p-not m7-p-even m7-p-marbles m7-p-groups m7-p-sure',
      'tri-angle': 'm7-tri-angle m7-tri-side m7-tri-right m7-tri-order m7-tri-iso', 'tri-perp': 'm7-perp m7-distance m7-canal m7-oblique' }),
    'exam:toan7-t4': T({ 'tri-ineq': 'm7-ineq-which m7-ineq-third m7-ineq-count m7-ineq-iso m7-ineq-towns m7-ineq-quick m7-ineq-flat',
      'tm-centroid': 'm7-centroid m7-centroid-ag m7-centroid-gm m7-centroid-bg m7-median-def', 'tm-bisector': 'm7-incenter-equal m7-incenter-dist' }),
    'exam:toan7-t5': T({ 'prism-volume': 'm7-box-volume m7-cube-volume m7-tank m7-cube-double m7-prism-volume m7-quad-prism m7-tent',
      'prism-faces': 'm7-box-edges m7-prism-faces m7-prism-side', 'prop-cross': 'm7-rv-prop', 'pq-direct': 'm7-rv-direct', 'pq-inverse': 'm7-rv-inverse',
      'prop-share': 'm7-rv-share', 'poly-value': 'm7-rv-value', 'poly-collect': 'm7-rv-collect', 'prob-value': 'm7-rv-prob', 'tri-angle': 'm7-rv-angle', 'tm-centroid': 'm7-rv-centroid' }),
    'luyen-d1-rational': T({ 'r-frac': 'd1-add d1-mix d1-solve d1-frac', 'r-sign': 'd1-neg-mult', 'real-sets': 'd1-abs', 'pow-sign': 'd1-sq' }),
    'luyen-d2-sqrt': T({ 'real-sqrt': 'd2-perfect d2-between30 d2-between70 d2-garden d2-comma d2-pm d2-closest', 'real-round': 'd2-round10 d2-round20' }),
    'luyen-d3-unit': T({ 'pq-direct': 'd3-meaning d3-unit-price d3-scale-up d3-noodles d3-shops d3-fruit d3-milk d3-detergent d3-half-kg' }),
    'luyen-d6-data': T({ 'data-pie': 'd6-pct d6-pie d6-pie-err', 'prob-kind': 'd6-dice-err' })
  };

  /* "Con đang ở đâu?": per course, the clusters asked first (in this order), each with the skills it checks. A cluster is used only if
   * each of its skills has a check question for the start and at least two other questions left for practice and a later re-check
   * (KL.todayPath.placementPlan enforces it). Toán 3 starts with numbers and operations to 100 000; Toán 7 with clusters of "Hôm nay học gì?". */
  var clusters = {
    toan3: [
      { id: 'n100k', name: { vi: 'Các số đến 100 000', en: 'Numbers to 100 000' }, skills: ['n5-read', 'n5-compare', 'n5-round'] },
      { id: 'as100k', name: { vi: 'Cộng, trừ trong phạm vi 100 000', en: 'Adding and subtracting within 100 000' }, skills: ['o5-add', 'o5-sub', 'o5-story'] },
      { id: 'md100k', name: { vi: 'Nhân, chia trong phạm vi 100 000', en: 'Multiplying and dividing within 100 000' }, skills: ['m5-mul', 'm5-div', 'm5-story'] }
    ],
    toan7: [
      { id: 'rational', name: { vi: 'Số hữu tỉ', en: 'Rational numbers' }, skills: ['r-sign', 'r-frac', 'r-order'] },
      { id: 'proportion', name: { vi: 'Tỉ lệ thức và đại lượng tỉ lệ', en: 'Proportions' }, skills: ['prop-cross', 'pq-direct', 'pq-inverse'] },
      { id: 'polynomial', name: { vi: 'Biểu thức đại số và đa thức', en: 'Algebraic expressions and polynomials' }, skills: ['poly-value', 'poly-collect', 'pop-addsub'] }
    ]
  };

  KL.skillMap = { toan3: toan3, tags: tags, clusters: clusters };
})(typeof window !== 'undefined' ? window : globalThis);
