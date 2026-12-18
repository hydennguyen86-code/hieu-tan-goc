/* Shared skill codes for the math learning path (Toán 3 and Toán 7). Pure data, no views.
 *   KL.skillMap.toan3: the skills of every Toán 3 lesson, each listing the question ids (checks, practice, apply) that test it.
 *     (The Toán 7 skills live in js/today.js, SKILLS; both tables use the same shape and the same ids everywhere.)
 *   KL.skillMap.tags: questions outside the lessons that test one of those skills:
 *     'exam:<mock exam id>' -> { <question key>: <skill id> }   (exams/*.js, own questions; borrowed ones keep their lesson's skill)
 *     'luyen-<drill set id>' -> { <question id>: <skill id> }    (drills/toan7-skills.js, drills/toan-ky-nang-them.js, drills/toan7-on-tap.js, drills/hoahoc7-on-tap.js, drills/vatly7-on-tap.js, drills/tnxh3-on-tap.js)
 *   A question that is not tagged stays untagged on purpose: its topic has no lesson yet (see docs/LO-TRINH-TOAN.md, "Vùng thiếu").
 *   KL.skillMap.clusters: the groups "Con đang ở đâu?" (js/today-path.js) asks about first, per course.
 * tests/skill-map.test.js checks every id here against the real lessons, exams and drill sets.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  function S(id, lesson, vi, en, qs) { return { id: id, lesson: lesson, name: { vi: vi, en: en }, qs: qs.split(' ') }; }

  var ly = [
    S('p7-method-plan', 'p7-methods', 'lập và kiểm tra kế hoạch thí nghiệm', 'planning and testing an experiment', 'c-back p-error p-whatif p-order p-sort p-myth a-plan a-talk a-gate a-own p7-mth-whatif-two-factors p7-mth-err-obs-vs-concl p7-mth-apply-ice-fair p7-mth-apply-right-concl'),
    S('p7-method-data', 'p7-methods', 'đọc và xử lý số đo', 'reading and processing measurements', 'c-avg c-range p-avg'),
    S('p7-force-friction', 'p7-friction', 'nhận biết và vận dụng lực ma sát', 'recognising and applying friction', 'c-static c-truck p-slope p-error p-double p-area p-number p-order p-sort a-rain a-tread a-lock a-increase a-own p7-frc-chk-predict-surface p7-frc-whatif-smooth-tile p7-frc-apply-rubber-mat'),
    S('p7-speed-calc', 'p7-speed', 'tính tốc độ và đổi đơn vị', 'calculating and converting speed', 'c-who p-fair p-error p-gate p-convert p-average a-sign a-speedo p-speed-measure-order'),
    S('p7-speed-graph', 'p7-speed', 'đọc đồ thị quãng đường–thời gian', 'reading distance–time graphs', 'c-higher p-shape p-late a-trip a-read-speed a-graph-reaction a-own'),
    S('p7-te-expr', 'p7-trip-expression', 'viết và thu gọn biểu thức quãng đường nhiều chặng', 'writing and simplifying a multi-stage distance expression', 'p7te-c1 p7te-c2 p7te-p1 p7te-p2 p7te-p3 p7te-p4 p7te-p5'),
    S('p7-te-value', 'p7-trip-expression', 'tính giá trị biểu thức quãng đường, đổi phút ra giờ', 'evaluating a distance expression, converting minutes to hours', 'p7te-a1 p7te-a2 p7te-a3'),
    S('p7-road-safety', 'p7-braking', 'tốc độ và khoảng cách an toàn', 'speed and safe following distance', 'c-react c-four c-phone p-phases p-error p-phone p-sort p-connect p-react p-three a-cross a-school a-seconds a-gap-seconds a-speed-bridge a-own p7-brk-whatif-wet-road'),
    S('p7-sound-travel', 'p7-sound', 'nguồn âm và sự truyền âm', 'sound sources and transmission', 'c-travel p7-snd-c-revise-model p-wind p-bell p-media p7-snd-whatif-water p-louder-faster a-thunder a-desk p7-snd-a-fish a-own'),
    S('p7-sound-pitch', 'p7-sound', 'phân biệt độ cao và độ to của âm', 'distinguishing pitch and loudness', 'c-loud-speed p-graphs p-sort p-freq a-whistle a-ears'),
    S('p7-echo', 'p7-sound-reflection', 'nhận biết tiếng vang và tính khoảng cách', 'recognising echoes and calculating distance', 'c-delay c-sonar p-farther p-well p-connect p-order a-depth'),
    S('p7-nm-threshold', 'p7-noise-map', 'so mức ồn với ngưỡng 70 dB, chọn chỗ yên tĩnh', 'comparing noise with 70 dB and choosing a quiet spot', 'p7nm-c1 p7nm-p1 p7nm-p3 p7nm-p5 p7nm-a3'),
    S('p7-nm-graph', 'p7-noise-map', 'đọc biểu đồ đoạn thẳng tiếng ồn: tăng, giảm, hiệu', 'reading a noise line graph: rises, falls, differences', 'p7nm-c2 p7nm-p2 p7nm-p4 p7nm-a1 p7nm-a2'),
    S('p7-noise', 'p7-sound-reflection', 'chọn cách giảm tiếng ồn', 'choosing ways to reduce noise', 'c-noise p-close p-surface p-sort a-karaoke a-classroom a-cafe a-own p7-sr-whatif-curtain-wall p7-sr-apply-empty-room'),
    S('p7-light-beam', 'p7-light-shadow', 'nhận biết nguồn sáng và đường truyền ánh sáng', 'recognising light sources and light paths', 'p-beam p-energy p-sort a-street a-photo a-solar'),
    S('p7-shadow', 'p7-light-shadow', 'giải thích vùng tối và bóng', 'explaining shadows', 'c-source c-band p-point p-screen p-dark p-band p-height a-eclipse a-noon a-own'),
    S('p7-reflect-law', 'p7-reflection', 'dùng định luật phản xạ ánh sáng', 'using the law of reflection', 'c-angle p-eye-arrow p-surface p-turn p-straight p-diffuse-law a-wet-road p7-ref-apply-corner-mirror a-reflect-type-sort'),
    S('p7-mirror', 'p7-reflection', 'xác định ảnh qua gương phẳng', 'locating images in a plane mirror', 'c-screen p-mirror-point p-image-facts p-step a-full a-ambulance a-own'),
    S('p7-ps-path', 'p7-periscope', 'vẽ đường tia qua kính tiềm vọng hai gương song song', 'tracing the ray through a two-mirror periscope', 'p7ps-c2 p7ps-p1 p7ps-p5 p7ps-a1 p7ps-a3'),
    S('p7-ps-tilt', 'p7-periscope', 'gương lệch x° thì tia lệch 2x°', 'a mirror off by x° tilts the ray by 2x°', 'p7ps-c1 p7ps-p2 p7ps-p3 p7ps-p4 p7ps-a2'),
    S('p7-magnet-poles', 'p7-magnet', 'cực và vật liệu bị nam châm hút', 'magnetic poles and materials', 'c-gap p-two-s p-two-arrows p-break p-materials a-fridge a-order a-safe'),
    S('p7-magnet-field', 'p7-magnet', 'đọc từ trường và dùng la bàn', 'interpreting magnetic fields and compasses', 'c-earth p-distance p-compass-end p-move p-lines a-hike a-earth a-own'),
    S('p7-em-design', 'p7-electromagnet', 'cấu tạo và độ mạnh của nam châm điện', 'electromagnet design and strength', 'c-off p-turns p-cells p-core p-error p-double p-core-class a-crane a-bell a-safe a-order a-own p7-em-chk-whatif-weak-cell'),
    S('p7-em-poles', 'p7-electromagnet', 'xác định và đổi cực nam châm điện', 'finding and reversing electromagnet poles', 'c-needle p-flip p-connect a-compass'),
    S('p7-et-ratio', 'p7-electromagnet-turns', 'số ghim tỉ lệ thuận gần đúng với số vòng dây', 'clips roughly proportional to coil turns', 'p7et-c1 p7et-p1 p7et-p2 p7et-p4 p7et-a1 p7et-a2'),
    S('p7-et-limits', 'p7-electromagnet-turns', 'giới hạn của tỉ lệ thuận và an toàn khi làm thí nghiệm', 'where proportion stops, and lab safety', 'p7et-c2 p7et-p3 p7et-p5 p7et-a3'),
    S('p7-cw-compass', 'p7-compass-walk', 'đọc la bàn đúng, tránh sắt và nam châm', 'reading a compass away from iron and magnets', 'p7cw-c1 p7cw-p5 p7cw-a3'),
    S('p7-cw-triangle', 'p7-compass-walk', 'quan hệ ba cạnh tam giác trên đường đi', 'triangle side rules on a walking route', 'p7cw-c2 p7cw-p1 p7cw-p2 p7cw-p3 p7cw-p4 p7cw-a1 p7cw-a2')
  ];
  var hoa = [
    S('c7-atom-parts', 'c7-atom', 'đếm hạt và giải thích nguyên tử trung hòa', 'counting particles and explaining neutral atoms', 'c-count c-oxygen p-neutral p-error c7-at-err-neutron-element p-neutron c7-at-whatif-add-proton p-aluminium a-balloon a-carbon a-atom-shell-sort'),
    S('c7-atom-mass', 'c7-atom', 'khối lượng và mô hình nguyên tử', 'atomic mass and models', 'p-mass p-sort a-microscope a-own'),
    S('c7-element-id', 'c7-elements', 'xác định nguyên tố từ số proton và kí hiệu', 'identifying elements by protons and symbols', 'c-symbol p-plus-one p-symbol p-count p-same-element p-kinds a-cell a-salt a-symbol-name-sort a-own c7-el-whatif-add-proton-mg c7-el-apply-n-vs-o'),
    S('c7-element-table', 'c7-elements', 'đọc thông tin nguyên tố trong bảng tuần hoàn', 'reading element information in the periodic table', 'c-place p-mass-order p-family a-balloon'),
    S('c7-npk-element', 'c7-npk-label', 'đọc N, P₂O₅, K₂O trên nhãn phân bón và vai trò với cây', 'reading N, P₂O₅ and K₂O on a fertiliser label and what they do', 'c7npk-c1 c7npk-c2 c7npk-p1 c7npk-p3 c7npk-p5 c7npk-a3'),
    S('c7-npk-mass', 'c7-npk-label', 'tính số kg chất từ phần trăm trên nhãn', 'working out kilograms from label percentages', 'c7npk-p2 c7npk-p4 c7npk-a1 c7npk-a2'),
    S('c7-table-layout', 'c7-periodic-table', 'đọc ô, nhóm và chu kì', 'reading element cells, groups and periods', 'check-row p-cell p-error p-right p-shell a-label a-balloon p-table-region-sort a-find-element-order a-own c7-pt-whatif-right-of-na c7-pt-err-period-group-o-f c7-pt-apply-cell-k c7-pt-apply-h-left'),
    S('c7-substance', 'c7-molecules', 'phân loại chất và đọc công thức phân tử', 'classifying substances and interpreting molecular formulas', 'p-sort-substances c7-mol-whatif-o2-o3 p-mass a-gas-label c7-mol-apply-ch4-co2'),
    S('c7-bond-model', 'c7-molecules', 'phân biệt cho nhận và dùng chung electron', 'distinguishing transfer and sharing of electrons', 'c-mgo c-nh3 p-ion-error p-na2o p-fluorine p-bond-type'),
    S('c7-substance-properties', 'c7-molecules', 'liên hệ liên kết với tính dẫn điện', 'relating bonding to electrical conduction', 'p-conduct a-salt-field a-wet-hands a-bulb a-own'),
    S('c7-bond-ion', 'c7-bonds', 'giải thích sự tạo ion và liên kết ion', 'explaining ion formation and ionic bonding', 'check-ion p-error p-separated a-salt a-nacl-steps-order a-own c7-bnd-whatif-na-to-k'),
    S('c7-bond-share', 'c7-bonds', 'đọc mô hình liên kết cộng hóa trị', 'interpreting covalent bond models', 'p-molecule p-helium a-water p-bond-type-sort c7-bnd-err-h2o-count'),
    S('c7-valence-read', 'c7-valence', 'xác định hóa trị từ công thức', 'finding valency from a formula', 'c-ph3 p-copper p-sort-valence a-co'),
    S('c7-formula-build', 'c7-valence', 'lập và kiểm tra công thức theo hóa trị', 'writing and checking formulas using valency', 'c-cacl p-cross-error p-iron-ii p-silane p-coef a-peroxide c7-val-whatif-ca-to-na'),
    S('c7-mass-percent', 'c7-valence', 'đọc thành phần và tính phần trăm khối lượng', 'reading composition and calculating mass percentages', 'c-water-percent p-percent a-urea a-hematite a-percent-steps-order a-own'),
    S('c7-valence-from-formula', 'c7-valence-read', 'tìm hoá trị từ công thức', 'finding valency from a formula', 'c-mgo p-ferric p-copper-change p-aluminium p-sulfur a-rust a-smoke a-bridge p-read-valence-sort a-find-valence-order a-own c7-vr-whatif-mgcl2-to-alcl3 c7-vr-err-mgcl2-sub c7-vr-apply-k2o'),
    S('c7-formula-write-ratio', 'c7-formula-write', 'chọn tỉ lệ chỉ số và lập công thức', 'choosing subscripts and writing a formula', 'c-calcium p-aluminium p-magnesium p-iron p-potassium a-lime a-salt a-bridge p-write-oxide-order a-ratio-group-sort a-own c7-fw-whatif-cu-valency c7-fw-err-reverse-ph3'),
    S('c7-formula-check-error', 'c7-formula-check', 'kiểm tra và sửa lỗi công thức', 'checking and fixing formula errors', 'c-count p-reduce p-swap p-prefix p-product a-label a-label-salt a-bridge p-formula-valid-sort a-check-fix-order a-own c7-fc-whatif-change-sub-sio2')
  ];

  var toan3 = [
    S('md-meaning', 'm3-mul-div', 'ý nghĩa của phép nhân, phép chia', 'what multiplying and dividing mean', 'c-turn p-array p-error p-inverse'),
    S('md-rem', 'm3-mul-div', 'phép chia có dư', 'division with a remainder', 'c-rem m3-md-check-whatif-plus1 p-whatif p-remsize p-order p-twodiv p-quotient a-bus a-sort a-share m3-md-apply-pencils-boxes a-own a-div-connect'),
    S('fr-equal', 'm3-fractions', 'một phần mấy: các phần phải bằng nhau', 'unit fractions: the parts must be equal', 'c-equal p-which p-error p-sort a-pizza'),
    S('fr-compare', 'm3-fractions', 'so sánh một phần hai, một phần ba, một phần tư', 'comparing a half, a third and a quarter', 'c-small p-whatif p-order a-compare a-size m3-frac-whatif-whole'),
    S('fr-of', 'm3-fractions', 'tìm một phần mấy của một số', 'finding a fraction of a number', 'm3-frac-apply-12marbles p-connect p-number m3-frac-apply-15oranges-fifth a-group a-own'),
    S('pa-peri', 'm3-perimeter-area', 'chu vi hình chữ nhật, hình vuông', 'the perimeter of rectangles and squares', 'c-peri p-error p-square p-number a-fence'),
    S('pa-area', 'm3-perimeter-area', 'diện tích hình chữ nhật', 'the area of a rectangle', 'c-area p-whatif p-connect p-order a-tiles a-units a-own'),
    S('pa-which', 'm3-perimeter-area', 'khi nào tính chu vi, khi nào tính diện tích', 'when to find the perimeter and when the area', 'p-which p-sort a-garden m3-pa-apply-cardboard'),
    S('mo-count', 'm3-money', 'đếm và so sánh tiền', 'counting and comparing money', 'c-more p-order p-error p-enough p-fewest p-mul a-compare m3-mon-whatif-swap-note m3-mon-apply-group-notes'),
    S('mo-change', 'm3-money', 'tính tiền trả lại', 'working out the change', 'c-change p-whatif m3-mon-err-change a-change a-canteen a-own m3-mon-apply-buy-two-change'),
    S('ck-read', 'm3-clock', 'cách xem giờ trên đồng hồ', 'reading the time on a clock', 'c-minute c-hour p-read p-error p-whatif a-24h a-own'),
    S('ck-dur', 'm3-clock', 'cách tính khoảng thời gian', 'working out how long something takes', 'c-dur p-order p-dur m3-clk-whatif-start a-school m3-clk-apply-art-timeline a-film'),
    S('ck-cal', 'm3-clock', 'ngày, tháng, năm trên tờ lịch', 'days, months and years on a calendar', 'p-cal p-month a-feb'),
    S('ms-convert', 'm3-measure', 'đổi đơn vị mi-li-mét, gam, mi-li-lít', 'converting millimetres, grams and millilitres', 'c-mm c-kg c-ml p-cm-mm p-connect a-bag a-own'),
    S('ms-unit', 'm3-measure', 'chọn đơn vị và đọc dụng cụ đo', 'choosing a unit and reading a measuring tool', 'p-sort p-error p-whatif m3-meas-whatif-unit p-heavy p-order a-balance a-fever a-sort m3-meas-apply-estimate-milk'),
    S('dt-read', 'm3-data-tables', 'tìm đúng ô trong bảng số liệu', 'finding the right cell in a data table', 'c-address p-apple p-swap p-move p-sort p-equal-two p-add a-pick m3-dt-whatif-new-row a-limit'),
    S('dt-calc', 'm3-data-tables', 'đếm vạch và tính với số liệu trong bảng', 'counting tallies and working with table data', 'c-tally p-total p-fives a-diff a-total a-own'),
    /* m3-data-compare: một kỹ năng "nhận xét" cho mọi câu của bài. Ý "so sánh, hơn kém, tổng" của bản soạn (dc-compare) GỘP vào dt-calc:
     * câu luyện loại đó gắn dt-calc (luyen-bang-so-lieu, drills/toan3-bang-so-lieu.js); câu trong bài vẫn ở dc-conclude vì một kỹ năng chỉ thuộc một bài. */
    S('dc-conclude', 'm3-data-compare', 'so sánh và rút ra nhận xét đúng từ bảng số liệu', 'comparing and drawing valid conclusions from a table', 'c-books-total c-books-kind p-connect p-notebooks p-flowers p-trees-more p-school-way p-icecream p-oranges a-canteen a-reading a-sport p-table-sort a-compare-order a-own'),
    S('ch-kind', 'm3-chance', 'chắc chắn, có thể hay không thể', 'certain, possible or impossible', 'c-kind c-spin p-kind p-few p-spin p-cards p-sort a-prize a-yellow a-bag-sort'),
    S('ch-make', 'm3-chance', 'đổi đồ vật để được khả năng cần có', 'changing the box to get the chance you want', 'c-make m3-ch-whatif-one-blue p-make p-whatif p-remove a-fair a-self a-own'),
    S('n4-read', 'm3-numbers-10000', 'đọc, viết và phân tích số có bốn chữ số', 'reading, writing and splitting four-digit numbers', 'c-trade p-read p-write p-expand p-whatif a-money m3-n10k-apply-steps-more'),
    S('n4-compare', 'm3-numbers-10000', 'so sánh, sắp xếp số có bốn chữ số', 'comparing and ordering four-digit numbers', 'c-compare p-compare p-order a-steps m3-n10k-apply-trees-compare'),
    S('n4-round', 'm3-numbers-10000', 'làm tròn số đến hàng chục, hàng trăm', 'rounding to the nearest ten or hundred', 'c-round p-round-sort p-round-tens a-school a-own'),
    S('o4-addsub', 'm3-ops-10000', 'đặt tính cộng, trừ trong phạm vi 10 000', 'written adding and subtracting within 10 000', 'c-align m3-ops10k-check-whatif-add p-reverse p-carry p-connect a-money m3-ops10k-apply-estimate-shop a-check a-own'),
    S('o4-muldiv', 'm3-ops-10000', 'nhân, chia số có bốn chữ số cho số có một chữ số', 'multiplying and dividing a four-digit number by a one-digit number', 'c-zero p-sort p-whatif p-order p-zero p-mental a-boxes a-factory'),
    S('n5-read', 'm3-numbers-100000', 'đọc, viết số có năm chữ số và giá trị của từng chữ số', 'reading and writing five-digit numbers and the value of each digit', 'c-trade c-cards c-value p-read p-write p-value p-expand a-connect a-line'),
    S('n5-compare', 'm3-numbers-100000', 'so sánh, sắp xếp số có năm chữ số', 'comparing and ordering five-digit numbers', 'c-compare p-compare p-order a-stadium a-own'),
    S('n5-round', 'm3-numbers-100000', 'làm tròn số đến hàng nghìn, hàng chục nghìn', 'rounding to the nearest thousand or ten thousand', 'c-round p-round-sort p-whatif a-crowd a-library'),
    S('o5-add', 'm3-ops-100000', 'phép cộng có nhớ trong phạm vi 100 000', 'adding with carrying within 100 000', 'c-carry c-align p-add p-add-error p-whatif a-connect'),
    S('o5-sub', 'm3-ops-100000', 'phép trừ có nhớ, trừ từ số tròn nghìn', 'subtracting with borrowing, also from round thousands', 'c-zero p-sub-zero p-sub-error p-mental a-tickets a-check a-own'),
    S('o5-story', 'm3-ops-100000', 'chọn phép cộng hay phép trừ cho bài toán có lời văn', 'choosing adding or subtracting in a word problem', 'c-sign c-story p-choose p-choose-sort a-two-step a-missing'),
    S('m5-mul', 'm3-muldiv-100000', 'nhân số có năm chữ số với số có một chữ số', 'multiplying a five-digit number by a one-digit number', 'c-mul m3-md100k-check-whatif-digit p-mul p-mul-error p-whatif a-connect'),
    S('m5-div', 'm3-muldiv-100000', 'chia số có năm chữ số cho số có một chữ số', 'dividing a five-digit number by a one-digit number', 'c-zero c-mental p-div-zero p-div-error p-rem p-mental a-eggs a-check a-check-order a-own'),
    S('m5-story', 'm3-muldiv-100000', 'bài toán nhân, chia có hai bước', 'two-step word problems with multiplying and dividing', 'c-story p-choose-sort a-two-step'),
    S('ex-order', 'm3-expressions', 'thứ tự tính trong biểu thức: nhân, chia trước; cộng, trừ sau', 'order of operations: multiply and divide before adding and subtracting', 'c-mixed m3-exp-check-two-kids p-first p-mixed p-error a-shop a-connect m3-exp-apply-bar-snacks p-expr-sort'),
    S('ex-left', 'm3-expressions', 'biểu thức có ngoặc, biểu thức chỉ có cộng trừ hoặc chỉ có nhân chia', 'expressions with brackets, or with only + − or only × :', 'c-brackets c-left p-left p-brackets p-whatif p-order a-sets a-write a-own'),
    /* m3-mental-math (Gemini soạn, Claude rà; bài-thiếu đợt 12/2026) */
    S('mm-add-sub', 'm3-mental-math', 'cộng, trừ nhẩm số tròn chục, tròn trăm, tròn nghìn', 'mental adding and subtracting of round numbers', 'c-sub p-add p-why a-shop m3-mm-apply-way'),
    S('mm-mul-div', 'm3-mental-math', 'nhân, chia nhẩm số tròn chục, tròn trăm, tròn nghìn', 'mental multiplying and dividing of round numbers', 'p-whatif-div p-hundreds a-notebooks a-share p-mental-order'),
    S('mm-zeros', 'm3-mental-math', 'giữ đúng số chữ số 0 khi tính nhẩm', 'keeping the right number of zeros', 'c-double p-error p-whatif-zero p-zero-sort a-own'),
    /* m3-shapes-make (Gemini soạn, Claude rà; bài-thiếu đợt 12/2026) */
    S('sm-tools', 'm3-shapes-make', 'dùng thước, ê ke và compa để đo, vẽ hình', 'using a ruler, set square and compass', 'p-error p-place a-frame p-tool-sort'),
    S('sm-circle', 'm3-shapes-make', 'tâm, bán kính và đường kính của đường tròn', 'centre, radius and diameter of a circle', 'c-radius p-compass p-wider a-bowl p-circle-order a-own'),
    S('sm-compose', 'm3-shapes-make', 'vẽ trên lưới ô vuông và lắp ghép hình', 'drawing on grids and building shapes', 'c-join p-cut p-halves a-cubes m3-sm-apply-four-sq'),
    S('ro-read', 'm3-roman', 'đọc, viết số La Mã', 'reading and writing Roman numerals', 'c-four c-order p-read p-error p-whatif p-yes p-sum a-next a-sort a-roman-order'),
    S('ro-clock', 'm3-roman', 'số La Mã trên mặt đồng hồ', 'Roman numerals on a clock face', 'p-connect p-clock-eleven p-clock-half a-clock a-clock-later a-own'),
    S('km-convert', 'm3-km', 'đổi ki-lô-mét, mét, mi-li-mét', 'converting kilometres, metres and millimetres', 'c-km-m m3-km-check-err-100m c-mm c-order p-km-m p-error p-yes a-way m3-km-apply-park-loop p-len-order'),
    S('km-unit', 'm3-km', 'chọn đơn vị đo độ dài cho hợp lý', 'choosing a sensible unit of length', 'p-unit p-whatif p-mm p-connect a-sign a-est a-sort a-own'),
    S('sy-axis', 'm3-symmetry', 'đường đối xứng của một hình', 'lines of symmetry of a shape', 'c-most m3-sym-check-whatif-dot p-diag p-error p-size p-many p-total p-grid a-letter m3-sym-apply-butterfly a-cut a-sym-sort'),
    S('sy-solid', 'm3-symmetry', 'khối lập phương, khối hộp, khối trụ, khối cầu', 'cubes, cuboids, cylinders and spheres', 'c-solid p-solid p-corners a-stack a-own'),
    S('as-angle', 'm3-angles-shapes', 'góc vuông, góc không vuông và kiểm góc bằng ê ke', 'right angles, other angles and checking with a set square', 'm3as-p1 m3as-p2 m3as-p5 m3as-a1'),
    S('as-shape', 'm3-angles-shapes', 'đỉnh, cạnh, góc của tam giác, tứ giác, hình chữ nhật, hình vuông', 'corners, sides and angles of triangles, quadrilaterals, rectangles and squares', 'm3as-c1 m3as-p3 m3as-p4 m3as-a2 m3as-a3'),
    S('mp-between', 'm3-midpoint', 'ba điểm thẳng hàng, điểm ở giữa hai điểm', 'collinear points and a point between two points', 'm3mp-p1 m3mp-p2 m3mp-a3'),
    S('mp-mid', 'm3-midpoint', 'tìm trung điểm bằng đo và gấp', 'finding a midpoint by measuring and folding', 'm3mp-c1 m3mp-p3 m3mp-p4 m3mp-p5 m3mp-a1 m3mp-a2'),
    S('ts-plan', 'm3-two-step', 'tìm bước trung gian của bài toán hai bước', 'finding the middle step of a two-step problem', 'm3ts-c1 m3ts-p1 m3ts-p2 m3ts-p4 m3ts-a2'),
    S('ts-solve', 'm3-two-step', 'giải và viết lời giải bài toán hai bước', 'solving and writing up a two-step problem', 'm3ts-p3 m3ts-p5 m3ts-a1 m3ts-a3'),
    S('fu-addsub', 'm3-find-unknown', 'tìm số hạng, số bị trừ, số trừ chưa biết', 'finding a missing addend, minuend or subtrahend', 'm3fu-c1 m3fu-p3 m3fu-p4 m3fu-a1 m3fu-a2'),
    S('fu-muldiv', 'm3-find-unknown', 'tìm thừa số, số bị chia, số chia chưa biết', 'finding a missing factor, dividend or divisor', 'm3fu-p1 m3fu-p2 m3fu-p5 m3fu-a3'),
    S('tm-scale', 'm3-times-more-less', 'gấp lên, giảm đi một số lần', 'making a number several times bigger or smaller', 'm3tm-c1 m3tm-p3 m3tm-p4 m3tm-p5 m3tm-a2 m3tm-a3'),
    S('tm-ratio', 'm3-times-more-less', 'số lớn gấp mấy lần số bé', 'how many times bigger one number is', 'm3tm-p1 m3tm-p2 m3tm-a1')
  ];

  function T(map) { var o = {}; Object.keys(map).forEach(function (skill) { map[skill].split(' ').forEach(function (q) { o[q] = skill; }); }); return o; }
  var tags = {
    'exam:khtn7-t1': T({ 'p7-magnet-poles': 'k7-break k7-materials', 'p7-magnet-field': 'k7-compass-n k7-field-where k7-line-dir k7-strong k7-filings',
      'p7-em-design': 'k7-em-parts k7-em-stronger' }),
    'exam:toan3-t1': T({ 'n4-read': 't3-blocks t3-read t3-write t3-expand t3-next', 'n4-compare': 't3-compare t3-biggest t3-order t3-digits',
      'ro-clock': 't3-roman-clock t3-roman-half', 'ro-read': 't3-roman-read t3-roman-write', 'n4-round': 't3-round-ten t3-round-half t3-round-farm',
      'mo-count': 't3-money', 'ms-unit': 't3-scale' }),
    'exam:toan3-t2': T({ 'pa-peri': 't3-per-tri t3-per-quad t3-per-rect t3-per-square t3-fence', 'pa-area': 't3-area-grid t3-area-compare t3-area-rect t3-area-square t3-area-units',
      'o4-addsub': 't3-add t3-sub t3-library t3-missing', 'o4-muldiv': 't3-mul t3-trucks t3-div t3-div-rem' }),
    'exam:toan3-t3': T({ 'n5-read': 't3-cards5 t3-write5 t3-digit t3-expand5 t3-line5 t3-next', 'n5-compare': 't3-compare5 t3-largest t3-stores',
      'n5-round': 't3-round1000 t3-round10000', 'o5-add': 't3-add5 t3-mental', 'o5-sub': 't3-sub5 t3-rice', 'o5-story': 't3-missing5 t3-weeks t3-sign-sum',
      'mm-add-sub': 't3-mm-add' }),   // m3-mental-math đề 1
    'exam:toan3-t4': T({ 'ck-read': 't3-clock-kem t3-clock-digital', 'ck-dur': 't3-clock-duration', 'ck-cal': 't3-cal-8 t3-cal-apr t3-month30 t3-august',
      'mo-count': 't3-wallet t3-tickets', 'mo-change': 't3-change', 'm5-mul': 't3-mul5 t3-tanks', 'm5-div': 't3-div5 t3-div-rem5 t3-seedlings t3-check-div',
      'mm-zeros': 't3-mm-zeros', 'mm-mul-div': 't3-mm-milk' }),   // m3-mental-math đề 2, đề 3
    'exam:toan3-t5': T({ 'dt-read': 't3-trees-most', 'dt-calc': 't3-trees-total t3-trees-diff t3-tally t3-toys', 'n5-read': 't3-read-num t3-prev',
      'n5-compare': 't3-order5', 'm5-div': 't3-notebooks', 'pa-area': 't3-area-review', 'pa-peri': 't3-square-review', 'ms-convert': 't3-bottles',
      'ex-order': 't3-expr', 'ch-kind': 't3-certain t3-impossible t3-possible',
      'sm-circle': 't3-sm-diameter', 'sm-tools': 't3-sm-pencil', 'sm-compose': 't3-sm-row' }),   // m3-shapes-make đề 1–3
    'exam:toan7-t1': T({ 'prop-cross': 'm7-is-prop m7-find-x m7-from-product m7-solve-dec m7-lemonade m7-swap', 'prop-share': 'm7-sum m7-diff m7-books m7-chain m7-ages',
      'pq-direct': 'm7-k-direct m7-table m7-oranges m7-cakes m7-iron', 'pq-kind': 'm7-which-direct m7-which-inverse',
      'pq-inverse': 'm7-k-inverse m7-inverse-y m7-workers m7-car m7-gears' }),
    'exam:toan7-t2': T({ 'poly-value': 'm7-value m7-value-two', 'poly-collect': 'm7-is-poly m7-degree m7-coefficients m7-arrange', 'poly-root': 'm7-root m7-no-root',
      'pop-addsub': 'm7-add m7-sub m7-find-r', 'pop-mul': 'm7-mono-mul m7-distribute m7-binomial m7-area-expr',
      'pdiv-mono': 'm7-mono-div m7-poly-div-mono', 'pdiv-long': 'm7-long-div m7-divisible', 'aexpr-words': 'm7-perimeter-expr m7-words-expr m7-tickets' }),
    'exam:toan7-t3': T({ 'gr-shortest': 'm7-gr-perp', 'prob-kind': 'm7-ev-sure m7-ev-seven m7-ev-twelve m7-ev-which m7-ev-spinner m7-p-streak',
      'prob-value': 'm7-p-die m7-p-spinner m7-p-not m7-p-even m7-p-marbles m7-p-groups m7-p-sure',
      'tri-angle': 'm7-tri-angle m7-tri-side m7-tri-right m7-tri-order m7-tri-iso', 'tri-perp': 'm7-perp m7-distance m7-canal m7-oblique' }),
    'exam:toan7-t4': T({ 'gr-shortest': 'm7-gr-kite', 'tri-ineq': 'm7-ineq-which m7-ineq-third m7-ineq-count m7-ineq-iso m7-ineq-towns m7-ineq-quick m7-ineq-flat',
      'tm-centroid': 'm7-centroid m7-centroid-ag m7-centroid-gm m7-centroid-bg m7-median-def', 'tm-bisector': 'm7-incenter-equal m7-incenter-dist' }),
    'exam:toan7-t5': T({ 'box-cube': 'm7-box-volume m7-cube-volume m7-tank m7-cube-double m7-box-edges',
      'prism-volume': 'm7-prism-volume m7-quad-prism m7-tent', 'prism-faces': 'm7-prism-faces m7-prism-side', 'prism-lateral': 'm7-box-lateral m7-cube-lateral m7-prism-lateral', 'prop-cross': 'm7-rv-prop', 'pq-direct': 'm7-rv-direct', 'pq-inverse': 'm7-rv-inverse',
      'prop-share': 'm7-rv-share', 'poly-value': 'm7-rv-value', 'poly-collect': 'm7-rv-collect', 'prob-value': 'm7-rv-prob', 'tri-angle': 'm7-rv-angle', 'tm-centroid': 'm7-rv-centroid' }),
    /* Ôn cuối năm (exams/toan3-hk2.js, exams/toan7-hk2.js): mỗi câu một kỹ năng, theo dòng "xem lại" của đề. */
    'exam:toan3-hk2': T({ 'ro-read': 'q01', 'n4-round': 'q02', 'pa-peri': 'q03', 'pa-area': 'q04 q05', 'o4-addsub': 'q06', 'o4-muldiv': 'q07',
      'n5-read': 'q08', 'n5-compare': 'q09', 'o5-sub': 'q10', 'o5-story': 'q11', 'ck-read': 'q12', 'ck-cal': 'q13', 'mo-change': 'q14',
      'm5-div': 'q15', 'm5-mul': 'q16', 'm5-story': 'q17', 'dt-read': 'q18', 'dt-calc': 'q19', 'ch-kind': 'q20' }),
    'exam:toan7-hk2': T({ 'gr-measure': 'm7-gr-canal', 'prop-cross': 'q01', 'pq-direct': 'q02', 'prop-share': 'q03', 'pq-inverse': 'q04 q05', 'poly-value': 'q06', 'poly-collect': 'q07',
      'poly-root': 'q08', 'pop-addsub': 'q09', 'pdiv-mono': 'q10', 'pop-mul': 'q11', 'prob-kind': 'q12', 'prob-value': 'q13 q14', 'tri-angle': 'q15',
      'tri-ineq': 'q16', 'tm-centroid': 'q17', 'tri-perp': 'q18', 'alt-circum': 'q19', 'tm-bisector': 'q20', 'box-cube': 'q21 q24', 'prism-lateral': 'q22 q23' }),
    'exam:khtn7-hk2': T({ 'p7-magnet-poles': 'hk7-01', 'p7-magnet-field': 'hk7-02', 'p7-em-design': 'hk7-03 hk7-04' }),
    'exam:tnxh3-hk2': T({ 's3-pp-parts': 'hk3-01 hk3-03', 's3-pp-care': 'hk3-02', 's3-ap-cover': 'hk3-04 hk3-05', 's3-uw-apply': 'hk3-06', 's3-dg-path': 'hk3-07 hk3-08',
      's3-cr-flow': 'hk3-09 hk3-10', 's3-nv-parts': 'hk3-11', 's3-nv-protect': 'hk3-12', 's3-hm-say-no': 'hk3-13', 's3-dr-map': 'hk3-14', 's3-dr-four': 'hk3-15',
      's3-cz-zones': 'hk3-16 hk3-17', 's3-lf-water': 'hk3-18', 's3-dn-spin': 'hk3-19', 's3-dn-time': 'hk3-20' }),
    'luyen-d1-rational': T({ 'r-frac': 'd1-add d1-mix d1-solve d1-frac', 'r-sign': 'd1-neg-mult', 'real-sets': 'd1-abs', 'pow-sign': 'd1-sq' }),
    'luyen-d2-sqrt': T({ 'real-sqrt': 'd2-perfect d2-between30 d2-between70 d2-garden d2-comma d2-pm d2-closest', 'real-round': 'd2-round10 d2-round20' }),
    'luyen-d3-unit': T({ 'pq-direct': 'd3-meaning d3-unit-price d3-scale-up d3-noodles d3-shops d3-fruit d3-milk d3-detergent d3-half-kg' }),
    'luyen-d6-data': T({ 'data-pie': 'd6-pct d6-pie d6-pie-err', 'prob-kind': 'd6-dice-err' }),
    'luyen-bang-so-lieu': T({ 'dt-calc': 't3-dc-fewest t3-dc-savings', 'dc-conclude': 't3-dc-conclude' }),
    'luyen-them-toan3': T({ 'fr-of': 'fr-of-g1 fr-of-g2 fr-of-g3 fr-of-g4', 'ck-cal': 'ck-cal-g1 ck-cal-g2 ck-cal-g3 ck-cal-g4', 'm5-story': 'm5-story-g1 m5-story-g2 m5-story-g3 m5-story-g4', 'pa-which': 'pa-which-g1 pa-which-g2 pa-which-g3 pa-which-g4' }),
    /* Ôn cuối năm Toán 3 (drills/toan3-on-cuoi-nam.js): 12 kỹ năng, mỗi kỹ năng 3 câu. */
    'luyen-on-cuoi-nam-toan3': T({ 'md-meaning': 'md-meaning-de1 md-meaning-de2 md-meaning-de3', 'md-rem': 'md-rem-de1 md-rem-de2 md-rem-de3 m3-md-drill-whatif-marbles',
      'fr-equal': 'fr-equal-de1 fr-equal-de2 fr-equal-de3', 'fr-compare': 'fr-compare-de1 fr-compare-de2 fr-compare-de3', 'fr-of': 'fr-of-de1 fr-of-de2 fr-of-de3',
      'km-convert': 'km-convert-de1 km-convert-de2 km-convert-de3', 'km-unit': 'km-unit-de1 km-unit-de2 km-unit-de3', 'ex-left': 'ex-left-de1 ex-left-de2 ex-left-de3',
      'pa-which': 'pa-which-de1 pa-which-de2 pa-which-de3', 'sy-axis': 'sy-axis-de1 sy-axis-de2 sy-axis-de3', 'sy-solid': 'sy-solid-de1 sy-solid-de2 sy-solid-de3',
      'ch-make': 'ch-make-de1 ch-make-de2 ch-make-de3 m3-ch-drill-whatif-add-yellow' }),
    'luyen-them-so-dai-so': T({ 'pow-rules': 'pow-rules-g1 pow-rules-g2 pow-rules-g3 pow-rules-g4', 'pow-value': 'pow-value-g1 pow-value-g2 pow-value-g3 pow-value-g4', 'real-line': 'real-line-g1 real-line-g2 real-line-g3 real-line-g4', 'poly-root': 'poly-root-g1 poly-root-g2 poly-root-g3 poly-root-g4', 'pop-check': 'pop-check-g1 pop-check-g2 pop-check-g3 pop-check-g4', 'data-line': 'data-line-g1 data-line-g2 data-line-g3 data-line-g4' }),
    /* câu đề thi của bài m7-data-problems (Chương V, học kỳ 1: ngoài lịch đề tháng, đặt ở bộ luyện) */
    'luyen-them-du-lieu': T({ 'dp-check': 'dp-check-g1 dp-check-g2', 'dp-decide': 'dp-decide-g1' }),
    'luyen-them-goc-tam-giac': T({ 'ang-proof': 'ang-proof-g1 ang-proof-g2 ang-proof-g3 ang-proof-g4', 'ang-bisect': 'ang-bisect-g1 ang-bisect-g2 ang-bisect-g3 ang-bisect-g4', 'tm-bisector': 'tm-bisector-g1 tm-bisector-g2 tm-bisector-g3 tm-bisector-g4', 'alt-circum': 'alt-circum-g1 alt-circum-g2 alt-circum-g3 alt-circum-g4' }),
    'luyen-them-hinh-khoi': T({ 'box-cube': 'box-cube-g1 box-cube-g2 box-cube-g3 box-cube-g4', 'prism-faces': 'prism-faces-g1 prism-faces-g2 prism-faces-g3 prism-faces-g4', 'prism-volume': 'prism-volume-g1 prism-volume-g2 prism-volume-g3 prism-volume-g4' }),
    /* Ôn tập kỹ năng Toán 7 (drills/toan7-on-tap.js, nguồn cau-de-toan7.md): mỗi kỹ năng 2 câu <kỹ năng>-de1, -de2. */
    'luyen-on-so-huu-ti': T({ 'r-sign': 'r-sign-de1 r-sign-de2', 'r-frac': 'r-frac-de1 r-frac-de2', 'r-order': 'r-order-de1 r-order-de2', 'pow-sign': 'pow-sign-de1 pow-sign-de2', 'pow-rules': 'pow-rules-de1 pow-rules-de2', 'pow-value': 'pow-value-de1 pow-value-de2', 'ot-order': 'ot-order-de1 ot-order-de2', 'ot-move': 'ot-move-de1 ot-move-de2' }),
    'luyen-on-so-thuc': T({ 'real-sqrt': 'real-sqrt-de1 real-sqrt-de2', 'real-sets': 'real-sets-de1 real-sets-de2', 'real-line': 'real-line-de1 real-line-de2', 'real-round': 'real-round-de1 real-round-de2' }),
    'luyen-on-goc-song-song': T({ 'ang-pair': 'ang-pair-de1 ang-pair-de2', 'ang-proof': 'ang-proof-de1 ang-proof-de2', 'ang-bisect': 'ang-bisect-de1 ang-bisect-de2', 'par-pairs': 'par-pairs-de1 par-pairs-de2', 'par-test': 'par-test-de1 par-test-de2' }),
    'luyen-on-tam-giac': T({ 'cong-sum': 'cong-sum-de1 cong-sum-de2', 'cong-case': 'cong-case-de1 cong-case-de2', 'rt-case': 'rt-case-de1 rt-case-de2', 'rt-angle': 'rt-angle-de1 rt-angle-de2', 'iso-angle': 'iso-angle-de1 iso-angle-de2', 'iso-axis': 'iso-axis-de1 iso-axis-de2' }),
    'luyen-on-du-lieu': T({ 'data-kind': 'data-kind-de1 data-kind-de2', 'data-pie': 'data-pie-de1 data-pie-de2', 'data-line': 'data-line-de1 data-line-de2' }),
    'luyen-on-hoc-ky-2': T({ 'pop-check': 'pop-check-de1 pop-check-de2', 'tm-tell': 'tm-tell-de1 tm-tell-de2', 'alt-foot': 'alt-foot-de1 alt-foot-de2' }),
    /* Ôn tập kỹ năng Hoá học 7 (drills/hoahoc7-on-tap.js, nguồn cau-de-khtn7/cau-de-hoa7.md): mỗi kỹ năng 2 câu <kỹ năng>-de1, -de2. */
    'luyen-on-nguyen-tu': T({ 'c7-atom-parts': 'c7-atom-parts-de1 c7-atom-parts-de2', 'c7-atom-mass': 'c7-atom-mass-de1 c7-atom-mass-de2', 'c7-element-id': 'c7-element-id-de1 c7-element-id-de2', 'c7-npk-element': 'c7-npk-element-de1 c7-npk-element-de2', 'c7-npk-mass': 'c7-npk-mass-de1 c7-npk-mass-de2', 'c7-element-table': 'c7-element-table-de1 c7-element-table-de2', 'c7-table-layout': 'c7-table-layout-de1 c7-table-layout-de2' }),
    'luyen-on-phan-tu-lien-ket': T({ 'c7-substance': 'c7-substance-de1 c7-substance-de2', 'c7-bond-model': 'c7-bond-model-de1 c7-bond-model-de2', 'c7-substance-properties': 'c7-substance-properties-de1 c7-substance-properties-de2', 'c7-bond-ion': 'c7-bond-ion-de1 c7-bond-ion-de2', 'c7-bond-share': 'c7-bond-share-de1 c7-bond-share-de2' }),
    'luyen-on-hoa-tri': T({ 'c7-valence-read': 'c7-valence-read-de1 c7-valence-read-de2', 'c7-formula-build': 'c7-formula-build-de1 c7-formula-build-de2', 'c7-mass-percent': 'c7-mass-percent-de1 c7-mass-percent-de2', 'c7-valence-from-formula': 'c7-valence-from-formula-de1 c7-valence-from-formula-de2', 'c7-formula-write-ratio': 'c7-formula-write-ratio-de1 c7-formula-write-ratio-de2', 'c7-formula-check-error': 'c7-formula-check-error-de1 c7-formula-check-error-de2' }),
    /* Ôn tập Tự nhiên và Xã hội 3 bản hình (drills/tnxh3-on-tap.js, nguồn cau-de-tnxh3/): mỗi bài một bộ, mỗi kỹ năng 2 câu <kỹ năng>-de1, -de2. Trò chơi (games) không gắn kỹ năng. */
    'luyen-on-tnxh3-plant-parts': T({ 's3-pp-parts': 's3-pp-parts-de1 s3-pp-parts-de2', 's3-pp-needs': 's3-pp-needs-de1 s3-pp-needs-de2', 's3-pp-care': 's3-pp-care-de1 s3-pp-care-de2' }),
    'luyen-on-tnxh3-animal-parts': T({ 's3-ap-cover': 's3-ap-cover-de1 s3-ap-cover-de2', 's3-ap-move': 's3-ap-move-de1 s3-ap-move-de2', 's3-ap-apply': 's3-ap-apply-de1 s3-ap-apply-de2' }),
    'luyen-on-tnxh3-use-wisely': T({ 's3-uw-use': 's3-uw-use-de1 s3-uw-use-de2', 's3-uw-save': 's3-uw-save-de1 s3-uw-save-de2', 's3-uw-apply': 's3-uw-apply-de1 s3-uw-apply-de2' }),
    'luyen-on-tnxh3-digestion': T({ 's3-dg-path': 's3-dg-path-de1 s3-dg-path-de2', 's3-dg-care': 's3-dg-care-de1 s3-dg-care-de2', 's3-dg-habit': 's3-dg-habit-de1 s3-dg-habit-de2' }),
    'luyen-on-tnxh3-circulation': T({ 's3-cr-flow': 's3-cr-flow-de1 s3-cr-flow-de2', 's3-cr-pulse': 's3-cr-pulse-de1 s3-cr-pulse-de2' }),
    'luyen-on-tnxh3-nervous': T({ 's3-nv-parts': 's3-nv-parts-de1 s3-nv-parts-de2', 's3-nv-protect': 's3-nv-protect-de1 s3-nv-protect-de2', 's3-nv-apply': 's3-nv-apply-de1 s3-nv-apply-de2' }),
    'luyen-on-tnxh3-harmful': T({ 's3-hm-know': 's3-hm-know-de1 s3-hm-know-de2', 's3-hm-say-no': 's3-hm-say-no-de1 s3-hm-say-no-de2', 's3-hm-apply': 's3-hm-apply-de1 s3-hm-apply-de2' }),
    'luyen-on-tnxh3-directions': T({ 's3-dr-four': 's3-dr-four-de1 s3-dr-four-de2', 's3-dr-map': 's3-dr-map-de1 s3-dr-map-de2', 's3-dr-apply': 's3-dr-apply-de1 s3-dr-apply-de2' }),
    'luyen-on-tnxh3-day-night': T({ 's3-dn-spin': 's3-dn-spin-de1 s3-dn-spin-de2', 's3-dn-time': 's3-dn-time-de1 s3-dn-time-de2', 's3-dn-apply': 's3-dn-apply-de1 s3-dn-apply-de2' }),
    'luyen-on-tnxh3-climate-zones': T({ 's3-cz-map': 's3-cz-map-de1 s3-cz-map-de2', 's3-cz-zones': 's3-cz-zones-de1 s3-cz-zones-de2', 's3-cz-apply': 's3-cz-apply-de1 s3-cz-apply-de2' }),
    'luyen-on-tnxh3-landforms': T({ 's3-lf-land': 's3-lf-land-de1 s3-lf-land-de2', 's3-lf-water': 's3-lf-water-de1 s3-lf-water-de2' }),
    'luyen-on-tnxh3-materials': T({ 's3-mt-props': 's3-mt-props-de1 s3-mt-props-de2', 's3-mt-test': 's3-mt-test-de1 s3-mt-test-de2', 's3-mt-apply': 's3-mt-apply-de1 s3-mt-apply-de2' }),
    'luyen-on-tnxh3-states': T({ 's3-st-three': 's3-st-three-de1 s3-st-three-de2', 's3-st-change': 's3-st-change-de1 s3-st-change-de2', 's3-st-apply': 's3-st-apply-de1 s3-st-apply-de2' }),
    'luyen-on-tnxh3-heat': T({ 's3-ht-flow': 's3-ht-flow-de1 s3-ht-flow-de2', 's3-ht-safe': 's3-ht-safe-de1 s3-ht-safe-de2', 's3-ht-apply': 's3-ht-apply-de1 s3-ht-apply-de2' }),
    'luyen-on-tnxh3-static': T({ 's3-sc-rub': 's3-sc-rub-de1 s3-sc-rub-de2', 's3-sc-storm': 's3-sc-storm-de1 s3-sc-storm-de2', 's3-sc-apply': 's3-sc-apply-de1 s3-sc-apply-de2' }),
    /* Ôn tập kỹ năng Vật lý 7 (drills/vatly7-on-tap.js, nguồn cau-de-ly7.md): mỗi kỹ năng 2 câu <kỹ năng>-de1, -de2. */
    'luyen-on-ly7-phuong-phap-chuyen-dong': T({ 'p7-method-plan': 'p7-method-plan-de1 p7-method-plan-de2', 'p7-method-data': 'p7-method-data-de1 p7-method-data-de2', 'p7-speed-calc': 'p7-speed-calc-de1 p7-speed-calc-de2', 'p7-speed-graph': 'p7-speed-graph-de1 p7-speed-graph-de2', 'p7-te-expr': 'p7-te-expr-de1 p7-te-expr-de2', 'p7-te-value': 'p7-te-value-de1 p7-te-value-de2', 'p7-road-safety': 'p7-road-safety-de1 p7-road-safety-de2', 'p7-force-friction': 'p7-force-friction-de1 p7-force-friction-de2' }),
    'luyen-on-ly7-am': T({ 'p7-sound-travel': 'p7-sound-travel-de1 p7-sound-travel-de2', 'p7-sound-pitch': 'p7-sound-pitch-de1 p7-sound-pitch-de2', 'p7-echo': 'p7-echo-de1 p7-echo-de2', 'p7-noise': 'p7-noise-de1 p7-noise-de2', 'p7-nm-threshold': 'p7-nm-threshold-de1 p7-nm-threshold-de2', 'p7-nm-graph': 'p7-nm-graph-de1 p7-nm-graph-de2' }),
    'luyen-on-ly7-anh-sang': T({ 'p7-light-beam': 'p7-light-beam-de1 p7-light-beam-de2', 'p7-shadow': 'p7-shadow-de1 p7-shadow-de2', 'p7-reflect-law': 'p7-reflect-law-de1 p7-reflect-law-de2', 'p7-mirror': 'p7-mirror-de1 p7-mirror-de2', 'p7-ps-path': 'p7-ps-path-de1 p7-ps-path-de2', 'p7-ps-tilt': 'p7-ps-tilt-de1 p7-ps-tilt-de2' }),
    'luyen-on-ly7-tu': T({ 'p7-cw-compass': 'p7-cw-compass-de1 p7-cw-compass-de2', 'p7-cw-triangle': 'p7-cw-triangle-de1 p7-cw-triangle-de2', 'p7-et-ratio': 'p7-et-ratio-de1 p7-et-ratio-de2', 'p7-et-limits': 'p7-et-limits-de1 p7-et-limits-de2', 'p7-magnet-poles': 'p7-magnet-poles-de1 p7-magnet-poles-de2', 'p7-magnet-field': 'p7-magnet-field-de1 p7-magnet-field-de2', 'p7-em-design': 'p7-em-design-de1 p7-em-design-de2', 'p7-em-poles': 'p7-em-poles-de1 p7-em-poles-de2' })
  };

  /* "Con đang ở đâu?": per course, the clusters asked first (in this order), each with the skills it checks. A cluster is used only if
   * each of its skills has a check question for the start and at least two other questions left for practice and a later re-check
   * (KL.todayPath.placementPlan enforces it). Toán 3 starts with numbers and operations to 100 000; Toán 7 with clusters of "Hôm nay học gì?". */
  var clusters = {
    vatly7: [
      { id: 'motion', name: { vi: 'Tốc độ', en: 'Speed' }, skills: ['p7-speed-calc', 'p7-speed-graph'] },
      { id: 'sound', name: { vi: 'Âm', en: 'Sound' }, skills: ['p7-sound-travel', 'p7-sound-pitch'] },
      { id: 'light', name: { vi: 'Ánh sáng', en: 'Light' }, skills: ['p7-shadow', 'p7-reflect-law'] },
      { id: 'magnets', name: { vi: 'Từ', en: 'Magnetism' }, skills: ['p7-magnet-field', 'p7-em-design'] }
    ],
    hoahoc7: [
      { id: 'atoms', name: { vi: 'Nguyên tử và nguyên tố', en: 'Atoms and elements' }, skills: ['c7-atom-parts', 'c7-element-id'] },
      { id: 'periodic', name: { vi: 'Bảng tuần hoàn', en: 'Periodic table' }, skills: ['c7-table-layout'] },
      { id: 'bonds', name: { vi: 'Liên kết', en: 'Bonding' }, skills: ['c7-bond-ion', 'c7-bond-share'] },
      { id: 'formulas', name: { vi: 'Công thức hóa học', en: 'Chemical formulas' }, skills: ['c7-valence-from-formula', 'c7-formula-write-ratio', 'c7-formula-check-error', 'c7-valence-read', 'c7-formula-build'] }
    ],
    toan1: [
      { id: 'num1', name: { vi: 'Đếm và so sánh đến 10', en: 'Counting and comparing to 10' }, skills: ['m1-n10-count', 'm1-cm-pair'] },
      { id: 'ops1', name: { vi: 'Tách gộp và cộng trừ trong phạm vi 10', en: 'Part-whole and adding/subtracting within 10' }, skills: ['m1-pw-split', 'm1-as-ops'] }
    ],
    tnxh1: [
      { id: 'senses1', name: { vi: 'Năm giác quan', en: 'Five senses' }, skills: ['s1-sn-organs', 's1-sn-safe'] }
    ],
    tnxh3: [
      { id: 'living3', name: { vi: 'Cây xanh, động vật và cơ thể người', en: 'Plants, animals and human body' }, skills: ['s3-pp-parts', 's3-ap-move', 's3-uw-use', 's3-dg-path', 's3-cr-flow', 's3-nv-parts', 's3-hm-know'] },
      { id: 'earth3', name: { vi: 'Trái Đất, khí hậu và địa hình', en: 'Earth, climate zones and landforms' }, skills: ['s3-dr-four', 's3-dn-spin', 's3-cz-map', 's3-lf-land'] },
      { id: 'matter3', name: { vi: 'Vật liệu, ba thể, nhiệt và điện', en: 'Materials, states, heat and static' }, skills: ['s3-mt-props', 's3-st-three', 's3-ht-flow', 's3-sc-rub'] }
    ],
    toan3: [
      { id: 'n100k', name: { vi: 'Các số đến 100 000', en: 'Numbers to 100 000' }, skills: ['n5-read', 'n5-compare', 'n5-round'] },
      { id: 'as100k', name: { vi: 'Cộng, trừ trong phạm vi 100 000', en: 'Adding and subtracting within 100 000' }, skills: ['o5-add', 'o5-sub', 'o5-story'] },
      { id: 'md100k', name: { vi: 'Nhân, chia trong phạm vi 100 000', en: 'Multiplying and dividing within 100 000' }, skills: ['m5-mul', 'm5-div', 'm5-story'] }
    ],
    toan7: [
      { id: 'rational', name: { vi: 'Số hữu tỉ', en: 'Rational numbers' }, skills: ['r-sign', 'r-frac', 'r-order'] },
      { id: 'proportion', name: { vi: 'Tỉ lệ thức và đại lượng tỉ lệ', en: 'Proportions' }, skills: ['prop-cross', 'pq-direct', 'pq-inverse'] },
      { id: 'polynomial', name: { vi: 'Biểu thức đại số và đa thức', en: 'Algebraic expressions and polynomials' }, skills: ['poly-value', 'poly-collect', 'pop-addsub'] }
    ],
    toan4: [
      { id: 'num4', name: { vi: 'Số lớn, so sánh và làm tròn', en: 'Big numbers, comparing and rounding' }, skills: ['m4-bn-read', 'm4-cr-cmp', 'm4-cr-round'] },
      { id: 'frac4', name: { vi: 'Phân số và biểu thức chứa chữ', en: 'Fractions and expressions' }, skills: ['m4-fr-def', 'm4-ex-val', 'm4-ex-apply'] },
      { id: 'ang4', name: { vi: 'Góc và đo góc', en: 'Angles and measuring' }, skills: ['m4-an-kinds', 'm4-an-meas'] }
    ],
    khoahoc4: [
      { id: 'water4', name: { vi: 'Nước và vòng tuần hoàn nước', en: 'Water and water cycle' }, skills: ['s4-wt-props', 's4-wc-cycle'] },
      { id: 'air4', name: { vi: 'Không khí và gió', en: 'Air and wind' }, skills: ['s4-ar-props', 's4-wn-cause'] }
    ],
    toan5: [
      { id: 'dec5', name: { vi: 'Số thập phân và đơn vị diện tích', en: 'Decimals and area units' }, skills: ['m5-dc-place', 'm5-au-units'] },
      { id: 'spd5', name: { vi: 'Vận tốc, quãng đường và thời gian', en: 'Speed, distance and time' }, skills: ['m5-sp-calc', 'm5-sp-motion'] }
    ],
    khoahoc5: [
      { id: 'matter5', name: { vi: 'Đất và hỗn hợp, dung dịch', en: 'Soil, mixtures and solutions' }, skills: ['s5-sl-comp', 's5-mx-sep'] },
      { id: 'flower5', name: { vi: 'Hoa, thụ phấn và tạo quả', en: 'Flowers, pollination and fruit' }, skills: ['s5-fl-parts', 's5-fl-poll'] }
    ],
    toan6: [
      { id: 'num6', name: { vi: 'Luỹ thừa, chia hết và số nguyên tố', en: 'Powers, divisibility and primes' }, skills: ['m6-pw-def', 'm6-dv-rules', 'm6-pr-factor', 'm6-gl-gcd'] },
      { id: 'int-frac6', name: { vi: 'Số nguyên, phân số và phần trăm', en: 'Integers, fractions and percents' }, skills: ['m6-in-ops', 'm6-fr-cmp', 'm6-pc-calc'] },
      { id: 'sym6', name: { vi: 'Tính đối xứng của hình phẳng', en: 'Symmetry of plane shapes' }, skills: ['m6-sy-axis', 'm6-sy-apply'] }
    ],
    vatly6: [
      { id: 'meas6', name: { vi: 'Đo độ dài, khối lượng và nhiệt độ', en: 'Measuring length, mass and temperature' }, skills: ['p6-ms-tool', 'p6-ms-read', 'p6-ms-apply'] },
      { id: 'spring6', name: { vi: 'Lực và lò xo', en: 'Force and springs' }, skills: ['p6-sp-force', 'p6-sp-scale', 'p6-sp-apply'] },
      { id: 'moon6', name: { vi: 'Các pha của Mặt Trăng', en: 'Phases of the Moon' }, skills: ['p6-mn-light', 'p6-mn-phases', 'p6-mn-apply'] }
    ],
    hoahoc6: [
      { id: 'states6', name: { vi: 'Các thể của chất và sự chuyển thể', en: 'States of matter and changes' }, skills: ['c6-st-props', 'c6-st-change', 'c6-st-apply'] },
      { id: 'air6', name: { vi: 'Oxygen và không khí', en: 'Oxygen and air' }, skills: ['c6-ox-comp', 'c6-ox-role', 'c6-ox-apply'] }
    ],
    toan8: [
      { id: 'poly8', name: { vi: 'Đa thức và hằng đẳng thức', en: 'Polynomials and identities' }, skills: ['m8-pl-terms', 'm8-id-square', 'm8-po-mul', 'm8-cb-binom'] },
      { id: 'factor-frac', name: { vi: 'Phân tích nhân tử và phân thức', en: 'Factoring and algebraic fractions' }, skills: ['m8-fc-common', 'm8-fa-cond', 'm8-fo-addsub'] },
      { id: 'eq-func', name: { vi: 'Phương trình và hàm số bậc nhất', en: 'Linear equations and functions' }, skills: ['m8-le-solve', 'm8-wp-setup', 'm8-fg-coords', 'm8-lf-graph', 'm8-sl-calc'] },
      { id: 'pythagoras', name: { vi: 'Định lí Pythagore', en: 'Pythagoras theorem' }, skills: ['m8-py-theorem', 'm8-py-apply'] }
    ],
    toan9: [
      { id: 'sys9', name: { vi: 'Hệ hai phương trình bậc nhất', en: 'Linear systems' }, skills: ['m9-ls-concept', 'm9-ls-solve', 'm9-ls-apply'] },
      { id: 'sqrt9', name: { vi: 'Căn bậc hai', en: 'Square roots' }, skills: ['m9-sr-def', 'm9-sr-ops', 'm9-sr-apply'] },
      { id: 'quad9', name: { vi: 'Phương trình bậc hai', en: 'Quadratic equations' }, skills: ['m9-qd-disc', 'm9-qd-apply'] },
      { id: 'circle9', name: { vi: 'Góc nội tiếp và đường tròn', en: 'Inscribed angles' }, skills: ['m9-ia-def', 'm9-ia-apply'] }
    ],
    vatly9: [
      { id: 'mech9', name: { vi: 'Động năng, thế năng và cơ năng', en: 'Mechanical energy' }, skills: ['p9-me-forms', 'p9-me-transfer', 'p9-me-apply'] },
      { id: 'refr9', name: { vi: 'Khúc xạ ánh sáng', en: 'Refraction of light' }, skills: ['p9-rf-law', 'p9-rf-index', 'p9-rf-apply'] }
    ],
    hoahoc9: [
      { id: 'metals9', name: { vi: 'Tính chất chung của kim loại', en: 'Properties of metals' }, skills: ['c9-mt-series', 'c9-mt-apply'] }
    ],
    sinhhoc6: [
      { id: 'cells', name: { vi: 'Tế bào', en: 'Cells' }, skills: ['b6-cl-size', 'b6-cl-parts', 'b6-cl-plant-animal'] },
      { id: 'cell-division', name: { vi: 'Lớn lên và sinh sản tế bào', en: 'Cell growth and division' }, skills: ['b6-cd-process', 'b6-cd-math', 'b6-cd-meaning'] },
      { id: 'classification', name: { vi: 'Phân loại và khoá lưỡng phân', en: 'Classification and keys' }, skills: ['b6-cf-ranks', 'b6-cf-kingdoms', 'b6-cf-key'] }
    ],
    sinhhoc9: [
      { id: 'mendel', name: { vi: 'Di truyền Mendel', en: 'Mendelian inheritance' }, skills: ['b9-mn-gamete', 'b9-mn-cross'] }
    ],
    vatly8: [
      { id: 'density', name: { vi: 'Khối lượng riêng', en: 'Density' }, skills: ['p8-dn-concept', 'p8-dn-units-calc', 'p8-dn-measure'] },
      { id: 'pressure', name: { vi: 'Áp suất', en: 'Pressure' }, skills: ['p8-pr-concept', 'p8-pr-calc', 'p8-pr-apply'] },
      { id: 'lever', name: { vi: 'Moment lực và đòn bẩy', en: 'Moment and levers' }, skills: ['p8-lv-moment', 'p8-lv-balance'] },
      { id: 'circuits', name: { vi: 'Mạch điện và dòng điện', en: 'Circuits and current' }, skills: ['p8-cr-loop', 'p8-cr-dir'] }
    ],
    hoahoc8: [
      { id: 'reactions', name: { vi: 'Phản ứng hoá học', en: 'Chemical reactions' }, skills: ['c8-rx-change', 'c8-rx-atoms', 'c8-rx-energy'] },
      { id: 'mole', name: { vi: 'Mol và tỉ khối chất khí', en: 'Moles and gas density' }, skills: ['c8-ml-mass', 'c8-ml-vol', 'c8-ml-density'] },
      { id: 'acids-bases', name: { vi: 'Acid, base và thang pH', en: 'Acids, bases and pH' }, skills: ['c8-ab-ph', 'c8-ab-react'] }
    ],
    sinhhoc8: [
      { id: 'movement', name: { vi: 'Hệ vận động', en: 'Locomotor system' }, skills: ['b8-mv-structure', 'b8-mv-lever', 'b8-mv-health'] },
      { id: 'digestion', name: { vi: 'Dinh dưỡng và tiêu hoá', en: 'Nutrition and digestion' }, skills: ['b8-dg-organs', 'b8-dg-process', 'b8-dg-nutrition'] },
      { id: 'circulation', name: { vi: 'Máu và hệ tuần hoàn', en: 'Blood and circulation' }, skills: ['b8-cr-blood', 'b8-cr-vessels', 'b8-cr-loops'] },
      { id: 'breathing', name: { vi: 'Hệ hô hấp', en: 'Respiratory system' }, skills: ['b8-br-airway', 'b8-br-ventilate', 'b8-br-exchange'] },
      { id: 'excretion', name: { vi: 'Hệ bài tiết', en: 'Excretory system' }, skills: ['b8-ex-role', 'b8-ex-pathway', 'b8-ex-health'] },
      { id: 'nerves', name: { vi: 'Hệ thần kinh và giác quan', en: 'Nervous system and senses' }, skills: ['b8-ns-pathway', 'b8-ns-eye-ear', 'b8-ns-protect'] },
      { id: 'hormones', name: { vi: 'Hệ nội tiết', en: 'Endocrine system' }, skills: ['b8-hm-glands', 'b8-hm-compare', 'b8-hm-health'] },
      { id: 'skin', name: { vi: 'Da và điều hoà thân nhiệt', en: 'Skin and thermoregulation' }, skills: ['b8-st-skin', 'b8-st-thermo', 'b8-st-care'] },
      { id: 'reproduction', name: { vi: 'Sinh sản ở người', en: 'Human reproduction' }, skills: ['b8-rp-organs', 'b8-rp-process', 'b8-rp-health'] },
      { id: 'pop-comm', name: { vi: 'Quần thể và quần xã', en: 'Populations and communities' }, skills: ['b8-pc-distinguish', 'b8-pc-pop-traits', 'b8-pc-comm-traits'] },
      { id: 'ecosystem', name: { vi: 'Hệ sinh thái và lưới thức ăn', en: 'Ecosystems and food webs' }, skills: ['b8-ec-components', 'b8-ec-chains', 'b8-ec-web-balance'] },
      { id: 'environment', name: { vi: 'Cân bằng tự nhiên và môi trường', en: 'Natural balance and environment' }, skills: ['b8-en-balance', 'b8-en-impact', 'b8-en-protect'] }
    ]
  };

  var sinh8 = [
    S('b8-mv-structure', 'b8-movement', 'cấu tạo hệ vận động và thành phần hoá học của xương', 'locomotor system parts and bone composition', 'b8-mv-c1 b8-mv-p1 b8-mv-p2 b8-mv-p3'),
    S('b8-mv-lever', 'b8-movement', 'cơ chế co cơ kiểu đòn bẩy và nối với Vật lí 8', 'lever-like muscle action and Physics 8 link', 'b8-mv-c2 b8-mv-p4 b8-mv-p5 b8-mv-a2 b8-mv-whatif-cast-joint'),
    S('b8-mv-health', 'b8-movement', 'phòng cong vẹo cột sống, loãng xương và sơ cứu gãy xương', 'preventing scoliosis, osteoporosis and fracture first aid', 'b8-mv-p6 b8-mv-a1 b8-mv-a3 b8-mv-a4'),
    S('b8-dg-organs', 'b8-digestion', 'cấu tạo ống tiêu hoá và các tuyến tiêu hoá', 'digestive tract and glands', 'c-liver p-route p-sort p-count p-stomach-error'),
    S('b8-dg-process', 'b8-digestion', 'tiêu hoá cơ học, hoá học và hấp thụ ở ruột non', 'mechanical, chemical digestion and absorption', 'c-revise-starch c-oil p-bile p-smooth p-chem-where a-chew a-reaction a-to-circulation'),
    S('b8-dg-nutrition', 'b8-digestion', 'bữa ăn cân đối và vệ sinh an toàn thực phẩm', 'balanced diet and food safety', 'c-tray p-fibre a-minh a-boil'),
    S('b8-cr-blood', 'b8-circulation', 'thành phần máu và chức năng tế bào máu', 'blood components and blood cell jobs', 'c-clot p-cell-jobs a-pus a-heart-habits'),
    S('b8-cr-vessels', 'b8-circulation', 'cấu tạo tim, van tim và ba loại mạch máu', 'heart structure, valves and blood vessels', 'c-pa p-artery-error p-leaky-valve p-narrow p-thick-wall a-artery-wall'),
    S('b8-cr-loops', 'b8-circulation', 'hai vòng tuần hoàn và phối hợp trao đổi khí', 'two circulations and gas transport link', 'c-revise-model c-one-loop p-systemic-order p-oxygen-sort p-heart-passes a-run-pulse a-breath-link'),
    S('b8-br-airway', 'b8-breathing', 'đường dẫn khí và bảo vệ hệ hô hấp', 'airways and protecting the respiratory system', 'c-nose p-path p-volume a-smoke'),
    S('b8-br-ventilate', 'b8-breathing', 'cơ hoành, lồng ngực và cơ chế hít vào, thở ra', 'diaphragm, chest and breathing mechanics', 'c-diaphragm p-sort p-lung-error p-hole'),
    S('b8-br-exchange', 'b8-breathing', 'trao đổi khí ở phổi, tế bào và nối với tuần hoàn', 'gas exchange in lungs, cells and circulation link', 'c-revise-model c-tissue p-exhaled p-hold p-stuffy a-circulation a-glucose a-run a-altitude'),
    S('b8-ex-role', 'b8-excretion', 'vai trò hệ bài tiết và các cơ quan tham gia', 'role of excretion and organs involved', 'c-organs p-sort-organs p-error a-dialysis'),
    S('b8-ex-pathway', 'b8-excretion', 'đường đi nước tiểu và phân biệt thận với bóng đái', 'urine pathway and kidneys vs bladder', 'c-kidney-bladder p-path p-whatif p-filter a-circulation b8-exc-err-no-reabsorb b8-exc-whatif-one-kidney-path'),
    S('b8-ex-health', 'b8-excretion', 'phòng bệnh sỏi thận và bảo vệ hệ bài tiết', 'preventing kidney stones and protecting kidneys', 'p-stones a-water a-hold-urine'),
    S('b8-ns-pathway', 'b8-nerves-senses', 'cấu tạo hệ thần kinh và đường truyền tín hiệu', 'nervous system parts and signal pathway', 'c-parts p-order-signal p-sort-ns p-whatif a-hot-pan b8-ns-whatif-blind-bag'),
    S('b8-ns-eye-ear', 'b8-nerves-senses', 'thu nhận ánh sáng ở mắt và âm thanh ở tai', 'receiving light in the eye and sound in the ear', 'c-eye-path p-myopia p-ear-order a-sound-link'),
    S('b8-ns-protect', 'b8-nerves-senses', 'bảo vệ hệ thần kinh, giác quan và tránh chất gây nghiện', 'protecting nerves, senses and avoiding addiction', 'p-error a-addict a-eye-care'),
    S('b8-hm-glands', 'b8-hormones', 'nhận biết tuyến nội tiết và vai trò hormone', 'identifying endocrine glands and hormone roles', 'b8-hm-c1 b8-hm-p1 b8-hm-p2 b8-hm-p3 b8-hm-whatif-calm-reading'),
    S('b8-hm-compare', 'b8-hormones', 'phân biệt đường truyền hormone và thần kinh', 'comparing hormonal and nervous signaling', 'b8-hm-c2 b8-hm-p4 b8-hm-p5 b8-hm-a2 b8-hm-apply-stage-adrenaline'),
    S('b8-hm-health', 'b8-hormones', 'phòng tránh bệnh đái tháo đường và bướu cổ', 'preventing diabetes and iodine-deficiency goitre', 'b8-hm-p6 b8-hm-a1 b8-hm-a3 b8-hm-a4'),
    S('b8-st-skin', 'b8-skin-temperature', 'cấu tạo 3 lớp và vai trò của da', '3 skin layers and roles of skin', 'b8-st-c1 b8-st-p1 b8-st-p4 b8-st-p5'),
    S('b8-st-thermo', 'b8-skin-temperature', 'cơ chế điều hoà thân nhiệt khi nóng và lạnh', 'thermoregulation in hot and cold weather', 'b8-st-c2 b8-st-c3-model b8-st-p2 b8-st-p3 b8-st-p7-humid b8-st-a2 b8-st-a5-fan'),
    S('b8-st-care', 'b8-skin-temperature', 'bảo vệ da và phòng chống nóng, lạnh', 'skin care and hot/cold protection', 'b8-st-p6 b8-st-a1 b8-st-a3 b8-st-a4'),
    S('b8-rp-organs', 'b8-reproduction', 'cơ quan sinh dục nam, nữ và chức năng chính', 'male and female reproductive organs and roles', 'b8-rp-c1 b8-rp-p1 b8-rp-p2 b8-rp-p3'),
    S('b8-rp-process', 'b8-reproduction', 'thụ tinh, thụ thai, chu kì kinh nguyệt và nối với nội tiết', 'fertilisation, implantation, menstrual cycle and hormone link', 'b8-rp-c2 b8-rp-p4 b8-rp-p5 b8-rp-a2'),
    S('b8-rp-health', 'b8-reproduction', 'nguyên tắc tránh thai và bảo vệ sức khoẻ sinh sản vị thành niên', 'contraception principles and adolescent reproductive health', 'b8-rp-p6 b8-rp-a1 b8-rp-a3 b8-rp-a4'),
    S('b8-pc-distinguish', 'b8-populations-communities', 'phân biệt quần thể và quần xã sinh vật', 'distinguishing populations and communities', 'b8-pc-c1 b8-pc-p1 b8-pc-p4 b8-pc-a2'),
    S('b8-pc-pop-traits', 'b8-populations-communities', 'đặc trưng mật độ, kích thước và tháp tuổi quần thể', 'population density, size and age pyramids', 'b8-pc-c2 b8-pc-p2 b8-pc-p5 b8-pc-a1 b8-pc-chk-rabbit-table b8-pc-whatif-cabbage-area b8-pc-apply-fish-season'),
    S('b8-pc-comm-traits', 'b8-populations-communities', 'độ đa dạng loài, loài ưu thế và loài đặc trưng trong quần xã', 'species diversity, dominant and characteristic species', 'b8-pc-p3 b8-pc-p6 b8-pc-a3 b8-pc-a4'),
    S('b8-ec-components', 'b8-ecosystem', 'quần thể, quần xã, hệ sinh thái và ba nhóm sinh vật', 'levels of organisation and ecosystem roles', 'p-roles p-ecosystem p-no-decomposers a-compost a-levels-link'),
    S('b8-ec-chains', 'b8-ecosystem', 'chuỗi thức ăn, chiều mũi tên và bậc tiêu thụ', 'food chains, arrow direction and consumer levels', 'c-arrow p-arrow-error p-pond-order p-level a-photosynthesis'),
    S('b8-ec-web-balance', 'b8-ecosystem', 'lưới thức ăn, cân bằng tự nhiên và đa dạng sinh học', 'food webs, natural balance and biodiversity', 'c-spray p-no-frogs a-natural-enemy a-diverse b8-eco-whatif-drought-rice'),
    S('b8-en-balance', 'b8-environment', 'cân bằng tự nhiên và khống chế sinh học', 'natural balance and biological control', 'b8-en-c1 b8-en-p1 b8-en-p2 b8-en-a1 b8-en-whatif-duck-snails'),
    S('b8-en-impact', 'b8-environment', 'tác động của con người, ô nhiễm và biến đổi khí hậu', 'human impact, pollution and climate change', 'b8-en-c2 b8-en-p4 b8-en-p6 b8-en-a4 b8-en-err-instant-recovery'),
    S('b8-en-protect', 'b8-environment', 'chọn biện pháp bảo vệ môi trường và động vật hoang dã', 'choosing environmental and wildlife protection actions', 'b8-en-p3 b8-en-p5 b8-en-a2 b8-en-a3'),
    S('b8-bo-parts', 'b8-body-overview', 'các phần, các lớp và khoang cơ thể', 'body parts, layers and cavities', 'b8bo-c1 b8bo-p4 b8bo-a3'),
    S('b8-bo-organs', 'b8-body-overview', 'cơ quan thuộc hệ cơ quan nào', 'which system each organ belongs to', 'b8bo-p1 b8bo-p2 b8bo-a2'),
    S('b8-bo-systems', 'b8-body-overview', 'sự phối hợp các hệ cơ quan', 'how organ systems work together', 'b8bo-p3 b8bo-p5 b8bo-p6 b8bo-a1'),
    S('b8-ho-internal', 'b8-homeostasis', 'thành phần môi trường trong', 'parts of the internal environment', 'b8ho-c1 b8ho-p5 b8ho-a3'),
    S('b8-ho-balance', 'b8-homeostasis', 'cân bằng môi trường trong và vai trò của thận', 'keeping the internal balance and the kidneys’ role', 'b8ho-p2 b8ho-p6 b8ho-a2'),
    S('b8-ho-tests', 'b8-homeostasis', 'đọc kết quả xét nghiệm glucose, uric acid', 'reading glucose and uric acid test results', 'b8ho-p1 b8ho-p3 b8ho-p4 b8ho-a1'),
    S('b8-ef-habitat', 'b8-ecological-factors', 'các loại môi trường sống', 'types of habitat', 'b8ef-p1 b8ef-p4 b8ef-p5'),
    S('b8-ef-factors', 'b8-ecological-factors', 'nhân tố sinh thái vô sinh và hữu sinh', 'abiotic and biotic factors', 'b8ef-c1 b8ef-a2 b8ef-a3'),
    S('b8-ef-limits', 'b8-ecological-factors', 'giới hạn sinh thái', 'ecological tolerance limits', 'b8ef-p2 b8ef-p3 b8ef-p6 b8ef-a1'),
    S('b8-bi-concept', 'b8-biosphere', 'khái niệm sinh quyển và các nhóm khu sinh học', 'the biosphere and its biome groups', 'b8bi-a2 b8bi-a3 b8bi-p5 b8bi-a1'),
    S('b8-bi-land', 'b8-biosphere', 'các khu sinh học trên cạn', 'land biomes', 'b8bi-c1 b8bi-p3 b8bi-p6'),
    S('b8-bi-water', 'b8-biosphere', 'khu sinh học nước ngọt và biển', 'freshwater and marine biomes', 'b8bi-p1 b8bi-p2 b8bi-p4')
  ];


  var sinh6 = [
    S('b6-cl-size', 'b6-cells', 'kích thước tế bào và quan sát bằng kính hiển vi', 'cell sizes and observing under a microscope', 'c-eye p-which-eye p-size-order p-cells-in-mm'),
    S('b6-cl-parts', 'b6-cells', 'ba thành phần chính, tế bào nhân sơ và nhân thực', 'three main cell parts, prokaryotic and eukaryotic cells', 'c-nucleoid p-sort p-wall-error p-no-wall a-handwash'),
    S('b6-cl-plant-animal', 'b6-cells', 'phân biệt tế bào thực vật, động vật và lục lạp', 'comparing plant and animal cells and chloroplasts', 'c-chloro a-model a-stack a-green b6-cl-apply-root-cell'),
    S('b6-cd-process', 'b6-cell-division', 'sự lớn lên, phân chia tế bào và nối với cấu tạo tế bào', 'cell growth, division and link to cell parts', 'p-steps p-grow-or-divide p-connect-parts p-no-divide'),
    S('b6-cd-math', 'b6-cell-division', 'tính số tế bào sau các lần phân chia', 'calculating cell counts after repeated divisions', 'c-four p-six p-five p-reach'),
    S('b6-cd-meaning', 'b6-cell-division', 'ý nghĩa sinh sản tế bào trong lớn lên và hàn gắn vết thương', 'role of cell division in growth and healing', 'c-adult a-scratch a-breakfast a-soup'),
    S('b6-lc-slide', 'b6-lab-cells', 'làm tiêu bản và lấy nét kính hiển vi', 'making slides and focusing a microscope', 'b6lc-c1 b6lc-p1 b6lc-p2 b6lc-p3 b6lc-a1 b6lc-a3'),
    S('b6-lc-organisms', 'b6-lab-cells', 'nhận ra tế bào, cơ thể đơn bào và đa bào khi quan sát', 'recognising cells, single-celled and multicellular organisms', 'b6lc-c2 b6lc-p4 b6lc-p5 b6lc-p6 b6lc-a2'),
    S('b6-cf-ranks', 'b6-classification', 'bậc phân loại sinh vật và cách viết tên khoa học', 'taxonomic ranks and scientific naming', 'c-rank p-order p-error p-related'),
    S('b6-cf-kingdoms', 'b6-classification', 'năm giới sinh vật và nối với cấu tạo tế bào', 'five kingdoms of life and link to cell structure', 'p-kingdom p-bacteria a-names a-mushroom'),
    S('b6-cf-key', 'b6-classification', 'xây dựng và sử dụng khoá lưỡng phân', 'building and using dichotomous keys', 'c-split p-whatif p-split p-count a-walk'),
    S('b6-or-cells', 'b6-organisms', 'cơ thể đơn bào và đa bào', 'unicellular and multicellular organisms', 'b6or-p1 b6or-p2 b6or-a2 b6or-a3'),
    S('b6-or-levels', 'b6-organisms', 'các cấp độ tổ chức cơ thể', 'levels of body organisation', 'b6or-w1 b6or-w2 b6or-p3 b6or-p4 b6or-p5 b6or-p6 b6or-a1'),
    S('b6-ba-structure', 'b6-bacteria', 'hình dạng và cấu tạo vi khuẩn', 'shape and structure of bacteria', 'b6ba-w1 b6ba-p1 b6ba-p2 b6ba-p4'),
    S('b6-ba-roles', 'b6-bacteria', 'vai trò của vi khuẩn và phòng bệnh', 'roles of bacteria and disease prevention', 'b6ba-w2 b6ba-p3 b6ba-p5 b6ba-p6 b6ba-a1 b6ba-a2 b6ba-a3'),
    S('b6-vi-structure', 'b6-viruses', 'cấu tạo và hình dạng virus', 'virus structure and shapes', 'b6vi-w1 b6vi-p1 b6vi-p4 b6vi-p6'),
    S('b6-vi-roles', 'b6-viruses', 'vai trò của virus và phòng bệnh', 'roles of viruses and disease prevention', 'b6vi-w2 b6vi-p2 b6vi-p3 b6vi-p5 b6vi-a1 b6vi-a2 b6vi-a3'),
    S('b6-pf-protists', 'b6-protists-fungi', 'nguyên sinh vật và bệnh do chúng gây ra', 'protists and the diseases they cause', 'b6pf-w2 b6pf-p1 b6pf-p2 b6pf-p4 b6pf-a3'),
    S('b6-pf-fungi', 'b6-protists-fungi', 'nấm: đa dạng, vai trò và an toàn', 'fungi: diversity, roles and safety', 'b6pf-w1 b6pf-p3 b6pf-p5 b6pf-p6 b6pf-a1 b6pf-a2'),
    S('b6-lm-yoghurt', 'b6-lab-microbes', 'làm sữa chua: nhiệt độ ủ và vai trò vi khuẩn lactic', 'making yoghurt: incubation temperature and lactic bacteria', 'b6lm-c2 b6lm-p1 b6lm-p2 b6lm-p3 b6lm-a1'),
    S('b6-lm-observe', 'b6-lab-microbes', 'quan sát nguyên sinh vật, nấm và an toàn với mốc', 'observing protists and fungi safely', 'b6lm-c1 b6lm-p4 b6lm-p5 b6lm-p6 b6lm-a2 b6lm-a3'),
    S('b6-pl-groups', 'b6-plants', 'nhận biết các nhóm thực vật', 'recognising plant groups', 'b6pl-w1 b6pl-w2 b6pl-p1 b6pl-p2 b6pl-p3 b6pl-a3'),
    S('b6-pl-roles', 'b6-plants', 'vai trò và tác hại của thực vật', 'roles and harms of plants', 'b6pl-p4 b6pl-p5 b6pl-p6 b6pl-a1 b6pl-a2'),
    S('b6-an-groups', 'b6-animals', 'nhận biết các nhóm động vật', 'recognising animal groups', 'b6an-w1 b6an-w2 b6an-p1 b6an-p2 b6an-p3 b6an-p5'),
    S('b6-an-roles', 'b6-animals', 'vai trò và tác hại của động vật', 'roles and harms of animals', 'b6an-p4 b6an-p6 b6an-a1 b6an-a2 b6an-a3'),
    S('b6-bd-what', 'b6-biodiversity', 'đa dạng sinh học và nơi sống', 'biodiversity and habitats', 'b6bd-w1 b6bd-w2 b6bd-p1 b6bd-p2 b6bd-p4'),
    S('b6-bd-protect', 'b6-biodiversity', 'vai trò và bảo vệ đa dạng sinh học', 'value and protection of biodiversity', 'b6bd-p3 b6bd-p5 b6bd-p6 b6bd-a1 b6bd-a2 b6bd-a3'),
    S('b6-lf-groups', 'b6-lab-field', 'nhận biết nhóm thực vật, động vật qua mẫu thật', 'identifying plant and animal groups from samples', 'b6lf-c1 b6lf-p5 b6lf-p6 b6lf-a2'),
    S('b6-lf-fieldwork', 'b6-lab-field', 'dụng cụ, ghi chép và an toàn khi đi thực địa', 'tools, records and safety on field trips', 'b6lf-c2 b6lf-p1 b6lf-p2 b6lf-p3 b6lf-p4 b6lf-a1 b6lf-a3')
  ];
  var sinh9 = [
    S('b9-mn-gamete', 'b9-mendel', 'quy luật phân li, giao tử và alen trội lặn', 'law of segregation, gametes and dominant/recessive alleles', 'check-gamete hidden ratio green b9-men-whatif-parent-dominant'),
    S('b9-mn-cross', 'b9-mendel', 'phép lai phân tích, tỉ lệ 3:1 và xác suất đời con', 'test crosses, 3:1 ratios and offspring probability', 'unknown-yellow test-cross sample'),
    S('b9-dh-cross', 'b9-dihybrid', 'lai hai cặp tính trạng, tỉ lệ 9 : 3 : 3 : 1', 'dihybrid cross, 9 : 3 : 3 : 1 ratio', 'b9dh-c1 b9dh-p1 b9dh-p3 b9dh-p4 b9dh-a2'),
    S('b9-dh-assort', 'b9-dihybrid', 'phân li độc lập và biến dị tổ hợp', 'independent assortment and recombination', 'b9dh-c2 b9dh-p2 b9dh-p5 b9dh-p6 b9dh-a1 b9dh-a3'),
    S('b9-gi-terms', 'b9-genetics-intro', 'thuật ngữ di truyền: tính trạng, gene, kiểu gene, kiểu hình', 'genetics terms: trait, gene, genotype, phenotype', 'b9gi-chk1 b9gi-chk2 b9gi-p1 b9gi-p2 b9gi-a1 b9gi-a3'),
    S('b9-gi-method', 'b9-genetics-intro', 'phương pháp và kí hiệu lai của Mendel', 'Mendel’s method and cross notation', 'b9gi-p3 b9gi-p4 b9gi-p5 b9gi-p6 b9gi-a2'),
    S('b9-dg-structure', 'b9-dna-gene', 'cấu trúc DNA, RNA và gene', 'structure of DNA, RNA and genes', 'b9dg-chk1 b9dg-chk2 b9dg-p3 b9dg-p5 b9dg-p6 b9dg-a2 b9dg-a3'),
    S('b9-dg-copy', 'b9-dna-gene', 'tái bản DNA và phiên mã', 'DNA replication and transcription', 'b9dg-p1 b9dg-p2 b9dg-p4 b9dg-a1'),
    S('b9-tm-translation', 'b9-translation-mutation', 'mã di truyền, dịch mã, gene đến tính trạng', 'genetic code, translation, gene to trait', 'b9tm-c1 b9tm-p1 b9tm-p2 b9tm-p4 b9tm-p6'),
    S('b9-tm-mutation', 'b9-translation-mutation', 'đột biến gene: dạng, nguyên nhân, ý nghĩa', 'gene mutations: types, causes, significance', 'b9tm-c2 b9tm-p3 b9tm-p5 b9tm-a1 b9tm-a2 b9tm-a3'),
    S('b9-cd-chromosomes', 'b9-chromosomes-division', 'nhiễm sắc thể và bộ nhiễm sắc thể', 'chromosomes and chromosome sets', 'b9cd-c1 b9cd-p2 b9cd-p5'),
    S('b9-cd-division', 'b9-chromosomes-division', 'nguyên phân và giảm phân', 'mitosis and meiosis', 'b9cd-c2 b9cd-p1 b9cd-p3 b9cd-p4 b9cd-p6 b9cd-a1 b9cd-a2 b9cd-a3'),
    S('b9-sl-sex', 'b9-sex-linkage', 'NST giới tính và xác định giới tính', 'sex chromosomes and sex determination', 'b9sl-c1 b9sl-p1 b9sl-p2 b9sl-p3 b9sl-p6 b9sl-a1 b9sl-a2 b9sl-a3'),
    S('b9-sl-linkage', 'b9-sex-linkage', 'di truyền liên kết', 'genetic linkage', 'b9sl-c2 b9sl-p4 b9sl-p5'),
    S('b9-cm-types', 'b9-chromosome-mutation', 'các dạng đột biến NST', 'types of chromosome mutation', 'b9cm-c1 b9cm-c2 b9cm-p1 b9cm-p3 b9cm-p4 b9cm-p5'),
    S('b9-cm-roles', 'b9-chromosome-mutation', 'nguyên nhân, tác hại và vai trò của đột biến NST', 'causes, harm and uses of chromosome mutation', 'b9cm-p2 b9cm-p6 b9cm-a1 b9cm-a2 b9cm-a3'),
    S('b9-hg-human', 'b9-human-genetics', 'bệnh, tật di truyền ở người và phòng tránh', 'inherited diseases and prevention', 'b9hg-c1 b9hg-p1 b9hg-p3 b9hg-p4 b9hg-p6 b9hg-a3'),
    S('b9-hg-tech', 'b9-human-genetics', 'công nghệ di truyền và ứng dụng', 'genetic technology and its uses', 'b9hg-c2 b9hg-p2 b9hg-p5 b9hg-a1 b9hg-a2'),
    S('b9-ev-selection', 'b9-evolution', 'chọn lọc tự nhiên, nhân tạo và cơ chế tiến hoá', 'natural and artificial selection, evolution', 'b9ev-c1 b9ev-p1 b9ev-p2 b9ev-p3 b9ev-p5 b9ev-a1 b9ev-a2 b9ev-a3'),
    S('b9-ev-history', 'b9-evolution', 'phát sinh sự sống và loài người', 'origin of life and of humans', 'b9ev-c2 b9ev-p4 b9ev-p6')
  ];

  var ly8 = [
    S('p8-dn-concept', 'p8-density', 'ý nghĩa khối lượng riêng và phân biệt với khối lượng', 'meaning of density vs mass', 'c-same p-meaning p-cut p-error p-sort'),
    S('p8-dn-units-calc', 'p8-density', 'công thức D = m/V và đổi đơn vị khối lượng riêng', 'D = m/V formula and density unit conversion', 'c-units p-calc p-same-mass a-tank p8-den-whatif-swap-copper'),
    S('p8-dn-measure', 'p8-density', 'đo khối lượng riêng và nhận biết vật liệu', 'measuring density and identifying materials', 'p-steps a-ring a-bottle a-connect'),
    S('p8-pr-concept', 'p8-pressure', 'ý nghĩa áp suất và vai trò lực ép, diện tích tiếp xúc', 'meaning of pressure, force and contact area', 'c-double p-meaning p-stack p-foot p-friction'),
    S('p8-pr-calc', 'p8-pressure', 'công thức p = F/S và đổi đơn vị diện tích', 'p = F/S formula and area unit conversion', 'c-convert p-error p-order p-box a-feet'),
    S('p8-pr-apply', 'p8-pressure', 'tăng, giảm áp suất trong đời sống và nối với khối lượng riêng', 'increasing or reducing pressure in daily life', 'p-sort a-ski a-pin a-density'),
    S('p8-lv-moment', 'p8-lever', 'moment lực và cánh tay đòn làm vật quay', 'moment of a force and lever arm', 'c-arm p-through p-double a-door'),
    S('p8-lv-balance', 'p8-lever', 'cân bằng đòn bẩy và ứng dụng đời sống', 'balancing levers and everyday applications', 'p-balance p-direction a-wheelbarrow p8-lev-whatif-left-closer p8-lev-apply-park-seesaw'),
    S('p8-cr-loop', 'p8-circuits', 'mạch điện kín, nguồn điện và công tắc', 'closed circuits, power source and switches', 'check-path one-contact torch power p8-cir-whatif-remove-bulb p8-cir-apply-led-polarity'),
    S('p8-cr-dir', 'p8-circuits', 'chiều dòng điện quy ước, kí hiệu mạch và chiều electron', 'conventional current, circuit symbols and electron flow', 'reverse symbol electrons'),
    S('p8-ch-transfer', 'p8-charges', 'nhiễm điện do cọ xát và sự dịch chuyển electron', 'charging by rubbing and electron transfer', 'p8ch-chk1 p8ch-p1 p8ch-a1 p8ch-a2'),
    S('p8-ch-force', 'p8-charges', 'hút, đẩy giữa các vật nhiễm điện', 'attraction and repulsion between charged objects', 'p8ch-p2 p8ch-p3 p8ch-p4'),
    S('p8-ce-effects', 'p8-current-effects', 'các tác dụng nhiệt, phát sáng, hoá học, sinh lí của dòng điện', 'heating, light, chemical and physiological effects of current', 'p8ce-chk1 p8ce-p1 p8ce-p3 p8ce-a2'),
    S('p8-ce-use', 'p8-current-effects', 'lợi ích, tác hại và an toàn khi dùng điện', 'benefits, harms and electrical safety', 'p8ce-p2 p8ce-p4 p8ce-a1 p8ce-a3'),
    S('p8-me-connect', 'p8-meters', 'mắc ampe kế nối tiếp, vôn kế song song', 'connecting ammeters in series and voltmeters in parallel', 'p8me-chk1 p8me-p1 p8me-p3 p8me-p4'),
    S('p8-me-values', 'p8-meters', 'đơn vị, số ghi trên thiết bị và điện áp an toàn', 'units, device ratings and safe voltage', 'p8me-p2 p8me-a1 p8me-a2 p8me-a3'),
    S('p8-te-internal', 'p8-thermal-energy', 'nội năng và chuyển động phân tử', 'internal energy and particle motion', 'p8te-chk1 p8te-p1 p8te-a1 p8te-a2'),
    S('p8-te-measure', 'p8-thermal-energy', 'năng lượng nhiệt theo lượng chất và cách đo', 'thermal energy, amount of matter and measuring it', 'p8te-p2 p8te-p3 p8te-p4 p8te-a3'),
    S('p8-ht-ways', 'p8-heat-transfer', 'dẫn nhiệt, đối lưu, bức xạ nhiệt', 'conduction, convection and radiation', 'p8ht-chk1 p8ht-p1 p8ht-p2 p8ht-p3'),
    S('p8-ht-use', 'p8-heat-transfer', 'vận dụng truyền nhiệt trong đời sống', 'using heat transfer in daily life', 'p8ht-p4 p8ht-a1 p8ht-a2 p8ht-a3'),
    S('p8-tx-rule', 'p8-thermal-expansion', 'chất rắn, lỏng, khí nở ra khi nóng, co lại khi lạnh', 'solids, liquids and gases expand when heated', 'p8tx-chk1 p8tx-p1 p8tx-p4'),
    S('p8-tx-use', 'p8-thermal-expansion', 'ứng dụng và tác hại của sự nở vì nhiệt', 'uses and problems of thermal expansion', 'p8tx-p2 p8tx-p3 p8tx-a1 p8tx-a2 p8tx-a3'),
    S('p8-fp-liquid', 'p8-fluid-pressure', 'áp suất chất lỏng và sự truyền áp suất', 'liquid pressure and transmission of pressure', 'p8fp-chk1 p8fp-p1 p8fp-p4 p8fp-p5'),
    S('p8-fp-air', 'p8-fluid-pressure', 'áp suất khí quyển và ứng dụng', 'atmospheric pressure and its uses', 'p8fp-chk2 p8fp-p2 p8fp-p3 p8fp-a1 p8fp-a2 p8fp-a3'),
    S('p8-bu-force', 'p8-buoyancy', 'tính lực đẩy Archimedes F_A = d·V', 'computing buoyant force F_A = d·V', 'p8bu-chk1 p8bu-p1 p8bu-p2 p8bu-p4'),
    S('p8-bu-float', 'p8-buoyancy', 'điều kiện vật nổi, chìm và ứng dụng', 'floating, sinking and their uses', 'p8bu-chk2 p8bu-p3 p8bu-a1 p8bu-a2 p8bu-a3')
  ];
  var hoa8 = [
    S('c8-rx-change', 'c8-reactions', 'phân biệt biến đổi vật lí và biến đổi hoá học', 'physical vs chemical changes', 'c-dry p-sort p-signs p-bubbles a-egg-lard c8-rx-whatif-water-soda'),
    S('c8-rx-atoms', 'c8-reactions', 'bảo toàn số nguyên tử và viết phương trình chữ', 'conservation of atoms and word equations', 'c-methane p-ash-error p-steps p-excess p-count a-methane'),
    S('c8-rx-energy', 'c8-reactions', 'phản ứng toả nhiệt và phản ứng thu nhiệt', 'exothermic and endothermic reactions', 'c-baking a-rust a-kiln'),
    S('c8-ml-mass', 'c8-mole', 'mol, khối lượng mol và tính số mol từ khối lượng', 'moles, molar mass and mass-mole conversion', 'c-o2-mass p-units p-swap p-moles-co2 p-particles a-nh3'),
    S('c8-ml-vol', 'c8-mole', 'thể tích mol chất khí ở đkc và nối với phản ứng hoá học', 'molar gas volume at RTP and link to reactions', 'c-n2-volume p-liquid-error p-same-volume p-steps a-co2-mass a-water-mol'),
    S('c8-ml-density', 'c8-mole', 'tỉ khối chất khí và an toàn khí trong đời sống', 'relative gas density and gas safety', 'c-ch4-air a-gas-leak a-well'),
    S('c8-ab-ph', 'c8-acids-bases', 'thang pH và nhận biết môi trường acid, base, trung tính', 'pH scale and identifying acidic, basic and neutral solutions', 'check-ph p-ph-order a-garden a-paper c8-ab-whatif-pure-water c8-ab-apply-unlabeled'),
    S('c8-ab-react', 'c8-acids-bases', 'ion đặc trưng của acid, base và phản ứng trung hoà', 'characteristic ions of acids, bases and neutralisation', 'p-base p-ions p-neutralise'),
    S('c8-so-conc', 'c8-solutions', 'độ tan, nồng độ phần trăm, nồng độ mol và pha dung dịch', 'solubility, percent and molar concentration, making solutions', 'c8so-chk1 c8so-p1 c8so-p2 c8so-p3 c8so-p4 c8so-a1 c8so-a2 c8so-a3'),
    S('c8-cv-law', 'c8-conservation', 'định luật bảo toàn khối lượng', 'law of conservation of mass', 'c8cv-chk1 c8cv-p3 c8cv-p4 c8cv-a2 c8cv-a3'),
    S('c8-cv-equation', 'c8-conservation', 'lập và đọc ý nghĩa phương trình hoá học', 'writing and reading chemical equations', 'c8cv-p1 c8cv-p2 c8cv-a1'),
    S('c8-st-calc', 'c8-stoichiometry', 'tính lượng chất theo phương trình hoá học', 'calculating amounts from chemical equations', 'c8st-p1 c8st-p2 c8st-p4'),
    S('c8-st-yield', 'c8-stoichiometry', 'hiệu suất phản ứng', 'reaction yield', 'c8st-chk1 c8st-p3 c8st-a1 c8st-a2 c8st-a3'),
    S('c8-rr-factors', 'c8-reaction-rate', 'các yếu tố ảnh hưởng tốc độ phản ứng', 'factors affecting reaction rate', 'c8rr-p1 c8rr-p2 c8rr-p3 c8rr-a1 c8rr-a3'),
    S('c8-rr-catalyst', 'c8-reaction-rate', 'chất xúc tác', 'catalysts', 'c8rr-chk1 c8rr-p4 c8rr-a2'),
    S('c8-ox-kind', 'c8-oxides', 'nhận biết, gọi tên và phân loại oxide', 'identifying, naming and classifying oxides', 'c8ox-chk1 c8ox-p1 c8ox-p2 c8ox-p4'),
    S('c8-ox-react', 'c8-oxides', 'tính chất hoá học và ứng dụng của oxide', 'reactions and uses of oxides', 'c8ox-p3 c8ox-a1 c8ox-a2 c8ox-a3'),
    S('c8-sa-name', 'c8-salts', 'công thức, tên gọi và tính tan của muối', 'formulas, names and solubility of salts', 'c8sa-chk1 c8sa-p1 c8sa-p3 c8sa-p4'),
    S('c8-sa-react', 'c8-salts', 'phản ứng và điều chế muối', 'reactions and preparation of salts', 'c8sa-p2 c8sa-a1 c8sa-a2 c8sa-a3'),
    S('c8-fe-npk', 'c8-fertilizers', 'vai trò N, P, K và đọc nhãn phân bón', 'roles of N, P, K and reading fertilizer labels', 'c8fe-chk1 c8fe-p2 c8fe-p4 c8fe-a2'),
    S('c8-fe-safe', 'c8-fertilizers', 'bón phân đúng cách và bảo vệ môi trường', 'using fertilizers safely for the environment', 'c8fe-p1 c8fe-p3 c8fe-a1 c8fe-a3'),
    S('c8-ls-chem', 'c8-lab-safety', 'đọc nhãn và dùng hoá chất, dụng cụ an toàn', 'reading labels and handling chemicals and glassware safely', 'c8ls-c1 c8ls-p1 c8ls-p2 c8ls-p3 c8ls-p4'),
    S('c8-ls-elec', 'c8-lab-safety', 'dùng thiết bị điện trong phòng thí nghiệm an toàn', 'using lab electrical equipment safely', 'c8ls-p5 c8ls-p6 c8ls-a1 c8ls-a2')
  ];

  var toan8 = [
    S('m8-pl-terms', 'm8-polynomials', 'đơn thức đồng dạng, hệ số và phần biến', 'like terms, coefficients and variable parts', 'c-degree p-like p-error p-coef'),
    S('m8-pl-degree', 'm8-polynomials', 'thu gọn đa thức và tìm bậc của đa thức', 'simplifying polynomials and finding degree', 'c-poly-degree p-whatif p-degree p-steps m8-poly-whatif-change-coef'),
    S('m8-pl-value', 'm8-polynomials', 'tính giá trị đa thức trong bài toán thực tế', 'evaluating polynomials in real-world problems', 'p-value a-area a-sales a-frame'),
    S('m8-id-square', 'm8-identities', 'bình phương của một tổng và một hiệu', 'square of a sum and of a difference', 'c-plus c-minus p-forget p-minus p-like'),
    S('m8-id-diff', 'm8-identities', 'hiệu hai bình phương và tính nhẩm nhanh', 'difference of squares and mental calculation', 'c-mental p-sort p-negative p-99'),
    S('m8-id-apply', 'm8-identities', 'vận dụng hằng đẳng thức bậc hai vào hình và bài toán', 'applying quadratic identities to areas and problems', 'p-order a-plot a-pond a-books m8-id-whatif-plot-2m m8-id-apply-tarp-area'),
    S('m8-po-addsub', 'm8-poly-ops', 'cộng, trừ đa thức và quy tắc đổi dấu ngoặc', 'adding and subtracting polynomials with sign rules', 'c-sub p-flip p-whatif a-extra a-extra-10'),
    S('m8-po-mul', 'm8-poly-ops', 'nhân đơn thức, đa thức và thu gọn kết quả', 'multiplying monomials and polynomials', 'c-mul p-pow p-connect p-expand a-cloth'),
    S('m8-po-div', 'm8-poly-ops', 'chia đa thức cho đơn thức và điều kiện chia hết', 'dividing a polynomial by a monomial', 'c-div p-divisible p-order p-div a-money'),
    S('m8-cb-binom', 'm8-cubes', 'lập phương của một tổng và một hiệu', 'cube of a sum and of a difference', 'c-plus c-minus p-forget p-minus p-layer'),
    S('m8-cb-sumdiff', 'm8-cubes', 'tổng và hiệu hai lập phương', 'sum and difference of two cubes', 'c-sum p-sort p-swap p-mixup p-21'),
    S('m8-cb-apply', 'm8-cubes', 'vận dụng hằng đẳng thức lập phương vào thể tích', 'applying cubic identities to volume problems', 'p-order a-shell a-rubik a-clay'),
    S('m8-py-theorem', 'm8-pythagoras', 'nhận biết cạnh huyền và dùng định lí Pythagore', 'identifying hypotenuse and Pythagoras theorem', 'check-hypotenuse hypotenuse sum double'),
    S('m8-py-apply', 'm8-pythagoras', 'định lí Pythagore đảo và tính độ dài thực tế', 'converse of Pythagoras and practical lengths', 'converse ladder screen m8-py-apply-carpenter-frame m8-py-whatif-screen-20'),
    S('m8-pr-classic', 'm8-probability', 'tính xác suất bằng tỉ số kết quả thuận lợi khi đồng khả năng', 'probability as favourable over equally likely outcomes', 'm8pr-chk1 m8pr-p1 m8pr-p2 m8pr-p3'),
    S('m8-pr-experiment', 'm8-probability', 'xác suất thực nghiệm và ước lượng', 'experimental probability and estimating', 'm8pr-p4 m8pr-p5 m8pr-a1 m8pr-a2 m8pr-a3'),
    S('m8-sm-cases', 'm8-similar', 'ba trường hợp đồng dạng của tam giác', 'the three similarity tests for triangles', 'm8sm-chk1 m8sm-p2 m8sm-p5'),
    S('m8-sm-ratio', 'm8-similar', 'tỉ số đồng dạng và tính độ dài', 'scale factor and finding lengths', 'm8sm-p1 m8sm-p3 m8sm-p4 m8sm-a1 m8sm-a2'),
    S('m8-sr-right', 'm8-similar-right', 'tam giác vuông đồng dạng', 'similar right triangles', 'm8sr-chk1 m8sr-p1 m8sr-p4 m8sr-a1'),
    S('m8-sr-figures', 'm8-similar-right', 'hình đồng dạng và phóng to, thu nhỏ', 'similar figures, enlarging and shrinking', 'm8sr-p2 m8sr-p3 m8sr-a2'),
    S('m8-pm-area', 'm8-pyramids', 'trung đoạn và diện tích xung quanh hình chóp đều', 'slant height and lateral area of a regular pyramid', 'm8py-chk1 m8py-p1 m8py-p2 m8py-a1'),
    S('m8-pm-volume', 'm8-pyramids', 'thể tích hình chóp đều', 'volume of a regular pyramid', 'm8py-p3 m8py-p4 m8py-a2'),
    S('m8-qu-angles', 'm8-quadrilaterals', 'tổng các góc của tứ giác', 'angle sum of a quadrilateral', 'm8qu-c1 m8qu-p1 m8qu-p3 m8qu-a2'),
    S('m8-qu-isotrap', 'm8-quadrilaterals', 'tính chất và dấu hiệu hình thang cân', 'isosceles trapezoid properties and tests', 'm8qu-p2 m8qu-p4 m8qu-p5 m8qu-p6 m8qu-a1'),
    S('m8-pa-props', 'm8-parallelogram', 'tính chất hình bình hành', 'properties of a parallelogram', 'm8pa-c1 m8pa-p1 m8pa-p3 m8pa-p5 m8pa-p6'),
    S('m8-pa-signs', 'm8-parallelogram', 'dấu hiệu nhận biết hình bình hành', 'tests for a parallelogram', 'm8pa-p2 m8pa-p4 m8pa-a1 m8pa-a2'),
    S('m8-rr-rect', 'm8-rect-rhombus-square', 'hình chữ nhật: tính chất và dấu hiệu', 'rectangles: properties and tests', 'm8rr-c1 m8rr-p1 m8rr-p5 m8rr-a1'),
    S('m8-rr-rhsq', 'm8-rect-rhombus-square', 'hình thoi, hình vuông: tính chất và dấu hiệu', 'rhombuses and squares: properties and tests', 'm8rr-p2 m8rr-p3 m8rr-p4 m8rr-p6 m8rr-a2'),
    S('m8-th-direct', 'm8-thales', 'định lí Thalès và hệ quả: tính độ dài', 'Thales’ theorem and corollary: finding lengths', 'm8th-p1 m8th-p2 m8th-p5 m8th-p6 m8th-a1 m8th-a2'),
    S('m8-th-converse', 'm8-thales', 'tỉ số đoạn thẳng và định lí Thalès đảo', 'segment ratios and the converse of Thales’ theorem', 'm8th-c1 m8th-p3 m8th-p4 m8th-a3'),
    S('m8-ml-props', 'm8-midline', 'tính chất đường trung bình của tam giác', 'properties of a triangle midline', 'm8ml-c1 m8ml-p1 m8ml-p2 m8ml-p4 m8ml-p5'),
    S('m8-ml-use', 'm8-midline', 'dùng đường trung bình để chứng minh và đo đạc', 'using midlines to prove and measure', 'm8ml-p3 m8ml-p6 m8ml-a1 m8ml-a2 m8ml-a3'),
    S('m8-ab-ratio', 'm8-angle-bisector', 'tính chất đường phân giác: tính độ dài', 'angle bisector property: finding lengths', 'm8ab-p1 m8ab-p2 m8ab-p3 m8ab-a1 m8ab-a2'),
    S('m8-ab-reason', 'm8-angle-bisector', 'lập luận với đường phân giác', 'reasoning with angle bisectors', 'm8ab-c1 m8ab-p4 m8ab-p5 m8ab-p6 m8ab-a3'),
    S('m8-dc-collect', 'm8-data-charts', 'phân loại dữ liệu và chọn mẫu đại diện', 'classifying data and representative samples', 'm8dc-c1 m8dc-p1 m8dc-p5 m8dc-a3'),
    S('m8-dc-chart', 'm8-data-charts', 'chọn, đọc và phân tích biểu đồ', 'choosing, reading and analysing charts', 'm8dc-p2 m8dc-p3 m8dc-p4 m8dc-p6 m8dc-a1 m8dc-a2'),
    S('m8-fc-common', 'm8-factoring', 'đặt nhân tử chung và đổi dấu tạo nhân tử chung', 'taking out common factors and flipping signs', 'c-tich c-common p-factor p-forget p-bracket p-flip'),
    S('m8-fc-group', 'm8-factoring', 'nhóm hạng tử và dùng hằng đẳng thức để phân tích', 'grouping terms and factoring with identities', 'c-group c-identity p-sort p-identity p-connect'),
    S('m8-fc-apply', 'm8-factoring', 'dùng phân tích nhân tử để tìm nghiệm và tính nhanh', 'using factoring to solve equations and compute', 'p-roots a-path a-bill a-ball a-connect'),
    S('m8-fa-cond', 'm8-fractions-alg', 'nhận biết phân thức đại số và điều kiện xác định', 'identifying algebraic fractions and domain', 'c-notfrac c-value p-error p-dom'),
    S('m8-fa-equal', 'm8-fractions-alg', 'hai phân thức bằng nhau và tính chất cơ bản', 'equal algebraic fractions and cancellation', 'c-equal p-equal p-whatif p-connect'),
    S('m8-fa-apply', 'm8-fractions-alg', 'tính giá trị và rút gọn phân thức đại số', 'evaluating and reducing algebraic fractions', 'p-value a-race a-reduce a-quiz m8-fa-whatif-x-zero m8-fa-apply-shirt-avg'),
    S('m8-fo-addsub', 'm8-fractions-alg-ops', 'quy đồng mẫu thức và cộng trừ phân thức', 'finding common denominators and adding/subtracting fractions', 'check-same-den check-mtc check-sign p-same-add p-mtc-choose p-diff-add'),
    S('m8-fo-muldiv', 'm8-fractions-alg-ops', 'nhân, chia phân thức và xử lí dấu ngoặc', 'multiplying, dividing fractions and handling signs', 'check-mult check-fast p-mtc-sign p-bracket p-div-error p-classify-op'),
    S('m8-fo-apply', 'm8-fractions-alg-ops', 'rút gọn biểu thức phân thức và bài toán chuyển động', 'simplifying fraction expressions and motion problems', 'p-fast a-boat a-mult-poly a-domain a-bracket-order a-value'),
    S('m8-le-form', 'm8-linear-eq', 'nhận biết phương trình bậc nhất một ẩn và nghiệm', 'identifying linear equations and solutions', 'c-form c-sol p-form p-sol p-order'),
    S('m8-le-solve', 'm8-linear-eq', 'chuyển vế, bỏ ngoặc và khử mẫu giải phương trình', 'transposing, expanding brackets and clearing denominators', 'c-transpose c-clear p-error p-whatif p-connect p-clear m8-le-whatif-change-term'),
    S('m8-le-apply', 'm8-linear-eq', 'vận dụng phương trình bậc nhất vào thực tế', 'applying linear equations to real problems', 'a-rate a-rate-num a-taxi a-temp'),
    S('m8-wp-setup', 'm8-word-problems', 'chọn ẩn, đặt điều kiện và lập bảng đại lượng', 'choosing unknowns, conditions and quantity tables', 'check-unknown check-table p-condition p-minutes'),
    S('m8-wp-solve', 'm8-word-problems', 'lập và giải phương trình từ bài toán có lời văn', 'setting up and solving word-problem equations', 'p-equation p-interest p-solve p-answer-time m8-wp-whatif-car-120'),
    S('m8-wp-check', 'm8-word-problems', 'đối chiếu điều kiện nghiệm và trả lời bài toán', 'checking roots against conditions and answering', 'a-connect a-choose-short a-check-root a-salary a-shopping'),
    S('m8-fg-func', 'm8-functions-graphs', 'khái niệm hàm số, bảng giá trị và tính f(x)', 'function concept, value tables and computing f(x)', 'c-func c-value c-table p-func-table p-value'),
    S('m8-fg-coords', 'm8-functions-graphs', 'mặt phẳng toạ độ, đọc toạ độ điểm và đồ thị', 'coordinate plane, reading points and graphs', 'c-coords p-read p-coords p-ongraph p-quarter'),
    S('m8-fg-apply', 'm8-functions-graphs', 'nối phương trình với đồ thị và đọc biểu đồ thực tế', 'linking equations to graphs and real charts', 'p-connect p-whatif a-chart a-drive a-plant m8-fg-apply-walk-rest'),
    S('m8-lf-form', 'm8-linear-function', 'nhận biết hàm số bậc nhất y = ax + b và hệ số a, b', 'identifying linear functions y = ax + b and a, b', 'check-linear-form which-linear coefficients value m8-lf-whatif-value-a'),
    S('m8-lf-graph', 'm8-linear-function', 'đồ thị đường thẳng và kiểm tra điểm thuộc đồ thị', 'straight-line graphs and testing points', 'table-error on-graph tilt-what-if solve-for-x bus-graph'),
    S('m8-lf-apply', 'm8-linear-function', 'lập công thức hàm bậc nhất cho tình huống đời sống', 'modelling real situations with linear functions', 'taxi bus-distance shirts phone-bill'),
    S('m8-sl-calc', 'm8-slope', 'đọc và tính hệ số góc a từ đồ thị hoặc hai điểm', 'reading and computing slope a from graphs or two points', 'check-rise-run graph-slope two-points table-slope formula-a'),
    S('m8-sl-lines', 'm8-slope', 'nhận biết hai đường thẳng song song, cắt nhau và góc tạo với Ox', 'parallel vs intersecting lines and angle with x-axis', 'write-equation angle-sign predict-flatten pairs-classify parallel-m'),
    S('m8-sl-apply', 'm8-slope', 'ý nghĩa thực tế của hệ số góc và tung độ gốc b', 'real-world meaning of slope and y-intercept', 'taxi ramp bus-down shift-b')
  ];

  /* Yêu cầu cần đạt (Chương trình GDPT 2018, môn Khoa học tự nhiên, lớp 7, phần Vật lý và Hoá học).
   * NGUYÊN VĂN Chương trình giáo dục phổ thông môn Khoa học tự nhiên (ban hành kèm Thông tư 32/2018/TT-BGDĐT), bảng
   * "Nội dung | Yêu cầu cần đạt" của lớp 7; đối chiếu ngày 10/12/2026 với bản PDF của Bộ đăng lại tại
   * cm.pek.edu.vn/uploads/page/11_-ct_khoa-hoc-tu-nhien.pdf và bản HTML tại accgroup.vn/thong-tu-32-2018-mon-khtn
   * (hai bản khớp từng chữ; bản HTML dùng gạch nối "-" ở chỗ bản PDF dùng "–", app giữ dấu của bản PDF). Một mã cho mỗi
   * ô "Nội dung" có yêu cầu, theo thứ tự của văn bản; mã do app đặt. Ô Tốc độ, Âm thanh, Ánh sáng, Từ mỗi ô gộp nhiều
   * gạch nội dung; content nối các gạch bằng "; ". Chủ đề Phân tử có ba ô con (phân tử, liên kết, hoá trị). Mỗi gạch đầu
   * dòng (– hoặc +) của cột yêu cầu là một câu trong vi, giữ nguyên chữ, dấu và lỗi của bản gốc (như "Nêu được được" trong
   * K7-LIENKET-1). K6-LUC-1 là ô "Lực" của bảng lớp 6 cùng văn bản, chỉ để gắn bài ôn ma sát p7-force-friction.
   * tools/skill-coverage.js báo mã nào chưa có kỹ năng. */
  var yccdKhtn7 = {
    vatly7: [
    Y('K7-MODAU-1', 'Mở đầu', 'Mở đầu', [
      'Trình bày và vận dụng được một số phương pháp và kĩ năng trong học tập môn Khoa học tự nhiên:',
      'Phương pháp tìm hiểu tự nhiên;',
      'Thực hiện được các kĩ năng tiến trình: quan sát, phân loại, liên kết, đo, dự báo;',
      'Sử dụng được một số dụng cụ đo (trong nội dung môn Khoa học tự nhiên 7);',
      'Làm được báo cáo, thuyết trình.']),
    Y('K7-TOCDO-1', 'Tốc độ', 'Tốc độ chuyển động; Đo tốc độ; Đồ thị quãng đường – thời gian', [
      'Nêu được ý nghĩa vật lí của tốc độ, xác định được tốc độ qua quãng đường vật đi được trong khoảng thời gian tương ứng, tốc độ = quãng đường vật đi/thời gian đi quãng đường đó.',
      'Liệt kê được một số đơn vị đo tốc độ thường dùng.',
      'Mô tả được sơ lược cách đo tốc độ bằng đồng hồ bấm giây và cổng quang điện trong dụng cụ thực hành ở nhà trường; thiết bị “bắn tốc độ” trong kiểm tra tốc độ các phương tiện giao thông.',
      'Vẽ được đồ thị quãng đường – thời gian cho chuyển động thẳng.',
      'Từ đồ thị quãng đường – thời gian cho trước, tìm được quãng đường vật đi (hoặc tốc độ, hay thời gian chuyển động của vật).',
      'Dựa vào tranh ảnh (hoặc học liệu điện tử) thảo luận để nêu được ảnh hưởng của tốc độ trong an toàn giao thông.']),
    Y('K7-AMTHANH-1', 'Âm thanh', 'Mô tả sóng âm; Độ to và độ cao của âm; Phản xạ âm', [
      'Thực hiện thí nghiệm tạo sóng âm (như gảy đàn, gõ vào thanh kim loại,...) để chứng tỏ được sóng âm có thể truyền được trong chất rắn, lỏng, khí.',
      'Giải thích được sự truyền sóng âm trong không khí.',
      'Từ hình ảnh hoặc đồ thị xác định được biên độ và tần số sóng âm.',
      'Nêu được đơn vị của tần số là hertz (kí hiệu là Hz).',
      'Nêu được sự liên quan của độ to của âm với biên độ âm.',
      'Sử dụng nhạc cụ (hoặc học liệu điện tử, dao động kí) chứng tỏ được độ cao của âm có liên hệ với tần số âm.',
      'Lấy được ví dụ về vật phản xạ âm tốt, vật phản xạ âm kém.',
      'Giải thích được một số hiện tượng đơn giản thường gặp trong thực tế về sóng âm; đề xuất được phương án đơn giản để hạn chế tiếng ồn ảnh hưởng đến sức khoẻ.']),
    Y('K7-ANHSANG-1', 'Ánh sáng', 'Ánh sáng, tia sáng; Sự phản xạ ánh sáng; Ảnh của vật tạo bởi gương phẳng', [
      'Thực hiện thí nghiệm thu được năng lượng ánh sáng; từ đó, nêu được ánh sáng là một dạng của năng lượng.',
      'Thực hiện thí nghiệm tạo ra được mô hình tia sáng bằng một chùm sáng hẹp song song.',
      'Vẽ được hình biểu diễn vùng tối do nguồn sáng rộng và vùng tối do nguồn sáng hẹp.',
      'Phân biệt được phản xạ và phản xạ khuếch tán.',
      'Vẽ được hình biểu diễn và nêu được các khái niệm: tia sáng tới, tia sáng phản xạ, pháp tuyến, góc tới, góc phản xạ, mặt phẳng tới, ảnh.',
      'Thực hiện được thí nghiệm rút ra định luật và phát biểu được nội dung của định luật phản xạ ánh sáng.',
      'Nêu được tính chất ảnh của vật qua gương phẳng và dựng được ảnh của một vật tạo bởi gương phẳng.',
      'Vận dụng được định luật phản xạ ánh sáng trong một số trường hợp đơn giản.']),
    Y('K7-TU-1', 'Từ', 'Nam châm; Từ trường (Trường từ); Từ trường Trái Đất; Nam châm điện', [
      'Tiến hành thí nghiệm để nêu được:',
      'Tác dụng của nam châm đến các vật liệu khác nhau;',
      'Sự định hướng của thanh nam châm (kim nam châm).',
      'Xác định được cực Bắc và cực Nam của một thanh nam châm.',
      'Nêu được vùng không gian bao quanh một nam châm (hoặc dây dẫn mang dòng điện), mà vật liệu có tính chất từ đặt trong nó chịu tác dụng lực từ, được gọi là từ trường.',
      'Nêu được khái niệm từ phổ và tạo được từ phổ bằng mạt sắt và nam châm.',
      'Nêu được khái niệm đường sức từ và vẽ được đường sức từ quanh một thanh nam châm.',
      'Dựa vào ảnh (hoặc hình vẽ, đoạn phim khoa học) khẳng định được Trái Đất có từ trường.',
      'Nêu được cực Bắc địa từ và cực Bắc địa lí không trùng nhau.',
      'Chế tạo được nam châm điện đơn giản và làm thay đổi được từ trường của nó bằng thay đổi dòng điện.',
      'Sử dụng la bàn để tìm được hướng địa lí.']),
    Y('K6-LUC-1', 'Lực (lớp 6)', 'Lực và tác dụng của lực; Lực tiếp xúc và lực không tiếp xúc; Ma sát; Khối lượng và trọng lượng; Biến dạng của lò xo', [
      'Lấy được ví dụ để chứng tỏ lực là sự đẩy hoặc sự kéo.',
      'Biểu diễn được một lực bằng một mũi tên có điểm đặt tại vật chịu tác dụng lực, có độ lớn và theo hướng của sự kéo hoặc đẩy.',
      'Lấy được ví dụ về tác dụng của lực làm: thay đổi tốc độ, thay đổi hướng chuyển động, biến dạng vật.',
      'Đo được lực bằng lực kế lò xo, đơn vị là niu tơn (Newton, kí hiệu N) (không yêu cầu giải thích nguyên lí đo).',
      'Nêu được: Lực tiếp xúc xuất hiện khi vật (hoặc đối tượng) gây ra lực có sự tiếp xúc với vật (hoặc đối tượng) chịu tác dụng của lực; lấy được ví dụ về lực tiếp xúc.',
      'Nêu được: Lực không tiếp xúc xuất hiện khi vật (hoặc đối tượng) gây ra lực không có sự tiếp xúc với vật (hoặc đối tượng) chịu tác dụng của lực; lấy được ví dụ về lực không tiếp xúc.',
      'Nêu được: Lực ma sát là lực tiếp xúc xuất hiện ở bề mặt tiếp xúc giữa hai vật; khái niệm về lực ma sát trượt; khái niệm về lực ma sát nghỉ.',
      'Sử dụng tranh, ảnh (hình vẽ, học liệu điện tử) để nêu được: Sự tương tác giữa bề mặt của hai vật tạo ra lực ma sát giữa chúng.',
      'Nêu được tác dụng cản trở và tác dụng thúc đẩy chuyển động của lực ma sát.',
      'Lấy được ví dụ về một số ảnh hưởng của lực ma sát trong an toàn giao thông đường bộ.',
      'Thực hiện được thí nghiệm chứng tỏ vật chịu tác dụng của lực cản khi chuyển động trong nước (hoặc không khí).',
      'Nêu được các khái niệm: khối lượng (số đo lượng chất của một vật), lực hấp dẫn (lực hút giữa các vật có khối lượng), trọng lượng của vật (độ lớn lực hút của Trái Đất tác dụng lên vật).',
      'Thực hiện thí nghiệm chứng minh được độ giãn của lò xo treo thẳng đứng tỉ lệ với khối lượng của vật treo.'])
    ],
    hoahoc7: [
    Y('K7-NGUYENTU-1', 'Nguyên tử. Nguyên tố hoá học', 'Nguyên tử. Nguyên tố hoá học', [
      'Trình bày được mô hình nguyên tử của Rutherford – Bohr (mô hình sắp xếp electron trong các lớp vỏ nguyên tử).',
      'Nêu được khối lượng của một nguyên tử theo đơn vị quốc tế amu (đơn vị khối lượng nguyên tử).',
      'Phát biểu được khái niệm về nguyên tố hoá học và kí hiệu nguyên tố hoá học.',
      'Viết được công thức hoá học và đọc được tên của 20 nguyên tố đầu tiên.']),
    Y('K7-BTH-1', 'Sơ lược về bảng tuần hoàn các nguyên tố hoá học', 'Sơ lược về bảng tuần hoàn các nguyên tố hoá học', [
      'Nêu được các nguyên tắc xây dựng bảng tuần hoàn các nguyên tố hoá học.',
      'Mô tả được cấu tạo bảng tuần hoàn gồm: ô, nhóm, chu kì.',
      'Sử dụng được bảng tuần hoàn để chỉ ra các nhóm nguyên tố/nguyên tố kim loại, các nhóm nguyên tố/nguyên tố phi kim, nhóm nguyên tố khí hiếm trong bảng tuần hoàn.']),
    Y('K7-PHANTU-1', 'Phân tử', 'Phân tử; đơn chất; hợp chất', [
      'Nêu được khái niệm phân tử, đơn chất, hợp chất. Đưa ra được một số ví dụ về đơn chất và hợp chất.',
      'Tính được khối lượng phân tử theo đơn vị amu.']),
    Y('K7-LIENKET-1', 'Phân tử', 'Giới thiệu về liên kết hoá học (ion, cộng hoá trị)', [
      'Nêu được mô hình sắp xếp electron trong vỏ nguyên tử của một số nguyên tố khí hiếm; sự hình thành liên kết cộng hoá trị theo nguyên tắc dùng chung electron để tạo ra lớp vỏ electron của nguyên tố khí hiếm (Áp dụng được cho các phân tử đơn giản như H2, Cl2, NH3, H2O, CO2, N2,….).',
      'Nêu được được sự hình thành liên kết ion theo nguyên tắc cho và nhận electron để tạo ra ion có lớp vỏ electron của nguyên tố khí hiếm (Áp dụng cho phân tử đơn giản như NaCl, MgO,…).',
      'Chỉ ra được sự khác nhau về một số tính chất của chất ion và chất cộng hoá trị.']),
    Y('K7-HOATRI-1', 'Phân tử', 'Hoá trị; công thức hoá học', [
      'Trình bày được khái niệm về hoá trị (cho chất cộng hoá trị). Cách viết công thức hoá học.',
      'Viết được công thức hoá học của một số chất và hợp chất đơn giản thông dụng.',
      'Nêu được mối liên hệ giữa hoá trị của nguyên tố với công thức hoá học.',
      'Tính được phần trăm (%) nguyên tố trong hợp chất khi biết công thức hoá học của hợp chất.',
      'Xác định được công thức hoá học của hợp chất dựa vào phần trăm (%) nguyên tố và khối lượng phân tử.'])
    ]
  };
  /* Mỗi kỹ năng một mã. c7-element-table (đọc ô nguyên tố, nhóm, khối lượng trong bảng) gắn K7-BTH-1. */
  var yccdOfKhtn7 = {
    'p7-method-plan': 'K7-MODAU-1', 'p7-method-data': 'K7-MODAU-1', 'p7-force-friction': 'K6-LUC-1',
    'p7-speed-calc': 'K7-TOCDO-1', 'p7-speed-graph': 'K7-TOCDO-1', 'p7-te-expr': 'K7-TOCDO-1', 'p7-te-value': 'K7-TOCDO-1', 'p7-road-safety': 'K7-TOCDO-1',
    'p7-sound-travel': 'K7-AMTHANH-1', 'p7-sound-pitch': 'K7-AMTHANH-1', 'p7-echo': 'K7-AMTHANH-1', 'p7-noise': 'K7-AMTHANH-1', 'p7-nm-threshold': 'K7-AMTHANH-1', 'p7-nm-graph': 'K7-AMTHANH-1',
    'p7-light-beam': 'K7-ANHSANG-1', 'p7-shadow': 'K7-ANHSANG-1', 'p7-reflect-law': 'K7-ANHSANG-1', 'p7-mirror': 'K7-ANHSANG-1', 'p7-ps-path': 'K7-ANHSANG-1', 'p7-ps-tilt': 'K7-ANHSANG-1',
    'p7-magnet-poles': 'K7-TU-1', 'p7-magnet-field': 'K7-TU-1', 'p7-em-design': 'K7-TU-1', 'p7-em-poles': 'K7-TU-1',
    'c7-atom-parts': 'K7-NGUYENTU-1', 'c7-atom-mass': 'K7-NGUYENTU-1', 'c7-element-id': 'K7-NGUYENTU-1', 'c7-npk-element': 'K7-NGUYENTU-1', 'c7-npk-mass': 'K7-NGUYENTU-1',
    'c7-element-table': 'K7-BTH-1', 'c7-table-layout': 'K7-BTH-1',
    'c7-substance': 'K7-PHANTU-1',
    'c7-bond-model': 'K7-LIENKET-1', 'c7-substance-properties': 'K7-LIENKET-1', 'c7-bond-ion': 'K7-LIENKET-1', 'c7-bond-share': 'K7-LIENKET-1',
    'c7-valence-read': 'K7-HOATRI-1', 'c7-formula-build': 'K7-HOATRI-1', 'c7-mass-percent': 'K7-HOATRI-1',
    'c7-valence-from-formula': 'K7-HOATRI-1', 'c7-formula-write-ratio': 'K7-HOATRI-1', 'c7-formula-check-error': 'K7-HOATRI-1'
  };
  ly.concat(hoa).forEach(function (skill) {
    if (yccdOfKhtn7[skill.id]) skill.yccd = yccdOfKhtn7[skill.id];
  });
  /* Yêu cầu cần đạt, môn Toán lớp 3: NGUYÊN VĂN Chương trình giáo dục phổ thông môn Toán 2018 (ban hành kèm Thông tư
   * 32/2018/TT-BGDĐT), bảng "Nội dung | Yêu cầu cần đạt" của lớp 3; đối chiếu ngày 06/12/2026 với bản đăng trên
   * hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480. Một mã cho mỗi ô "nội dung"; mã do app đặt.
   * Hai phân số trong mục T3-PS-1 là ảnh công thức trong bản gốc, viết lại thành chữ. Mỗi kỹ năng Toán 3 gắn đúng một mã
   * (yccdOf3); tools/skill-coverage.js báo mã nào chưa có kỹ năng. */
  function Y(id, strand, content, vi) { return { id: id, strand: strand, content: content, vi: vi, checked: true }; }
  var SO = 'Số và phép tính', HH = 'Hình học và đo lường', TK = 'Một số yếu tố thống kê và xác suất';
  var yccd3 = [
    Y('T3-SO-1', SO, 'Số và cấu tạo thập phân của một số', ['Đọc, viết được các số trong phạm vi 10 000; trong phạm vi 100 000.', 'Nhận biết được số tròn nghìn, tròn mười nghìn.', 'Nhận biết được cấu tạo thập phân của một số.', 'Nhận biết được chữ số La Mã và viết được các số tự nhiên trong phạm vi 20 bằng cách sử dụng chữ số La Mã.']),
    Y('T3-SO-2', SO, 'So sánh các số', ['Nhận biết được cách so sánh hai số trong phạm vi 100 000.', 'Xác định được số lớn nhất hoặc số bé nhất trong một nhóm có không quá 4 số (trong phạm vi 100 000).', 'Thực hiện được việc sắp xếp các số theo thứ tự (từ bé đến lớn hoặc ngược lại) trong một nhóm có không quá 4 số (trong phạm vi 100 000).']),
    Y('T3-SO-3', SO, 'Làm tròn số', ['Làm quen với việc làm tròn số đến tròn chục, tròn trăm, tròn nghìn, tròn mười nghìn (ví dụ: làm tròn số 1234 đến hàng chục thì được số 1230).']),
    Y('T3-PT-1', SO, 'Phép cộng, phép trừ', ['Thực hiện được phép cộng, phép trừ các số có đến 5 chữ số (có nhớ không quá hai lượt và không liên tiếp).', 'Nhận biết được tính chất giao hoán, tính chất kết hợp của phép cộng và mối quan hệ giữa phép cộng với phép trừ trong thực hành tính.']),
    Y('T3-PT-2', SO, 'Phép nhân, phép chia', ['Vận dụng được các bảng nhân, bảng chia 2, 3,..., 9 trong thực hành tính.', 'Thực hiện được phép nhân với số có một chữ số (có nhớ không quá hai lượt và không liên tiếp).', 'Thực hiện được phép chia cho số có một chữ số.', 'Nhận biết và thực hiện được phép chia hết và phép chia có dư.', 'Nhận biết được tính chất giao hoán, tính chất kết hợp của phép nhân và mối quan hệ giữa phép nhân với phép chia trong thực hành tính.']),
    Y('T3-PT-3', SO, 'Tính nhẩm', ['Thực hiện được cộng, trừ, nhân, chia nhẩm trong những trường hợp đơn giản.']),
    Y('T3-PT-4', SO, 'Biểu thức số', ['Làm quen với biểu thức số.', 'Tính được giá trị của biểu thức số có đến hai dấu phép tính và không có dấu ngoặc.', 'Tính được giá trị của biểu thức số có đến hai dấu phép tính và có dấu ngoặc theo nguyên tắc thực hiện trong dấu ngoặc trước.', 'Xác định được thành phần chưa biết của phép tính thông qua các giá trị đã biết.']),
    Y('T3-PT-5', SO, 'Thực hành giải quyết vấn đề liên quan đến các phép tính đã học', ['Giải quyết được một số vấn đề gắn với việc giải các bài toán có đến hai bước tính (trong phạm vi các số và phép tính đã học) liên quan đến ý nghĩa thực tế của phép tính; liên quan đến thành phần và kết quả của phép tính; liên quan đến các mối quan hệ so sánh trực tiếp và đơn giản (chẳng hạn: gấp một số lên một số lần, giảm một số đi một số lần, so sánh số lớn gấp mấy lần số bé).']),
    Y('T3-PS-1', SO, 'Làm quen với phân số', ['Nhận biết được về 1/2, 1/3, ..., 1/9 thông qua các hình ảnh trực quan.', 'Xác định được 1/2, 1/3, ..., 1/9 của một nhóm đồ vật (đối tượng) bằng việc chia thành các phần đều nhau.']),
    Y('T3-HH-1', HH, 'Quan sát, nhận biết, mô tả hình dạng và đặc điểm của một số hình phẳng và hình khối đơn giản', ['Nhận biết được điểm ở giữa, trung điểm của đoạn thẳng.', 'Nhận biết được góc, góc vuông, góc không vuông.', 'Nhận biết được tam giác, tứ giác.', 'Nhận biết được một số yếu tố cơ bản như đỉnh, cạnh, góc của hình chữ nhật, hình vuông; tâm, bán kính, đường kính của hình tròn.', 'Nhận biết được một số yếu tố cơ bản như đỉnh, cạnh, mặt của khối lập phương, khối hộp chữ nhật.']),
    Y('T3-HH-2', HH, 'Thực hành đo, vẽ, lắp ghép, tạo hình gắn với một số hình phẳng và hình khối đã học', ['Thực hiện được việc vẽ góc vuông, đường tròn, vẽ trang trí.', 'Sử dụng được êke để kiểm tra góc vuông, sử dụng được compa để vẽ đường tròn.', 'Thực hiện được việc vẽ hình vuông, hình chữ nhật bằng lưới ô vuông.', 'Giải quyết được một số vấn đề liên quan đến gấp, cắt, ghép, xếp, vẽ và tạo hình trang trí.']),
    Y('T3-DL-1', HH, 'Biểu tượng về đại lượng và đơn vị đo đại lượng', ['Nhận biết được “diện tích” thông qua một số biểu tượng cụ thể.', 'Nhận biết được đơn vị đo diện tích: cm² (xăng-ti-mét vuông).', 'Nhận biết được đơn vị đo độ dài: mm (mi-li-mét); quan hệ giữa các đơn vị m, dm, cm và mm.', 'Nhận biết được đơn vị đo khối lượng: g (gam); quan hệ giữa g và kg.', 'Nhận biết được đơn vị đo dung tích: ml (mi-li-lít); quan hệ giữa l và ml.', 'Nhận biết được đơn vị đo nhiệt độ (°C).', 'Nhận biết được mệnh giá của các tờ tiền Việt Nam (trong phạm vi 100 000 đồng); nhận biết được tờ tiền hai trăm nghìn đồng và năm trăm nghìn đồng (không yêu cầu học sinh đọc, viết số chỉ mệnh giá).', 'Nhận biết được tháng trong năm.']),
    Y('T3-DL-2', HH, 'Thực hành đo đại lượng', ['Sử dụng được một số dụng cụ thông dụng (một số loại cân thông dụng, thước thẳng có chia vạch đến mi-li-mét, nhiệt kế,...) để thực hành cân, đo, đong, đếm.', 'Đọc được giờ chính xác đến 5 phút và từng phút trên đồng hồ.']),
    Y('T3-DL-3', HH, 'Tính toán và ước lượng với các số đo đại lượng', ['Thực hiện được việc chuyển đổi và tính toán với các số đo độ dài (mm, cm, dm, m, km); diện tích (cm²); khối lượng (g, kg); dung tích (ml, l); thời gian (phút, giờ, ngày, tuần lễ, tháng, năm); tiền Việt Nam đã học.', 'Tính được chu vi của hình tam giác, hình tứ giác, hình chữ nhật, hình vuông khi biết độ dài các cạnh.', 'Tính được diện tích hình chữ nhật, hình vuông.', 'Thực hiện được việc ước lượng các kết quả đo lường trong một số trường hợp đơn giản (ví dụ: cân nặng của một con gà khoảng 2kg,...).', 'Giải quyết được một số vấn đề thực tiễn liên quan đến đo lường.']),
    Y('T3-TK-1', TK, 'Thu thập, phân loại, sắp xếp các số liệu', ['Nhận biết được cách thu thập, phân loại, ghi chép số liệu thống kê (trong một số tình huống đơn giản) theo các tiêu chí cho trước.']),
    Y('T3-TK-2', TK, 'Đọc, mô tả bảng số liệu', ['Đọc và mô tả được các số liệu ở dạng bảng.']),
    Y('T3-TK-3', TK, 'Nhận xét về các số liệu trong bảng', ['Nêu được một số nhận xét đơn giản từ bảng số liệu.']),
    Y('T3-XS-1', TK, 'Nhận biết và mô tả các khả năng xảy ra (có tính ngẫu nhiên) của một sự kiện', ['Nhận biết và mô tả được các khả năng xảy ra (có tính ngẫu nhiên) của một sự kiện khi thực hiện (1 lần) thí nghiệm đơn giản (ví dụ: nhận ra được hai khả năng xảy ra đối với mặt xuất hiện của đồng xu khi tung 1 lần; nhận ra được hai khả năng xảy ra đối với màu của quả bóng lấy ra từ hộp kín đựng các quả bóng có hai màu xanh hoặc đỏ;...).'])
  ];
  var yccdOf3 = {
    'n4-read': 'T3-SO-1', 'n5-read': 'T3-SO-1', 'ro-read': 'T3-SO-1', 'ro-clock': 'T3-SO-1',
    'n4-compare': 'T3-SO-2', 'n5-compare': 'T3-SO-2', 'n4-round': 'T3-SO-3', 'n5-round': 'T3-SO-3',
    'o4-addsub': 'T3-PT-1', 'o5-add': 'T3-PT-1', 'o5-sub': 'T3-PT-1',
    'md-meaning': 'T3-PT-2', 'md-rem': 'T3-PT-2', 'o4-muldiv': 'T3-PT-2', 'm5-mul': 'T3-PT-2', 'm5-div': 'T3-PT-2',
    'mm-add-sub': 'T3-PT-3', 'mm-mul-div': 'T3-PT-3', 'mm-zeros': 'T3-PT-3',
    'sm-tools': 'T3-HH-2', 'sm-circle': 'T3-HH-2', 'sm-compose': 'T3-HH-2',
    'ex-order': 'T3-PT-4', 'ex-left': 'T3-PT-4', 'o5-story': 'T3-PT-5', 'm5-story': 'T3-PT-5',
    'fr-equal': 'T3-PS-1', 'fr-compare': 'T3-PS-1', 'fr-of': 'T3-PS-1',
    'sy-solid': 'T3-HH-1', 'as-angle': 'T3-HH-1', 'as-shape': 'T3-HH-1', 'mp-between': 'T3-HH-1', 'mp-mid': 'T3-HH-1', 'ts-plan': 'T3-PT-5', 'ts-solve': 'T3-PT-5', 'fu-addsub': 'T3-PT-1', 'fu-muldiv': 'T3-PT-2', 'tm-scale': 'T3-PT-2', 'tm-ratio': 'T3-PT-2',   // sy-axis (đường đối xứng) không có trong yêu cầu lớp 3: phần mở rộng, để trống
    'mo-count': 'T3-DL-1', 'ck-cal': 'T3-DL-1', 'ms-unit': 'T3-DL-2', 'ck-read': 'T3-DL-2',
    'ms-convert': 'T3-DL-3', 'km-convert': 'T3-DL-3', 'km-unit': 'T3-DL-3', 'pa-peri': 'T3-DL-3', 'pa-area': 'T3-DL-3', 'pa-which': 'T3-DL-3',
    'ck-dur': 'T3-DL-3', 'mo-change': 'T3-DL-3',
    'dt-calc': 'T3-TK-1', 'dt-read': 'T3-TK-2', 'dc-conclude': 'T3-TK-3', 'ch-kind': 'T3-XS-1', 'ch-make': 'T3-XS-1'
  };
  toan3.forEach(function (s) { s.yccd = yccdOf3[s.id] || null; });

  var toan6 = [
    S('m6-pw-def', 'm6-powers', 'ý nghĩa luỹ thừa và tránh nhầm cơ số với số mũ', 'meaning of powers vs base and exponent', 'c-two-five c-same-base p-error-base p-name p-classify'),
    S('m6-pw-rules', 'm6-powers', 'nhân, chia luỹ thừa cùng cơ số và thứ tự phép tính', 'power rules and order of operations', 'c-order p-error-order p-brackets p-exp-up p-order'),
    S('m6-pw-apply', 'm6-powers', 'tính giá trị luỹ thừa và viết số lớn dạng luỹ thừa của 10', 'evaluating powers and writing large numbers as powers of 10', 'p-compute a-message a-cakes a-million a-garden'),
    S('m6-dv-rules', 'm6-divisibility', 'quan hệ chia hết và dấu hiệu chia hết cho 2, 3, 5, 9', 'divisibility and tests for 2, 3, 5, 9', 'dv-c-u18 dv-c-4302 dv-p-u20 dv-p-349 dv-p-grade3'),
    S('m6-dv-prop', 'm6-divisibility', 'tính chất chia hết của một tổng và một tích', 'divisibility of sums and products', 'dv-p-sum5 dv-p-twonot dv-p-39 dv-p-mult6 dv-p-25x'),
    S('m6-dv-apply', 'm6-divisibility', 'vận dụng chia hết để chia nhóm, đóng gói', 'applying divisibility to grouping and packing', 'dv-a-teams dv-a-pack9 dv-a-money'),
    S('m6-pr-def', 'm6-primes', 'phân biệt số nguyên tố và hợp số', 'distinguishing prime and composite numbers', 'c-nine p-sort p-error p-two p-connect'),
    S('m6-pr-factor', 'm6-primes', 'phân tích một số ra thừa số nguyên tố', 'prime factorisation of natural numbers', 'c-tree72 p-whatif p-same p-sieve p-count'),
    S('m6-pr-apply', 'm6-primes', 'vận dụng số nguyên tố vào xếp hàng và đóng hộp', 'applying primes to rows, boxes and codes', 'a-rows a-boxes a-code'),
    S('m6-gl-gcd', 'm6-gcd-lcm', 'ước chung và ước chung lớn nhất', 'common divisors and greatest common divisor', 'c-rope c-factors p-product p-exponent p-connect p-common'),
    S('m6-gl-lcm', 'm6-gcd-lcm', 'bội chung và bội chung nhỏ nhất', 'common multiples and least common multiple', 'c-lamp c-which p-whatif p-steps p-lcm p-denom'),
    S('m6-gl-apply', 'm6-gcd-lcm', 'chọn ƯCLN hay BCNN cho bài toán thực tế', 'choosing GCD or LCM in real-world problems', 'a-sort a-gifts a-bus a-tiles a-fraction'),
    S('m6-in-order', 'm6-integers', 'so sánh số nguyên và thứ tự trên trục số', 'comparing integers on the number line', 'c-compare c-diff p-order p-sign p-whatif'),
    S('m6-in-ops', 'm6-integers', 'cộng, trừ số nguyên và quy tắc dấu', 'adding and subtracting integers with sign rules', 'c-sub p-err-add p-err-sub p-calc-add p-calc-sub'),
    S('m6-in-apply', 'm6-integers', 'vận dụng số nguyên vào độ sâu, nhiệt độ và tài chính', 'applying integers to depth, temperature and accounts', 'a-sub a-fridge a-shop a-lift'),
    S('m6-sy-axis', 'm6-symmetry', 'nhận biết hình có trục đối xứng và đếm số trục', 'identifying line symmetry and counting axes', 'c-square p-sort p-rect p-rhombus p-hex m6-sy-whatif-hex'),
    S('m6-sy-center', 'm6-symmetry', 'nhận biết hình có tâm đối xứng', 'identifying point symmetry', 'c-letter-n p-turn-n p-tri p-multi'),
    S('m6-sy-apply', 'm6-symmetry', 'vận dụng đối xứng trong cắt giấy, gương và hoa văn', 'applying symmetry to paper cutting, mirrors and patterns', 'a-cut a-snow a-mirror a-rug m6-sy-apply-sign'),
    S('m6-fr-cmp', 'm6-fractions', 'phân số bằng nhau, rút gọn và so sánh phân số', 'equal, simplified and compared fractions', 'c-equal c-compare p-equal p-error p-order'),
    S('m6-fr-mixed', 'm6-fractions', 'dấu phân số, hỗn số và chuyển đổi dạng phân số', 'fraction signs and mixed numbers', 'c-mixed p-whatif p-simplify p-sign p-mixed'),
    S('m6-fr-apply', 'm6-fractions', 'vận dụng phân số vào chia phần và thời gian', 'applying fractions to sharing and time', 'a-pizza a-time a-share'),
    S('m6-pc-def', 'm6-percent', 'tỉ số phần trăm và đổi giữa phần trăm, phân số, thập phân', 'percentages and converting forms', 'c-bike c-gift p-order p-units p-grid'),
    S('m6-pc-calc', 'm6-percent', 'tìm giá trị phần trăm của một số và tìm số khi biết phần trăm', 'finding percent of a number and the whole', 'p-updown p-two-problems p-of p-whole m6-pc-whatif-whole'),
    S('m6-pc-apply', 'm6-percent', 'vận dụng phần trăm vào giảm giá, so sánh cửa hàng và lãi suất', 'applying percentages to discounts and interest', 'a-shoes a-two-shops a-wins a-interest'),
    S('m6-st-sets', 'm6-sets', 'tập hợp: phần tử, kí hiệu và hai cách viết', 'sets: elements, symbols and two ways to describe', 'm6st-c1 m6st-p1 m6st-a2'),
    S('m6-st-numbers', 'm6-sets', 'ghi số tự nhiên, số La Mã và thứ tự', 'writing natural numbers, Roman numerals and order', 'm6st-p2 m6st-p3 m6st-p4 m6st-p5 m6st-p6 m6st-a1 m6st-a3'),
    S('m6-wo-props', 'm6-whole-ops', 'tính chất phép cộng, phép nhân để tính nhanh', 'using properties of addition and multiplication', 'm6wo-p1 m6wo-p5 m6wo-p6 m6wo-a2'),
    S('m6-wo-divide', 'm6-whole-ops', 'phép trừ, phép chia hết và chia có dư', 'subtraction, exact division and division with remainder', 'm6wo-c1 m6wo-p2 m6wo-p3 m6wo-p4 m6wo-a1 m6wo-a3'),
    S('m6-io-brackets', 'm6-integer-ops', 'quy tắc dấu ngoặc', 'the bracket rule', 'm6io-c1 m6io-p2 m6io-p5'),
    S('m6-io-multiply', 'm6-integer-ops', 'nhân số nguyên và quy tắc dấu', 'multiplying integers and sign rules', 'm6io-p1 m6io-p4 m6io-a1 m6io-a2'),
    S('m6-io-divisors', 'm6-integer-ops', 'chia hết, ước và bội trong số nguyên', 'divisibility, divisors and multiples of integers', 'm6io-p3 m6io-p6 m6io-a3'),
    S('m6-sh-kinds', 'm6-shapes', 'nhận biết hình phẳng theo cạnh, góc, đường chéo', 'recognising plane shapes by sides, angles and diagonals', 'm6sh-p3 m6sh-p4 m6sh-a2'),
    S('m6-sh-measure', 'm6-shapes', 'chu vi và diện tích các hình phẳng', 'perimeter and area of plane shapes', 'm6sh-c1 m6sh-p1 m6sh-p2 m6sh-p5 m6sh-p6 m6sh-a1 m6sh-a3'),
    S('m6-fo-calc', 'm6-fraction-ops', 'cộng, trừ, nhân, chia phân số', 'adding, subtracting, multiplying and dividing fractions', 'm6fo-c1 m6fo-p1 m6fo-p2 m6fo-p4 m6fo-p5'),
    S('m6-fo-problems', 'm6-fraction-ops', 'hai bài toán về phân số', 'the two kinds of fraction problems', 'm6fo-p3 m6fo-p6 m6fo-a1 m6fo-a2 m6fo-a3'),
    S('m6-de-calc', 'm6-decimals', 'so sánh và tính toán với số thập phân', 'comparing and computing with decimals', 'm6de-p1 m6de-p2 m6de-p3 m6de-p5 m6de-p6 m6de-a2'),
    S('m6-de-round', 'm6-decimals', 'làm tròn và ước lượng', 'rounding and estimating', 'm6de-c1 m6de-p4 m6de-a1 m6de-a3'),
    S('m6-li-objects', 'm6-lines', 'điểm, đường thẳng, tia và tia đối', 'points, lines, rays and opposite rays', 'm6li-c1 m6li-p2 m6li-p3 m6li-a1'),
    S('m6-li-segments', 'm6-lines', 'đoạn thẳng, độ dài và trung điểm', 'segments, length and midpoints', 'm6li-p1 m6li-p4 m6li-p5 m6li-p6 m6li-a2 m6li-a3'),
    S('m6-an-kinds', 'm6-angles', 'góc, điểm trong góc và các loại góc', 'angles, interior points and kinds of angles', 'm6an-c1 m6an-p3 m6an-p4 m6an-a1 m6an-a3'),
    S('m6-an-measure', 'm6-angles', 'đo và so sánh góc', 'measuring and comparing angles', 'm6an-p1 m6an-p2 m6an-p5 m6an-p6 m6an-a2'),
    S('m6-da-collect', 'm6-data', 'dữ liệu, thu thập và kiểm tra tính hợp lí', 'data, collecting it and checking it makes sense', 'm6da-w1 m6da-p1 m6da-p5 m6da-p6 m6da-a3'),
    S('m6-da-charts', 'm6-data', 'đọc biểu đồ tranh, cột và cột kép', 'reading picture, bar and double bar charts', 'm6da-p2 m6da-p3 m6da-p4 m6da-a1 m6da-a2'),
    S('m6-ch-outcomes', 'm6-chance', 'kết quả có thể và sự kiện', 'possible outcomes and events', 'm6ch-w1 m6ch-p1 m6ch-p2 m6ch-a3'),
    S('m6-ch-experimental', 'm6-chance', 'tính xác suất thực nghiệm', 'computing experimental probability', 'm6ch-p3 m6ch-p4 m6ch-p5 m6ch-p6 m6ch-a1 m6ch-a2')
  ];
  var ly6 = [
    S('p6-ms-tool', 'p6-measuring', 'chọn dụng cụ đo theo giới hạn đo và độ chia nhỏ nhất', 'choosing measuring tools by range and smallest division', 'c-ruler c-dial c-thermo p-units p-dcnn'),
    S('p6-ms-read', 'p6-measuring', 'đọc đúng số đo, đặt mắt thẳng góc và tránh sai số vạch 0', 'reading scales accurately without parallax or zero error', 'p-error p-eye p-zero p-steps p-hand p-short-ruler'),
    S('p6-ms-apply', 'p6-measuring', 'vận dụng đo khối lượng, nhiệt độ và chiều dài trong đời sống', 'applying measurement to mass, temperature and length', 'a-egg a-fever a-door a-tape'),
    S('p6-tm-convert', 'p6-time', 'đổi đơn vị thời gian theo hệ 60', 'converting time units in base 60', 'p6tm-c1 p6tm-p1 p6tm-p6 p6tm-a2 p6tm-a3'),
    S('p6-tm-measure', 'p6-time', 'chọn đồng hồ, hiệu chỉnh về 0 và đọc đồng hồ bấm giây', 'choosing a clock, zeroing and reading a stopwatch', 'p6tm-c2 p6tm-p2 p6tm-p3 p6tm-p4 p6tm-p5 p6tm-a1'),
    S('p6-sp-force', 'p6-spring', 'tác dụng của lực, lực tiếp xúc và không tiếp xúc', 'effects of forces, contact and non-contact forces', 'c-contact p-effect p-contact p-error p-three'),
    S('p6-sp-scale', 'p6-spring', 'lực kế, biểu diễn vectơ lực và độ giãn lò xo', 'spring scales, force arrows and spring stretch', 'c-scale c-dl p-read p-arrow p-limit p-order'),
    S('p6-sp-apply', 'p6-spring', 'vận dụng tính đàn hồi lò xo để đo khối lượng', 'applying spring elasticity to measure mass', 'a-apple a-marks a-overload a-elastic'),
    S('p6-mn-light', 'p6-moon', 'ánh sáng phản xạ từ Mặt Trăng và phân biệt với nhật, nguyệt thực', 'reflected moonlight vs shadows and eclipses', 'c-full-where p-shadow p-glow p-where'),
    S('p6-mn-phases', 'p6-moon', 'chu kì và thứ tự các pha của Mặt Trăng', 'lunar cycle and sequence of Moon phases', 'c-week-later p-order p-sort p-cycle p-half-wait p6-mn-whatif-slow-orbit'),
    S('p6-mn-apply', 'p6-moon', 'nhận biết pha Mặt Trăng qua Trung thu, bình minh và mô hình', 'recognising Moon phases in daily life and models', 'a-mid-autumn a-dawn-crescent a-model'),
    S('p6-wg-concepts', 'p6-weight-gravity', 'khối lượng, trọng lượng, lực hấp dẫn', 'mass, weight and gravity', 'p6wg-w1 p6wg-w2 p6wg-p1 p6wg-p3 p6wg-p6 p6wg-a2'),
    S('p6-wg-compute', 'p6-weight-gravity', 'tính trọng lượng từ khối lượng', 'computing weight from mass', 'p6wg-p2 p6wg-p4 p6wg-p5 p6wg-a1 p6wg-a3'),
    S('p6-fd-friction', 'p6-friction-drag', 'lực ma sát nghỉ, trượt; có lợi, có hại', 'static and sliding friction; helpful and harmful', 'p6fd-w1 p6fd-w2 p6fd-p2 p6fd-p3 p6fd-p5 p6fd-a1 p6fd-a2'),
    S('p6-fd-drag', 'p6-friction-drag', 'lực cản của nước và không khí', 'water and air resistance', 'p6fd-p1 p6fd-p4 p6fd-p6 p6fd-a3'),
    S('p6-ef-transfer', 'p6-energy-forms', 'năng lượng và sự truyền năng lượng', 'energy and energy transfer', 'p6ef-w1 p6ef-w2 p6ef-p3 p6ef-p4 p6ef-p5'),
    S('p6-ef-forms', 'p6-energy-forms', 'nhận biết các dạng năng lượng', 'recognising forms of energy', 'p6ef-p1 p6ef-p2 p6ef-p6 p6ef-a1 p6ef-a2 p6ef-a3'),
    S('p6-es-convert', 'p6-energy-saving', 'chuyển hoá năng lượng và hao phí', 'energy conversion and waste', 'p6es-w1 p6es-p2 p6es-p3 p6es-p4 p6es-p5 p6es-p6'),
    S('p6-es-renew', 'p6-energy-saving', 'năng lượng tái tạo và tiết kiệm năng lượng', 'renewable energy and saving energy', 'p6es-w2 p6es-p1 p6es-a1 p6es-a2 p6es-a3'),
    S('p6-ss-sun', 'p6-sun-solar-system', 'chuyển động nhìn thấy của Mặt Trời, thiên thể', 'apparent motion of the Sun, celestial bodies', 'p6ss-p1 p6ss-p2 p6ss-a1 p6ss-a2'),
    S('p6-ss-system', 'p6-sun-solar-system', 'Hệ Mặt Trời và Ngân Hà', 'the Solar System and the Milky Way', 'p6ss-w1 p6ss-w2 p6ss-p3 p6ss-p4 p6ss-p5 p6ss-p6 p6ss-a3'),
    S('p6-is-science', 'p6-intro-safety', 'khoa học tự nhiên, vật sống và vật không sống', 'natural science, living and non-living things', 'p6is-c1 p6is-p1 p6is-p2 p6is-p5 p6is-a3'),
    S('p6-is-safety', 'p6-intro-safety', 'an toàn trong phòng thực hành', 'lab safety', 'p6is-p3 p6is-p4 p6is-p6 p6is-a1 p6is-a2 p6is-a4'),
    S('p6-mm-magnifier', 'p6-magnifier-microscope', 'dùng và bảo quản kính lúp', 'using and caring for a magnifier', 'p6mm-c1 p6mm-p6 p6mm-a1 p6mm-a4'),
    S('p6-mm-microscope', 'p6-magnifier-microscope', 'cấu tạo và cách dùng kính hiển vi', 'parts and use of a microscope', 'p6mm-p1 p6mm-p2 p6mm-p3 p6mm-p4 p6mm-p5 p6mm-a2 p6mm-a3')
  ];
  var hoa6 = [
    S('c6-sb-objects', 'c6-substances', 'vật thể tự nhiên, nhân tạo, vật sống, vật không sống và chất', 'natural and man-made objects, living things and substances', 'c6sb-c1 c6sb-p1 c6sb-p2 c6sb-p6 c6sb-a1'),
    S('c6-sb-props', 'c6-substances', 'phân biệt tính chất vật lí và tính chất hoá học', 'telling physical from chemical properties', 'c6sb-c2 c6sb-p3 c6sb-p4 c6sb-p5 c6sb-a2 c6sb-a3'),
    S('c6-st-props', 'c6-states', 'đặc điểm ba thể rắn, lỏng, khí và tính nén được', 'properties of solids, liquids and gases', 'c-pump p-states p-syringe p-warm-up'),
    S('c6-st-change', 'c6-states', 'nóng chảy, đông đặc, bay hơi, sôi và ngưng tụ', 'melting, freezing, evaporation, boiling and condensation', 'c-boil-temp p-bubbles p-pond p-heat-order p-names'),
    S('c6-st-apply', 'c6-states', 'giải thích hiện tượng chuyển thể trong đời sống và tạo mây', 'explaining state changes in daily life and cloud formation', 'a-glass a-washing a-clouds'),
    S('c6-ox-comp', 'c6-oxygen-air', 'thành phần phần trăm các khí trong không khí', 'composition of air by volume', 'c-litres p-most p-error p-litres'),
    S('c6-ox-role', 'c6-oxygen-air', 'vai trò của oxygen đối với sự sống và sự cháy', 'role of oxygen in breathing and burning', 'c-natural p-bigcup p-sort p-fish'),
    S('c6-ox-apply', 'c6-oxygen-air', 'vận dụng kiến thức không khí và bảo vệ bầu không khí sạch', 'applying air knowledge and keeping air clean', 'a-diver a-fan a-co2 a-clean'),
    S('c6-mt-materials', 'c6-materials', 'tính chất và cách dùng vật liệu', 'properties and uses of materials', 'c6mt-w1 c6mt-p1 c6mt-p3 c6mt-p4 c6mt-a1 c6mt-a3'),
    S('c6-mt-raw', 'c6-materials', 'nguyên liệu và khai thác bền vững', 'raw materials and sustainable use', 'c6mt-w2 c6mt-p2 c6mt-p5 c6mt-p6 c6mt-a2'),
    S('c6-ff-fuels', 'c6-fuels-food', 'nhiên liệu và dùng an toàn, tiết kiệm', 'fuels and using them safely', 'c6ff-w1 c6ff-p1 c6ff-p2 c6ff-a2 c6ff-a3'),
    S('c6-ff-food', 'c6-fuels-food', 'lương thực, thực phẩm và các nhóm chất', 'staple foods and nutrient groups', 'c6ff-w2 c6ff-p3 c6ff-p4 c6ff-p5 c6ff-p6 c6ff-a1'),
    S('c6-mx-kinds', 'c6-mixtures', 'chất tinh khiết, dung dịch, huyền phù, nhũ tương', 'pure substances, solutions, suspensions, emulsions', 'c6mx-w2 c6mx-p3 c6mx-p4 c6mx-a1 c6mx-a3'),
    S('c6-mx-dissolve', 'c6-mixtures', 'sự hoà tan và yếu tố ảnh hưởng', 'dissolving and what affects it', 'c6mx-w1 c6mx-p1 c6mx-p2 c6mx-p5 c6mx-p6 c6mx-a2'),
    S('c6-sp-choose', 'c6-separation', 'chọn cách tách theo tính chất', 'choosing a separation method', 'c6sp-w1 c6sp-p2 c6sp-p3 c6sp-p4 c6sp-a3'),
    S('c6-sp-methods', 'c6-separation', 'lọc, cô cạn, chiết trong thực tế', 'filtering, evaporating and decanting in real life', 'c6sp-w2 c6sp-p1 c6sp-p5 c6sp-p6 c6sp-a1 c6sp-a2')
  ];
  var toan9 = [
    S('m9-ls-concept', 'm9-linear-systems', 'khái niệm hệ hai phương trình bậc nhất và nghiệm cặp (x; y)', 'linear systems and solution pairs', 'c-count p-bracket p-pair p-change-c p-sort'),
    S('m9-ls-solve', 'm9-linear-systems', 'giải hệ bằng phương pháp thế và cộng đại số', 'solving systems by substitution and elimination', 'c-add p-read p-cancel p-find-y p-order'),
    S('m9-ls-apply', 'm9-linear-systems', 'lập hệ phương trình giải bài toán thực tế', 'modelling real problems with linear systems', 'a-tickets a-rabbits a-shop m9-ls-apply-two-clubs'),
    S('m9-sr-def', 'm9-square-roots', 'khái niệm căn bậc hai số học và điều kiện xác định', 'arithmetic square roots and domain', 'c-roots c-domain p-plusminus p-classify p-domain'),
    S('m9-sr-ops', 'm9-square-roots', 'hằng đẳng thức √(A²) = |A|, ước lượng và so sánh căn', 'square-root identity, bounds and ordering', 'c-bound p-sum p-abs p-bound p-order p-abs-num'),
    S('m9-sr-apply', 'm9-square-roots', 'vận dụng căn bậc hai vào diện tích và bài toán thực tế', 'applying square roots to real problems', 'a-floor a-fall a-double m9-sr-apply-tile-perimeter'),
    S('m9-sm-product', 'm9-sqrt-mul-div', 'khai căn một tích và nhân các căn bậc hai', 'square root of a product and multiplying roots', 'm9sm-c1 m9sm-p1 m9sm-p2 m9sm-p3 m9sm-p6 m9sm-p7 m9sm-a1'),
    S('m9-sm-quotient', 'm9-sqrt-mul-div', 'khai căn một thương và chia các căn bậc hai', 'square root of a quotient and dividing roots', 'm9sm-c2 m9sm-p4 m9sm-p5 m9sm-a2 m9sm-a3'),
    S('m9-rs-factor', 'm9-radical-simplify', 'đưa thừa số ra ngoài, vào trong dấu căn và gộp căn đồng dạng', 'moving factors in and out of roots, combining like radicals', 'm9rs-c1 m9rs-c2 m9rs-p2 m9rs-p3 m9rs-p4 m9rs-p6 m9rs-a1 m9rs-a2'),
    S('m9-rs-rationalize', 'm9-radical-simplify', 'khử mẫu và trục căn thức ở mẫu', 'clearing denominators and rationalising', 'm9rs-p1 m9rs-p5 m9rs-a3'),
    S('m9-cr-def', 'm9-cube-roots', 'căn bậc ba của một số và vận dụng vào khối lập phương', 'cube roots of numbers and cube volumes', 'm9cr-c1 m9cr-p1 m9cr-p2 m9cr-p3 m9cr-p5 m9cr-a1 m9cr-a2 m9cr-a3'),
    S('m9-cr-expr', 'm9-cube-roots', 'căn thức bậc ba xác định với mọi biểu thức', 'cube-root expressions are defined for every value', 'm9cr-c2 m9cr-p4 m9cr-p6'),
    S('m9-qd-disc', 'm9-quadratic', 'nhận biết phương trình bậc hai và xét số nghiệm qua biệt thức Δ', 'identifying quadratics and counting roots via discriminant', 'check-sign linear sign negative m9-quad-whatif-flip-a'),
    S('m9-qd-apply', 'm9-quadratic', 'giải phương trình bậc hai và vận dụng vào bài toán thực tế', 'solving quadratics and real-world problems', 'repeat garden roots m9-quad-apply-arch-height'),
    S('m9-ia-def', 'm9-inscribed-angles', 'nhận biết góc nội tiếp và liên hệ với cung, góc ở tâm', 'inscribed angles, arcs and central angles', 'check-vertex vertex same-arc half'),
    S('m9-ia-apply', 'm9-inscribed-angles', 'góc nội tiếp chắn nửa đường tròn và tính số đo cung', 'angles in a semicircle and arc measures', 'major diameter arc m9-ia-whatif-move-vertex m9-ia-apply-set-square'),
    S('m9-re-product', 'm9-reducible-eq', 'phương trình tích', 'product equations', 'm9re-p1 m9re-p2 m9re-p5 m9re-p6'),
    S('m9-re-fraction', 'm9-reducible-eq', 'phương trình chứa ẩn ở mẫu và điều kiện xác định', 'equations with the unknown in a denominator', 'm9re-w1 m9re-p3 m9re-p4 m9re-a1 m9re-a2 m9re-a3'),
    S('m9-in-props', 'm9-inequalities', 'bất đẳng thức và tính chất', 'inequalities and their properties', 'm9in-w1 m9in-p1 m9in-p4 m9in-p6'),
    S('m9-in-solve', 'm9-inequalities', 'giải bất phương trình bậc nhất một ẩn', 'solving linear inequalities', 'm9in-p2 m9in-p3 m9in-p5 m9in-a1 m9in-a2 m9in-a3'),
    S('m9-tr-def', 'm9-trig-ratios', 'định nghĩa sin, cos, tan, cot', 'defining sin, cos, tan and cot', 'm9tr-w1 m9tr-p2 m9tr-p4 m9tr-p6 m9tr-a3'),
    S('m9-tr-values', 'm9-trig-ratios', 'góc đặc biệt và góc phụ nhau', 'special angles and complementary angles', 'm9tr-p1 m9tr-p3 m9tr-p5 m9tr-a1 m9tr-a2'),
    S('m9-rt-relations', 'm9-right-triangle', 'hệ thức giữa cạnh và góc', 'side–angle relations', 'm9rt-w1 m9rt-p1 m9rt-p2 m9rt-p3 m9rt-p6'),
    S('m9-rt-apply', 'm9-right-triangle', 'đo chiều cao và khoảng cách', 'measuring heights and distances', 'm9rt-p4 m9rt-p5 m9rt-a1 m9rt-a2 m9rt-a3'),
    S('m9-ci-position', 'm9-circle-intro', 'điểm và đường tròn, đường tròn và hình tròn', 'points and circles; circle versus disc', 'm9ci-w1 m9ci-p1 m9ci-p2 m9ci-a1 m9ci-a3'),
    S('m9-ci-symmetry', 'm9-circle-intro', 'tính đối xứng, dây và đường kính', 'symmetry, chords and diameters', 'm9ci-p3 m9ci-p4 m9ci-p5 m9ci-p6 m9ci-a2'),
    S('m9-al-arc', 'm9-arc-length', 'độ dài cung tròn', 'arc length', 'm9al-w1 m9al-p5 m9al-p6 m9al-a2'),
    S('m9-al-area', 'm9-arc-length', 'diện tích hình quạt và hình vành khuyên', 'sector and annulus area', 'm9al-p1 m9al-p2 m9al-p3 m9al-p4 m9al-a1 m9al-a3'),
    S('m9-lc-position', 'm9-line-circle', 'vị trí đường thẳng và đường tròn', 'a line and a circle', 'm9lc-w1 m9lc-p1 m9lc-p4 m9lc-p6 m9lc-a2'),
    S('m9-lc-tangent', 'm9-line-circle', 'tiếp tuyến và hai tiếp tuyến cắt nhau', 'tangents and two tangents from a point', 'm9lc-w2 m9lc-p2 m9lc-p3 m9lc-p5 m9lc-a1 m9lc-a3'),
    S('m9-tc-compare', 'm9-two-circles', 'so sánh OO′ với R + r và R − r', 'comparing OO′ with R + r and R − r', 'm9tc-w1 m9tc-w2 m9tc-p1 m9tc-p3 m9tc-a3'),
    S('m9-tc-apply', 'm9-two-circles', 'tính khoảng cách và bán kính', 'computing distances and radii', 'm9tc-p2 m9tc-p4 m9tc-p5 m9tc-p6 m9tc-a1 m9tc-a2'),
    S('m9-pb-values', 'm9-parabola', 'tính giá trị và tìm hệ số a', 'computing values and finding a', 'm9pb-chk-2 m9pb-p1 m9pb-p4 m9pb-p6 m9pb-a1 m9pb-a2'),
    S('m9-pb-graph', 'm9-parabola', 'đồ thị parabol', 'the parabola graph', 'm9pb-chk-1 m9pb-p2 m9pb-p3 m9pb-p5 m9pb-a3'),
    S('m9-vt-sumprod', 'm9-vieta', 'tổng và tích hai nghiệm, nhẩm nghiệm', 'sum and product of roots, quick roots', 'm9vt-chk-1 m9vt-p1 m9vt-p2 m9vt-p3 m9vt-p5 m9vt-p6'),
    S('m9-vt-twonums', 'm9-vieta', 'tìm hai số biết tổng và tích', 'finding two numbers from sum and product', 'm9vt-chk-2 m9vt-p4 m9vt-a1 m9vt-a2 m9vt-a3'),
    S('m9-qp-setup', 'm9-quadratic-problems', 'chọn ẩn, điều kiện và lập phương trình', 'choosing the unknown and setting up', 'm9qp-chk-1 m9qp-chk-2 m9qp-p3 m9qp-p4 m9qp-a1'),
    S('m9-qp-solve', 'm9-quadratic-problems', 'giải và đối chiếu điều kiện', 'solving and checking conditions', 'm9qp-p1 m9qp-p2 m9qp-p5 m9qp-p6 m9qp-a2 m9qp-a3'),
    S('m9-fq-relative', 'm9-frequency', 'tần số và tần số tương đối', 'frequency and relative frequency', 'm9fq-chk-1 m9fq-p2 m9fq-p3 m9fq-p6 m9fq-a2'),
    S('m9-fq-grouped', 'm9-frequency', 'mẫu số liệu ghép nhóm', 'grouped data', 'm9fq-chk-2 m9fq-p1 m9fq-p4 m9fq-p5 m9fq-a1 m9fq-a3'),
    S('m9-ss-space', 'm9-sample-space', 'phép thử và không gian mẫu', 'experiments and sample spaces', 'm9ss-w1 m9ss-p1 m9ss-p5 m9ss-p6 m9ss-a3'),
    S('m9-ss-prob', 'm9-sample-space', 'tính xác suất của biến cố', 'computing the probability of an event', 'm9ss-w2 m9ss-p2 m9ss-p3 m9ss-p4 m9ss-a1 m9ss-a2'),
    S('m9-cic-circum', 'm9-circum-incircle', 'đường tròn ngoại tiếp tam giác', 'the circumcircle of a triangle', 'm9cic-w1 m9cic-p3 m9cic-p4 m9cic-a2 m9cic-a3'),
    S('m9-cic-in', 'm9-circum-incircle', 'đường tròn nội tiếp tam giác', 'the incircle of a triangle', 'm9cic-w2 m9cic-p1 m9cic-p2 m9cic-p5 m9cic-p6 m9cic-a1'),
    S('m9-cq-angles', 'm9-cyclic-quad', 'tổng hai góc đối của tứ giác nội tiếp', 'opposite angles of a cyclic quadrilateral', 'm9cq-w2 m9cq-p1 m9cq-p4 m9cq-p5 m9cq-a2 m9cq-a3'),
    S('m9-cq-shapes', 'm9-cyclic-quad', 'hình nội tiếp được và bán kính', 'shapes that are cyclic and their radius', 'm9cq-w1 m9cq-p2 m9cq-p3 m9cq-p6 m9cq-a1'),
    S('m9-rp-angles', 'm9-regular-polygons', 'đa giác đều và số đo góc', 'regular polygons and their angles', 'm9rp-w1 m9rp-p4 m9rp-p5 m9rp-a1 m9rp-a3'),
    S('m9-rp-rotate', 'm9-regular-polygons', 'phép quay giữ nguyên đa giác đều', 'rotations that keep a regular polygon', 'm9rp-w2 m9rp-p1 m9rp-p2 m9rp-p3 m9rp-p6 m9rp-a2'),
    S('m9-cc-cylinder', 'm9-cylinder-cone', 'hình trụ: diện tích xung quanh và thể tích', 'cylinders: lateral area and volume', 'm9cc-w2 m9cc-p1 m9cc-p5 m9cc-a1 m9cc-a3'),
    S('m9-cc-cone', 'm9-cylinder-cone', 'hình nón: đường sinh, diện tích và thể tích', 'cones: slant height, area and volume', 'm9cc-w1 m9cc-p2 m9cc-p3 m9cc-p4 m9cc-p6 m9cc-a2'),
    S('m9-sp-formulas', 'm9-sphere', 'diện tích mặt cầu và thể tích hình cầu', 'sphere surface area and volume', 'm9sp-w1 m9sp-p1 m9sp-p2 m9sp-p4 m9sp-p5'),
    S('m9-sp-apply', 'm9-sphere', 'hình cầu trong thực tế', 'spheres in real life', 'm9sp-w2 m9sp-p3 m9sp-p6 m9sp-a1 m9sp-a2 m9sp-a3')
  ];
  var ly9 = [
    S('p9-me-forms', 'p9-mechanical-energy', 'nhận biết và tính động năng, thế năng trọng trường', 'identifying and calculating kinetic and potential energy', 'c-speed c-ball p-sort p-slower p-error'),
    S('p9-me-transfer', 'p9-mechanical-energy', 'chuyển hoá cơ năng, bảo toàn cơ năng và hao phí do ma sát', 'energy conversion, conservation and friction losses', 'p-swing-up p-order p-coconut p-heat'),
    S('p9-lr-tools', 'p9-lab-report', 'dụng cụ, hoá chất và an toàn thí nghiệm', 'lab equipment, chemicals and safety', 'p9lr-c1 p9lr-c2 p9lr-p1 p9lr-p2 p9lr-p4 p9lr-a1 p9lr-k1'),
    S('p9-lr-report', 'p9-lab-report', 'viết báo cáo và thuyết trình khoa học', 'writing reports and presenting science', 'p9lr-p3 p9lr-p5 p9lr-p6 p9lr-a2 p9lr-a3'),
    S('p9-me-apply', 'p9-mechanical-energy', 'vận dụng cơ năng trong phanh xe, thuỷ điện và trò chơi', 'applying mechanical energy in braking, dams and swings', 'a-brake a-dam a-slide a-kmh a-swing'),
    S('p9-rf-law', 'p9-refraction', 'hiện tượng khúc xạ ánh sáng, góc tới và góc khúc xạ', 'refraction phenomenon, incidence and refraction angles', 'c-surface c-glass p-measure p-perp p9-ref-whatif-change-angle'),
    S('p9-rf-index', 'p9-refraction', 'chiết suất môi trường và chiều bẻ cong tia sáng', 'refractive index and bending direction', 'p-glass p-index p-sort p-why p-reverse'),
    S('p9-rf-apply', 'p9-refraction', 'giải thích hiện tượng đáy bể nông hơn và vật bị gãy khúc', 'explaining apparent depth and bent-straw illusions', 'a-pool a-pebble a-legs'),
    S('p9-wp-work', 'p9-work-power', 'công cơ học', 'mechanical work', 'p9wp-c1 p9wp-p1 p9wp-p2 p9wp-p6 p9wp-a4'),
    S('p9-wp-power', 'p9-work-power', 'công suất', 'power', 'p9wp-p3 p9wp-p4 p9wp-p5 p9wp-a1 p9wp-a2 p9wp-a3'),
    S('p9-tr-total', 'p9-total-reflection-prism', 'phản xạ toàn phần và ứng dụng', 'total internal reflection and uses', 'p9tr-p1 p9tr-p2 p9tr-p4 p9tr-p5 p9tr-a1 p9tr-a3'),
    S('p9-tr-prism', 'p9-total-reflection-prism', 'lăng kính, tán sắc, màu sắc', 'prisms, dispersion and colour', 'p9tr-c1 p9tr-p3 p9tr-p6 p9tr-a2 p9tr-a4'),
    S('p9-ln-rays', 'p9-lenses', 'thấu kính, đường truyền tia sáng, tính chất ảnh', 'lenses, ray paths and image properties', 'p9ln-c1 p9ln-p1 p9ln-p3 p9ln-p5 p9ln-p6 p9ln-a3'),
    S('p9-ln-magnifier', 'p9-lenses', 'kính lúp, số bội giác, đo tiêu cự', 'magnifiers, magnification and focal length', 'p9ln-p2 p9ln-p4 p9ln-a1 p9ln-a2 p9ln-a4'),
    S('p9-lf-method', 'p9-lab-focal-length', 'các bước đo tiêu cự bằng cách đặt vật và màn đối xứng', 'steps to measure focal length with the symmetric method', 'p9lf-c1 p9lf-c2 p9lf-p1 p9lf-p2 p9lf-p5 p9lf-a2 p9lf-a3'),
    S('p9-lf-compute', 'p9-lab-focal-length', 'tính tiêu cự từ số đo d và d phẩy', 'computing focal length from d and d prime', 'p9lf-p3 p9lf-p4 p9lf-p6 p9lf-a1'),
    S('p9-oh-law', 'p9-ohm', 'điện trở và định luật Ohm', 'resistance and Ohm’s law', 'p9oh-c1 p9oh-p4 p9oh-p6 p9oh-a1 p9oh-a2'),
    S('p9-oh-circuits', 'p9-ohm', 'đoạn mạch nối tiếp và song song', 'series and parallel circuits', 'p9oh-p1 p9oh-p2 p9oh-p3 p9oh-p5 p9oh-a3 p9oh-a4'),
    S('p9-ep-power', 'p9-electric-power', 'công suất điện', 'electric power', 'p9ep-c1 p9ep-p2 p9ep-p4 p9ep-p5 p9ep-p6'),
    S('p9-ep-energy', 'p9-electric-power', 'năng lượng điện, kWh và tiết kiệm điện', 'electrical energy, kWh and saving', 'p9ep-p1 p9ep-p3 p9ep-a1 p9ep-a2 p9ep-a3 p9ep-a4'),
    S('p9-ia-induction', 'p9-induction-ac', 'cảm ứng điện từ, tạo dòng xoay chiều', 'induction and generating AC', 'p9ia-c1 p9ia-p2 p9ia-p3 p9ia-p4 p9ia-a3 p9ia-a4'),
    S('p9-ia-effects', 'p9-induction-ac', 'tác dụng của dòng điện xoay chiều, an toàn điện', 'effects of AC and electrical safety', 'p9ia-p1 p9ia-p5 p9ia-p6 p9ia-a1 p9ia-a2'),
    S('p9-es-fossil', 'p9-energy-sources', 'vòng năng lượng, năng lượng hoá thạch', 'the energy cycle and fossil energy', 'p9es-c1 p9es-p2 p9es-p5 p9es-a3'),
    S('p9-es-renew', 'p9-energy-sources', 'năng lượng tái tạo và dùng năng lượng hiệu quả', 'renewable energy and efficient use', 'p9es-p1 p9es-p3 p9es-p4 p9es-p6 p9es-a1 p9es-a2 p9es-a4')
  ];
  var hoa9 = [
    S('c9-mt-series', 'c9-metals', 'dãy hoạt động hoá học của kim loại và phản ứng thế', 'reactivity series of metals and displacement', 'check-salt p-series p-mistake p-replace c9-met-whatif-zinc-salt'),
    S('c9-mt-apply', 'c9-metals', 'tính chất vật lí, oxide kim loại và ứng dụng của đồng', 'metal properties, oxides and uses of copper', 'p-oxide a-wire a-copper'),
    S('c9-ea-extract', 'c9-extraction-alloys', 'các phương pháp tách kim loại', 'methods of extracting metals', 'c9ea-c1 c9ea-p1 c9ea-p2 c9ea-p3 c9ea-p6'),
    S('c9-ea-alloys', 'c9-extraction-alloys', 'gang, thép và hợp kim', 'cast iron, steel and alloys', 'c9ea-p4 c9ea-p5 c9ea-a1 c9ea-a2 c9ea-a3 c9ea-a4'),
    S('c9-nm-compare', 'c9-nonmetals', 'phi kim khác kim loại thế nào', 'how non-metals differ from metals', 'c9nm-p1 c9nm-p2 c9nm-p3 c9nm-a4'),
    S('c9-nm-uses', 'c9-nonmetals', 'ứng dụng của một số phi kim', 'uses of some non-metals', 'c9nm-c1 c9nm-p4 c9nm-p5 c9nm-p6 c9nm-a1 c9nm-a2 c9nm-a3'),
    S('c9-oa-organic', 'c9-organic-alkanes', 'hợp chất hữu cơ, công thức cấu tạo', 'organic compounds and structural formulas', 'c9oa-c1 c9oa-p1 c9oa-p4 c9oa-p6'),
    S('c9-oa-alkanes', 'c9-organic-alkanes', 'alkane: công thức, tính chất, ứng dụng', 'alkanes: formula, properties, uses', 'c9oa-p2 c9oa-p3 c9oa-p5 c9oa-a1 c9oa-a2 c9oa-a3 c9oa-a4'),
    S('c9-al-structure', 'c9-alkenes', 'alkene: liên kết đôi, công thức', 'alkenes: double bond and formula', 'c9al-c1 c9al-p1 c9al-p3 c9al-p4 c9al-p6'),
    S('c9-al-reactions', 'c9-alkenes', 'phản ứng và ứng dụng của ethylene', 'reactions and uses of ethylene', 'c9al-p2 c9al-p5 c9al-a1 c9al-a2 c9al-a3 c9al-a4'),
    S('c9-fu-sources', 'c9-fuels', 'dầu mỏ, khí thiên nhiên và chưng cất', 'petroleum, natural gas and distillation', 'c9fu-c1 c9fu-p1 c9fu-p2 c9fu-p3 c9fu-p4 c9fu-p6'),
    S('c9-fu-use', 'c9-fuels', 'dùng nhiên liệu an toàn, hiệu quả', 'using fuels safely and efficiently', 'c9fu-p5 c9fu-a1 c9fu-a2 c9fu-a3 c9fu-a4'),
    S('c9-et-props', 'c9-ethanol', 'ethylic alcohol: cấu tạo, độ cồn, tính chất', 'ethanol: structure, alcohol content, properties', 'c9et-c1 c9et-p1 c9et-p2 c9et-p3 c9et-p5'),
    S('c9-et-uses', 'c9-ethanol', 'điều chế, ứng dụng và tác hại của rượu bia', 'making, using and harms of alcohol', 'c9et-p4 c9et-p6 c9et-a1 c9et-a2 c9et-a3 c9et-a4'),
    S('c9-aa-props', 'c9-acetic-acid', 'tính acid và ester hoá', 'acidity and esterification', 'c9aa-c1 c9aa-p2 c9aa-p4 c9aa-p5 c9aa-p6'),
    S('c9-aa-uses', 'c9-acetic-acid', 'giấm ăn và ứng dụng acetic acid', 'vinegar and uses of acetic acid', 'c9aa-p1 c9aa-p3 c9aa-a1 c9aa-a2 c9aa-a3 c9aa-a4'),
    S('c9-ls-lipid', 'c9-lipid-sugars', 'chất béo và xà phòng hoá', 'fats and saponification', 'c9ls-chk1 c9ls-p5 c9ls-a1 c9ls-a2'),
    S('c9-ls-sugars', 'c9-lipid-sugars', 'glucose và saccharose', 'glucose and sucrose', 'c9ls-chk2 c9ls-p1 c9ls-p2 c9ls-p3 c9ls-p4 c9ls-p6 c9ls-a3'),
    S('c9-sp-starch', 'c9-starch-protein', 'tinh bột và cellulose', 'starch and cellulose', 'c9sp-chk1 c9sp-p3 c9sp-p4 c9sp-p6 c9sp-a3'),
    S('c9-sp-protein', 'c9-starch-protein', 'protein: cấu tạo, đông tụ, vai trò', 'proteins: structure, coagulation, roles', 'c9sp-chk2 c9sp-p1 c9sp-p2 c9sp-p5 c9sp-a1 c9sp-a2'),
    S('c9-po-what', 'c9-polymers', 'polymer, monomer và phân loại', 'polymers, monomers and types', 'c9po-chk1 c9po-chk2 c9po-p1 c9po-p4 c9po-p5 c9po-p6'),
    S('c9-po-use', 'c9-polymers', 'dùng và thải bỏ polymer an toàn', 'using and disposing of polymers safely', 'c9po-p2 c9po-p3 c9po-a1 c9po-a2 c9po-a3'),
    S('c9-er-crust', 'c9-earth-resources', 'vỏ Trái Đất, đá vôi, silicate', 'Earth’s crust, limestone, silicates', 'c9er-chk1 c9er-p1 c9er-p3 c9er-p4 c9er-p6'),
    S('c9-er-carbon', 'c9-earth-resources', 'nhiên liệu hoá thạch, chu trình carbon, khai thác bền vững', 'fossil fuels, carbon cycle, sustainable use', 'c9er-chk2 c9er-p2 c9er-p5 c9er-a1 c9er-a2 c9er-a3')
  ];

  var toan4 = [
    S('m4-fr-def', 'm4-fractions', 'ý nghĩa phân số và phần bằng nhau', 'meaning of fractions and equal parts', 'c-five p-read p-error p-one'),
    S('m4-fr-rel', 'm4-fractions', 'liên hệ phân số với phép chia và một phần mấy', 'fractions as division and unit fractions', 'c-share p-whatif p-order p-divide p-connect m4-fr-whatif-den'),
    S('m4-fr-apply', 'm4-fractions', 'vận dụng phân số vào chia bánh, dây ruy băng', 'applying fractions to sharing food and ribbons', 'a-choco a-bread a-ribbon'),
    S('m4-bn-read', 'm4-big-numbers', 'đọc, viết số đến lớp triệu và giá trị chữ số', 'reading, writing numbers to millions and place value', 'c-value c-read p-read p-error p-value m4-bn-whatif-swap'),
    S('m4-bn-build', 'm4-big-numbers', 'phân lớp hàng và tạo số lớn đến lớp triệu', 'grouping periods and building large numbers', 'p-carry p-classify p-order p-build'),
    S('m4-bn-apply', 'm4-big-numbers', 'vận dụng số lớn vào tiền, khoảng cách và giá hàng', 'applying large numbers to money and prices', 'a-money a-sun a-price'),
    S('m4-an-kinds', 'm4-angles', 'phân biệt góc nhọn, góc vuông, góc tù, góc bẹt', 'identifying acute, right, obtuse and straight angles', 'c-sides c-clock p-kinds p-order p-straight m4-ang-whatif-open'),
    S('m4-an-meas', 'm4-angles', 'đọc số đo góc bằng thước đo độ', 'measuring angles with a protractor', 'c-ring p-measure p-error p-whatif p-clock'),
    S('m4-an-apply', 'm4-angles', 'nhận biết các loại góc trong đồ vật quanh ta', 'spotting angles in everyday objects', 'a-book a-laptop a-corner m4-ang-apply-door'),
    S('m4-ex-val', 'm4-expressions', 'tính giá trị biểu thức có chứa một, hai, ba chữ', 'evaluating expressions with letters', 'c-value p-abc p-error p-53'),
    S('m4-ex-form', 'm4-expressions', 'lập công thức chu vi, diện tích và thứ tự tính', 'writing perimeter/area formulas and steps', 'c-rect p-whatif p-classify p-steps p-matches m4-ex-whatif-matches'),
    S('m4-ex-apply', 'm4-expressions', 'vận dụng biểu thức chữ vào hàng rào, khung và vé', 'applying expressions to fences, frames and tickets', 'a-fence a-frame a-ticket m4-ex-apply-shop'),
    S('m4-cr-cmp', 'm4-compare-round', 'so sánh và sắp xếp số có nhiều chữ số', 'comparing and ordering multi-digit numbers', 'c-compare p-more-digits p-first-diff p-order p-biggest'),
    S('m4-cr-round', 'm4-compare-round', 'làm tròn số đến hàng nghìn, chục nghìn, trăm nghìn', 'rounding large numbers to nearest thousand or higher', 'c-round c-next p-carry-error p-middle p-classify p-next'),
    S('m4-cr-apply', 'm4-compare-round', 'đọc số lớn và làm tròn trong tin tức, mua sắm', 'reading and rounding large numbers in real life', 'a-connect a-news a-bikes a-tv')
  ];
  var kh4 = [
    S('s4-wt-props', 's4-water', 'tính chất của nước lỏng và hoà tan chất', 'properties of liquid water and dissolving', 'c-shape c-glass p-dissolve p-star-mould p-sugar'),
    S('s4-wt-state', 's4-water', 'nước đá, nước lỏng, hơi nước và chuyển thể', 'ice, liquid water, vapour and state changes', 'p-ice-order p-steam-error p-dry-whatif p-changes'),
    S('s4-wt-apply', 's4-water', 'vận dụng tính chất của nước trong đời sống', 'applying water properties in daily life', 'a-slope a-salt-field a-lid a-soak'),
    S('s4-ar-props', 's4-air', 'không khí chiếm chỗ, có thể nén và ở quanh ta', 'air takes up space, compresses and surrounds us', 'c-soil c-syringe p-props p-error p-pull'),
    S('s4-ar-burn', 's4-air', 'thành phần không khí và vai trò với sự cháy', 'air components and role in burning', 'c-candle p-whatif p-fifths p-order p-bag'),
    S('s4-ar-apply', 's4-air', 'vận dụng tính chất không khí vào bơm lốp, dập lửa', 'applying air properties to tyres, fire and smells', 'a-tyre a-pan a-smell'),
    S('s4-wc-cycle', 's4-water-cycle', 'bay hơi, ngưng tụ tạo mây và vòng tuần hoàn nước', 'evaporation, condensation, clouds and water cycle', 'c-cloud p-cycle-order p-cloud-error p-no-cold p-connect-mirror'),
    S('s4-wc-clean', 's4-water-cycle', 'bảo vệ nguồn nước sạch và tiết kiệm nước', 'protecting clean water and saving water', 'c-clear p-pollute p-two-glasses p-save'),
    S('s4-wc-apply', 's4-water-cycle', 'giải thích lọc nước giếng, vũng nước khô và tưới cây', 'explaining wells, drying puddles and farming water', 'a-well-filter a-puddle a-endless a-farm'),
    S('s4-wn-cause', 's4-wind', 'nguyên nhân sinh ra gió do chênh lệch nhiệt độ', 'how temperature differences create wind', 'c-box p-order p-error p-whatif'),
    S('s4-wn-role', 's4-wind', 'ích lợi, tác hại của gió và nối với bài không khí', 'benefits, hazards of wind and air link', 'c-safe p-help-harm p-connect p-ash'),
    S('s4-wn-apply', 's4-wind', 'ứng phó bão gió và ứng dụng gió trong đời sống', 'storm safety and using wind in daily life', 'a-forecast a-glass a-dry')
  ];
  var toan5 = [
    S('m5-dc-place', 'm5-decimals', 'đọc, viết số thập phân và giá trị từng hàng', 'reading, writing decimals and place value', 'c-hundredth c-read p-error p-place p-read'),
    S('m5-dc-cmp', 'm5-decimals', 'so sánh số thập phân, chữ số 0 tận cùng và đổi phân số', 'comparing decimals, trailing zeros and conversions', 'c-compare p-zero-end p-zero-inside p-order p-classify p-convert'),
    S('m5-dc-apply', 'm5-decimals', 'vận dụng số thập phân vào cân nặng, chiều cao và thi chạy', 'applying decimals to mass, height and races', 'a-melon a-height a-half a-race'),
    S('m5-au-units', 'm5-area-units', 'nhận biết và đổi mét vuông, héc-ta, ki-lô-mét vuông', 'understanding and converting m², ha and km²', 'c-three-m2 c-forest p-error p-whatif p-which-unit'),
    S('m5-au-calc', 'm5-area-units', 'tính và so sánh diện tích với héc-ta và km²', 'computing and comparing areas in ha and km²', 'p-order p-half-ha p-km-ha p-garden m5-au-apply-compare'),
    S('m5-au-apply', 'm5-area-units', 'vận dụng đơn vị diện tích vào ruộng, sân bóng và địa lí', 'applying area units to fields, pitches and districts', 'a-field a-fence a-pitch a-district'),
    S('m5-sp-calc', 'm5-speed', 'công thức vận tốc v = s : t và đổi đơn vị đo', 'speed formula v = s / t and unit conversion', 'check-speed double units time m5-sp-whatif-less-time m5-sp-apply-compare'),
    S('m5-sp-motion', 'm5-speed', 'bài toán chuyển động cùng chiều và ngược chiều', 'meeting and catching-up motion problems', 'hours meet catch')
  ];
  var kh5 = [
    S('s5-sl-comp', 's5-soil', 'thành phần của đất và phân biệt các loại đất', 'soil composition and soil types', 'c-bubbles p-tests p-error p-sandy p-dark'),
    S('s5-sl-role', 's5-soil', 'vai trò của đất với cây trồng và chống xói mòn', 'role of soil for plants and erosion control', 'c-flood p-order p-count p-needs'),
    S('s5-sl-apply', 's5-soil', 'bảo vệ đất đồi, làm đất tơi xốp và bón phân hữu cơ', 'protecting hillside soil, tilling and composting', 'a-hill a-loosen a-compost'),
    S('s5-mx-kind', 's5-mixtures', 'phân biệt hỗn hợp và dung dịch', 'distinguishing mixtures and solutions', 'c-which-solution p-solution p-sugar-wait p-oil-filter'),
    S('s5-mx-sep', 's5-mixtures', 'chọn cách tách chất: lọc, lắng gạn, nam châm, cô cạn', 'choosing separation methods: filter, magnet, evaporate', 'c-iron p-method p-filter-error p-foil-whatif p-sand-salt-order'),
    S('s5-mx-apply', 's5-mixtures', 'ứng dụng tách chất trong làm muối, lọc nước và tái chế', 'applying separation in salt pans, filtering and recycling', 'a-salt-field a-muddy-well a-soup-fat a-scrapyard'),
    S('s5-fl-parts', 's5-flowers', 'cấu tạo hoa: nhị, nhuỵ, cánh hoa và vai trò', 'flower parts: stamen, pistil, petals and roles', 'c-pollen p-stage p-petal p-both'),
    S('s5-fl-poll', 's5-flowers', 'thụ phấn nhờ côn trùng, thụ tinh và tạo quả hạt', 'insect pollination, fertilisation and fruit/seed', 'p-seed a-pumpkin a-fruit')
  ];

  var toan1 = [
    S('m1-n10-count', 'm1-numbers-10', 'đếm từng vật đến 10 và nhận biết số 0', 'counting objects to 10 and recognising 0', 'w-six w-eight p-stars p-zero'),
    S('m1-n10-apply', 'm1-numbers-10', 'đếm thêm 1 và đếm đồ vật đặt lộn xộn', 'counting on by 1 and counting scattered objects', 'p-plus-one p-long-row a-spoons a-fingers'),
    S('m1-cm-pair', 'm1-compare', 'ghép đôi và dùng dấu lớn hơn, bé hơn, bằng', 'pairing and using greater, less and equals signs', 'w-balls w-sign p-animals p-reverse'),
    S('m1-cm-apply', 'm1-compare', 'so sánh hai nhóm đồ vật trong đời sống', 'comparing two groups of objects in daily life', 'p-plus-one p-mixed a-chairs a-bags'),
    S('m1-pw-split', 'm1-part-whole', 'tách và gộp một số thành hai phần', 'splitting and joining a number into two parts', 'w-hands w-ten p-one-way p-join-back'),
    S('m1-pw-apply', 'm1-part-whole', 'vận dụng tách gộp vào chia bánh và ghế', 'applying part-whole to sharing cakes and chairs', 'p-zero p-count a-cakes a-chairs'),
    S('m1-as-ops', 'm1-add-sub-10', 'ý nghĩa phép cộng, phép trừ trong phạm vi 10', 'meaning of adding and subtracting within 10', 'w-hop w-cakes p-swap-sub p-plus-zero'),
    S('m1-as-apply', 'm1-add-sub-10', 'họ phép tính và bài toán thêm, bớt trong đời sống', 'fact families and adding/subtracting word problems', 'p-equals p-family a-bus a-sweets')
  ];
  var tnxh1 = [
    S('s1-sn-organs', 's1-senses', 'nhận biết năm giác quan và bộ phận tương ứng', 'identifying the five senses and their organs', 'w-bell w-still p-blocked-nose p-covered-ears'),
    S('s1-sn-safe', 's1-senses', 'dùng giác quan và giữ an toàn mỗi ngày', 'using the senses and staying safe each day', 'p-ice p-bread a-candy a-sun')
  ];
  var tnxh3 = [
    S('s3-pp-parts', 's3-plant-parts', 'chức năng của rễ, thân, lá, hoa, quả, hạt', 'jobs of roots, stem, leaves, flowers, fruit and seeds', 'c-roots c-minerals p-jobs p-water-path p-roots'),
    S('s3-pp-needs', 's3-plant-parts', 'nhu cầu nước, ánh sáng và chất khoáng của cây', 'plants needs for water, light and minerals', 'p-error p-soil p-whatif p-cup s3-pp-whatif-soon'),
    S('s3-pp-care', 's3-plant-parts', 'chăm sóc cây trồng và tưới nước vừa đủ', 'caring for plants and watering properly', 'a-balcony a-fert a-dark a-eat a-own'),
    S('s3-dn-spin', 's3-day-night', 'Trái Đất tự quay tạo ngày, đêm và hướng mọc lặn', 'Earth spinning creates day, night and sunrise/sunset', 'c-half c-east p-cause p-order'),
    S('s3-dn-time', 's3-day-night', 'chu kì 24 giờ và so sánh sáng tối hai nửa Trái Đất', '24-hour spin and comparing day/night halves', 'p-error p-whatif p-noon p-sort'),
    S('s3-dn-apply', 's3-day-night', 'mô hình đèn pin, múi giờ và Mặt Trăng', 'torch model, time zones and the Moon', 'a-ball a-call a-moon a-own'),
    S('s3-ap-cover', 's3-animal-parts', 'lớp bao phủ cơ thể của các loài động vật', 'body coverings of different animals', 'p-cover p-error p-whatif p-frog'),
    S('s3-ap-move', 's3-animal-parts', 'cơ quan di chuyển: chân, cánh, vây của động vật', 'body parts for moving: legs, wings and fins', 'c-fish-move c-hen-fly p-move p-legs s3-ap-whatif-duck-swim'),
    S('s3-ap-apply', 's3-animal-parts', 'so sánh cây với con vật và thích nghi môi trường', 'comparing plants with animals and adaptation', 'p-connect a-cat-winter a-hen a-legs a-own'),
    S('s3-dg-path', 's3-digestion', 'đường đi của thức ăn và các cơ quan tiêu hoá', 'food pathway and digestive organs', 'c-after-stomach p-order p-jobs p-glands p-length'),
    S('s3-dg-care', 's3-digestion', 'vai trò nhai kĩ, nước và nghỉ ngơi sau khi ăn', 'chewing well, water and resting after meals', 'c-run p-gulp p-water p-navel'),
    S('s3-dg-habit', 's3-digestion', 'chọn thói quen ăn uống lành mạnh bảo vệ tiêu hoá', 'choosing healthy eating habits for digestion', 'a-table a-sort a-drink a-heal a-own'),
    S('s3-cz-map', 's3-climate-zones', 'xích đạo, hai bán cầu và vị trí Việt Nam', 'equator, hemispheres and location of Viet Nam', 'c-equator c-count c-vietnam p-order p-count'),
    S('s3-cz-zones', 's3-climate-zones', 'đặc điểm năm đới khí hậu trên Trái Đất', 'features of the five climate zones on Earth', 'p-error p-pair p-plane p-south p-sort'),
    S('s3-cz-apply', 's3-climate-zones', 'góc chiếu Mặt Trời và chuẩn bị đồ theo khí hậu', 'sunlight angle and packing for climates', 'a-noon a-globe a-pack a-own s3-cz-apply-temperate'),
    S('s3-cr-flow', 's3-circulation', 'vai trò của tim, mạch máu và vòng tuần hoàn', 'role of the heart, blood vessels and circulation', 'c-pump p-out p-vein p-lung a-blood-order'),
    S('s3-cr-pulse', 's3-circulation', 'đo nhịp mạch lúc nghỉ, sau vận động và bảo vệ tim', 'counting pulse at rest, after exercise and heart care', 'p-rest a-compare a-habit p-heart-sort a-own s3-cr-whatif-after-rest'),
    S('s3-lf-land', 's3-landforms', 'phân biệt núi, đồi, cao nguyên và đồng bằng', 'distinguishing mountains, hills, plateaus and plains', 'c-flat p-area p-hill p-flat p-height-order a-own'),
    S('s3-lf-water', 's3-landforms', 'sông, hồ, đại dương và vị trí châu Á', 'rivers, lakes, oceans and locating Asia', 'p-flow a-lake a-asia p-land-sort'),
    S('s3-mt-props', 's3-materials', 'tính chất cứng, mềm, trong suốt, nổi chìm của vật liệu', 'hard, soft, clear and floating properties of materials', 'c-floats c-handle p-sort p-error s3-mt-whatif-ball-wood'),
    S('s3-mt-test', 's3-materials', 'dẫn nhiệt và thử nghiệm chọn vật liệu', 'heat conduction and testing materials', 'p-pot p-paper p-count'),
    S('s3-mt-apply', 's3-materials', 'chọn vật liệu phù hợp làm cốc, cửa sổ, hộp', 'choosing materials for cups, windows and boxes', 'a-cup a-window a-box p-mat-sort a-own s3-mt-apply-wipe-table'),
    S('s3-st-three', 's3-states', 'đặc điểm ba thể rắn, lỏng, khí của vật chất', 'properties of solids, liquids and gases', 'c-shape p-sort p-cup p-count'),
    S('s3-st-change', 's3-states', 'nóng chảy, bay hơi và ngưng tụ của nước', 'melting, evaporation and condensation of water', 'c-lid p-route p-steam s3-st-whatif-sun-shade'),
    S('s3-st-apply', 's3-states', 'giải thích gương mờ, vũng nước khô và thoát hơi nước ở lá', 'explaining foggy mirrors, drying puddles and leaf vapour', 'a-mirror a-puddle a-leaf a-own s3-st-apply-ice-tray'),
    S('s3-ht-flow', 's3-heat', 'chiều truyền nhiệt từ vật nóng sang vật lạnh và nhiệt kế', 'heat flow from hot to cold and thermometers', 'c-way p-tool p-cup p-error p-temp-order'),
    S('s3-ht-safe', 's3-heat', 'vật dẫn nhiệt, cách nhiệt và đọc nhiệt kế an toàn', 'conductors, insulators and reading thermometers safely', 'p-spoon p-safe p-jobs p-cond-sort'),
    S('s3-ht-apply', 's3-heat', 'chọn muôi, cách giữ ấm và làm nguội an toàn', 'choosing ladles and cooling or keeping drinks warm', 'a-ladle a-wait a-cup a-own'),
    S('s3-sc-rub', 's3-static', 'nhiễm điện do cọ xát và lực hút vật nhẹ', 'static electricity from rubbing and attracting light bits', 'c-hair p-rub p-cold p-error p-static-order'),
    S('s3-sc-storm', 's3-static', 'sấm sét và quy tắc an toàn khi có dông', 'thunder, lightning and storm safety rules', 'p-dry p-thunder p-storm a-own p-storm-sort'),
    S('s3-sc-apply', 's3-static', 'giải thích bụi bám quạt, tất dính và tia lửa nhỏ', 'explaining dusty fans, clinging socks and tiny sparks', 'a-fan a-sock a-more s3-sc-apply-balloon-wall'),
    S('s3-uw-use', 's3-use-wisely', 'nhận ra đồ dùng, thức ăn lấy từ thực vật và động vật', 'spotting things and food that come from plants and animals', 'c-paper c-hunt p-from-plants p-wild p-source-sort'),
    S('s3-uw-save', 's3-use-wisely', 'tìm chỗ sai khi dùng phí hay săn bắt bừa bãi', 'finding wasteful use and careless hunting', 'p-leftover p-baby-fish p-small-plants p-school-trees p-save-sort'),
    S('s3-uw-apply', 's3-use-wisely', 'dùng tiết kiệm giấy, thức ăn, không mua chim hoang dã', 'saving paper and food, not buying wild birds', 'a-blank-pages a-market-bird a-leftover-rice a-own s3-uw-apply-save-water'),
    S('s3-nv-parts', 's3-nervous', 'não, tuỷ sống, dây thần kinh và đường đi của tin', 'brain, spinal cord, nerves and how messages travel', 'c-carry p-parts p-skull p-kick p-reflex-order'),
    S('s3-nv-protect', 's3-nervous', 'bảo vệ não: ngủ đủ, đội mũ bảo hiểm, phản xạ an toàn', 'protecting the brain: sleep, helmets and safe reflexes', 'c-protect p-hot p-late p-break p-nerve-sort a-own'),
    S('s3-nv-apply', 's3-nervous', 'giữ an toàn cho cơ quan thần kinh mỗi ngày', 'keeping the nervous system safe every day', 'a-helmet a-horn a-evening'),
    S('s3-hm-know', 's3-harmful', 'nhận biết chất và hoạt động có hại cho thần kinh', 'recognising things that harm the nervous system', 'c-drink c-stranger p-group p-activity p-safe-sort'),
    S('s3-hm-say-no', 's3-harmful', 'từ chối thuốc lá, rượu bia, chất kích thích và lo sợ kéo dài', 'saying no to smoke, alcohol, stimulants and lasting worry', 'p-tuan-smoke p-worry p-beer-party p-energy-night p-sayno-order'),
    S('s3-hm-apply', 's3-harmful', 'chọn cách sống lành mạnh ở nhà, ở hàng quán', 'choosing healthy habits at home and when eating out', 'a-restaurant a-tablet a-worry-home a-own'),
    S('s3-dr-four', 's3-directions', 'bốn phương chính và phương Mặt Trời mọc, lặn', 'the four directions and where the Sun rises and sets', 'c-behind p-four p-an-sunrise p-cloudy p-dir-sort'),
    S('s3-dr-map', 's3-directions', 'xác định phương trên sơ đồ và bằng la bàn', 'finding directions on a map and with a compass', 'c-map-east p-lan-gate p-walk-east p-lake'),
    S('s3-dr-apply', 's3-directions', 'dùng Mặt Trời và sơ đồ để chỉ phương ngoài đời', 'using the Sun and maps to point directions outdoors', 'a-face-sunrise a-playground a-sunset-left p-sun-order a-own'),
    S('s3-ss-shadow', 's3-sun-shadow', 'bóng nằm ngược phía Mặt Trời, ngắn nhất lúc trưa', 'shadows point away from the Sun, shortest at noon', 's3ss-c1 s3ss-p3 s3ss-p4 s3ss-p6 s3ss-a3'),
    S('s3-ss-clock', 's3-sun-shadow', 'đọc giờ và so độ dài bóng theo thời gian', 'reading clocks and comparing shadow lengths over time', 's3ss-c2 s3ss-p1 s3ss-p2 s3ss-p5 s3ss-a1 s3ss-a2'),
    S('s3-pc-count', 's3-pulse-count', 'đếm mạch 15 giây rồi nhân 4 ra nhịp mỗi phút', 'counting the pulse for 15 seconds and multiplying by 4', 's3pc-c1 s3pc-p2 s3pc-p3 s3pc-p5'),
    S('s3-pc-table', 's3-pulse-count', 'đọc bảng nhịp tim, so sánh trước và sau khi chạy', 'reading a heart-rate table, before and after running', 's3pc-c2 s3pc-p1 s3pc-p4 s3pc-a1 s3pc-a2 s3pc-a3'),
    S('s3-sh-hours', 's3-sleep-hours', 'tính số giờ ngủ qua nửa đêm', 'counting hours of sleep across midnight', 's3sh-c1 s3sh-p1 s3sh-p2 s3sh-p3 s3sh-p4 s3sh-a1 s3sh-a2'),
    S('s3-sh-enough', 's3-sleep-hours', 'ngủ đủ 9–12 giờ giúp não nghỉ ngơi', 'sleeping 9–12 hours lets the brain rest', 's3sh-c2 s3sh-p5 s3sh-a3'),
    S('s3-ct-read', 's3-climate-temps', 'đọc nhiệt kế, tính hơn kém độ C', 'reading thermometers and temperature differences', 's3ct-c1 s3ct-p2 s3ct-p3 s3ct-p4 s3ct-a1 s3ct-a2'),
    S('s3-ct-zones', 's3-climate-temps', 'xếp đới nóng, ôn hoà, lạnh theo nhiệt độ', 'ordering hot, temperate and cold zones by temperature', 's3ct-c2 s3ct-p1 s3ct-p5 s3ct-a3'),
    S('s3-la-count', 's3-leaf-area', 'ước lượng diện tích lá bằng đếm ô 1 cm²', 'estimating leaf area by counting 1 cm² squares', 's3la-c1 s3la-p1 s3la-p2 s3la-p4 s3la-p5 s3la-a1 s3la-a2'),
    S('s3-la-shade', 's3-leaf-area', 'lá cây bóng râm to để hứng sáng; dài hơn chưa chắc rộng hơn', 'shade leaves grow wide to catch light; longer is not always bigger', 's3la-c2 s3la-p3 s3la-a3'),
    S('s3-dl-time', 's3-day-length', 'tính độ dài ban ngày từ giờ mọc, giờ lặn', 'working out day length from sunrise and sunset', 's3dl-c1 s3dl-p1 s3dl-p2 s3dl-p3 s3dl-p5 s3dl-a1 s3dl-a2'),
    S('s3-dl-season', 's3-day-length', 'mùa hè ngày dài, mùa đông ngày ngắn ở miền Bắc', 'longer days in summer, shorter in winter in the north', 's3dl-c2 s3dl-p4 s3dl-a3'),
    S('s3-rc-read', 's3-ruler-catch', 'đọc vạch cm, mm trên thước, đổi ra mm và so sánh', 'reading cm and mm on a ruler, converting to mm and comparing', 's3rc-c1 s3rc-p2 s3rc-p3 s3rc-a1 s3rc-a2'),
    S('s3-rc-react', 's3-ruler-catch', 'mắt thấy, não ra lệnh, tay bắt; tỉnh táo thì bắt sớm', 'eyes see, brain commands, hand catches; alert means faster', 's3rc-c2 s3rc-p1 s3rc-p4 s3rc-p5 s3rc-a3'),
    S('s3-wc-tally', 's3-weather-chance', 'kiểm đếm ngày bằng bó gạch, so số ngày', 'tallying days in bundles of five and comparing', 's3wc-c1 s3wc-p2 s3wc-p4 s3wc-a1 s3wc-a2'),
    S('s3-wc-chance', 's3-weather-chance', 'chắc chắn, có thể, không thể với thời tiết và mùa', 'certain, possible, impossible for weather and seasons', 's3wc-c2 s3wc-p1 s3wc-p3 s3wc-p5 s3wc-a3'),
    S('s3-rg-measure', 's3-rain-gauge', 'đặt ống đo mưa đúng chỗ và đọc vạch mm', 'placing a rain gauge and reading its mm scale', 's3rg-c1 s3rg-c2 s3rg-p1 s3rg-p3 s3rg-p5 s3rg-a3'),
    S('s3-rg-data', 's3-rain-gauge', 'cộng, so sánh lượng mưa trong bảng', 'adding and comparing rainfall in a table', 's3rg-p2 s3rg-p4 s3rg-a1 s3rg-a2'),
    S('s3-bb-money', 's3-breakfast-budget', 'cộng tiền suất ăn và tính tiền thừa', 'adding meal prices and working out change', 's3bb-c2 s3bb-p2 s3bb-p3 s3bb-p4 s3bb-a1 s3bb-a2'),
    S('s3-bb-groups', 's3-breakfast-budget', 'chọn bữa sáng đủ nhóm chất trong số tiền có', 'choosing a balanced breakfast within budget', 's3bb-c1 s3bb-p1 s3bb-p5 s3bb-a3'),
    S('s3-mh-numbers', 's3-mountain-heights', 'so sánh, làm tròn, tính hơn kém độ cao', 'comparing, rounding and subtracting heights', 's3mh-c2 s3mh-p2 s3mh-p3 s3mh-p4 s3mh-a1 s3mh-a2'),
    S('s3-mh-landforms', 's3-mountain-heights', 'phân biệt núi, đồi, đồng bằng', 'telling mountains, hills and plains apart', 's3mh-c1 s3mh-p1 s3mh-p5 s3mh-a3'),
    S('s3-fs-hazard', 's3-fire-safety', 'nhận ra đồ vật, việc làm dễ gây cháy trong nhà', 'spotting things at home that can start a fire', 's3fs-p1 s3fs-p2 s3fs-a1 s3fs-a-connect'),
    S('s3-fs-escape', 's3-fire-safety', 'thoát nạn khi có khói, cháy và gọi 114', 'escaping smoke and fire and calling 114', 's3fs-c1 s3fs-c2 s3fs-p3 s3fs-p4 s3fs-p5 s3fs-p6 s3fs-a2 s3fs-a3 s3fs-a4'),
    S('s3-hh-mosquito', 's3-home-hygiene', 'dọn nước đọng để không có lăng quăng, muỗi', 'clearing standing water so mosquitoes cannot breed', 's3hh-c1 s3hh-p1 s3hh-p5 s3hh-a1'),
    S('s3-hh-clean', 's3-home-hygiene', 'giữ sạch quanh nhà: phân loại rác, rửa tay, nhà vệ sinh', 'keeping home clean: sorting rubbish, washing hands, the toilet', 's3hh-c2 s3hh-p2 s3hh-p3 s3hh-p4 s3hh-p6 s3hh-a2 s3hh-a3 s3hh-a-connect s3hh-a4'),
    S('s3-ss-safe', 's3-school-safety', 'giữ an toàn ở cầu thang, sân, lớp học', 'staying safe on stairs, in the playground and in class', 's3ss-c1 s3ss-c2 s3ss-p1 s3ss-p2 s3ss-p3 s3ss-p6 s3ss-a1 s3ss-a2 s3ss-a-connect'),
    S('s3-ss-clean', 's3-school-safety', 'giữ vệ sinh lớp học và nhà vệ sinh ở trường', 'keeping the classroom and school toilets clean', 's3ss-p4 s3ss-p5 s3ss-a3 s3ss-a4'),
    S('s3-lp-groups', 's3-local-production', 'phân biệt nông nghiệp, thủ công, công nghiệp qua sản phẩm', 'telling farming, crafts and factory work apart by their products', 's3lp-c1 s3lp-c2 s3lp-p1 s3lp-p3 s3lp-p4 s3lp-a1 s3lp-a-connect s3lp-a4'),
    S('s3-lp-respect', 's3-local-production', 'dùng tiết kiệm, trân trọng người lao động, giữ môi trường', 'using things carefully, respecting workers, caring for nature', 's3lp-p2 s3lp-p5 s3lp-p6 s3lp-a2 s3lp-a3'),
    S('s3-ca-join', 's3-community-action', 'chọn hoạt động cộng đồng vừa sức, có ý nghĩa', 'choosing community activities that fit and help', 's3ca-c1 s3ca-p1 s3ca-p2 s3ca-p4 s3ca-a2 s3ca-a3'),
    S('s3-ca-safe', 's3-community-action', 'giữ an toàn khi tham gia hoạt động cộng đồng', 'staying safe during community activities', 's3ca-p3 s3ca-p5 s3ca-a1'),
    S('s3-lm-tell', 's3-landmarks', 'phân biệt di tích lịch sử, văn hoá với cảnh quan thiên nhiên', 'telling historic sites from natural landscapes', 's3lm-c1 s3lm-p5 s3lm-a2 s3lm-a3'),
    S('s3-lm-care', 's3-landmarks', 'cư xử đúng và giữ gìn khi tham quan', 'behaving well and caring for places you visit', 's3lm-p1 s3lm-p2 s3lm-p3 s3lm-p4 s3lm-a1'),
    S('s3-fr-kin', 's3-family-relatives', 'họ nội, họ ngoại và cách xưng hô', 'relatives on each side and what to call them', 's3fr-c1 s3fr-p1 s3fr-p2 s3fr-p4'),
    S('s3-fr-days', 's3-family-relatives', 'ngày kỉ niệm của gia đình và việc con làm', 'family celebrations and how to help', 's3fr-p3 s3fr-p5 s3fr-a1 s3fr-a2 s3fr-a3'),
    S('s3-st-know', 's3-school-tradition', 'tìm hiểu truyền thống của trường', 'finding out about the school\'s traditions', 's3st-c1 s3st-p1 s3st-p2 s3st-p4'),
    S('s3-st-keep', 's3-school-tradition', 'góp phần giữ gìn truyền thống trường', 'helping to keep school traditions alive', 's3st-p3 s3st-p5 s3st-a1 s3st-a2 s3st-a3')
  ];

  KL.skillMap = { toan1: toan1, tnxh1: tnxh1, tnxh3: tnxh3, toan3: toan3, toan4: toan4, toan5: toan5, toan6: toan6, toan8: toan8, toan9: toan9, khoahoc4: kh4, khoahoc5: kh5, vatly6: ly6, hoahoc6: hoa6, vatly7: ly, hoahoc7: hoa, vatly8: ly8, hoahoc8: hoa8, vatly9: ly9, hoahoc9: hoa9, sinhhoc6: sinh6, sinhhoc8: sinh8, sinhhoc9: sinh9, tags: tags, clusters: clusters, yccd: { toan3: yccd3, vatly7: yccdKhtn7.vatly7, hoahoc7: yccdKhtn7.hoahoc7 } };
})(typeof window !== 'undefined' ? window : globalThis);
