/* b7-dog-bite - Growling or wagging: reading a dog to avoid a bite (Science 7, Lessons 33-34).
 * Original Vietnamese & English text, scenarios, and SVG diagrams.
 * Medical & legal facts grounded in WHO Rabies Fact Sheet (17/09/2026), Vietnam MOH, AVMA,
 * Circular 07/2016/TT-BNNPTNT (Section 3, Appendix 15), and Decree 200/2025/ND-CP.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t;
  var INK = '#1e293b', GREEN = '#15803d', RED = '#b91c1c', AMBER = '#b45309', BLUE = '#1d4ed8';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }

  /* Simple friendly dog silhouette helper (local to lesson.js, no widget load-time dependency) */
  function miniDog(x, y, opts) {
    opts = opts || {};
    var earA = opts.earAngle || 0;
    var tailA = opts.tailAngle || -15;
    var fill = opts.relaxed ? '#f59e0b' : '#d97706';
    var stroke = opts.relaxed ? '#15803d' : '#9a3412';
    var tr = tailA * Math.PI / 180;
    var tx = (x - 28 - 22 * Math.cos(tr)).toFixed(1);
    var ty = (y - 6 - 22 * Math.sin(tr)).toFixed(1);
    return '<line x1="' + (x - 26) + '" y1="' + (y - 6) + '" x2="' + tx + '" y2="' + ty + '" stroke="' + stroke + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<rect x="' + (x - 22) + '" y="' + (y + 6) + '" width="8" height="18" rx="4" fill="#92400e"/>' +
      '<rect x="' + (x + 12) + '" y="' + (y + 6) + '" width="8" height="18" rx="4" fill="#92400e"/>' +
      '<rect x="' + (x - 30) + '" y="' + (y - 16) + '" width="60" height="26" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<circle cx="' + (x + 32) + '" cy="' + (y - 16) + '" r="15" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<rect x="' + (x + 38) + '" y="' + (y - 14) + '" width="14" height="10" rx="4" fill="#fef3c7" stroke="' + stroke + '" stroke-width="1.5"/>' +
      '<circle cx="' + (x + 50) + '" cy="' + (y - 10) + '" r="2.5" fill="' + INK + '"/>' +
      '<circle cx="' + (x + 37) + '" cy="' + (y - 19) + '" r="2.4" fill="' + INK + '"/>' +
      '<g transform="rotate(' + earA + ' ' + (x + 26) + ' ' + (y - 28) + ')">' +
      '<ellipse cx="' + (x + 25) + '" cy="' + (y - 34) + '" rx="5" ry="10" fill="#92400e" stroke="' + stroke + '" stroke-width="1.5"/></g>';
  }

  /* ---- Hook SVG: stiff high tail wag by gate ---- */
  var picHook = pic(
    '<rect x="14" y="14" width="372" height="50" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(200, 36, 'Thân cứng, đuôi giơ cao', 'Stiff body, high wag', { size: 21, weight: 700, fill: AMBER }) +
    '<rect x="278" y="80" width="96" height="96" fill="none" stroke="#475569" stroke-width="3"/>' +
    '<line x1="302" y1="80" x2="302" y2="176" stroke="#64748b" stroke-width="3"/>' +
    '<line x1="326" y1="80" x2="326" y2="176" stroke="#64748b" stroke-width="3"/>' +
    '<line x1="350" y1="80" x2="350" y2="176" stroke="#64748b" stroke-width="3"/>' +
    miniDog(170, 146, { earAngle: 20, tailAngle: 82, relaxed: false }) +
    '<circle cx="90" cy="128" r="22" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
    '<text x="90" y="136" text-anchor="middle" font-size="24" font-weight="800" fill="#0369a1">?</text>', 200);

  /* ---- Why Chain 1: Guarding instincts & body signals ---- */
  var picGuard = pic(
    '<rect x="12" y="14" width="182" height="186" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(103, 38, 'Giữ bát ăn', 'Guards food', { size: 21, weight: 700, fill: '#c2410c' }) +
    '<circle cx="132" cy="144" r="38" fill="#fee2e2" fill-opacity="0.5" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"/>' +
    miniDog(82, 140, { earAngle: -25, tailAngle: 12 }) +
    '<rect x="142" y="152" width="28" height="12" rx="4" fill="#f97316"/>' +
    '<rect x="206" y="14" width="182" height="186" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(297, 38, 'Giữ cổng sân', 'Guards yard', { size: 21, weight: 700, fill: '#c2410c' }) +
    '<circle cx="316" cy="144" r="38" fill="#fee2e2" fill-opacity="0.5" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"/>' +
    miniDog(276, 140, { earAngle: 22, tailAngle: 68 }) +
    '<rect x="342" y="102" width="34" height="62" fill="none" stroke="#475569" stroke-width="2.5"/>', 214);

  var picSignals = pic(
    '<rect x="12" y="14" width="182" height="186" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
    T(103, 38, 'Căng thẳng', 'Tense alert', { size: 21, weight: 700, fill: RED }) +
    miniDog(92, 132, { earAngle: 20, tailAngle: 80, relaxed: false }) +
    '<rect x="206" y="14" width="182" height="186" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(297, 38, 'Thả lỏng', 'Relaxed', { size: 21, weight: 700, fill: GREEN }) +
    miniDog(286, 132, { earAngle: 0, tailAngle: -18, relaxed: true }), 214);

  var picStandStill = pic(
    '<rect x="12" y="14" width="376" height="54" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>' +
    T(200, 38, 'Đứng yên, không chạy', 'Stand still, do not run', { size: 21, weight: 700, fill: BLUE }) +
    '<circle cx="104" cy="108" r="14" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
    '<rect x="92" y="124" width="24" height="44" rx="8" fill="#2563eb"/>' +
    '<rect x="148" y="102" width="232" height="52" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(264, 124, 'Lùi chậm ra xa', 'Back away slowly', { size: 21, weight: 700, fill: GREEN }), 190);

  /* ---- Why Chain 2: Rabies, wound washing, clinic care, annual vaccination (Rule 52 neutral labels) ---- */
  var picWash15 = pic(
    '<rect x="12" y="14" width="376" height="54" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    T(200, 38, 'Nước sạch và xà phòng', 'Soap and running water', { size: 21, weight: 700, fill: BLUE }) +
    '<rect x="24" y="88" width="352" height="24" rx="10" fill="#e2e8f0"/>' +
    '<rect x="24" y="88" width="352" height="24" rx="10" fill="#0284c7"/>' +
    '<rect x="12" y="128" width="376" height="54" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(200, 152, 'Rửa kỹ liên tục (WHO)', 'Wash continuously (WHO)', { size: 21, weight: 700, fill: AMBER }), 196);

  var picClinic = pic(
    '<rect x="12" y="14" width="182" height="172" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(103, 42, 'Cơ sở y tế', 'Health clinic', { size: 21, weight: 700, fill: GREEN }) +
    '<rect x="86" y="76" width="34" height="10" rx="2" fill="#15803d"/>' +
    '<rect x="98" y="64" width="10" height="34" rx="2" fill="#15803d"/>' +
    '<rect x="24" y="118" width="158" height="52" rx="8" fill="#ffffff" stroke="#15803d" stroke-width="1.5"/>' +
    T(103, 140, 'Bác sĩ khám', 'Doctor care', { size: 21, weight: 700, fill: INK }) +
    '<rect x="206" y="14" width="182" height="172" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
    T(297, 42, 'Không đắp lá', 'No folk paste', { size: 21, weight: 700, fill: RED }) +
    '<line x1="276" y1="68" x2="318" y2="104" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="318" y1="68" x2="276" y2="104" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="218" y="118" width="158" height="52" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>' +
    T(297, 140, 'Tránh mẹo', 'No folk tips', { size: 21, weight: 700, fill: RED }), 200);

  var picVaccine = pic(
    '<rect x="12" y="14" width="376" height="54" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(200, 38, 'Tiêm phòng dại định kỳ', 'Routine rabies vaccine', { size: 21, weight: 700, fill: GREEN }) +
    miniDog(106, 134, { earAngle: 0, tailAngle: -15, relaxed: true }) +
    '<rect x="196" y="92" width="188" height="72" rx="12" fill="#e0f2fe" stroke="#1d4ed8" stroke-width="2"/>' +
    T(290, 118, 'Lịch thú y', 'Vet schedule', { size: 21, weight: 700, fill: BLUE }), 188);

  /* ---- Summary figure: 3-column horizontal flow (distinct from b7-responses & b7-sting-insects) ---- */
  var picSummary = pic(
    '<rect x="10" y="16" width="120" height="184" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    T(70, 46, '1. Đọc', '1. Read', { size: 21, weight: 700, fill: AMBER }) +
    T(70, 108, 'Tai, đuôi', 'Ears, tail', { size: 21, weight: 700, fill: INK }) +
    T(70, 158, 'Thân chó', 'Posture', { size: 21, weight: 700, fill: INK }) +
    '<rect x="140" y="16" width="120" height="184" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
    T(200, 46, '2. Tránh', '2. Avoid', { size: 21, weight: 700, fill: BLUE }) +
    T(200, 108, 'Đứng yên', 'Stay still', { size: 21, weight: 700, fill: INK }) +
    T(200, 158, 'Lùi chậm', 'Back off', { size: 21, weight: 700, fill: INK }) +
    '<rect x="270" y="16" width="120" height="184" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
    T(330, 46, '3. Xử lí', '3. Act', { size: 21, weight: 700, fill: GREEN }) +
    T(330, 108, 'Rửa kỹ', 'Wash well', { size: 21, weight: 700, fill: INK }) +
    T(330, 158, 'Đi khám', 'See a doc', { size: 21, weight: 700, fill: INK }), 216);

  /* ---- Connect figure for b7db-a2 (Rule 92: no raw lesson ID) ---- */
  var picConnect = pic(
    '<rect x="12" y="14" width="376" height="58" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>' +
    T(200, 38, 'Bài trước: Cảm ứng ở sinh vật', 'Earlier: Responses in living things', { size: 21, weight: 700, fill: '#6d28d9' }) +
    '<line x1="200" y1="72" x2="200" y2="100" stroke="#64748b" stroke-width="3.5"/>' +
    '<polygon points="200,106 194,96 206,96" fill="#64748b"/>' +
    '<rect x="12" y="108" width="180" height="86" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(102, 138, 'Trêu bằng gậy', 'Teased by stick', { size: 21, weight: 700, fill: AMBER }) +
    '<rect x="208" y="108" width="180" height="86" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
    T(298, 138, 'Sủa gắt ngay', 'Barks on sight', { size: 21, weight: 700, fill: RED }), 210);

  /* ---- Bar figure for b7db-a1 (3 min vs 15 min WHO threshold, proportional widths: 44 / 220 = 3 / 15) ---- */
  var picWashCompare = pic(
    '<rect x="12" y="12" width="376" height="44" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>' +
    T(200, 32, 'Thời gian rửa xà phòng', 'Soap washing time', { size: 21, weight: 700, fill: INK }) +
    T(80, 86, '3 phút', '3 min', { size: 21, weight: 700, fill: RED }) +
    '<rect x="148" y="68" width="44" height="24" rx="6" fill="#ef4444"/>' +
    T(80, 144, '15 phút', '15 min', { size: 21, weight: 700, fill: BLUE }) +
    '<rect x="148" y="126" width="220" height="24" rx="6" fill="#0284c7"/>', 180);

  KL.registerLesson({
    id: 'b7-dog-bite',
    version: 1,
    minutes: 30,
    summary: q(
      'Chó vẫy đuôi có phải lúc nào cũng đang vui, và vì sao một vết chó cào nhỏ vẫn cần đi khám ngay?',
      'Does a wagging tail always mean a dog is happy, and why does even a small scratch need a doctor?'
    ),

    terms: [
      { vi: 'tập tính bảo vệ', en: 'guarding behaviour', note: q('tập tính giữ lãnh thổ, thức ăn hoặc con non', 'protecting territory, food, or young') },
      { vi: 'tín hiệu cơ thể', en: 'body language', note: q('tư thế tai, đuôi, thân, ánh mắt báo trạng thái của chó', 'ear, tail, body and eye cues showing a dog\'s state') },
      { vi: 'bệnh dại', en: 'rabies', note: q('bệnh do virus lây qua nước bọt động vật mang mầm bệnh', 'viral disease spread through saliva of infected animals') },
      { vi: 'tiêm phòng sau phơi nhiễm', en: 'post-exposure vaccination', note: q('tiêm vắc-xin dại kịp thời sau khi bị cắn hoặc cào xước', 'timely rabies vaccine after a bite or scratch') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Nhi Hà Nội', verified: '2026-12-21',
        title: q('Sơ cứu khi trẻ bị chó, mèo cắn (BV Nhi Hà Nội)', 'First aid after a dog or cat bite (Hanoi Children\'s Hospital, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=TcgmuYqIe84' },
      { kind: 'video', lang: 'vi', source: 'VTV5', verified: '2026-12-21',
        title: q('Phòng, chống bệnh dại trên chó, mèo (VTV5)', 'Preventing rabies in dogs and cats (VTV5, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=cz1lnujLUGo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Đọc ngôn ngữ cơ thể chó (tiếng Anh)', 'Reading dog body language for kids'), url: search('dog body language bite prevention for kids AVMA') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phòng chống bệnh dại WHO (tiếng Anh)', 'WHO rabies prevention explained'), url: search('WHO rabies prevention wash wound 15 minutes') }
    ],

    steps: {
      /* 1. HOOK ----------------------------------------------------------- */
      hook: {
        scenario: q(
          'Con đi bộ ngang cổng nhà hàng xóm. Một con chó đứng sát cổng, thân căng cứng, nhìn chằm chằm, đuôi giơ cao và vẫy nhanh từng nhịp ngắn.',
          'You walk past a neighbour\'s gate. A dog stands close inside, body stiff, staring hard, tail held high and wagging in tight quick strokes.'
        ),
        figure: {
          svg: picHook,
          alt: q('Con chó đứng sau cổng sắt, thân căng cứng, đuôi giơ cao, bên cạnh có dấu hỏi.', 'A dog behind a gate with a stiff body and high tail, next to a question mark.')
        },
        prompt: q('Con nên hiểu tín hiệu này và làm gì?', 'How should you read this signal and act?'),
        options: [
          { text: q('Chó đang rất vui vì vẫy đuôi, nên con lại gần vuốt nhẹ', 'It is clearly happy while wagging, so go pet it gently') },
          { text: q('Chó chỉ đùa nghịch nhẹ, con cứ chạy thật nhanh qua cổng', 'It is only playing around, so sprint quickly past the gate') },
          { text: q('Chó đang căng thẳng, canh giữ cổng, con nên đi vòng xa', 'It is tense and guarding the gate, so walk well around it') },
          { text: q('Chó chưa sủa to nên chắc chắn sẽ không bao giờ cắn ai', 'It is not barking loudly, so it will never bite anyone') }
        ],
        answer: 2,
        reveal: q(
          'Vẫy đuôi không đồng nghĩa với thân thiện. Đuôi giơ cao vẫy cứng kèm thân căng và ánh nhìn chằm chằm cho thấy chó đang cảnh giác bảo vệ cổng; đi vòng xa là lựa chọn an toàn.',
          'Tail wagging does not always mean friendliness. A high stiff wag with a tense body and fixed stare signals yard defence; walking around keeps you safe.'
        )
      },

      /* 2. EXPLORE -------------------------------------------------------- */
      explore: {
        intro: q(
          'Bấm chọn từng tình huống để so sánh góc tai, góc đuôi, tư thế chó và vùng bảo vệ, rồi chọn cách ứng xử an toàn nhất.',
          'Tap each situation to compare the dog\'s ear angle, tail angle, posture and guard zone, then pick the safest response.'
        ),
        widget: 'b7-dog-bite/dog-signals',
        tasks: [
          {
            id: 'task-compare-signals',
            auto: true,
            text: q('Mở lần lượt **Đuôi vẫy cứng** và **Thả lỏng có chủ** để so sánh sự thay đổi của tai và đuôi chó.', 'Open **Stiff high wag** and **Calm with owner** in turn to compare how the dog\'s ears and tail change.')
          },
          {
            id: 'task-approaching',
            auto: true,
            text: q('Mở tình huống **Chó lạ tiến sát** và chọn cách ứng xử an toàn nhất trên lối đi.', 'Open **Dog approaching** and pick the safest response on the footpath.')
          }
        ]
      },

      /* 3. WHY ------------------------------------------------------------ */
      why: {
        blocks: [
          {
            type: 'text',
            text: q(
              'Phần lớn vụ chó cắn không phải vì "chó dữ", mà vì ta vô tình chạm vào tập tính tự vệ bẩm sinh của chó.',
              'Most dog bites happen not because a dog is "mean", but because we accidentally trigger its innate defensive instincts.'
            )
          },
          {
            type: 'chain',
            title: q('Đọc tập tính và tín hiệu cơ thể của chó', 'Reading guarding instincts and body signals'),
            items: [
              {
                svg: picGuard,
                alt: q('Hai khung hình: chó giữ bát ăn và chó giữ cổng sân có vòng nét đứt chỉ vùng bảo vệ.', 'Two panels showing a dog guarding its food bowl and a dog guarding its yard gate with dashed guard zones.'),
                text: q('Chó có tập tính bẩm sinh bảo vệ lãnh thổ, thức ăn, đàn con và dễ giật mình tự vệ khi đang ngủ say.', 'Dogs have innate instincts to guard territory, food and puppies, and may snap defensively if startled awake.')
              },
              {
                svg: picSignals,
                alt: q('So sánh hai khung: chó căng thẳng tai dựng đuôi cao và chó thả lỏng tai mềm đuôi hạ.', 'Two panels comparing a tense alert dog with upright ears and high tail against a relaxed dog.'),
                text: q('Thân cứng, tai dựng căng hoặc cụp sát, nhìn chằm chằm, gầm gừ báo chó muốn con tránh xa.', 'A stiff body, tense or flattened ears, a hard stare and growling warn you to stay away.')
              },
              {
                svg: picStandStill,
                alt: q('Bạn nhỏ đứng yên, tay sát người, không chạy và lùi chậm khi an toàn.', 'A child standing still with arms down, not running, then backing away slowly when safe.'),
                text: q('Chạy kích thích tập tính săn đuổi; theo AVMA, hãy đứng yên, tránh nhìn mắt rồi lùi chậm.', 'Running triggers chasing; per AVMA, stand still, avoid eye contact, then back away slowly.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b7db-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Chú chó nhà vốn rất hiền nhưng lại gầm gừ khi có người tới sát bát cơm lúc nó đang ăn. Vì sao?', 'A gentle family dog growls when someone steps close to its bowl while it eats. Why?'),
              options: [
                {
                  text: q('Đó là tập tính bảo vệ thức ăn, có ở cả những chó hiền', 'It is an innate food-guarding instinct in any dog'),
                  correct: true,
                  feedback: q('Đúng. Bảo vệ thức ăn là tập tính bẩm sinh nên ta không lại gần chó đang ăn.', 'Right. Guarding food is innate, so leave dogs alone while they eat.')
                },
                {
                  text: q('Chó nhà bỗng nhiên biến thành chó dữ không thể nuôi nữa', 'The family dog suddenly turned mean and unsafe now'),
                  feedback: q('Gầm gừ là tín hiệu cảnh báo tự nhiên khi bị xâm phạm bát ăn, không phải chó tự dưng hoá dữ.', 'Growling is a natural warning when its food is crowded, not sudden viciousness.')
                },
                {
                  text: q('Chó đang gọi con lại gần để cùng chia sẻ bữa cơm tối', 'The dog is inviting you closer to share its meal'),
                  feedback: q('Gầm gừ luôn là tín hiệu yêu cầu giữ khoảng cách, không phải lời mời lại gần.', 'Growling always asks for space, never an invitation to come closer.')
                }
              ],
              explain: q('Theo AVMA, chó thường cắn khi bị làm phiền lúc ăn, ngủ hoặc chăm con; gầm gừ là lời cảnh báo để ta lùi ra.', 'Per AVMA, dogs often bite when disturbed while eating, sleeping or caring for puppies; growling warns us to step back.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b7db-c2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Một con chó đang ngủ say trên hiên nhà, con muốn rủ nó chơi cùng. Theo khuyến cáo của AVMA, cách nào an toàn nhất?', 'A dog is fast asleep on the porch and you want to play with it. Per AVMA guidance, what is safest?'),
              options: [
                {
                  text: q('Lại sát vỗ mạnh lên lưng để đánh thức nó dậy chơi ngay', 'Walk right up and pat its back firmly to wake it up to play'),
                  feedback: q('Chạm bất ngờ khi chó đang ngủ dễ làm chó giật mình và phản xạ cắn tự vệ.', 'Touching a sleeping dog suddenly can startle it into a defensive bite.')
                },
                {
                  text: q('Để chó ngủ yên, không làm phiền hay gây giật mình', 'Leave the dog asleep and do not startle or disturb it'),
                  correct: true,
                  feedback: q('Đúng theo AVMA: không làm phiền chó đang ngủ để tránh phản xạ giật mình tự vệ.', 'Right per AVMA: leave sleeping dogs undisturbed to avoid a startled defensive snap.')
                },
                {
                  text: q('Kéo nhẹ tai hoặc đuôi chó để nó mở mắt nhìn thấy con', 'Gently pull its ear or tail so it opens its eyes to see you'),
                  feedback: q('Kéo tai hay đuôi lúc chó đang ngủ làm chó đau và giật mình, rất dễ cắn.', 'Pulling ears or a tail while asleep hurts and startles the dog, risking a bite.')
                }
              ],
              explain: q('Theo AVMA, chó đang ngủ, đang ăn hoặc đang chăm con non đều dễ phản ứng tự vệ khi bị chạm bất ngờ; luôn để chó yên.', 'Per AVMA, dogs that are sleeping, eating or caring for puppies easily react defensively if surprised; always leave them alone.')
            }
          },
          {
            type: 'chain',
            title: q('Phòng bệnh dại khi bị cắn, cào và khi nuôi chó', 'Preventing rabies after a bite or scratch and as an owner'),
            items: [
              {
                svg: picWash15,
                alt: q('Thanh thời gian rửa vết thương liên tục bằng nước sạch và xà phòng theo WHO.', 'Bar showing continuous wound washing with soap and running water per WHO.'),
                text: q('Virus dại lây qua nước bọt; WHO khuyến cáo người lớn rửa vết cắn, cào bằng xà phòng ít nhất 15 phút.', 'Rabies spreads via saliva; WHO advises adults to wash bites or scratches with soap for at least 15 minutes.')
              },
              {
                svg: picClinic,
                alt: q('Trái: đến cơ sở y tế để bác sĩ khám. Phải: dấu gạch chéo không đắp lá, tránh mẹo vặt.', 'Left: visit a clinic for a doctor\'s care. Right: crossed out folk paste and tips.'),
                text: q('WHO nêu bệnh dại gây tử vong gần như 100% khi đã phát triệu chứng; cần đi khám sớm, không đắp lá.', 'WHO notes rabies is nearly 100% fatal once symptoms start; seek medical care promptly and never use folk pastes.')
              },
              {
                svg: picVaccine,
                alt: q('Chó thả lỏng kèm bảng nhắc tiêm phòng dại định kỳ theo lịch thú y.', 'Relaxed dog beside a reminder for routine rabies vaccination on a vet schedule.'),
                text: q('Theo Mục 3 Phụ lục 15 Thông tư 07/2016/TT-BNNPTNT, chó mèo phải tiêm phòng dại bắt buộc hằng năm.', 'Under Section 3, Appendix 15 of Circular 07/2016/TT-BNNPTNT, dogs and cats need mandatory annual rabies shots.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              '**Ngộ nhận:** "Chỉ chó hoang mới có thể truyền bệnh dại." Thực tế, WHO và Bộ Y tế nêu bất kỳ con chó nào chưa tiêm phòng dại đầy đủ đều có nguy cơ mang virus, kể cả chó nuôi trong nhà.',
              '**Myth:** "Only stray dogs can spread rabies." In fact, WHO and the Ministry of Health note that any unvaccinated dog can carry the virus, including household pets.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Bị chó cắn hay cào, con **báo người lớn ngay**, không tự xử lí một mình. Chảy máu nhiều: gọi **115** hoặc **112**.',
              'If bitten or scratched, **tell an adult at once**; do not handle it alone. For severe bleeding, call **115** or toll-free **112**.'
            )
          }
        ]
      },

      /* 4. SUMMARY -------------------------------------------------------- */
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Ba bước ngang: 1. Đọc tai, đuôi, thân chó; 2. Tránh, đứng yên, lùi chậm; 3. Rửa kỹ và đi khám ngay.', 'Three horizontal columns: 1. Read ears, tail, posture; 2. Avoid, stay still, back off; 3. Wash well and see a doctor.'),
          caption: q('Ba bước an toàn khi gặp chó.', 'Three steps to stay safe around dogs.')
        },
        keyPoints: [
          { svg: picGuard, alt: q('Chó giữ bát ăn và cổng sân.', 'Dog guarding food bowl and gate.'), text: q('Chó bảo vệ lãnh thổ, thức ăn và con non theo bản năng.', 'Dogs guard territory, food and puppies by instinct.') },
          { svg: picSignals, alt: q('Chó căng thẳng và chó thả lỏng.', 'Tense dog and relaxed dog.'), text: q('Vẫy đuôi không hẳn là vui; hãy nhìn cả thân, tai, mắt.', 'A wagging tail is not always friendly; read the whole body.') },
          { svg: picStandStill, alt: q('Đứng yên và lùi chậm.', 'Standing still and backing away.'), text: q('Phản ứng bình tĩnh giúp giảm kích thích khi gặp chó lạ.', 'A calm reaction reduces triggers around unfamiliar dogs.') },
          { svg: picClinic, alt: q('Cơ sở y tế và tránh mẹo vặt.', 'Health clinic and avoiding folk tips.'), text: q('Bệnh dại do virus, lây qua nước bọt của con vật mang bệnh.', 'Rabies is a virus spread through an infected animal\'s saliva.') },
          { svg: picVaccine, alt: q('Tiêm phòng dại định kỳ cho chó.', 'Routine rabies vaccination for dogs.'), text: q('Người nuôi chó cần giữ lịch tiêm phòng dại đều đặn.', 'Dog owners must keep rabies vaccinations up to date.') }
        ],
        links: [
          {
            lesson: 'b7-responses',
            note: q('Bài trước dạy tập tính là gì, bẩm sinh và học được; bài này dùng điều đó để đoán khi nào chó sắp cắn.', 'The previous lesson explained innate and learned behaviour; this lesson uses it to read when a dog may bite.')
          },
          {
            lesson: 'b6-viruses',
            note: q('Ôn lại bệnh do virus và vai trò của vắc-xin trong phòng bệnh truyền nhiễm như bệnh dại.', 'Review viral diseases and how vaccines help prevent infections such as rabies.')
          },
          {
            lesson: 's3-pet-food',
            note: q('Kết hợp chăm sóc dinh dưỡng và tiêm phòng định kỳ khi nuôi thú cưng có trách nhiệm.', 'Combine proper pet nutrition with regular vaccination for responsible pet care.')
          }
        ]
      },

      /* 5. PRACTICE ------------------------------------------------------- */
      practice: {
        questions: [
          {
            id: 'b7db-p1',
            type: 'classify',
            kind: 'explain',
            prompt: q('Xếp mỗi dấu hiệu của chó vào nhóm ứng xử phù hợp.', 'Sort each dog signal into the right safety group.'),
            buckets: [
              { id: 'space', label: q('Giữ khoảng cách', 'Keep your distance') },
              { id: 'ask', label: q('Hỏi chủ trước khi lại gần', 'Ask owner before greeting') }
            ],
            items: [
              { text: q('Đuôi giơ cao vẫy cứng, thân đứng im, mắt nhìn chằm chằm', 'High stiff tail wag, frozen body, fixed stare'), bucket: 'space', feedback: q('Đuôi vẫy cứng kèm thân căng là dấu hiệu cảnh giác, cần giữ khoảng cách.', 'A stiff high wag with a tense body warns you to keep space.') },
              { text: q('Tai cụp sát đầu, gầm nhẹ khi đang ăn cơm', 'Ears flattened back, low growl while eating'), bucket: 'space', feedback: q('Chó đang bảo vệ thức ăn và phát tín hiệu cảnh báo.', 'The dog is guarding food and giving a clear warning.') },
              { text: q('Đang nằm cho đàn chó con bú trong góc sân', 'Lying with nursing puppies in a yard corner'), bucket: 'space', feedback: q('Chó mẹ đang bảo vệ con rất nhạy cảm, không được lại gần.', 'A mother with puppies is protective; give her space.') },
              { text: q('Thân thả lỏng, tai mềm, nằm yên cạnh chủ đang dắt dây', 'Loose body, soft ears, calm beside its owner on a leash'), bucket: 'ask', feedback: q('Dù chó thả lỏng, vẫn phải hỏi chủ trước rồi để chó tự ngửi tay.', 'Even when relaxed, always ask the owner first and let it sniff.') },
              { text: q('Vẫy cả hông mềm mại, đi cạnh chủ và không có đồ ăn trước mặt', 'Loose whole-body wiggle beside its owner, no food around'), bucket: 'ask', feedback: q('Tín hiệu thân thiện, nhưng nguyên tắc vẫn là hỏi phép chủ trước.', 'Friendly cues, yet the rule is still to ask the owner first.') },
              { text: q('Sủa dồn dập và lao sát ra hàng rào khi có người đi qua', 'Barking hard and rushing the fence as people pass'), bucket: 'space', feedback: q('Chó đang bảo vệ lãnh thổ sân nhà, hãy đi vòng xa hàng rào.', 'The dog is guarding its yard; walk well clear of the fence.') }
            ],
            explain: q('Chỉ cân nhắc làm quen (sau khi hỏi chủ) khi cả cơ thể chó thả lỏng và chó không đang ăn, ngủ hay giữ con.', 'Only consider greeting (after asking the owner) when the whole body is relaxed and the dog is not eating, sleeping or guarding puppies.')
          },
          {
            id: 'b7db-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Minh nói: "Gặp chó lạ đuổi theo xe đạp thì đạp thật nhanh hoặc bỏ xe chạy nước rút là thoát ngay." Minh sai ở đâu?', 'Minh says: "If a stray dog chases your bike, pedal as fast as you can or sprint away to escape." Where is Minh wrong?'),
            options: [
              {
                text: q('Chạy nhanh lại càng kích thích tập tính săn đuổi của chó', 'Fast motion only triggers a dog\'s chasing instinct more'),
                correct: true,
                feedback: q('Đúng. Chó có bản năng đuổi vật chuyển động nhanh; dừng lại bình tĩnh, giữ xe làm vật chắn an toàn hơn.', 'Right. Dogs instinctively chase fast-moving targets; stopping calmly and keeping the bike between you is safer.')
              },
              {
                text: q('Chó lạ ngoài đường không bao giờ đuổi theo xe đạp', 'Stray dogs on the street never chase a bicycle'),
                feedback: q('Thực tế nhiều con chó rất dễ bị kích thích bởi bánh xe quay nhanh.', 'In reality, spinning wheels and fast movement often trigger chasing.')
              },
              {
                text: q('Minh đúng, nhưng chỉ cần vừa chạy nhanh vừa hét to', 'Minh is right, just sprint fast and shout loudly'),
                feedback: q('Vừa chạy vừa la hét càng làm chó kích động và đuổi sát hơn.', 'Running and shouting excites the dog even more.')
              }
            ],
            explain: q('Hiểu tập tính đuổi vật chạy giúp con bình tĩnh dừng lại thay vì chạy hoảng loạn.', 'Knowing the chase instinct helps you stop calmly instead of panicking and running.')
          },
          {
            id: 'b7db-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu một bạn thò tay qua khe hàng rào để vuốt con chó hàng xóm đang nằm trong sân, điều gì dễ xảy ra?', 'What is likely to happen if someone reaches through a fence to pet a neighbour\'s dog inside its yard?'),
            options: [
              {
                text: q('Chó có thể cắn vì coi đó là sự xâm phạm lãnh thổ', 'The dog may bite over a territory intrusion'),
                correct: true,
                feedback: q('Đúng theo AVMA: không bao giờ thò tay qua hàng rào vì chó bảo vệ sân rất mạnh.', 'Right per AVMA: never reach through a fence because dogs strongly guard their yard.')
              },
              {
                text: q('Chó sẽ luôn nằm yên vì đã có hàng rào chắn sẵn', 'The dog will always stay calm behind a fence'),
                feedback: q('Hàng rào chính là ranh giới lãnh thổ khiến chó cảnh giác cao hơn khi có tay thò vào.', 'The fence marks the dog\'s territory boundary, making an intruding hand feel like a threat.')
              },
              {
                text: q('Chó quen mặt hàng xóm nên chắc chắn không phản ứng', 'Because it knows neighbours, it will not react'),
                feedback: q('Ngay cả chó quen vẫn có thể phản xạ tự vệ khi bị bất ngờ xâm phạm sân nhà.', 'Even familiar dogs can react defensively when their yard is unexpectedly entered.')
              }
            ],
            explain: q('Không thò tay qua cổng hay hàng rào là cách tôn trọng vùng lãnh thổ của chó.', 'Keeping hands away from fences respects the dog\'s territory and prevents bites.')
          },
          {
            id: 'b7db-p4',
            type: 'order',
            kind: 'real-world',
            prompt: q('Xếp đúng thứ tự 4 bước để làm quen an toàn với một chú chó thả lỏng đang đi cạnh chủ.', 'Put these 4 steps in the right order to safely greet a relaxed dog walking beside its owner.'),
            items: [
              { text: q('Hỏi phép chủ chó xem chó có thân thiện và cho phép lại gần không', 'Ask the owner if the dog is friendly and may be greeted') },
              { text: q('Đứng hơi nghiêng, đưa mu bàn tay thấp để chó tự lại ngửi làm quen', 'Stand slightly sideways and hold your hand low for it to sniff') },
              { text: q('Vuốt nhẹ vùng vai hoặc lưng nếu chó vẫn thả lỏng và tiến lại gần', 'Pet gently on the shoulder or back if the dog stays relaxed') },
              { text: q('Rút tay và lùi ra ngay nếu chó quay đi, cụp tai hoặc gồng cứng người', 'Pull back and step away at once if it turns away or stiffens') }
            ],
            wrongFeedback: q('Luôn hỏi phép chủ trước, rồi cho chó tự ngửi mu bàn tay, tiếp theo mới vuốt nhẹ vai lưng và dừng lại ngay nếu chó có dấu hiệu khó chịu.', 'Always ask the owner first, let the dog sniff your hand, then pet gently on the shoulder and stop immediately if it looks uncomfortable.'),
            explain: q('Theo AVMA, hỏi phép chủ và để chó tự chủ động ngửi tay trước giúp chó không bị bất ngờ hay cảm thấy bị dồn ép.', 'Per AVMA, asking the owner and letting the dog sniff first prevents startling it or making it feel cornered.')
          },
          {
            id: 'b7db-p5',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Con bị chó nhà hàng xóm quen cào xước nhẹ ở cổ chân, không chảy máu, nhưng chưa rõ chó đã tiêm phòng dại gần đây chưa. Con chọn cách nào?', 'A familiar neighbour\'s dog lightly scratches your ankle with no bleeding, and you do not know its rabies vaccine status. What should you do?'),
            options: [
              {
                text: q('Báo người lớn rửa xà phòng kỹ và đi khám sớm', 'Tell an adult to wash well and visit a clinic'),
                correct: true,
                feedback: q('Đúng. Khi chưa đủ thông tin và có vết xước da, luôn chọn phía an toàn: rửa kỹ và để bác sĩ quyết định.', 'Right. With missing vaccine info and broken skin, choose safety: wash well and let a doctor decide.')
              },
              {
                text: q('Chỉ lau khô rồi chờ 10 ngày xem chó khoẻ không', 'Just wipe it dry and wait 10 days to watch it'),
                feedback: q('Bộ Y tế khuyến cáo không chờ theo dõi chó rồi mới đi khám, vì bệnh dại không chờ được.', 'Health guidance warns never to delay medical care while waiting to observe the animal.')
              },
              {
                text: q('Bỏ qua vì chó nhà quen, vết xước không chảy máu', 'Ignore it since the dog is known with no blood'),
                feedback: q('WHO xếp vết cào xước nhẹ không chảy máu vào diện phơi nhiễm vẫn cần rửa kỹ và khám y tế.', 'WHO classifies minor non-bleeding scratches as exposures that still need washing and medical assessment.')
              }
            ],
            explain: q('Khi thiếu thông tin về tình trạng tiêm phòng của con vật, luôn chọn phương án an toàn nhất là rửa kỹ và đi khám.', 'Whenever the animal\'s vaccination status is uncertain, always take the safe path: wash thoroughly and see a doctor.')
          }
        ]
      },

      /* 6. APPLY ---------------------------------------------------------- */
      apply: {
        intro: q('Vận dụng hiểu biết về tập tính chó và khuyến cáo của WHO, Bộ Y tế vào ba tình huống thực tế.', 'Apply dog behaviour and WHO / Ministry of Health guidance to three real situations.'),
        questions: [
          {
            id: 'b7db-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: picWashCompare,
              alt: q('Hai thanh ngang so sánh thời gian rửa xà phòng: 3 phút ngắn bằng một phần năm thanh 15 phút.', 'Two horizontal bars comparing soap-washing time: 3 minutes is one-fifth the length of 15 minutes.')
            },
            prompt: q('Giả sử sau khi con bị chó cào xước tay, người lớn mới rửa bằng nước sạch và xà phòng được 3 phút rồi định dừng vì vết nhỏ. Con nên nhắc điều gì theo WHO?', 'Suppose after a dog scratch an adult washes it with soap and water for 3 minutes and plans to stop because it looks small. What should you remind them per WHO?'),
            options: [
              {
                text: q('Rửa tiếp cho đủ ít nhất 15 phút rồi đưa đi khám bác sĩ', 'Keep washing to at least 15 minutes, then see a doctor'),
                correct: true,
                feedback: q('Đúng. 3 phút còn quá ngắn so với mốc ít nhất 15 phút của WHO để rửa trôi nước bọt chứa virus.', 'Right. 3 minutes is far below WHO\'s 15-minute minimum needed to flush away saliva and virus.')
              },
              {
                text: q('3 phút là đủ cho vết nhỏ, chỉ cần đắp thêm lá cho mát', '3 minutes is enough here; add leaves to cool it'),
                feedback: q('WHO và Bộ Y tế khuyến cáo rửa ít nhất 15 phút và tuyệt đối không đắp lá lên vết thương.', 'WHO and the Ministry of Health advise at least 15 minutes of washing and never applying leaves.')
              },
              {
                text: q('Rửa 3 phút là sạch rồi, không cần đến cơ sở y tế nữa', 'Washing for 3 minutes is clean, no clinic needed'),
                feedback: q('Rửa vết thương chỉ là bước đầu; vết cào xước vẫn cần rửa đủ 15 phút và đi khám bác sĩ.', 'Washing is only the first step; a scratch still needs 15 minutes of washing and a clinic check.')
              }
            ],
            explain: q('Rửa vết thương liên tục bằng xà phòng và nước sạch ít nhất 15 phút là bước đầu quan trọng nhất theo WHO trước khi đến cơ sở y tế.', 'Continuous washing with soap and water for at least 15 minutes is WHO\'s key first step before medical care.')
          },
          {
            id: 'b7db-a2',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: q('Sơ đồ nối bài trước Cảm ứng ở sinh vật: chó từng bị trêu bằng gậy nên sủa gắt mỗi khi thấy người cầm gậy.', 'Bridge diagram to Earlier: Responses in living things: a dog teased with a stick barks fiercely on sight.')
            },
            prompt: q('Nối với bài trước (Cảm ứng ở sinh vật): mỗi khi thấy người cầm gậy đi ngang cổng, con chó hàng xóm lại sủa dữ hơn vì từng bị trêu bằng gậy. Hiểu tập tính học được, con nên làm gì khi đi qua?', 'Connecting to Responses in living things: a neighbour\'s dog barks fiercely at anyone holding a stick because it was teased with one before. Using learned behaviour, what should you do when passing?'),
            options: [
              {
                text: q('Đi vòng bên kia đường, không vung gậy hay trêu chó', 'Walk across the road, avoid waving sticks or teasing'),
                correct: true,
                feedback: q('Đúng. Tránh kích thích gây phản xạ tự vệ đã học giúp chó bình tĩnh và con đi qua an toàn.', 'Right. Avoiding the learned threat trigger keeps the dog calmer and keeps you safe.')
              },
              {
                text: q('Cầm thêm cành cây vung mạnh để chó quen rồi hết sủa', 'Wave a branch harder so the dog gets used to sticks'),
                feedback: q('Vung gậy lặp lại đúng kích thích xấu chỉ làm chó thêm sợ và phản ứng dữ dội hơn.', 'Waving sticks repeats the negative trigger, making the dog even more defensive.')
              },
              {
                text: q('Đứng sát cổng huýt sáo, gõ hàng rào xem chó có quen', 'Stand by the gate tapping the fence to test if it knows you'),
                feedback: q('Đứng sát cổng gõ hàng rào vừa xâm phạm lãnh thổ vừa kích động chó thêm.', 'Tapping at the gate crowds its territory and agitates the dog further.')
              }
            ],
            explain: q('Tập tính học được hình thành qua trải nghiệm lặp lại: chó từng bị trêu bằng gậy sẽ cảnh giác mạnh với vật vung vẩy, nên ta cần tránh tạo lại kích thích đó.', 'Learned behaviour forms through repeated experience: a dog teased with sticks reacts strongly to waved objects, so avoiding that trigger prevents bites.')
          },
          {
            id: 'b7db-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử sổ tiêm của chú chó nhà con ghi mũi tiêm phòng dại gần nhất cách đây 15 tháng. Theo Mục 3 Phụ lục 15 Thông tư 07/2016/TT-BNNPTNT (tiêm định kỳ hằng năm), con nên nhắc bố mẹ làm gì?', 'Suppose your family dog\'s vaccine card shows its last rabies shot was 15 months ago. Under Section 3, Appendix 15 of Circular 07/2016/TT-BNNPTNT (annual vaccination), what should you remind your parents?'),
            options: [
              {
                text: q('Đưa chó đi tiêm nhắc sớm vì đã quá mốc 12 tháng rồi', 'Get a rabies booster soon, as it is past 12 months'),
                correct: true,
                feedback: q('Đúng. 15 tháng đã vượt mốc 12 tháng; tiêm phòng dại hằng năm bảo vệ cả chó lẫn cả gia đình.', 'Right. 15 months is past the 12-month mark; yearly vaccination protects both the dog and your family.')
              },
              {
                text: q('Không cần tiêm thêm vì một mũi lúc nhỏ là đủ rồi', 'No booster needed since one puppy shot lasts'),
                feedback: q('Miễn dịch vắc-xin dại cần được tiêm nhắc hằng năm theo Mục 3 Phụ lục 15 Thông tư 07/2016/TT-BNNPTNT.', 'Rabies immunity requires annual boosters under Section 3, Appendix 15 of Circular 07/2016/TT-BNNPTNT.')
              },
              {
                text: q('Chỉ đưa đi tiêm khi chó bị ốm hoặc sủa người lạ', 'Only vaccinate if the dog looks sick or barks'),
                feedback: q('Vắc-xin dùng để phòng bệnh trước cho chó khoẻ mạnh, không đợi đến khi chó ốm mới tiêm.', 'Vaccines prevent disease in healthy dogs before exposure, never after illness starts.')
              }
            ],
            explain: q('WHO ước tính chó là nguồn lây tới 99% ca bệnh dại ở người; tiêm phòng dại hằng năm cho chó là cách phòng ngừa tận gốc.', 'WHO estimates dogs account for up to 99% of human rabies cases; annual dog vaccination prevents the disease at its source.')
          }
        ],
        mission: q(
          '**Cùng bố mẹ kiểm tra quanh nhà:** nếu nhà có nuôi chó, mở sổ tiêm xem ngày tiêm phòng dại gần nhất đã quá 12 tháng chưa; nếu không nuôi, cùng bố mẹ ghi nhớ số **115** và **112** cùng cách đứng yên khi gặp chó lạ.',
          '**Home check with a parent:** if you have a dog, check its vaccine card to see if its last rabies shot is over 12 months old; otherwise review **115**, **112** and how to stand still near an unfamiliar dog.'
        )
      },

      /* 7. REVIEW --------------------------------------------------------- */
      review: {
        cards: [
          {
            id: 'r-guard',
            front: q('Vì sao một con chó nhà vốn hiền vẫn có thể cắn?', 'Why might even a gentle family dog bite?'),
            back: q('Vì tập tính bẩm sinh bảo vệ lãnh thổ, thức ăn, con non hoặc bị giật mình khi đang ngủ.', 'Because its innate instinct to guard territory, food or puppies is triggered, or it is startled awake.')
          },
          {
            id: 'r-tail',
            front: q('Chó vẫy đuôi có chắc chắn là đang thân thiện không?', 'Does a wagging tail always mean a dog is friendly?'),
            back: q('Không. Đuôi giơ cao vẫy cứng kèm thân căng, nhìn chằm chằm là dấu hiệu cảnh giác.', 'No. A high stiff wag with a tense body and hard stare signals tension.')
          },
          {
            id: 'r-still',
            front: q('Gặp chó lạ sủa và lại gần, nên làm gì thay vì chạy?', 'If an unfamiliar dog barks and nears you, what should you do instead of running?'),
            back: q('Đứng yên, tay sát người, tránh nhìn thẳng vào mắt chó rồi lùi chậm khi an toàn.', 'Stand still, arms down, avoid eye contact, then back away slowly when safe.')
          },
          {
            id: 'r-wash',
            front: q('Theo WHO, bước đầu sau khi bị chó cắn hoặc cào xước là gì?', 'Per WHO, what is the first step after a dog bite or scratch?'),
            back: q('Báo người lớn ngay để rửa kỹ bằng nước sạch và xà phòng ít nhất 15 phút rồi đi khám.', 'Tell an adult right away to wash with soap and water for at least 15 minutes, then visit a clinic.')
          },
          {
            id: 'r-vaccine',
            front: q('Vì sao người nuôi chó phải tiêm phòng dại định kỳ hằng năm cho chó?', 'Why must dog owners vaccinate their dogs against rabies every year?'),
            back: q('Bắt buộc theo Mục 3 Phụ lục 15 Thông tư 07/2016/TT-BNNPTNT và giúp chặn nguồn lây bệnh dại từ gốc.', 'It is mandatory under Section 3, Appendix 15 of Circular 07/2016/TT-BNNPTNT and stops rabies at the source.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
