/* [GPT] KNTT KHTN 8, Bài 18–19. Moment and ideal lever balance. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, m = KL.widgets['p8-lever/lever-lab'].model;
  var BLUE = '#0369a1', RED = '#b91c1c', INK = '#1e293b', GOLD = '#92400e';
  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, c, size) { return S.t(x, y, vi, en || vi, { size: size || 18, fill: c || INK, weight: 800 }); }
  function plot(svg, vi, en) { return { svg: svg, alt: q(vi, en) }; }
  function tile(svg, a, b, vi, en) { return { svg: svg, alt: q(a, b), text: q(vi, en) }; }
  function o(vi, en, fbVi, fbEn, correct) { return { text: q(vi, en), feedback: q(fbVi, fbEn), correct: !!correct }; }
  function mcq(id, kind, vi, en, options, eVi, eEn, figure) {
    var obj = { id: id, type: 'mcq', kind: kind, prompt: q(vi, en), options: options, explain: q(eVi, eEn) };
    if (figure) obj.figure = figure;
    return obj;
  }

  function door(x, forceX, name, en) {
    return '<rect x="' + x + '" y="92" width="154" height="15" rx="5" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>' +
      '<circle cx="' + x + '" cy="99" r="7" fill="#f59e0b"/>' +
      label(x, 132, 'O') + S.arrow(forceX, 41, forceX, 89, BLUE, 4) + label(x + 75, 164, name, en);
  }
  var figDoor = S.card(door(35, 77, 'Ấn gần', 'Push close') + door(213, 355, 'Ấn xa', 'Push far'));
  var figArm = S.card(
    '<path d="M71,142H329" stroke="#334155" stroke-width="12" stroke-linecap="round"/>' +
    '<circle cx="102" cy="142" r="7" fill="#f59e0b"/>' + label(102, 177, 'O') +
    '<path d="M143,8L277,142M181,63l9,9l9,-9" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>' +
    '<path d="M102,142L189.5,54.5" stroke="' + GOLD + '" stroke-width="4"/>' +
    S.arrow(322, 187, 277, 142, BLUE, 4) +
    label(322, 212, 'F', 'F', BLUE) + label(145, 74, 'd', 'd', GOLD),
    225
  );
  // A force along the bar has a line of action through O, so the arm is zero.
  var figZero = S.card('<path d="M49,102H337" stroke="#475569" stroke-width="10" stroke-linecap="round"/>' +
    '<circle cx="97" cy="102" r="7" fill="#f59e0b"/>' + label(97, 133, 'O') +
    S.arrow(339, 102, 236, 102, BLUE, 5) + label(287, 83, 'F', 'F', BLUE) + label(200, 173, 'd = 0'));
  var figStart = m.beam(6, 0.2, 4, 0.2), figLevel = m.beam(6, 0.2, 4, 0.3);

  function leverType(pivot, load, effort, vi, en) {
    var upward = load > pivot;
    return '<path d="M42,95H358" stroke="#334155" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M' + pivot + ',98l-16,29h32z" fill="#fde68a" stroke="' + GOLD + '" stroke-width="2"/>' +
      S.arrow(load, 47, load, 91, RED, 3) + label(load, 36, 'F₁', 'F₁', RED) +
      S.arrow(effort, upward ? 145 : 47, effort, upward ? 99 : 91, BLUE, 3) +
      label(effort, upward ? 164 : 36, 'F₂', 'F₂', BLUE) + label(pivot, 151, 'O') +
      label(200, 189, vi, en, INK, 18);
  }
  var figClass1 = S.card(leverType(186, 85, 314, 'O ở giữa', 'Fulcrum in the middle'));
  var figClass2 = S.card(leverType(66, 157, 315, 'Vật ở giữa', 'Load in the middle'));
  var figClass3 = S.card(leverType(66, 315, 150, 'Lực tác dụng ở giữa', 'Effort in the middle'));

  var figMap = S.card(label(200, 34, 'Moment lực', 'Moment of a force', BLUE, 22) +
    '<path d="M200,65v21M87,86H313M87,86v13M200,86v13M313,86v13" fill="none" stroke="#94a3b8" stroke-width="3"/>' +
    S.arrow(87, 112, 87, 163, BLUE, 4) +
    '<path d="M166,159H234M166,152v14M234,152v14" fill="none" stroke="#92400e" stroke-width="3"/>' +
    '<path d="M276,147H351M313,150l-11,20h22z" fill="#fde68a" stroke="#475569" stroke-width="3"/>' +
    label(87, 202, 'Lực F', 'Force F', BLUE, 18) + label(200, 202, 'Cánh tay đòn d', 'Lever arm d', GOLD, 18) +
    label(313, 202, 'Cân bằng', 'Balance', INK, 18) +
    label(110, 254, 'M = F × d') + label(289, 254, 'F₁d₁ = F₂d₂'), 278);


  /* Added 12/12/2026 (idea only from PhET "Balancing Act" (latest), University of Colorado Boulder, CC BY-NC 4.0; words and pictures our own) */
  /* What-if from p-balance: 6 N moves in from 0,2 m to 0,1 m, 4 N stays at 0,3 m. 400 px per metre, O at x = 200:
   * old 6 N at 200 - 80 = 120 (dashed), new 6 N at 200 - 40 = 160, 4 N at 200 + 120 = 320. The bar is drawn level with a "?" (no tilt shown). */
  var LV_PX = 400, LV_O = 200, LV_OLD = LV_O - 0.2 * LV_PX, LV_NEW = LV_O - 0.1 * LV_PX, LV_R = LV_O + 0.3 * LV_PX;
  function lvDim(x1, x2, y, vi, en, c, dash) {
    return '<path d="M' + x1 + ',' + (y - 5) + 'v10 M' + x1 + ',' + y + 'H' + x2 + ' M' + x2 + ',' + (y - 5) + 'v10" fill="none" stroke="' + c + '" stroke-width="2"' +
      (dash ? ' stroke-dasharray="5 4"' : '') + '/>' + label((x1 + x2) / 2, y + 26, vi, en, c);
  }
  var figLeftCloserQ = S.card(
    '<path d="M' + LV_O + ',118l-16,30h32z" fill="#fde68a" stroke="' + GOLD + '" stroke-width="2"/>' +
    '<path d="M38,113H362" stroke="#334155" stroke-width="8" stroke-linecap="round"/>' +
    '<circle cx="' + LV_O + '" cy="113" r="5" fill="#f59e0b"/>' +
    S.arrow(LV_OLD, 69, LV_OLD, 107, '#94a3b8', 3).replace('/>', ' stroke-dasharray="6 5"/>') +
    S.arrow(LV_OLD + 6, 88, LV_NEW - 8, 88, '#c2410c', 3) +
    S.arrow(LV_NEW, 69, LV_NEW, 107, BLUE, 3) + label(LV_NEW, 58, '6 N', '6 N', BLUE) +
    S.arrow(LV_R, 77, LV_R, 107, RED, 3) + label(LV_R, 66, '4 N', '4 N', RED) +
    label(LV_O, 82, '?', '?', '#c2410c', 30) +
    lvDim(LV_NEW, LV_O, 163, '0,1 m', '0.1 m', INK) + lvDim(LV_O, LV_R, 163, '0,3 m', '0.3 m', INK) +
    lvDim(LV_OLD, LV_O, 230, 'trước: 0,2 m', 'before: 0.2 m', '#64748b', true), 286);

  /* Apply: brother 500 N sits 1,2 m from the pivot; the sister (300 N) still stands on the ground, off the seesaw,
   * so the picture holds no seat for her that could be measured against 1,2 m (answer 2 m stays hidden).
   * Two equal brackets cover the two halves of the beam (O at 180, ends at 36 and 324); the right one reads "d = ?". */
  function person(x, headY, sitting) {
    return '<circle cx="' + x + '" cy="' + headY + '" r="11" fill="#fcd34d" stroke="#334155" stroke-width="2"/>' +
      '<path d="M' + x + ',' + (headY + 11) + 'V' + (headY + (sitting ? 33 : 38)) +
      (sitting ? 'M' + (x - 13) + ',' + (headY + 20) + 'H' + (x + 13) : 'M' + (x - 10) + ',' + (headY + 20) + 'H' + (x + 10) +
        'M' + x + ',' + (headY + 38) + 'L' + (x - 7) + ',' + (headY + 60) + 'M' + x + ',' + (headY + 38) + 'L' + (x + 7) + ',' + (headY + 60)) +
      '" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>';
  }
  function lvBracket(x1, x2, y, c) {
    return '<path d="M' + x1 + ',' + (y - 8) + 'V' + y + 'H' + x2 + 'V' + (y - 8) + '" fill="none" stroke="' + c + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  var figSeesawQ = S.card(
    label(200, 28, 'Hình không theo tỉ lệ', 'Not to scale', '#64748b') +
    '<path d="M180,134L164,170H196Z" fill="#fde68a" stroke="' + GOLD + '" stroke-width="2"/>' +
    '<path d="M36,130H324" stroke="#334155" stroke-width="8" stroke-linecap="round"/>' +
    '<circle cx="180" cy="130" r="5" fill="#f59e0b"/>' + label(206, 166, 'O') +
    person(96, 93, true) + label(96, 62, 'Anh: 500 N', 'Brother: 500 N', BLUE) +
    '<path d="M96,145v10 M96,150H180 M180,145v10" fill="none" stroke="' + BLUE + '" stroke-width="2"/>' + label(138, 176, '1,2 m', '1.2 m', BLUE) +
    '<path d="M336,200H396" stroke="#94a3b8" stroke-width="3"/>' + person(370, 140, false) + label(344, 100, 'Em: 300 N', 'Sister: 300 N', RED) +
    lvBracket(36, 176, 204, '#94a3b8') + lvBracket(184, 324, 204, '#c2410c') + label(254, 230, 'd = ?', 'd = ?', '#c2410c', 19), 256);

  KL.registerLesson({
    id: 'p8-lever', version: 8, minutes: 33,
    summary: q('Vì sao tay nắm cửa nằm xa bản lề? Con dùng mô hình để xem lực và khoảng cách cùng làm vật quay thế nào.', 'Why is a door handle far from its hinges? Use a model to see how force and distance work together to turn things.'),
    terms: [
      q('trục quay', 'axis of rotation'), q('điểm tựa', 'fulcrum'), q('giá của lực', 'line of action'),
      q('cánh tay đòn', 'lever arm'), q('moment lực', 'moment of a force'), q('đòn bẩy', 'lever')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Ứng dụng đòn bẩy qua kéo, kìm, búa nhổ đinh', en: 'Levers in daily tools: scissors, pliers, claw hammer' },
        url: 'https://www.youtube.com/watch?v=xzMJU00DHy0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Điểm tựa và cách đòn bẩy đổi hướng lực', en: 'Fulcrum and how levers change force direction' },
        url: 'https://www.youtube.com/watch?v=ruXrDHc6JOc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Phân loại đòn bẩy theo vị trí điểm tựa O', en: 'Classifying levers by fulcrum position O' },
        url: 'https://www.youtube.com/watch?v=3H4YnjGkUnU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Moment lực và cân bằng đòn bẩy', 'Moments and balance of levers'), url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('moment of force lever perpendicular distance balance') }
    ],
    steps: {
      hook: {
        scenario: q('Nhìn một cánh cửa từ trên xuống. Con đẩy vuông góc với cánh cửa, lúc gần bản lề, lúc gần tay nắm. Hai lần con đẩy mạnh như nhau.', 'Look down at a door from above. Push perpendicular to it, first close to the hinge and then by the handle. Use the same force both times.'),
        figure: plot(figDoor, 'Hai cánh cửa nhìn từ trên, O ở bản lề. Một lực đặt gần O, lực kia đặt xa O. Hai mũi tên bằng nhau.', 'Two doors seen from above, with hinges at O. One force acts close to O and one farther away. The two arrows are equal.'),
        prompt: q('Ở vị trí nào, lực làm cửa quay dễ hơn?', 'Where does the force turn the door more easily?'),
        options: [{ text: q('Gần bản lề.', 'Close to the hinge.') }, { text: q('Gần tay nắm.', 'Near the handle.') }, { text: q('Hai chỗ như nhau.', 'Both places equally.') }],
        answer: 1,
        reveal: q('Xa bản lề thì cánh tay đòn dài hơn. Cùng một lực, moment lực lớn hơn nên cửa dễ quay hơn.', 'Far from the hinges the lever arm is longer. The same force gives a larger moment, so the door turns more easily.')
      },
      explore: {
        widget: 'p8-lever/lever-lab',
        intro: q('Bên trái có lực 6 N cách điểm tựa 0,2 m. Con đổi lực bên phải và vị trí ấn. Đọc hai moment để đoán bên nào có xu hướng hạ xuống.', 'The left force is 6 N, applied 0.2 m from the pivot. Change the right force and where it acts. Read the moments to see which side tends to move down.'),
        tasks: [
          { id: 'zero', auto: true, text: q('Đặt lực bên phải ngay tại O bằng nút 0 m. Moment của lực bên phải bằng bao nhiêu?', 'Set the right force right at O using the 0 m button. What is its moment?') },
          { id: 'far', auto: true, text: q('Chọn lực 4 N. So moment tại 0,2 m và 0,4 m.', 'Select 4 N. Compare its moment at 0.2 m and 0.4 m.') },
          { id: 'balance', auto: true, text: q('Giữ lực 4 N, thử tìm cánh tay đòn để hai moment cân bằng.', 'Keep the 4 N force and find an arm length that balances the two moments.') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Lực làm quay vật', 'A force turns an object'), items: [
          tile(figDoor, 'Cùng hai lực vuông góc, một lực đặt xa bản lề hơn.', 'Two equal perpendicular forces, one farther from the hinges.', 'Cùng lực đẩy vuông góc, đặt xa trục làm cửa quay dễ hơn.', 'With the same perpendicular push, acting farther from the axis makes the door turn more easily.'),
          tile(figArm, 'Đoạn d vuông góc từ O tới đường kéo dài theo mũi tên lực.', 'Segment d runs perpendicularly from O to the line extending the force arrow.', 'Cánh tay đòn d là khoảng cách vuông góc từ O tới giá của lực.', 'The lever arm d is the perpendicular distance from O to the line of action.'),
          tile(figZero, 'Mũi tên lực nằm trên đường qua O. Cánh tay đòn bằng 0.', 'The force arrow lies on a line through O. The lever arm is zero.', 'Nếu giá của lực qua O thì d = 0. Lực không làm quay quanh O.', 'If the line of action passes through O, d = 0. The force does not turn the object about O.')
        ] },
        { type: 'text', text: q('Moment lực đo tác dụng làm quay. Độ lớn M = F × d. Với F tính bằng N và d tính bằng m, moment tính bằng N·m.', 'A moment measures the turning effect of a force. Its size is M = F × d. Forces in N and distances in m give moments in N·m.') },
        { type: 'callout', kind: 'myth', text: q('**Lực lớn thì luôn làm quay mạnh.** Nếu giá của lực đi qua trục, moment bằng 0 dù lực lớn.', '**A bigger force always turns something more strongly.** If its line of action passes through the axis, its moment is zero, however large the force.') },
        { type: 'chain', title: q('Khi hai lực làm quay ngược chiều', 'When two forces turn in opposite directions'), items: [
          tile(figStart, '6 N bên trái và 4 N bên phải, cùng cách O 0,2 m.', '6 N on the left and 4 N on the right, both 0.2 m from O.', 'Cùng cánh tay đòn, bên 6 N có moment lớn hơn nên có xu hướng hạ xuống.', 'With equal arms, the 6 N side has the larger moment and tends to move down.'),
          tile(figLevel, '6 N cách O 0,2 m, 4 N cách O 0,3 m, hai lực hướng xuống.', '6 N at 0.2 m and 4 N at 0.3 m from O, acting downwards.', 'Một bên 6 × 0,2, bên kia 4 × 0,3. Hai moment đều bằng 1,2 N·m.', '6 × 0.2 on one side, 4 × 0.3 on the other. Both moments equal 1.2 N·m.')
        ] },
        { type: 'callout', kind: 'model', text: q('Mô hình giữ thanh nằm ngang để so moment. Bỏ qua trọng lượng thanh và ma sát ở điểm tựa. Khi hai moment ngược chiều cân bằng thì F₁d₁ = F₂d₂.', 'The model holds the bar horizontal to compare moments. It ignores the bar’s weight and friction at the pivot. Opposite moments balance when F₁d₁ = F₂d₂.') },
        { type: 'callout', kind: 'myth', text: q('**Bên có lực lớn hơn luôn hạ xuống.** Con hãy so moment F × d. Với cánh tay đòn dài, lực nhỏ vẫn có thể cân bằng lực lớn.', '**The larger force always moves down.** Compare F × d. A smaller force on a longer arm can balance a larger one.') },
        { type: 'chain', title: q('Vị trí điểm tựa, vật và chỗ đặt lực', 'Positions of pivot, load and effort'), items: [
          tile(figClass1, 'Đòn bẩy loại 1: điểm tựa O ở giữa hai chỗ đặt lực.', 'Type 1 lever: pivot O lies between the two forces.', 'Bập bênh có điểm tựa ở giữa. Ấn một đầu làm đầu kia đi lên.', 'A seesaw has its pivot in the middle. Pushing down at one end lifts the other.'),
          tile(figClass2, 'Đòn bẩy loại 2, cho lợi về lực: tải F₁ gần O hơn lực nâng F₂.', 'Type 2 lever that gains force: load F₁ is closer to O than effort F₂.', 'Xe cút kít đặt vật gần trục bánh xe hơn tay nâng nên có thể dùng lực nhỏ hơn.', 'A wheelbarrow puts the load closer to the wheel axle than the handles, so a smaller upward force can lift it.'),
          tile(figClass3, 'Đòn bẩy loại 2, không cho lợi về lực: lực nâng F₂ gần O hơn tải F₁.', 'Type 2 lever with no force gain: effort F₂ is closer to O than load F₁.', 'Khi tay tác dụng lực gần điểm tựa hơn vật, đòn bẩy có thể giúp đầu xa đi nhanh hơn.', 'When effort acts closer to the pivot than the load, the far end can move faster.')
        ] },
        { type: 'check', question: mcq('c-arm', 'explain', 'Khoảng cách nào là cánh tay đòn của lực?', 'Which distance is the lever arm of a force?', [
          o('Từ điểm tựa đến giá lực, theo phương vuông góc.', 'The perpendicular distance from the pivot to the force’s line.', 'Đó là khoảng cách ngắn nhất tới giá của lực.', 'It is the shortest distance to the line of action.', true),
          o('Từ điểm tựa tới chỗ đặt lực theo thanh.', 'The distance along the bar to where the force acts.', 'Độ dài này chỉ bằng cánh tay đòn nếu thanh vuông góc với lực.', 'That matches the lever arm only when the bar is perpendicular to the force.'),
          o('Từ điểm đặt lực tới đầu xa của thanh.', 'From the force’s point to the far end of the bar.', 'Cánh tay đòn phải đo từ điểm tựa.', 'Measure the lever arm from the pivot.')
        ], 'Kẻ đường qua mũi tên lực rồi hạ đoạn vuông góc từ O đến đường đó.', 'Draw the line through the force arrow, then find the perpendicular distance from O to that line.') }
      ] },
      summary: {
        figure: plot(figMap, 'Sơ đồ moment bằng lực nhân cánh tay đòn và cân bằng khi hai moment ngược chiều bằng nhau.', 'Map: moment equals force times perpendicular arm; balance occurs when opposite moments match.'),
        keyPoints: [
          tile(figDoor, 'Hai lực như nhau nhưng cánh tay đòn khác.', 'Equal forces on different lever arms.', 'Cùng lực, cánh tay đòn dài thì moment lớn.', 'For the same force, a longer arm gives a larger moment.'),
          tile(figArm, 'Đoạn d vuông góc với giá lực.', 'The arm d is perpendicular to the line of action.', 'Đo d vuông góc với giá lực.', 'Measure d perpendicular to the line of action.'),
          tile(figLevel, 'Hai lực trái chiều quay có moment bằng nhau.', 'Two forces have equal moments in opposite directions.', 'Cân bằng khi hai moment ngược chiều bằng nhau.', 'Equal, opposite moments balance.')
        ],
        links: [
          { lesson: 'p7-friction', note: q('Bánh xe ở xe cút kít giúp giảm ma sát lăn, còn nguyên tắc đòn bẩy giúp giảm lực nâng tay cầm.', 'The wheel reduces rolling friction, while the lever principle reduces the lifting force at the handles.') },
          { lesson: 'b8-movement', note: q('Cánh tay người cũng hoạt động như đòn bẩy: khớp khuỷu là điểm tựa O, cơ bắp tạo lực kéo xương nâng vật.', 'Your arm also acts as a lever: the elbow joint is the fulcrum O and muscles pull the bone to lift a load.') }
        ]
      },
      practice: { questions: [
        mcq('p-through', 'find-error', 'Một bạn nói ấn ngay tại O vẫn làm thanh quay nếu ấn mạnh. Vì sao bạn ấy nhầm?', 'A friend says a strong push at O still turns the bar. What is wrong?', [
          o('Cánh tay đòn bằng 0.', 'The lever arm is zero.', 'Giá của lực đi qua O, nên moment bằng 0.', 'The line of action crosses O, so its moment is zero.', true),
          o('Lực tại O luôn hướng lên.', 'A force at O always points up.', 'Con vẫn có thể ấn xuống tại O. Chính khoảng cách bằng 0 làm moment bằng 0.', 'You can push down at O. The zero distance makes the moment zero.'),
          o('Chỉ kéo mới tạo moment lực.', 'Only a pull produces a moment.', 'Đẩy cũng làm quay khi giá lực không qua trục.', 'A push also turns an object if its line does not pass through the pivot.')
        ], 'Moment bằng tích F × d. Lực mạnh nhân cánh tay đòn bằng 0 vẫn cho moment bằng 0.', 'Moment is F × d. A large force times a zero arm still gives zero moment.'),
        mcq('p-double', 'what-if', 'Một lực vẫn vuông góc với thanh. Nếu d tăng gấp đôi còn lực giữ nguyên, moment thay đổi thế nào?', 'A force stays perpendicular to the bar. The arm doubles and the force stays fixed. What happens to the moment?', [
          o('Tăng gấp đôi.', 'It doubles.', 'Trong tích F × d chỉ có d tăng gấp đôi.', 'Only d doubles in F × d.', true),
          o('Giảm còn một nửa.', 'It halves.', 'Cùng lực, d dài hơn cho tác dụng làm quay mạnh hơn.', 'For the same force, a longer arm turns more strongly.'),
          o('Giữ nguyên như trước.', 'It stays the same.', 'Moment phụ thuộc cả lực lẫn cánh tay đòn.', 'Moment depends on both force and lever arm.')
        ], 'Moment tỉ lệ thuận với cánh tay đòn khi lực không đổi.', 'Moment is proportional to the lever arm at fixed force.'),
        mcq('p-balance', 'compute', 'Lực 6 N ở bên trái có d = 0,2 m. Lực 4 N bên phải cần d bằng bao nhiêu để cân bằng?', 'A 6 N force on the left has a 0.2 m arm. What arm lets 4 N on the right balance it?', [
          o('0,3 m', '0.3 m', '4 × 0,3 = 6 × 0,2 = 1,2 N·m.', '4 × 0.3 = 6 × 0.2 = 1.2 N·m.', true),
          o('0,2 m', '0.2 m', 'Hai khoảng cách bằng nhau thì bên 6 N có moment lớn hơn.', 'With equal arms the 6 N side produces the larger moment.'),
          o('0,4 m', '0.4 m', '4 × 0,4 = 1,6 N·m, lớn hơn moment trái.', '4 × 0.4 = 1.6 N·m, greater than the left moment.')
        ], 'Để cân bằng, 4 × d = 6 × 0,2, nên d = 0,3 m.', 'For balance, 4 × d = 6 × 0.2, so d = 0.3 m.'),
        mcq('p-direction', 'predict', 'Một bên có moment 1 N·m làm quay ngược chiều kim đồng hồ. Bên kia có moment 2 N·m làm quay theo chiều kim đồng hồ. Thanh có xu hướng quay theo chiều nào?', 'One force gives a 1 N·m anticlockwise moment. Another gives a 2 N·m clockwise moment. Which way does the bar tend to turn?', [
          o('Theo chiều kim đồng hồ.', 'Clockwise.', 'Moment theo chiều này lớn hơn.', 'The moment in that direction is larger.', true),
          o('Ngược chiều kim đồng hồ.', 'Anticlockwise.', 'Moment 1 N·m không thắng được moment 2 N·m theo chiều kia.', 'A 1 N·m moment does not overcome 2 N·m in the other direction.'),
          o('Hai moment giữ thanh đứng yên.', 'The moments hold the bar still.', 'Ngược chiều và bằng nhau mới cân bằng.', 'Opposite moments balance only if they are equal.')
        ], 'So hai moment theo hai chiều. Moment lớn hơn quyết định chiều quay.', 'Compare moments in the two directions. The larger one determines the turning tendency.'),
        /* Added 12/12/2026 (idea only from PhET "Balancing Act" (latest), University of Colorado Boulder, CC BY-NC 4.0; words and pictures our own) */
        mcq('p8-lev-whatif-left-closer', 'what-if', 'Thanh cân bằng: bên trái 6 N cách O 0,2 m, bên phải 4 N cách O 0,3 m. Nếu dịch lực 6 N gần O còn 0,1 m, thanh nghiêng về đâu?', 'A lever balances with 6 N at 0.2 m on the left and 4 N at 0.3 m on the right. If the 6 N force moves closer to 0.1 m, which way does it tilt?', [
          o('Nghiêng xuống bên phải', 'Tilts down on the right', 'Đúng! Moment bên trái giảm còn 6 · 0,1 = 0,6 N·m, nhỏ hơn bên phải 4 · 0,3 = 1,2 N·m nên thanh nghiêng xuống bên phải.', 'Right! The left moment drops to 6 × 0.1 = 0.6 N·m, smaller than 4 × 0.3 = 1.2 N·m on the right, so the right side sinks.', true),
          o('Nghiêng xuống bên trái, vì 6 N lớn hơn 4 N', 'Tilts down on the left, because 6 N is greater than 4 N', 'Cần so sánh moment F · d chứ không chỉ so lực. Bên trái chỉ còn 0,6 N·m, nhỏ hơn 1,2 N·m bên phải.', 'Compare moments F · d, not forces alone. The left side has only 0.6 N·m, less than 1.2 N·m on the right.'),
          o('Vẫn cân bằng, vì hai lực không đổi', 'Stays balanced, because both forces stay unchanged', 'Khoảng cách d bên trái đã giảm từ 0,2 m còn 0,1 m nên moment bên trái giảm một nửa, không còn cân bằng.', 'The left lever arm dropped from 0.2 m to 0.1 m, halving the left moment, so it is no longer balanced.')
        ], 'So sánh moment: M_trái = 6 · 0,1 = 0,6 N·m < M_phải = 4 · 0,3 = 1,2 N·m nên thanh nghiêng xuống bên phải.', 'Comparing moments: M_left = 0.6 N·m < M_right = 1.2 N·m, so the lever tilts down on the right.',
        plot(figLeftCloserQ, 'Thanh đòn bẩy trên điểm tựa O có lực 6 N vừa dịch từ 0,2 m vào 0,1 m bên trái và lực 4 N giữ nguyên ở 0,3 m bên phải kèm dấu hỏi.', 'Lever on pivot O with 6 N shifted from 0.2 m to 0.1 m on the left and 4 N kept at 0.3 m on the right, with a question mark.'))
      ] },
      apply: {
        intro: q('Con tìm điểm tựa trước. Sau đó nhìn theo giá của lực để tìm khoảng cách vuông góc.', 'Find the pivot first. Then follow the line of action and look for the perpendicular distance.'),
        questions: [
          mcq('a-door', 'real-world', 'Cùng một vị trí xa bản lề, con đẩy cửa theo hướng nào để lực làm quay mạnh nhất?', 'At a fixed spot far from the hinge, which direction gives your push the largest moment?', [
            o('Vuông góc với mặt cửa.', 'Perpendicular to the door.', 'Nhìn từ trên, khoảng cách vuông góc đến giá lực dài nhất.', 'In a top view, this gives the largest perpendicular distance to the force line.', true),
            o('Dọc mặt cửa, hướng về bản lề.', 'Along the door towards the hinge.', 'Giá lực đi qua bản lề, nên moment bằng 0.', 'The force line passes through the hinge, so the moment is zero.'),
            o('Dọc mặt cửa, hướng ra mép.', 'Along the door towards the outer edge.', 'Đổi hướng dọc cửa vẫn cho cùng đường qua bản lề.', 'Reversing along the door still gives a line through the hinge.')
          ], 'Ở cùng vị trí đặt lực, hướng vuông góc với cánh cửa làm cánh tay đòn lớn nhất.', 'At the same point, pushing perpendicular to the door maximises the lever arm.'),
          mcq('a-wheelbarrow', 'connect', 'Đặt cùng một vật nặng ở đâu trên xe cút kít để con cần ít lực nâng tay cầm hơn?', 'Where should the same load sit in a wheelbarrow to reduce the force needed at its handles?', [
            o('Gần trục bánh xe hơn.', 'Closer to the wheel axle.', 'Cánh tay đòn của vật ngắn đi. Vật tạo moment nhỏ hơn.', 'The load has a shorter arm, so it creates less moment.', true),
            o('Xa trục bánh xe hơn.', 'Farther from the wheel axle.', 'Xa trục thì tải tạo moment lớn hơn, tay phải nâng mạnh hơn.', 'A load farther from the axle gives a larger moment and needs more lifting force.'),
            o('Chỗ nào cũng như nhau.', 'Anywhere in the tray.', 'Trọng lượng giữ nguyên nhưng moment đổi theo vị trí.', 'The weight stays the same but its moment changes with position.')
          ], 'Trục bánh xe là điểm tựa. Đặt tải gần trục làm giảm cánh tay đòn của tải.', 'The wheel axle is the fulcrum. Putting the load closer shortens the load arm.',
          plot(S.card(
            label(200, 30, 'Đòn bẩy xe cút kít', 'Wheelbarrow lever', BLUE, 20) +
            label(200, 78, '↔ Hệ vận động (Sinh 8)', '↔ Locomotor system (Bio 8)', BLUE, 20) +
            '<path d="M56,180H344" stroke="#334155" stroke-width="6" stroke-linecap="round"/>' +
            '<circle cx="66" cy="194" r="16" fill="#e2e8f0" stroke="#334155" stroke-width="3"/>' +
            label(66, 236, 'O (trục)', 'O (axle)', GOLD, 18) +
            S.arrow(144, 148, 144, 174, RED, 4) + label(144, 122, 'Vật (d₁ ngắn)', 'Load (short d₁)', RED, 18) +
            S.arrow(326, 232, 326, 186, BLUE, 4) + label(286, 262, 'Tay nâng (d₂ dài)', 'Handles (long d₂)', BLUE, 18) +
            label(200, 316, 'd₁ ngắn → lực nâng F₂ nhỏ', 'Shorter d₁ → smaller lift F₂', INK, 18) +
            label(200, 362, '(giống đòn bẩy xương – cơ)', '(like bones & muscles)', INK, 18), 398),
            'Sơ đồ đòn bẩy xe cút kít nối với nguyên tắc đòn bẩy ở hệ vận động: điểm tựa O ở trục bánh xe, vật gần O có cánh tay đòn d₁ ngắn nên tay nâng xa O cần lực nhỏ hơn.',
            'Wheelbarrow lever diagram linked to body levers: fulcrum O at the wheel axle, load close to O has short arm d₁ so handles farther from O need less lifting force.')),
          /* Added 12/12/2026 (idea only from PhET "Balancing Act" (latest), University of Colorado Boulder, CC BY-NC 4.0; words and pictures our own) */
          mcq('p8-lev-apply-park-seesaw', 'real-world', 'Trên bập bênh, anh có trọng lượng 500 N (minh hoạ) ngồi cách trục 1,2 m. Em gái 300 N ngồi bên kia, cách trục bao nhiêu mét thì cân bằng?', 'On a seesaw, an older brother with weight 500 N (illustrative) sits 1.2 m from the pivot. How far on the other side must his 300 N sister sit to balance?', [
            o('2 m', '2 m', 'Đúng! Để cân bằng cần 300 · d = 500 · 1,2 = 600, suy ra d = 600 : 300 = 2 m.', 'Right! Balance needs 300 · d = 500 × 1.2 = 600, so d = 600 / 300 = 2 m.', true),
            o('0,72 m', '0.72 m', 'Em gái nhẹ hơn anh nên phải ngồi xa trục hơn 1,2 m, không thể ngồi gần hơn ở 0,72 m.', 'The sister is lighter, so she must sit farther than 1.2 m from the pivot, not closer at 0.72 m.'),
            o('1,2 m', '1.2 m', 'Nếu ngồi cùng 1,2 m thì moment của anh là 600 N·m, lớn hơn 360 N·m của em, nên bập bênh nghiêng về phía anh.', 'At the same 1.2 m distance, the brother\'s moment is 600 N·m, larger than her 360 N·m, so his side sinks.')
          ], 'Áp dụng điều kiện cân bằng F₁·d₁ = F₂·d₂ ⇒ 500 · 1,2 = 300 · d₂ ⇒ d₂ = 600 : 300 = 2 m.', 'Using F₁·d₁ = F₂·d₂ gives 500 × 1.2 = 300 · d₂, so d₂ = 600 / 300 = 2 m.',
          plot(figSeesawQ, 'Bập bênh (hình không theo tỉ lệ) có anh trọng lượng 500 N ngồi cách trục O là 1,2 m bên trái; em gái trọng lượng 300 N đứng dưới đất bên phải ngoài đầu bập bênh (chưa ngồi lên thanh), kèm ngoặc cam d = ? phủ cả nửa thanh bên phải.', 'Seesaw (not to scale) with a 500 N brother sitting 1.2 m left of pivot O; his 300 N sister stands on the ground past the right end (not seated yet), with an orange bracket d = ? spanning the whole right half of the beam.'))
        ],
        mission: q('Con quan sát tay nắm và bản lề của một cánh cửa. Chỉ ra điểm tựa rồi vẽ mũi tên đẩy cửa nhìn từ trên.', 'Look at a door handle and its hinges. Point out the pivot and sketch a push arrow as seen from above.')
      },
      review: { cards: [
        { id: 'pivot', front: q('Điểm tựa của đòn bẩy là gì?', 'What is a lever’s fulcrum?'), back: q('Đó là điểm trên trục quay, dùng để đo cánh tay đòn.', 'It is the point on the axis used to find the lever arms.') },
        { id: 'distance', front: q('Đo cánh tay đòn như thế nào?', 'How do you measure a lever arm?'), back: q('Đo khoảng cách vuông góc từ điểm tựa tới giá của lực.', 'Measure the perpendicular distance from the pivot to the force line.') },
        { id: 'zero', front: q('Vì sao lực qua O có moment bằng 0?', 'Why does a force through O have zero moment?'), back: q('Cánh tay đòn bằng 0 nên tích F × d bằng 0.', 'The lever arm is zero, so F × d is zero.') },
        { id: 'balance', front: q('Khi nào hai lực làm đòn bẩy cân bằng?', 'When do two forces balance a lever?'), back: q('Khi chúng gây quay ngược chiều và có hai moment bằng nhau.', 'When they give equal moments in opposite directions.') },
        { id: 'gain', front: q('Làm sao dùng lực nhỏ để cân bằng lực lớn?', 'How can a small force balance a larger force?'), back: q('Đặt lực nhỏ trên cánh tay đòn dài hơn để hai moment bằng nhau.', 'Give the smaller force a longer arm so the moments match.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p8-lever", [
 {
  "q": "a-door",
  "img": "ajar-wooden-door",
  "h": 225,
  "alt": {
   "vi": "Một cánh cửa gỗ màu nâu hé mở trên bản lề kim loại với tay nắm tròn bằng đồng ở mép ngoài trong hành lang trường học sáng.",
   "en": "A brown wooden classroom door standing slightly ajar on metal hinges with a brass handle near the outer edge in a bright hallway."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
