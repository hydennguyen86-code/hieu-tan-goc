/* "Hôm nay học gì?" (Toán 3 and Toán 7). One thing the child can start right now, with a short reason, on the home page.
 * Pure picking logic (KL.today.pick) is unit-tested in tests/today.test.js; the small view parts sit at the bottom.
 * It only reuses data the app already keeps per profile: lesson progress (mastery), the mistake log (guard),
 * spaced-review cards (srs). New: profile.today.followups, the "ask again with another question a few days later" list.
 *
 * RULES (first match wins; only the profile's math course counts: Toán 3 for grade 3, Toán 7 for grade 7, lessons and mock exams):
 *   0. where    - a brand-new profile (no lesson of the course started, no evidence, "Con đang ở đâu?" not done or skipped):
 *                 a short start check (#/today/where, js/today-path.js); it can be skipped.
 *   1. variant  - a skill was repaired in a drill >= FOLLOW_DAYS ago and its follow-up question is still unanswered:
 *                 ask ONE other question of the same skill (never the one that was wrong).
 *   2. drill    - open (unfixed) mistakes: the skill with the heaviest open mistakes (frequency x recency, guard.groups);
 *                 "Con còn nhầm <kỹ năng>. Luyện N câu, khoảng M phút." -> #/drill/<lesson>.
 *   2b. skill   - a skill "Con đang ở đâu?" proposed and not practised since: #/today/skill/<id>.
 *   3. review   - MANY_DUE or more review cards of the course are due (several skills waiting): review first.
 *   4. resume   - a lesson of the course is started / needs work: continue it at the first step not done.
 *   5. review   - 1..MANY_DUE-1 cards due.
 *   5b. mix     - two or more skills were last done right FOLLOW_DAYS or more ago: a mixed re-check (#/today/mix), other questions.
 *   6. next     - the next available lesson (mastery order); "start" for a brand-new profile.
 *   7. done     - nothing left: say so.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  var FOLLOW_DAYS = 3, MANY_DUE = 5, MIN_PER_Q = 1.5, MIN_PER_CARD = 0.5;
  var COURSE = 'toan7';   // the first pilot; COURSES lists every course the card works for
  var COURSES = { 1: 'toan1', 2: 'toan2', 3: 'toan3', 4: 'toan4', 5: 'toan5', 6: 'toan6', 7: 'toan7', 8: 'toan8', 9: 'toan9', 10: 'toan10', 11: 'vatly11', 12: 'vatly12' };
  var SCIENCE = { tnxh1: 'science', tnxh2: 'science', tnxh3: 'science', khoahoc4: 'natsci', khoahoc5: 'natsci', hoahoc6: 'chemistry', vatly6: 'physics', hoahoc7: 'chemistry', vatly7: 'physics', hoahoc8: 'chemistry', vatly8: 'physics', hoahoc9: 'chemistry', vatly9: 'physics', sinhhoc6: 'biology', sinhhoc7: 'biology', sinhhoc8: 'biology', sinhhoc9: 'biology', vatly10: 'physics', hoahoc10: 'chemistry', sinhhoc10: 'biology', vatly11: 'physics', vatly12: 'physics', hoahoc12: 'chemistry', sinhhoc12: 'biology', hoahoc11: 'chemistry', sinhhoc11: 'biology' };
  var SCIENCE_GRADE = { tnxh1: 1, tnxh2: 2, tnxh3: 3, khoahoc4: 4, khoahoc5: 5, hoahoc6: 6, vatly6: 6, hoahoc7: 7, vatly7: 7, hoahoc8: 8, vatly8: 8, hoahoc9: 9, vatly9: 9, sinhhoc6: 6, sinhhoc7: 7, sinhhoc8: 8, sinhhoc9: 9, vatly10: 10, hoahoc10: 10, sinhhoc10: 10, vatly11: 11, vatly12: 12, hoahoc12: 12, sinhhoc12: 12, hoahoc11: 11, sinhhoc11: 11 };
  var LABEL = { toan10: { vi: 'Toán 10', en: 'Grade 10 maths' }, tnxh1: { vi: 'Tự nhiên và Xã hội 1', en: 'Grade 1 science' }, tnxh2: { vi: 'Tự nhiên và Xã hội 2', en: 'Grade 2 science' }, tnxh3: { vi: 'Tự nhiên và Xã hội 3', en: 'Grade 3 science' }, khoahoc4: { vi: 'Khoa học 4', en: 'Grade 4 science' }, khoahoc5: { vi: 'Khoa học 5', en: 'Grade 5 science' }, hoahoc6: { vi: 'Hóa học 6', en: 'Grade 6 chemistry' }, vatly6: { vi: 'Vật lý 6', en: 'Grade 6 physics' }, hoahoc7: { vi: 'Hóa học 7', en: 'Grade 7 chemistry' }, vatly7: { vi: 'Vật lý 7', en: 'Grade 7 physics' }, hoahoc8: { vi: 'Hóa học 8', en: 'Grade 8 chemistry' }, vatly8: { vi: 'Vật lý 8', en: 'Grade 8 physics' }, hoahoc9: { vi: 'Hóa học 9', en: 'Grade 9 chemistry' }, vatly9: { vi: 'Vật lý 9', en: 'Grade 9 physics' }, sinhhoc6: { vi: 'Sinh học 6', en: 'Grade 6 biology' }, sinhhoc7: { vi: 'Sinh học 7', en: 'Grade 7 biology' }, sinhhoc8: { vi: 'Sinh học 8', en: 'Grade 8 biology' }, sinhhoc9: { vi: 'Sinh học 9', en: 'Grade 9 biology' }, toan1: { vi: 'Toán 1', en: 'Grade 1 maths' }, toan2: { vi: 'Toán 2', en: 'Grade 2 maths' }, toan3: { vi: 'Toán 3', en: 'Grade 3 maths' }, toan4: { vi: 'Toán 4', en: 'Grade 4 maths' }, toan5: { vi: 'Toán 5', en: 'Grade 5 maths' }, toan6: { vi: 'Toán 6', en: 'Grade 6 maths' }, toan7: { vi: 'Toán 7', en: 'Grade 7 maths' }, toan8: { vi: 'Toán 8', en: 'Grade 8 maths' }, toan9: { vi: 'Toán 9', en: 'Grade 9 maths' }, vatly10: { vi: 'Vật lý 10', en: 'Grade 10 physics' }, hoahoc10: { vi: 'Hóa học 10', en: 'Grade 10 chemistry' }, sinhhoc10: { vi: 'Sinh học 10', en: 'Grade 10 biology' }, vatly11: { vi: 'Vật lý 11', en: 'Grade 11 physics' }, vatly12: { vi: 'Vật lý 12', en: 'Grade 12 physics' }, hoahoc12: { vi: 'Hoá học 12', en: 'Grade 12 chemistry' }, sinhhoc12: { vi: 'Sinh học 12', en: 'Grade 12 biology' }, hoahoc11: { vi: 'Hoá học 11', en: 'Grade 11 chemistry' }, sinhhoc11: { vi: 'Sinh học 11', en: 'Grade 11 biology' } };
  var SESSION = 3, MIX = 4, EVIDENCE_CAP = 20, WHERE_PER_CLUSTER = 2;

  /* Skills of Toán 7 that really exist in the lessons: each lists the question ids (checks, practice, apply) that test it.
   * The vi/en text completes "Con còn nhầm …" / "You still mix up …". */
  function S(id, lesson, vi, en, qs) { return { id: id, lesson: lesson, name: { vi: vi, en: en }, qs: qs.split(' ') }; }
  var SKILLS = [
    S('r-sign', 'm7-rational', 'dấu khi cộng, nhân số hữu tỉ', 'signs when adding or multiplying rational numbers', 'p-sign p-temp p-water p-whatif m7-rat-whatif-neg a-bank a-flood'),
    S('r-frac', 'm7-rational', 'cách cộng, nhân, chia phân số', 'how to add, multiply and divide fractions', 'c-mult m7-rat-err-negfrac p-error p-div a-cups'),
    S('r-order', 'm7-rational', 'so sánh số hữu tỉ trên trục số', 'comparing rational numbers on the number line', 'c-place c-compare p-classify p-order a-temp a-mixed a-own'),
    S('ang-pair', 'm7-angles', 'góc đối đỉnh với góc kề bù', 'vertical angles and supplementary adjacent angles', 'c-adj p-sort p-fan p-whatif p-total p-compute p-multi a-chair a-scissors a-angle-sort'),
    S('ang-proof', 'm7-angles', 'lập luận thay cho đo góc', 'reasoning instead of measuring angles', 'c-proof p-measure a-measure a-own'),
    S('ang-bisect', 'm7-angles', 'tia phân giác của góc', 'the bisector of an angle', 'p-bisect a-bisect'),
    S('par-pairs', 'm7-parallel', 'cặp góc so le trong, đồng vị', 'alternate and corresponding angle pairs', 'c-corr p-recog-z p-recog-f p-connect p-multi a-shelf p-pair-sort m7-par-apply-gate-cointerior'),
    S('par-test', 'm7-parallel', 'cách dùng góc để kiểm tra hai đường song song', 'using angles to test whether two lines are parallel', 'c-sign p-reverse p-whatif5 p-compute a-rail a-eye a-test-order a-own'),
    S('thm-gtkl', 'm7-theorems', 'định lí, giả thiết và kết luận', 'theorems, hypotheses and conclusions', 'm7th-c1 m7th-p1 m7th-p3 m7th-a2'),
    S('thm-proof', 'm7-theorems', 'chứng minh định lí bằng các bước có căn cứ', 'proving a theorem with reasoned steps', 'm7th-p2 m7th-p4 m7th-p5 m7th-a1 m7th-a3'),
    S('prop-cross', 'm7-proportion', 'nhân chéo trong tỉ lệ thức', 'cross-multiplying in a proportion', 'c-ratio p-cross p-error p-whatif p-four p-x a-flag a-lemon a-photo m7-prp-whatif-add-same m7-prp-apply-paint-tape a-own'),
    S('prop-share', 'm7-proportion', 'chia theo tỉ lệ bằng dãy tỉ số bằng nhau', 'sharing in a ratio with equal ratios', 'c-share p-sum p-split a-trees'),
    S('pq-kind', 'm7-proportional', 'tỉ lệ thuận với tỉ lệ nghịch', 'direct and inverse proportion', 'c-neither p-classify p-error p-whatif p-ratio a-taxi m7-prop-apply-apple-table a-own'),
    S('pq-direct', 'm7-proportional', 'cách tính với đại lượng tỉ lệ thuận', 'working with directly proportional quantities', 'c-coef p-connect p-share p-swap a-lemon'),
    S('pq-inverse', 'm7-proportional', 'cách tính với đại lượng tỉ lệ nghịch', 'working with inversely proportional quantities', 'c-speed p-pumps a-beans a-bike'),
    S('m7-pk-direct', 'm7-paper-stack', 'độ dày chồng giấy tỉ lệ thuận với số tờ, đo nhiều tờ cho ít sai số', 'stack thickness is proportional to the sheet count; measure many sheets to cut error', 'm7pk-w1 m7pk-p1 m7pk-p2 m7pk-p4 m7pk-a2'),
    S('m7-pk-cover', 'm7-paper-stack', 'bìa cố định: trừ bìa hoặc so hai quyển để tìm độ dày một tờ', 'fixed covers: subtract them or compare two books to find one sheet', 'm7pk-p3 m7pk-p5 m7pk-p6 m7pk-a1 m7pk-a3'),
    S('poly-value', 'm7-polynomial', 'dấu khi thay số âm vào đa thức', 'signs when putting a negative number into a polynomial', 'c-value p-error p-value a-garden a-ball a-pens m7-po-apply-parking-fee'),
    S('poly-collect', 'm7-polynomial', 'cách thu gọn, sắp xếp và tìm bậc của đa thức', 'collecting, ordering and finding the degree of a polynomial', 'c-degree p-collected p-whatif p-order p-constant m7-po-whatif-zero-coef m7-po-apply-print-shirts'),
    S('poly-root', 'm7-polynomial', 'nghiệm của đa thức', 'roots of a polynomial', 'c-root p-root a-own'),
    S('prob-kind', 'm7-probability', 'biến cố chắc chắn, không thể, ngẫu nhiên', 'certain, impossible and random events', 'c-odd c-promise p-cards p-gambler m7-pr-apply-impossible-card'),
    S('prob-value', 'm7-probability', 'cách tính xác suất bằng các phần bằng nhau', 'finding a probability from equal parts', 'c-wheel8 p-not-prob p-equal p-order p-whatif p-percent a-fair a-lots a-weather a-own m7-pr-whatif-add-card m7-pr-apply-spinner-vs-bag'),
    S('tri-ineq', 'm7-triangle-sides', 'bất đẳng thức tam giác', 'the triangle inequality', 'c-bamboo p-which-set p-one-side p-whatif-flat p-count a-route a-frame a-garden'),
    S('tri-angle', 'm7-triangle-sides', 'góc đối diện với cạnh lớn hơn', 'the angle opposite the longer side', 'c-def p-angle-order p-opposite p-obtuse'),
    S('tri-perp', 'm7-triangle-sides', 'đường vuông góc và đường xiên', 'perpendicular and oblique segments', 'p-perp c-perp-short c-perp-far a-wire a-roof a-own'),
    /* m7-geo-real (T7-HH-5): vận dụng tam giác vào thực tiễn. Gemini soạn, Claude rà. */
    S('gr-measure', 'm7-geo-real', 'đo gián tiếp bằng tam giác bằng nhau và tam giác cân', 'indirect measurement with congruent and isosceles triangles', 'c-roof p-case p-apex p-wrong-stake p-connect a-awning a-pond a-river-order m7-gr-apply-angle45'),
    S('gr-shortest', 'm7-geo-real', 'đường ngắn nhất và điều kiện ghép khung tam giác', 'shortest paths and when bars close into a triangle', 'c-bars p-carpenter p-closer p-third-bar a-pipe p-bar-sort a-own'),
    S('cong-sum', 'm7-congruent-triangles', 'tổng ba góc của tam giác', 'the angle sum of a triangle', 'p-angle p-equal-base p-two-obtuse p-sum-error a-plot'),
    S('cong-case', 'm7-congruent-triangles', 'các trường hợp bằng nhau của tam giác', 'the congruence cases for triangles', 'c-included m7-ct-chk-err-order p-scale p-ssa p-order p-asa a-frames a-hinge a-case-sort a-proof-order a-own'),
    S('box-cube', 'm7-prisms', 'hình hộp chữ nhật, hình lập phương: yếu tố và thể tích', 'rectangular prisms and cubes: parts and volume', 'p-cube p-cube-volume p-box-parts'),
    S('prism-faces', 'm7-prisms', 'mặt, cạnh và hình khai triển của lăng trụ', 'faces, edges and nets of prisms', 'c-count p-net a-cover m7-pri-chk-net-prism'),
    S('prism-volume', 'm7-prisms', 'thể tích lăng trụ đứng', 'volume of right prisms', 'p-double a-trapezium a-own'),
    S('prism-lateral', 'm7-prisms', 'diện tích xung quanh hình hộp, hình lập phương, lăng trụ đứng', 'lateral area of boxes, cubes and right prisms', 'p-lateral-box p-lateral-err p-lateral-shape a-lateral-prism a-lateral-cube a-box-paper'),
    /* lessons of the đợt 8 handoff (PR #22) */
    S('pow-sign', 'm7-powers', 'dấu của luỹ thừa có cơ số âm', 'the sign of a power with a negative base', 'c-sign p-paren p-classify p-whatif p-val p-connect a-sign m7-pw-whatif-exp'),
    S('pow-rules', 'm7-powers', 'nhân, chia hai luỹ thừa cùng cơ số và luỹ thừa của luỹ thừa', 'multiplying and dividing powers of one base, and a power of a power', 'c-samebase c-powpow p-order a-own m7-pw-err-base m7-pw-apply-bacteria-ratio'),
    S('pow-value', 'm7-powers', 'cách tính giá trị của một luỹ thừa', 'working out the value of a power', 'c-power a-bacteria a-jar m7-pw-apply-cube-double'),
    S('real-sqrt', 'm7-real', 'căn bậc hai số học', 'arithmetic square roots', 'c-sqrt p-sqrt p-between p-err a-gym a-kheops a-real-steps-order m7-re-apply-carpet-42'),
    S('real-sets', 'm7-real', 'số vô tỉ, số thực và giá trị tuyệt đối', 'irrational numbers, real numbers and absolute value', 'c-cycle p-classify p-abs p-connect a-own'),
    S('real-line', 'm7-real', 'vị trí số thực trên trục số', 'placing real numbers on the number line', 'c-line a-line'),
    S('real-round', 'm7-real', 'cách làm tròn số', 'rounding numbers', 'p-round p-whatif m7-re-chk-approx-r2'),
    S('data-kind', 'm7-data', 'loại dữ liệu và cách thu thập cho đại diện', 'kinds of data and collecting a fair sample', 'bus-line classify-rows representative predict connect-grade3 a-own'),
    S('data-pie', 'm7-data', 'cách đọc và vẽ biểu đồ hình quạt tròn', 'reading and drawing pie charts', 'what-sector-means count-not-percent sector-angle two-classes breakfast-angle pie-or-line a-chart-sort m7-da-chk-pick-pair m7-da-apply-angle-to-pct'),
    S('data-line', 'm7-data', 'cách đọc biểu đồ đoạn thẳng', 'reading line graphs', 'steepest rain-gap between-points'),
    /* m7-data-problems (T7-TK-3; Gemini soạn, Claude rà) */
    S('dp-check', 'm7-data-problems', 'số liệu vô lí và biểu đồ gây hiểu lầm', 'invalid data and misleading charts', 'c-pie-total c-axis-line p-connect p-pie-105 p-axis-zero p-walkers p-negative a-battery a-sample p-error-sort a-own'),
    S('dp-decide', 'm7-data-problems', 'cách đặt câu hỏi và quyết định từ dữ liệu', 'asking statistical questions and deciding from data', 'p-question p-electric a-juice a-check-order'),
    S('rt-case', 'm7-right-triangle-congruence', 'các trường hợp bằng nhau của tam giác vuông', 'the congruence cases for right triangles', 'c-hg m7-rtc-chk-whatif-opposite-angle p-name p-hyp p-role p-connect p-turn a-ladder a-shelf a-rt-case-sort a-own'),
    S('rt-angle', 'm7-right-triangle-congruence', 'hai góc nhọn của tam giác vuông', 'the two acute angles of a right triangle', 'p-angle p-lan p-half a-lean a-card'),
    S('pop-addsub', 'm7-polynomial-operations', 'dấu khi cộng, trừ đa thức', 'signs when adding or subtracting polynomials', 'c-add-like c-sub-sign p-sub-sign p-degdrop p-order a-money'),
    S('pop-mul', 'm7-polynomial-operations', 'cách nhân đơn thức, đa thức', 'multiplying monomials and polynomials', 'c-area p-mul-missing p-mono-dist p-exp-rule a-path a-age m7-pop-chk-area-grid m7-pop-whatif-sign m7-pop-apply-bed-area m7-pop-apply-path-2m'),
    S('pop-check', 'm7-polynomial-operations', 'cách thử lại kết quả bằng một số cụ thể', 'checking a result by putting in a number', 'c-check p-check-value a-own'),
    S('pdiv-mono', 'm7-polynomial-division', 'chia đơn thức cho đơn thức, đa thức cho đơn thức', 'dividing a monomial or a polynomial by a monomial', 'c-mono c-poly-mono p-mono-err p-whatif-mono p-poly-terms a-wall'),
    S('pdiv-long', 'm7-polynomial-division', 'chia đa thức một biến: thương, dư và thử lại', 'long division of polynomials: quotient, remainder and checking', 'c-long-first c-check-div p-long-sub p-stop p-divisible p-connect p-order a-tiles a-candy a-own m7-pd-chk-area-side m7-pd-apply-yard-width m7-pd-apply-tiles-rem'),
    S('aexpr-words', 'm7-algebraic-expressions', 'lập biểu thức đại số từ lời văn, tình huống', 'writing an algebraic expression from words or a situation', 'c-words c-tickets c-perim p-half p-price-up p-match p-shorthand p-walk a-phone a-fence a-age p-expr-order a-own m7-ae-whatif-walk m7-ae-err-bracket m7-ae-apply-notebook m7-ae-apply-gate'),
    S('tm-centroid', 'm7-triangle-medians-bisectors', 'trung tuyến và trọng tâm', 'medians and the centroid', 'c-mid q-median-def q-ga q-gn q-board a-find-centroid-order m7-tmb-apply-shelf-centroid'),
    S('tm-bisector', 'm7-triangle-medians-bisectors', 'giao điểm ba đường phân giác', 'the point where the three angle bisectors meet', 'q-equal-dist q-paint q-connect-isosceles'),
    S('tm-tell', 'm7-triangle-medians-bisectors', 'trọng tâm với giao điểm ba đường phân giác', 'telling the centroid from the bisector point', 'c-notcentroid q-is-it-centroid q-two-points q-count p-centroid-incenter-sort a-own'),
    /* đợt 10 lessons finished in lop7-hoan-tat-dot10 */
    S('ot-order', 'm7-order-transpose', 'thứ tự thực hiện các phép tính', 'the order of operations', 'c-value p-order-ops p-priority p-steps p-class p-whatif p-connect a-flowers'),
    S('ot-move', 'm7-order-transpose', 'quy tắc chuyển vế khi tìm x', 'the transposing rule when solving for x', 'c-move p-error p-solve a-banh a-check a-own m7-ot-chk-balance-op m7-ot-apply-notebooks-change m7-ot-apply-banh-meat'),
    S('iso-angle', 'm7-isosceles', 'góc ở đáy và góc ở đỉnh của tam giác cân', 'base angles and the apex angle of an isosceles triangle', 'w-base p-apex p-base p-eq p-multi p-connect p-myth p-iso-sort a-own'),
    S('iso-axis', 'm7-isosceles', 'trục đối xứng và đường trung trực của tam giác cân', 'the axis of symmetry and perpendicular bisector of an isosceles triangle', 'p-parts a-fold a-missing a-cake a-roof a-fold-order m7-iso-chk-midpoint-only'),
    S('alt-foot', 'm7-triangle-perpendicular-altitudes', 'đường cao và trực tâm, nhất là trong tam giác tù', 'altitudes and the orthocentre, especially in obtuse triangles', 'c-foot c-where q-alt-def q-count q-foot q-where q-what q-alt-num q-bhc q-set-square a-orthocenter-sort'),
    S('alt-circum', 'm7-triangle-perpendicular-altitudes', 'điểm cách đều ba đỉnh (giao ba đường trung trực)', 'the point equally far from the three vertices (where the perpendicular bisectors meet)', 'q-obis q-well q-connect a-well-circumcenter-order a-own m7-tpa-whatif-collinear m7-tpa-chk-err-altitudes'),
  ];
  SKILLS.forEach(function (s) { s.course = 'toan7'; });
  ['toan1', 'tnxh1', 'toan2', 'tnxh2', 'toan3', 'tnxh3', 'toan4', 'toan5', 'toan6', 'toan8', 'toan9', 'khoahoc4', 'khoahoc5', 'hoahoc6', 'vatly6', 'hoahoc7', 'vatly7', 'hoahoc8', 'vatly8', 'hoahoc9', 'vatly9', 'sinhhoc6', 'sinhhoc7', 'sinhhoc8', 'sinhhoc9', 'toan10', 'vatly10', 'hoahoc10', 'sinhhoc10', 'vatly11', 'vatly12', 'hoahoc12', 'sinhhoc12', 'hoahoc11', 'sinhhoc11'].forEach(function (course) {
    ((KL.skillMap && KL.skillMap[course]) || []).forEach(function (s) { s.course = course; SKILLS.push(s); });
  });
  var BY_Q = {}, BY_ID = {};
  SKILLS.forEach(function (s) { BY_ID[s.id] = s; s.qs.forEach(function (q) { BY_Q[s.lesson + '|' + q] = s; }); });
  /* Yêu cầu cần đạt (Chương trình 2018): KL.skillMap.yccdOf[course][skill id] -> mã (js/yccd-toan7.js, js/skill-map-sinh7.js; Toán 3
   * gắn sẵn trong js/skill-map.js). A generated question carries the requirement of its skill. */
  var YOF = (KL.skillMap && KL.skillMap.yccdOf) || {};
  SKILLS.forEach(function (s) { if (!s.yccd && YOF[s.course] && YOF[s.course][s.id]) s.yccd = YOF[s.course][s.id]; });
  if (KL.gen) KL.gen.templates().forEach(function (t) { if (!t.yccd && BY_ID[t.skill]) t.yccd = BY_ID[t.skill].yccd || null; });
  var TAGS = (KL.skillMap && KL.skillMap.tags) || {};

  function now() { return KL.now ? KL.now() : new Date(); }
  function days(n) { return n * 864e5; }
  function courseOf(profile) { return profile ? COURSES[profile.grade] || null : null; }
  function coursesOf(profile) {
    if (!profile) return [];
    var list = [], math = courseOf(profile);
    if (math) list.push(math);
    Object.keys(SCIENCE).forEach(function (c) {
      if (SCIENCE_GRADE[c] === profile.grade && SKILLS.some(function (s) { return s.course === c; })) list.push(c);
    });
    return list;
  }
  function pathHref(page, course) { return '#/today/' + page + (SCIENCE[course] ? '/' + course : ''); }
  function gradeOf(course) { if (SCIENCE_GRADE[course]) return SCIENCE_GRADE[course]; var g = null; Object.keys(COURSES).forEach(function (k) { if (COURSES[k] === course) g = Number(k); }); return g; }
  /** Is this lesson (or 'exam:<id>') part of a course of the card? With `course`, of that course only. */
  function inCourse(lessonId, course) {
    if (!course) return Object.keys(LABEL).some(function (c) { return inCourse(lessonId, c); });
    if (typeof lessonId !== 'string') return false;
    if (lessonId.indexOf('exam:' + course + '-') === 0 || (SCIENCE[course] && lessonId.indexOf('exam:khtn' + SCIENCE_GRADE[course] + '-') === 0)) return true;
    var n = KL.nodes && KL.nodes[lessonId];
    return !!(n && n.grade === gradeOf(course) && n.subject === (SCIENCE[course] || 'math'));
  }
  function title(lessonId) {
    var n = KL.sourceNode ? KL.sourceNode(lessonId) : KL.nodes && KL.nodes[lessonId];
    return (n && n.title) || { vi: lessonId, en: lessonId };
  }
  /** The skill a question belongs to. Mock-exam questions and unmapped ones fall back to their lesson. */
  function skillOf(lessonId, qid) {
    var gs = KL.gen && KL.gen.isId(qid) && KL.gen.skillOf(qid);
    if (gs && BY_ID[gs] && BY_ID[gs].lesson === lessonId) return BY_ID[gs];
    var s = BY_Q[lessonId + '|' + qid];
    if (s) return s;
    var tag = TAGS[lessonId] && TAGS[lessonId][qid];
    if (tag && BY_ID[tag]) return BY_ID[tag];
    var t = title(lessonId);
    return { id: 'lesson:' + lessonId, lesson: lessonId, name: { vi: 'phần “' + t.vi + '”', en: 'the part “' + t.en + '”' }, qs: [], fallback: true };
  }
  function state(profile) {
    if (!profile.today || typeof profile.today !== 'object' || Array.isArray(profile.today)) profile.today = {};
    if (!Array.isArray(profile.today.followups)) profile.today.followups = [];
    return profile.today;
  }
  function minutes(x) { return Math.max(1, Math.round(x)); }
  function stepName(i) { var s = KL.STEPS[i]; var t = KL.i18n && KL.i18n.strings && KL.i18n.strings['step_' + s]; return t || { vi: s, en: s }; }

  /** Another question of the same skill, never the one that went wrong; questions never missed come first. */
  function pickVariant(profile, skill, fromQ) {
    if (!skill || skill.fallback) return null;
    var wrong = {};
    (profile.mistakes || []).forEach(function (m) { if (m.lesson === skill.lesson && !m.fast) wrong[m.q] = true; });
    var pool = skill.qs.filter(function (q) { return q !== fromQ && KL.guard.hasQuestion(skill.lesson, q, true); });
    var fresh = pool.filter(function (q) { return !wrong[q]; });
    if (fresh.length) return fresh[0];
    var made = genIds(profile, skill, 1, [fromQ]);   // every lesson question of the skill was missed once: a generated one (js/gen.js)
    return made[0] || pool[0] || null;
  }
  /* ---------- generated questions (js/gen.js): 'gen.<template>.<seed>', fresh seeds per child ---------- */
  /** Generated ids of a skill this child has already met (evidence or mistake log). */
  function genSeen(profile, skill) {
    var seen = {};
    if (!profile) return seen;
    ((state(profile).evidence || {})[skill.id] || []).forEach(function (e) { if (e.q && KL.gen.isId(e.q)) seen[e.q] = true; });
    (profile.mistakes || []).forEach(function (m) { if (m.lesson === skill.lesson && KL.gen.isId(m.q)) seen[m.q] = true; });
    return seen;
  }
  function genIds(profile, skill, n, avoid) {
    if (!KL.gen || !skill || skill.fallback) return [];
    var seen = genSeen(profile, skill);
    (avoid || []).forEach(function (q) { seen[q] = true; });
    return KL.gen.forSkill(skill.id, n, seen, profile ? profile.id : '');
  }

  /* ---------------- evidence per skill (profile.today.evidence) ----------------
   * { <skill id>: [ { r, q, lesson, src, at } ] }, newest last, at most EVIDENCE_CAP per skill.
   *   r: 'solo' right on the first try, by themself | 'hint' right after a wrong try and its explanation (or in a drill of an
   *      earlier mistake) | 'miss' not right | 're-ok' / 're-miss' a later re-check with ANOTHER question of the skill |
   *      'blank' a mock-exam question left empty: kept for the parents' report, never counted as right or wrong.
   *   src: 'lesson' | 'drill' | 'where' (start check) | 'skill' (skill practice) | 'mix' (mixed re-check) | 'variant' | 'exam'. */
  var RIGHT = { solo: 1, hint: 1, 're-ok': 1 }, RECHECK = { 're-ok': 1, 're-miss': 1 };
  function evidenceOf(profile) {
    var st = state(profile);
    if (!st.evidence || typeof st.evidence !== 'object' || Array.isArray(st.evidence)) st.evidence = {};
    return st.evidence;
  }
  function addEvidence(profile, skillId, e) {
    if (!BY_ID[skillId]) return null;
    var all = evidenceOf(profile), list = all[skillId] || (all[skillId] = []);
    var x = { r: e.r, q: e.q || null, lesson: e.lesson || null, src: e.src || 'lesson', at: (e.at ? new Date(e.at) : now()).toISOString() };
    list.push(x);
    if (list.length > EVIDENCE_CAP) list.splice(0, list.length - EVIDENCE_CAP);
    return x;
  }
  /** What the data says about one skill:
   *  { status: 'unknown' | 'needs' | 'hint' | 'solid', n, solo, hint, miss, lastAt, lastRight, recheck: {ok, at} | null, legacy }
   *    unknown: fewer than 2 answers ("cần kiểm tra thêm"); needs: the last answer was not right ("còn cần luyện");
   *    hint: right, but not twice on its own yet ("đúng sau gợi ý"); solid: the last answer right and 2 of the last 3 on its own,
   *    or a later re-check right ("tự làm được").
   *  Older profiles have no evidence: then the mistake log speaks (an open mistake = needs; else unknown). Lesson progress
   *  alone never makes a skill "solid". */
  function skillStatus(profile, skillId) {
    var list = (evidenceOf(profile)[skillId] || []).filter(function (e) { return e.r !== 'blank'; });
    var out = { skill: skillId, status: 'unknown', n: list.length, solo: 0, hint: 0, miss: 0, lastAt: null, lastRight: null, recheck: null, legacy: false };
    list.forEach(function (e) {
      if (e.r === 'solo' || e.r === 're-ok') out.solo++; else if (e.r === 'hint') out.hint++; else out.miss++;
      if (RECHECK[e.r]) out.recheck = { ok: e.r === 're-ok', at: e.at };
      if (RIGHT[e.r]) out.lastRight = e.at;
    });
    if (list.length) out.lastAt = list[list.length - 1].at;
    if (!list.length) {
      var s = BY_ID[skillId], open = 0, seen = 0;
      (profile.mistakes || []).forEach(function (m) {
        if (m.fast || !s || skillOf(m.lesson, m.q).id !== skillId) return;
        seen++; if (!m.fixed) open++;
        if (!out.lastAt || m.t > out.lastAt) out.lastAt = m.t;
      });
      if (seen) { out.legacy = true; out.n = seen; out.miss = seen; out.status = open ? 'needs' : 'unknown'; }
      return out;
    }
    var last = list[list.length - 1], tail = list.slice(-3);
    var own = tail.filter(function (e) { return e.r === 'solo' || e.r === 're-ok'; }).length;
    if (!RIGHT[last.r]) out.status = 'needs';
    else if (last.r === 're-ok' || (own >= 2 && (last.r === 'solo'))) out.status = 'solid';
    else if (list.length < 2) out.status = 'unknown';
    else out.status = 'hint';
    return out;
  }

  /** A question of a lesson that is not loaded yet, from its metadata; own-words questions do not count (as in poolOf). */
  function isOwnQuestion(lessonId, q) {
    var meta = !KL.lessons[lessonId] && KL.lessonMeta && KL.lessonMeta[lessonId];
    return !!meta && KL.guard.hasQuestion(lessonId, q, true) && (meta.openIds || []).indexOf(q) < 0;
  }

  /** Every question that tests a skill: the lesson's own questions, then generated ones (js/gen.js, fresh seeds for `profile`),
   *  then tagged drill-set questions (Toán 7 sets). Mock-exam questions are left out on purpose: they stay fresh for the test.
   *  [{ lesson, q, question, src: 'lesson' | 'gen' | 'drill' }]
   *  While the lesson is not loaded its questions are listed from lessons/meta.js with question: null, so counts stay right;
   *  js/app.js loads the lesson before a page shows them. */
  function poolOf(skill, profile) {
    if (!skill || skill.fallback) return [];
    var out = [];
    skill.qs.forEach(function (q) { var hit = KL.guard.findQuestion(skill.lesson, q); if (hit && hit.q && hit.q.type !== 'open') out.push({ lesson: skill.lesson, q: q, question: hit.q, src: 'lesson' });
      else if (!hit && isOwnQuestion(skill.lesson, q)) out.push({ lesson: skill.lesson, q: q, question: null, src: 'lesson' }); });   // own-words answers are self-checked: not re-asked as evidence
    var nGen = KL.gen ? Math.max(2, KL.gen.templates(skill.id).length) : 0;
    genIds(profile, skill, nGen).forEach(function (q) { out.push({ lesson: skill.lesson, q: q, question: KL.gen.question(skill.lesson, q), src: 'gen' }); });
    Object.keys(TAGS).forEach(function (set) {
      if (set.indexOf('luyen-') !== 0) return;
      var ex = KL.semesterExams && KL.semesterExams[set];
      if (!ex) return;
      ex.groups.forEach(function (g) { g.items.forEach(function (it) { if (TAGS[set][it.question.id] === skill.id) out.push({ lesson: set, q: it.question.id, question: it.question, src: 'drill' }); }); });
    });
    return out;
  }
  /** n questions of the skill for a practice or a re-check: never answered before first, then the least recently answered.
   *  `avoid`: question ids to leave out (for a re-check: the ones of the last session). */
  function chooseQuestions(profile, skill, n, avoid) {
    var last = {};
    (evidenceOf(profile)[skill.id] || []).forEach(function (e) { if (e.q) last[e.lesson + '|' + e.q] = e.at; });
    avoid = avoid || [];
    var pool = poolOf(skill, profile).filter(function (x) { return avoid.indexOf(x.q) < 0; });
    pool.sort(function (a, b) {
      var la = last[a.lesson + '|' + a.q] || '', lb = last[b.lesson + '|' + b.q] || '';
      return la === lb ? 0 : la < lb ? -1 : 1;
    });
    return pool.slice(0, n);
  }

  function practiceCount(skill) {
    var total = poolOf(skill).length;
    return (SCIENCE[skill.course] || skill.course !== 'toan3' && skill.course !== 'toan7') ? Math.min(SESSION, Math.max(1, total - 1)) : Math.min(SESSION, total);
  }

  /* ---------------- "Con đang ở đâu?" (start check) ---------------- */
  function placementKey(course) { return SCIENCE[course] ? 'where-' + course : 'where'; }
  function placementState(profile, course) {
    var entry = state(profile)[placementKey(course || courseOf(profile))];
    return entry && typeof entry === 'object' ? entry : null;
  }
  /** The questions of the start check for a course: per cluster (KL.skillMap.clusters), the first WHERE_PER_CLUSTER skills that
   *  have at least 3 questions (one to ask now, two left for the practice and a later re-check). Checks of the lesson come first.
   *  [{ cluster, skill, lesson, q, question }] */
  function placementPlan(course) {
    var plan = [];
    (((KL.skillMap && KL.skillMap.clusters) || {})[course] || []).forEach(function (c) {
      var used = 0;
      c.skills.forEach(function (sid) {
        if (used >= WHERE_PER_CLUSTER) return;
        var s = BY_ID[sid], pool = poolOf(s).filter(function (x) { return x.src === 'lesson'; });
        if (!s || pool.length < 3) return;
        var easy = function (x) { return !!x.question && (x.question.type === 'mcq' || x.question.type === 'numeric'); };
        var pickQ = pool.filter(function (x) { return /^c-/.test(x.q) && easy(x); })[0] || pool.filter(easy)[0] || pool[0];
        plan.push({ cluster: c.id, skill: sid, lesson: s.lesson, q: pickQ.q, question: pickQ.question });
        used++;
      });
    });
    return plan;
  }
  /** Up to 3 skills to practise after the start check, with a short reason.
   *  answers: [{ skill, cluster, ok }]. Missed skills first (cluster order); then, for a cluster answered all right, its next skill
   *  that was not asked ("try the harder part"). [{ skill, name, reason:{vi,en}, kind: 'missed'|'next' }] */
  function recommend(course, answers) {
    var recs = [], clusters = ((KL.skillMap && KL.skillMap.clusters) || {})[course] || [];
    answers.filter(function (a) { return !a.ok; }).forEach(function (a) {
      if (recs.length >= 3) return;
      var s = BY_ID[a.skill], count = practiceCount(s);
      recs.push({ skill: a.skill, name: s.name, kind: 'missed', reason: { vi: 'Câu về ' + s.name.vi + ' con chưa làm đúng. Luyện ' + count + ' câu ngắn để chắc hơn.',
        en: 'The question on ' + s.name.en + ' was not right yet. Practise ' + count + ' short questions to make it solid.' } });
    });
    clusters.forEach(function (c) {
      var asked = answers.filter(function (a) { return a.cluster === c.id; });
      if (recs.length >= 3 || !asked.length || asked.some(function (a) { return !a.ok; })) return;
      var next = c.skills.filter(function (sid) { return !asked.some(function (a) { return a.skill === sid; }) && poolOf(BY_ID[sid]).length >= 2; })[0];
      if (!next) return;
      var s = BY_ID[next];
      recs.push({ skill: next, name: s.name, kind: 'next', reason: { vi: 'Con làm đúng hết phần ' + c.name.vi + '. Thử tiếp ' + s.name.vi + '.',
        en: 'All right on ' + c.name.en + '. Try ' + s.name.en + ' next.' } });
    });
    return recs;
  }

  /** Skills ready for a mixed re-check: their last answer was right, FOLLOW_DAYS or more ago, and they have another question to ask.
   *  One per lesson, oldest first, at most MIX. */
  function mixCandidates(profile, course, at) {
    var t = (at ? new Date(at) : now()).getTime(), list = [], lessons = {};
    Object.keys(evidenceOf(profile)).forEach(function (sid) {
      var s = BY_ID[sid];
      if (!s || s.course !== course) return;
      var st = skillStatus(profile, sid);
      if (st.status === 'needs' || !st.lastRight || !st.lastAt || t - Date.parse(st.lastAt) < days(FOLLOW_DAYS)) return;
      if (!chooseQuestions(profile, s, 1).length) return;
      list.push({ skill: s, at: st.lastAt });
    });
    list.sort(function (a, b) { return a.at < b.at ? -1 : 1; });
    return list.filter(function (x) { if (lessons[x.skill.lesson]) return false; lessons[x.skill.lesson] = 1; return true; }).slice(0, MIX).map(function (x) { return x.skill; });
  }

  var today = KL.today = {
    FOLLOW_DAYS: FOLLOW_DAYS, MANY_DUE: MANY_DUE, SKILLS: SKILLS, COURSE: COURSE, COURSES: COURSES, SESSION: SESSION,
    isScience: function (course) { return !!SCIENCE[course]; }, coursesOf: coursesOf, label: function (course) { return LABEL[course]; }, pathHref: pathHref,
    skillOf: skillOf, inCourse: inCourse, courseOf: courseOf, skill: function (id) { return BY_ID[id] || null; },
    evidence: evidenceOf, addEvidence: addEvidence, skillStatus: skillStatus, poolOf: poolOf, chooseQuestions: chooseQuestions, practiceCount: practiceCount,
    placementPlan: placementPlan, recommend: recommend, mixCandidates: mixCandidates, placement: placementState,

    /** For profiles of a grade with a math course in the card (3 and 7). */
    applies: function (profile) { return !!courseOf(profile); },

    /** Record how one tracked question went, for the evidence of its skill. mode: the question's track mode
     *  (undefined = lesson, 'D' = drill of a mistake). Called on every evaluated attempt (components.js onResult). */
    noteAnswer: function (profile, lessonId, qid, r, mode, at) {
      var s = skillOf(lessonId, qid);
      if (s.fallback || !inCourse(lessonId)) return null;
      var list = evidenceOf(profile)[s.id] || [], src = mode === 'D' ? 'drill' : 'lesson';
      var open = list.filter(function (e) { return e.q === qid && e.lesson === lessonId && e.src === src && e.r === 'miss' && e.open; })[0];
      if (r.tries === 1 || !open) {
        if (r.tries > 1) return null;   // a later try without an open first one (reloaded page): nothing new to say
        var e = addEvidence(profile, s.id, { r: r.first ? (mode === 'D' ? 'hint' : 'solo') : 'miss', q: qid, lesson: lessonId, src: src, at: at });
        if (e && e.r === 'miss') e.open = true;
        return e;
      }
      if (r.done) { open.r = 'hint'; delete open.open; }
      return open;
    },

    /** Start check finished: store the answers and the recommendations. */
    saveWhere: function (profile, course, answers, at) {
      var t = (at ? new Date(at) : now()).toISOString();
      answers.forEach(function (a) { var s = BY_ID[a.skill]; addEvidence(profile, a.skill, { r: a.ok ? 'solo' : 'miss', q: a.q, lesson: s && s.lesson, src: 'where', at: t }); });
      var recs = recommend(course, answers);
      state(profile)[placementKey(course)] = { course: course, at: t, answers: answers.map(function (a) { return { skill: a.skill, cluster: a.cluster, q: a.q, ok: !!a.ok }; }), recs: recs.map(function (r) { return r.skill; }) };
      return recs;
    },
    skipWhere: function (profile, course, at) { state(profile)[placementKey(course)] = { course: course, at: (at ? new Date(at) : now()).toISOString(), skipped: true, answers: [], recs: [] }; },

    /** A skill practice session is over: book a re-check with another question FOLLOW_DAYS later (same follow-up list as the drill). */
    afterSession: function (profile, skillId, used, at) {
      var s = BY_ID[skillId], st = state(profile);
      if (!s) return null;
      if (st.followups.some(function (f) { return f.skill === s.id && !f.result; })) return null;
      var own = function (x) { return x.src === 'lesson' || x.src === 'gen'; };   // a question the app can open on its own (not a drill-set one)
      var pick = chooseQuestions(profile, s, Infinity, used).filter(own)[0];   // look through every question left: unseen drill-set ones may stand in front
      if (!pick) return null;
      var t = at ? new Date(at) : now();
      var f = { skill: s.id, lesson: s.lesson, from: used[0] || pick.q, q: pick.q, fixedAt: t.toISOString(), dueAt: new Date(t.getTime() + days(FOLLOW_DAYS)).toISOString(), result: null, via: 'skill' };
      st.followups.push(f);
      if (st.followups.length > 60) st.followups.splice(0, st.followups.length - 60);
      return f;
    },

    /** Called by the drill when a mistake of `qid` was repaired on a genuine first try: schedule one other question of the
     *  same skill FOLLOW_DAYS later. Returns the follow-up or null (not a course of the card, no other question in the bank, already queued). */
    noteFixed: function (profile, lessonId, qid, at) {
      if (!inCourse(lessonId)) return null;
      var skill = skillOf(lessonId, qid), st = state(profile);
      var variant = pickVariant(profile, skill, qid);
      if (!variant) return null;
      if (st.followups.some(function (f) { return f.skill === skill.id && !f.result; })) return null;
      var t = at ? new Date(at) : now();
      var f = { skill: skill.id, lesson: skill.lesson, from: qid, q: variant, fixedAt: t.toISOString(), dueAt: new Date(t.getTime() + days(FOLLOW_DAYS)).toISOString(), result: null };
      st.followups.push(f);
      if (st.followups.length > 60) st.followups.splice(0, st.followups.length - 60);
      return f;
    },
    /** The follow-up waiting to be asked now, or null. */
    dueFollowup: function (profile, at, course) {
      var t = (at ? new Date(at) : now()).toISOString(); course = course || courseOf(profile);
      return state(profile).followups.filter(function (f) { return !f.result && f.dueAt <= t && (!course || (BY_ID[f.skill] && BY_ID[f.skill].course === course)) && KL.guard.hasQuestion(f.lesson, f.q); })[0] || null;
    },
    /** Store how the follow-up went: { first: answered right on the first try, at }. Also evidence of a later re-check. */
    recordFollowup: function (profile, f, first, at) {
      f.result = { first: !!first, at: (at ? new Date(at) : now()).toISOString() };
      addEvidence(profile, f.skill, { r: first ? 're-ok' : 're-miss', q: f.q, lesson: f.lesson, src: 'variant', at: f.result.at });
      return f;
    },

    /** The one suggestion: { kind, href, reason:{vi,en}, minutes, count, skill?, lesson? } (see RULES at the top). */
    pick: function (profile, at, course) {
      course = course || courseOf(profile) || COURSE;
      var t = at ? new Date(at) : now(), label = LABEL[course];
      var ids = KL.graph.forGrade(gradeOf(course)).filter(function (id) { return inCourse(id, course); });
      var stOf = function (id) { return KL.mastery.state(profile, id); };
      var started = ids.some(function (id) { var r = profile.lessons && profile.lessons[id]; return r && r.status && r.status !== 'new'; });
      var where = placementState(profile, course);
      var quiet = !started && !Object.keys(evidenceOf(profile)).some(function (sid) { return BY_ID[sid] && BY_ID[sid].course === course; })
        && !state(profile).followups.some(function (f) { return BY_ID[f.skill] && BY_ID[f.skill].course === course; })
        && !(profile.mistakes || []).some(function (m) { return inCourse(m.lesson, course); })
        && !Object.keys(profile.cards || {}).some(function (gid) { return inCourse(profile.cards[gid].lessonId, course); });
      if (!where && quiet && placementPlan(course).length) {
        var nq = placementPlan(course).length;
        return { kind: 'where', href: pathHref('where', course), count: nq, minutes: minutes(nq * 0.7),
          reason: { vi: 'Con đang ở đâu? Làm ' + nq + ' câu ngắn để biết nên bắt đầu ' + label.vi + ' từ đâu, khoảng ' + minutes(nq * 0.7) + ' phút. Không muốn thì bỏ qua.',
            en: 'Where are you now? Answer ' + nq + ' short questions to see where to start ' + label.en + ', about ' + minutes(nq * 0.7) + ' minutes. You can skip it.' } };
      }
      var f = today.dueFollowup(profile, t, course);
      if (f) {
        var fs = BY_ID[f.skill];
        return { kind: 'variant', href: pathHref('variant', course), count: 1, minutes: 1, skill: fs.id, lesson: f.lesson,
          reason: f.via === 'skill' ? { vi: 'Mấy hôm trước con đã luyện ' + fs.name.vi + '. Làm 1 câu mới để chắc là con nhớ, khoảng 1 phút.',
            en: 'A few days ago you practised ' + fs.name.en + '. Try 1 new question to check it stuck, about 1 minute.' }
            : { vi: 'Mấy hôm trước con đã sửa lỗi ' + fs.name.vi + '. Làm 1 câu mới để chắc là con nhớ, khoảng 1 phút.',
            en: 'A few days ago you fixed a mistake with ' + fs.name.en + '. Try 1 new question to check it stuck, about 1 minute.' } };
      }
      /* open mistakes, grouped by skill, heaviest first (guard.groups is already frequency x recency) */
      var bySkill = {}, order = [];
      KL.guard.groups(profile, t).forEach(function (g) {
        if (!g.open || !inCourse(g.lesson, course)) return;
        var s = skillOf(g.lesson, g.q);
        if (!bySkill[s.id]) { bySkill[s.id] = { skill: s, lesson: g.lesson, weight: 0 }; order.push(s.id); }
        bySkill[s.id].weight += g.weight;
      });
      if (order.length) {
        order.sort(function (a, b) { return bySkill[b].weight - bySkill[a].weight; });
        var top = bySkill[order[0]];
        /* the drill asks every open mistake of that lesson (or exam) */
        if (SCIENCE[course] && !top.skill.fallback && skillStatus(profile, top.skill.id).status === 'needs') {
          var count = practiceCount(top.skill);
          return { kind: 'skill', href: '#/today/skill/' + top.skill.id, count: count, minutes: minutes(count * MIN_PER_Q),
            skill: top.skill.id, lesson: top.skill.lesson,
            reason: { vi: 'Con còn cần luyện ' + top.skill.name.vi + '.', en: 'Practise ' + top.skill.name.en + ' a little more.' } };
        }
        var n = KL.guard.groups(profile, t).filter(function (g) { return g.lesson === top.lesson && g.open; }).length;
        var m = minutes(n * MIN_PER_Q);
        return { kind: 'drill', href: '#/drill/' + encodeURIComponent(top.lesson), count: n, minutes: m, skill: top.skill.id, lesson: top.lesson,
          reason: { vi: 'Con còn nhầm ' + top.skill.name.vi + '. Luyện ' + n + ' câu, khoảng ' + m + ' phút.',
            en: 'You still mix up ' + top.skill.name.en + '. Practise ' + n + (n === 1 ? ' question' : ' questions') + ', about ' + m + (m === 1 ? ' minute.' : ' minutes.') } };
      }
      /* a skill the start check proposed and that was not practised since */
      if (SCIENCE[course]) {
        var needs = SKILLS.find(function (s) { return s.course === course && skillStatus(profile, s.id).status === 'needs'; });
        if (needs) {
          var countNeeded = practiceCount(needs);
          return { kind: 'skill', href: '#/today/skill/' + needs.id, count: countNeeded, minutes: minutes(countNeeded * MIN_PER_Q),
            skill: needs.id, lesson: needs.lesson,
            reason: { vi: 'Con còn cần luyện ' + needs.name.vi + '.', en: 'Practise ' + needs.name.en + ' a little more.' } };
        }
      }
      var rec = where && !where.skipped ? (where.recs || []).filter(function (sid) {
        return BY_ID[sid] && !(evidenceOf(profile)[sid] || []).some(function (e) { return e.src === 'skill' && e.at >= where.at; });
      })[0] : null;
      if (rec) {
        var rs = BY_ID[rec], practiceN = practiceCount(rs), mm = minutes(practiceN * MIN_PER_Q);
        return { kind: 'skill', href: '#/today/skill/' + rec, count: practiceN, minutes: mm, skill: rec, lesson: rs.lesson,
          reason: { vi: 'Luyện ' + rs.name.vi + ': ' + practiceN + ' câu, khoảng ' + mm + ' phút.', en: 'Practise ' + rs.name.en + ': ' + practiceN + ' questions, about ' + mm + ' minutes.' } };
      }
      var due = KL.srs.due(profile, t).filter(function (gid) { var c = profile.cards[gid]; return c && inCourse(c.lessonId, course); });
      var reviewTip = function () {
        var m2 = minutes(due.length * MIN_PER_CARD), lessons = {};
        due.forEach(function (gid) { lessons[profile.cards[gid].lessonId] = 1; });
        var k = Object.keys(lessons).length;
        return { kind: 'review', href: SCIENCE[course] ? '#/review/' + course : '#/review', count: due.length, minutes: m2,
          reason: { vi: 'Có ' + due.length + ' thẻ ' + label.vi + ' của ' + k + ' bài đến hạn ôn. Ôn ngay khi còn nhớ, khoảng ' + m2 + ' phút.',
            en: due.length + ' ' + label.en + ' cards from ' + k + (k === 1 ? ' lesson are' : ' lessons are') + ' due. Review them while you still remember, about ' + m2 + (m2 === 1 ? ' minute.' : ' minutes.') } };
      };
      if (due.length >= MANY_DUE) return reviewTip();
      var open = ids.filter(function (id) { return stOf(id) === 'started'; })[0] || ids.filter(function (id) { return stOf(id) === 'needs-work'; })[0];
      if (open) {
        var i = KL.mastery.firstOpenStep(profile, open), M = KL.lessonMeta && KL.lessonMeta[open], L = KL.lessons[open], step = KL.STEPS[Math.min(i, KL.STEPS.length - 1)];
        var mins = (M && M.minutes) || (L && L.minutes) || 0;
        var left = mins ? minutes(mins * (KL.STEPS.length - i) / KL.STEPS.length) : 10, sn = stepName(Math.min(i, KL.STEPS.length - 1)), tt = title(open);
        var redo = stOf(open) === 'needs-work';
        return { kind: 'resume', href: '#/lesson/' + open + (redo ? '/practice' : '/' + step), count: 1, minutes: left, lesson: open,
          reason: redo ? { vi: 'Bài “' + tt.vi + '” chưa đạt. Làm lại phần luyện tập, khoảng ' + left + ' phút.', en: '“' + tt.en + '” is not passed yet. Redo the practice, about ' + left + ' minutes.' }
            : { vi: 'Con đang học dở bài “' + tt.vi + '”, tới bước ' + sn.vi + '. Học tiếp, khoảng ' + left + ' phút.', en: 'You are partway through “' + tt.en + '”, at the ' + sn.en + ' step. Carry on, about ' + left + ' minutes.' } };
      }
      if (due.length) return reviewTip();
      var mix = mixCandidates(profile, course, t);
      if (mix.length >= 2) {
        var m3 = minutes(mix.length * MIN_PER_Q);
        return { kind: 'mix', href: pathHref('mix', course), count: mix.length, minutes: m3,
          reason: { vi: 'Ôn trộn ' + mix.length + ' kỹ năng con làm đúng từ mấy hôm trước, mỗi kỹ năng 1 câu mới, khoảng ' + m3 + ' phút.',
            en: 'Mixed re-check of ' + mix.length + ' skills you got right a few days ago, 1 new question each, about ' + m3 + ' minutes.' } };
      }
      var next = ids.filter(function (id) { return stOf(id) === 'available'; })[0];
      if (next) {
        var tn = title(next), mn = (KL.lessonMeta && KL.lessonMeta[next] && KL.lessonMeta[next].minutes) || (KL.lessons[next] && KL.lessons[next].minutes) || 20;
        return { kind: started ? 'next' : 'start', href: '#/lesson/' + next, count: 1, minutes: mn, lesson: next,
          reason: !started ? { vi: 'Bắt đầu ' + label.vi + ' với bài “' + tn.vi + '”, khoảng ' + mn + ' phút.', en: 'Start ' + label.en + ' with “' + tn.en + '”, about ' + mn + ' minutes.' }
            : { vi: 'Bài tiếp theo: “' + tn.vi + '”, khoảng ' + mn + ' phút.', en: 'Next lesson: “' + tn.en + '”, about ' + mn + ' minutes.' } };
      }
      return { kind: 'done', href: '#/subject/' + course, count: 0, minutes: 0,
        reason: { vi: 'Con đã học hết các bài ' + label.vi + ' hiện có và không còn lỗi nào phải sửa.', en: 'You have finished every ' + label.en + ' lesson so far, with no mistakes left to fix.' } };
    },

    /** For the parent page: one row per skill of the profile's course the child got stuck on.
     *  [{ skill, name, lesson, wrong, open, fixedAt, followup: { q, dueAt, result } | null }] newest first. */
    stuckSkills: function (profile, course) {
      var rows = {}, list = [];
      course = course || courseOf(profile);
      (profile.mistakes || []).forEach(function (m) {
        if (m.fast || !inCourse(m.lesson, course) || !KL.guard.hasQuestion(m.lesson, m.q)) return;
        var s = skillOf(m.lesson, m.q);
        var r = rows[s.id] || (rows[s.id] = { skill: s.id, name: s.name, lesson: s.lesson, wrong: 0, open: 0, last: m.t, fixedAt: null, followup: null });
        if (!list.includes(r)) list.push(r);
        r.wrong++; if (!m.fixed) r.open++;
        if (m.t > r.last) r.last = m.t;
        if (m.fixed && m.fixedAt && (!r.fixedAt || m.fixedAt > r.fixedAt)) r.fixedAt = m.fixedAt;
      });
      state(profile).followups.forEach(function (f) { var r = rows[f.skill]; if (r && (!r.followup || f.fixedAt > r.followup.fixedAt)) r.followup = f; });
      return list.sort(function (a, b) { return a.last < b.last ? 1 : -1; });
    }
  };

  /** A mock exam was handed in: each question tagged with a skill (or borrowed from a lesson) becomes evidence of that skill
   *  (right = 'solo', wrong = 'miss', left empty = 'blank': a blank says nothing about what the child knows). Untagged
   *  questions say nothing about a skill. Returns the number recorded. */
  today.noteExam = function (profile, exam, result, at) {
    if (!exam || !result || !inCourse('exam:' + exam.id)) return 0;
    var n = 0, wrongKeys = {};
    (result.wrong || []).forEach(function (w) { wrongKeys[w.key] = w.opt == null ? 'blank' : 'miss'; });
    KL.mockExams.items(exam).forEach(function (it) {
      var s = it.lesson ? skillOf(it.lesson, it.ref) : skillOf('exam:' + exam.id, it.key);
      if (s.fallback) return;
      addEvidence(profile, s.id, { r: wrongKeys[it.key] || 'solo', q: it.ref || it.key, lesson: it.lesson || 'exam:' + exam.id, src: 'exam', at: at });
      n++;
    });
    return n;
  };
  /** Skills of a graded attempt, most wrong first: [{ skill, name, wrong, total }]; untagged wrong questions: [{ key, review }]. */
  today.examSkills = function (exam, result) {
    var rows = {}, list = [], untagged = [], wrongKeys = {};
    (result.wrong || []).forEach(function (w) { wrongKeys[w.key] = 1; });   // a blank still needs practice after an exam: listed here, but recorded as 'blank'
    KL.mockExams.items(exam).forEach(function (it) {
      var s = it.lesson ? skillOf(it.lesson, it.ref) : skillOf('exam:' + exam.id, it.key);
      if (s.fallback) { if (wrongKeys[it.key]) untagged.push({ key: it.key, review: it.review || it.lesson || null }); return; }
      var r = rows[s.id] || (rows[s.id] = { skill: s.id, name: s.name, lesson: s.lesson, wrong: 0, total: 0 });
      if (list.indexOf(r) < 0) list.push(r);
      r.total++; if (wrongKeys[it.key]) r.wrong++;
    });
    return { skills: list.filter(function (r) { return r.wrong; }).sort(function (a, b) { return b.wrong - a.wrong || b.total - a.total; }), untagged: untagged };
  };
  /** Parent report for one child (one course): what the evidence says, and what to do next.
   *  { course, label, solid:[{skill,name}], repeating:[{skill,name,wrong,open,status}], hinted:[…], unknown, lastReview, next: pick(), counts } */
  today.report = function (profile, at, course) {
    course = course || courseOf(profile);
    if (!course) return null;
    var t = at ? new Date(at) : now(), ev = evidenceOf(profile);
    var skills = SKILLS.filter(function (s) { return s.course === course; });
    var solid = [], hinted = [], unknown = 0, repeating = [], seenAny = 0;
    var stuck = {};
    today.stuckSkills(profile, course).forEach(function (r) { stuck[r.skill] = r; });
    skills.forEach(function (s) {
      var st = skillStatus(profile, s.id), r = stuck[s.id];
      if (st.n) seenAny++;
      if (st.status === 'solid') solid.push({ skill: s.id, name: s.name, recheck: st.recheck });
      else if (st.status === 'hint') hinted.push({ skill: s.id, name: s.name });
      else if (st.status === 'unknown' && st.n) unknown++;
      var misses = st.miss + (st.legacy ? 0 : (r ? r.wrong : 0));
      if (st.status === 'needs' && (misses >= 2 || (r && r.open))) repeating.push({ skill: s.id, name: s.name, wrong: r ? r.wrong : st.miss, open: r ? r.open : 0, lesson: s.lesson });
    });
    repeating.sort(function (a, b) { return b.wrong - a.wrong; });
    /* the last re-check: a "hỏi lại" question, a mixed re-check, or a review card of the course */
    var last = null;
    Object.keys(ev).forEach(function (sid) {
      if (!BY_ID[sid] || BY_ID[sid].course !== course) return;
      ev[sid].forEach(function (e) { if (RECHECK[e.r] && (!last || e.at > last.at)) last = { at: e.at, kind: e.src === 'mix' ? 'mix' : 'variant', skill: sid, name: BY_ID[sid].name, ok: e.r === 're-ok' }; });
    });
    (profile.log || []).forEach(function (e) {
      if (!e || e.type !== 'review' || !e.card) return;
      var lid = String(e.card).split(':')[0], at2 = e.at || e.t;
      if (!inCourse(lid, course) || !at2) return;
      if (!last || at2 > last.at) last = { at: at2, kind: 'card', skill: null, name: title(lid), ok: e.rating !== 'again' };
    });
    return { course: course, label: LABEL[course], solid: solid, hinted: hinted, repeating: repeating.slice(0, 5), unknown: unknown, seen: seenAny, total: skills.length,
      lastReview: last, next: today.pick(profile, t, course) };
  };
  if (KL.mockExams && KL.mockExams.submit && !KL.mockExams.submit.klToday) {
    var submitExam = KL.mockExams.submit;
    KL.mockExams.submit = function (profile, exam, at) {
      var out = submitExam.apply(this, arguments);
      today.noteExam(profile, exam, out.result, at);
      return out;
    };
    KL.mockExams.submit.klToday = true;
  }

  /* ---------------- views (browser only) ---------------- */
  if (!KL.views || !KL.ui) return;
  var V = KL.views, ui = KL.ui, h = ui.h, bi = ui.bi;
  var ICON = { where: 'map', skill: 'bulb', mix: 'cards', variant: 'bulb', drill: 'bulb', review: 'cards', resume: 'play', next: 'play', start: 'play', done: 'star' };
  var GO = { where: { vi: 'Bắt đầu kiểm tra', en: 'Start the check' }, skill: { vi: 'Luyện ngay', en: 'Practise now' }, mix: { vi: 'Ôn trộn', en: 'Mixed re-check' },
    variant: { vi: 'Làm 1 câu', en: 'Try 1 question' }, drill: { vi: 'Luyện ngay', en: 'Practise now' }, review: { vi: 'Ôn ngay', en: 'Review now' },
    resume: { vi: 'Học tiếp', en: 'Continue' }, next: { vi: 'Bắt đầu', en: 'Start' }, start: { vi: 'Bắt đầu', en: 'Start' }, done: { vi: 'Xem các bài', en: 'See the lessons' } };

  /** The home-page card. */
  V.todayCard = function (p, course) {
    var tip = today.pick(p, null, course);
    return h('section.card.card-today', { 'data-view': 'today', 'data-kind': tip.kind, 'data-skill': tip.skill || null }, [
      h('div.card-head', null, [ui.icon(ICON[tip.kind] || 'bulb', 26), bi(SCIENCE[course] ? LABEL[course] : { vi: 'Hôm nay học gì?', en: 'What to do today?' }, 'h2')]),
      bi(tip.reason, 'p', 'today-reason'),
      h('a.btn.btn-primary', { href: tip.href, 'data-act': 'today-go' }, [ui.icon('play', 18), bi(GO[tip.kind])])
    ]);
  };
  var showHome = V.home;
  V.home = function (main) {
    showHome(main);
    var p = KL.store.active(), home = main.querySelector('.home');
    if (!home) return;
    if (today.applies(p)) {
      var hello = home.querySelector('.home-hello');
      home.insertBefore(V.todayCard(p), hello ? hello.nextSibling : home.firstChild);
    }
    var scienceCourses = coursesOf(p).filter(function (course) { return SCIENCE[course]; });
    if (scienceCourses.length) home.insertBefore(h('div.row', { 'data-view': 'science-paths' }, scienceCourses.map(function (course) {
      var tip = today.pick(p, null, course);
      return h('section.card', { 'data-course': course }, [
        h('a', { href: '#/subject/' + course }, bi(LABEL[course], 'strong')),
        bi(tip.reason, 'p', 'today-reason'),
        h('a.btn', { href: tip.href, 'data-act': 'science-today-go' }, bi(GO[tip.kind]))
      ]);
    })), home.querySelector('[data-view="courses"]'));
  };

  /** #/today/variant: the one follow-up question. A right first try closes it; a miss goes to the mistake log as usual. */
  V.todayVariant = function (main, course) {
    var p = KL.store.active(), f = today.dueFollowup(p, null, course);
    var page = h('div.lesson', { 'data-view': 'today-variant' }, [
      h('div.lesson-titlebar', null, [h('a.icon-btn', { href: '#/home' }, ui.icon('prev', 20)), h('div', null, [bi({ vi: 'Hỏi lại sau vài ngày', en: 'Asked again a few days later' }, 'span', 'muted'), bi(f ? BY_ID[f.skill].name : { vi: 'Không có câu nào đến hạn', en: 'Nothing due' }, 'h1', 'lesson-h1')])])
    ]);
    main.appendChild(page);
    if (!f) { page.appendChild(h('a.btn.btn-primary', { href: '#/home' }, bi({ vi: 'Về trang chủ', en: 'Back home' }))); return; }
    var hit = KL.guard.findQuestion(f.lesson, f.q), L = KL.lessons[f.lesson], doneBox = h('div');
    page.appendChild(h('div.q-wrap', null, [ui.question(hit.q, { videos: L ? L.videos : [], ctx: { lessonId: f.lesson, grade: p.grade },
      track: { profile: p, lessonId: f.lesson, step: hit.step, mode: 'V' }, onResult: function (r) {
        if (!r.done) { KL.store.save(); return; }
        if (!f.result) today.recordFollowup(p, f, r.first);
        KL.guard.clearPending(p, KL.guard.pendingKey('V', f.lesson, f.q));
        KL.store.save();
        ui.clear(doneBox).appendChild(h('section.card.center-col', { 'data-variant-done': f.result.first ? 'right' : 'wrong' }, [
          bi(f.result.first ? { vi: 'Con vẫn nhớ, giỏi lắm!', en: 'You still remember it. Well done!' } : { vi: 'Câu này con cần luyện thêm. Lỗi đã được ghi lại để luyện tiếp.', en: 'This one needs more practice. The mistake is saved for your next drill.' }, 'p', 'big-number-line'),
          h('a.btn.btn-primary', { href: '#/home' }, bi({ vi: 'Về trang chủ', en: 'Back home' }))]));
      } })]));
    page.appendChild(doneBox);
  };

  /** Parent page: the skills each grade-7 child got stuck on and how the later re-check went. */
  V.todayParentRows = function (p) {
    var rows = today.stuckSkills(p);
    if (!today.applies(p)) return null;
    var fmt = function (iso) { var d = new Date(iso); return d.getDate() + '/' + (d.getMonth() + 1); };
    return h('div.today-parent', { 'data-today-parent': p.id }, [
      bi({ vi: LABEL[courseOf(p)].vi + ': kỹ năng bé từng vướng', en: LABEL[courseOf(p)].en + ': skills that tripped them up' }, 'h3'),
      rows.length ? h('ul.today-skills', null, rows.map(function (r) {
        var status;
        if (r.open) status = { vi: 'còn ' + r.open + ' lỗi chưa sửa', en: r.open + ' still to fix' };
        else if (r.followup && r.followup.result) status = r.followup.result.first ? { vi: 'đã sửa; ngày ' + fmt(r.followup.result.at) + ' hỏi lại câu khác: đúng ngay', en: 'fixed; asked again on ' + fmt(r.followup.result.at) + ' with another question: right first time' }
          : { vi: 'đã sửa; ngày ' + fmt(r.followup.result.at) + ' hỏi lại câu khác: còn sai', en: 'fixed; asked again on ' + fmt(r.followup.result.at) + ' with another question: still wrong' };
        else if (r.followup) status = { vi: 'đã sửa; hẹn hỏi lại câu khác ngày ' + fmt(r.followup.dueAt), en: 'fixed; another question due on ' + fmt(r.followup.dueAt) };
        else status = { vi: 'đã sửa', en: 'fixed' };
        return h('li', { 'data-skill': r.skill }, [bi(r.name, 'strong'), h('span', { text: ' · ' }), bi({ vi: 'sai ' + r.wrong + ' lần', en: 'wrong ' + r.wrong + ' times' }, 'span'), h('span', { text: ' · ' }), bi(status, 'span')]);
      })) : bi({ vi: 'Chưa có dữ liệu.', en: 'No data yet.' }, 'p', 'muted')
    ]);
  };
  var showParent = V.parent;
  V.parent = function (main) {
    showParent.apply(V, arguments);
    Array.prototype.slice.call(main.querySelectorAll('.parent-profile[data-profile]')).forEach(function (box) {
      var p = KL.store.profile ? KL.store.profile(box.getAttribute('data-profile')) : null;
      var rows = p ? V.todayParentRows(p) : null;
      if (rows) box.appendChild(rows);
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
