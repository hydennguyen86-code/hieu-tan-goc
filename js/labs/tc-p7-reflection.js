/* Con thử làm thầy cô · KHTN 7 (Bài 16) · p7-reflection · kỹ năng p7-reflect-law (Lô TC-2, Đợt B).
 * Linh says: "The angles of incidence and reflection are the angles between the light rays and the flat mirror surface."
 * Horizontal mirror at IY = 200, vertical dashed normal at IX = 200.
 * Control alpha (angle between incident ray and mirror surface) in {20, 30, 45, 60, 90} deg (5 settings; start = 45 deg).
 * True incident angle i = 90 - alpha; reflected angle i' = i.
 * Special case (start): alpha = 45 deg (where alpha === i === 45 deg numerically).
 * Counterexamples: alpha in {20, 30, 60, 90} deg where alpha !== i (example: { alpha: 20 } -> i = 70 deg).
 * Cách vẽ gương, pháp tuyến và mũi tên tia sáng chép và chỉnh từ js/labs/p7-reflection.js (điều khiển theo góc với mặt gương
 * alpha, hiển thị đồng thời cung xanh góc tới i với pháp tuyến và cung đỏ góc alpha với mặt gương, hỗ trợ alpha = 90°).
 * Question ids xp-tc-rf-* are new and appear in no lesson or existing lab.
 * Nguồn tham khảo: đề xuất TC-1 (PHONG-THU/TC-1/DE-XUAT-THAY-CO.md, mẫu 10, 18/12/2026), khuôn mẫu
 * REPO-GOC/js/labs/tc-m3-perimeter-area.js (commit 8f71218), SGK KHTN 7 Kết nối tri thức (Bài 16 Sự phản xạ ánh sáng, tr. 78);
 * lời và câu hỏi tự biên soạn.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var INC_C = '#d97706', REF_C = '#0f766e', NORM_C = '#64748b', MIR_C = '#1e293b', ARC_N = '#0284c7', ARC_M = '#dc2626';
  var IX = 200, IY = 200, RAY_L = 130;

  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function arrowHead(x1, y1, x2, y2, color) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    var ang = Math.atan2(y2 - y1, x2 - x1);
    var sz = 8.5;
    var p1x = mx - sz * Math.cos(ang - 0.45), p1y = my - sz * Math.sin(ang - 0.45);
    var p2x = mx - sz * Math.cos(ang + 0.45), p2y = my - sz * Math.sin(ang + 0.45);
    return '<polygon points="' + fmt(mx) + ',' + fmt(my) + ' ' + fmt(p1x) + ',' + fmt(p1y) + ' ' + fmt(p2x) + ',' + fmt(p2y) + '" fill="' + color + '"/>';
  }
  function scene(alpha) {
    var iDeg = 90 - alpha;
    var rad = iDeg * Math.PI / 180;
    var sx = IX - RAY_L * Math.sin(rad), sy = IY - RAY_L * Math.cos(rad);
    var rx = IX + RAY_L * Math.sin(rad), ry = IY - RAY_L * Math.cos(rad);
    var s = '';

    // Mirror + hatching
    s += '<line x1="36" y1="' + IY + '" x2="364" y2="' + IY + '" stroke="' + MIR_C + '" stroke-width="4"/>';
    for (var hx = 44; hx <= 360; hx += 16) {
      s += '<line x1="' + hx + '" y1="' + IY + '" x2="' + (hx - 10) + '" y2="' + (IY + 12) + '" stroke="#94a3b8" stroke-width="1.5"/>';
    }
    // Normal
    s += '<line data-normal="true" x1="' + IX + '" y1="54" x2="' + IX + '" y2="' + IY + '" stroke="' + NORM_C + '" stroke-width="2" stroke-dasharray="6,5"/>';
    s += T(IX, 26, 'Pháp tuyến N', 'Normal N', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });

    // Both arcs: red to mirror (alpha), blue to normal (i)
    var rM = 40, rN = 54;
    if (iDeg > 0) {
      var mIx = IX - rM * Math.sin(rad), mIy = IY - rM * Math.cos(rad);
      var nIx = IX - rN * Math.sin(rad), nIy = IY - rN * Math.cos(rad);
      var nRx = IX + rN * Math.sin(rad), nRy = IY - rN * Math.cos(rad);
      s += '<path d="M ' + (IX - rM) + ' ' + IY + ' A ' + rM + ' ' + rM + ' 0 0 1 ' + fmt(mIx) + ' ' + fmt(mIy) + '" fill="none" stroke="' + ARC_M + '" stroke-width="2.6"/>';
      s += '<path d="M ' + fmt(nIx) + ' ' + fmt(nIy) + ' A ' + rN + ' ' + rN + ' 0 0 1 ' + IX + ' ' + (IY - rN) + '" fill="none" stroke="' + ARC_N + '" stroke-width="2.6"/>';
      s += '<path d="M ' + IX + ' ' + (IY - rN) + ' A ' + rN + ' ' + rN + ' 0 0 1 ' + fmt(nRx) + ' ' + fmt(nRy) + '" fill="none" stroke="' + ARC_N + '" stroke-width="2.6"/>';
    } else {
      // Right-angle marker at IY when alpha = 90 deg (i = 0 deg)
      s += '<rect x="' + (IX - 14) + '" y="' + (IY - 14) + '" width="14" height="14" fill="none" stroke="' + ARC_M + '" stroke-width="2.2"/>';
    }

    // Rays
    s += '<line data-ray="incident" data-alpha="' + alpha + '" data-i="' + iDeg + '" x1="' + fmt(sx) + '" y1="' + fmt(sy) + '" x2="' + IX + '" y2="' + IY + '" stroke="' + INC_C + '" stroke-width="3.5" stroke-linecap="round"/>';
    s += arrowHead(sx, sy, IX, IY, INC_C);
    s += '<line data-ray="reflected" data-i="' + iDeg + '" x1="' + IX + '" y1="' + IY + '" x2="' + fmt(rx) + '" y2="' + fmt(ry) + '" stroke="' + REF_C + '" stroke-width="3.5" stroke-linecap="round"/>';
    if (iDeg > 0) s += arrowHead(IX, IY, rx, ry, REF_C);
    s += '<circle cx="' + IX + '" cy="' + IY + '" r="4.5" fill="' + INK + '"/>';

    s += T(74, 72, 'Với gương: ' + alpha + '°', 'To mirror: ' + alpha + '°', { size: 18, weight: 700, fill: ARC_M, anchor: 'middle' });
    s += T(326, 72, 'i = i\' = ' + iDeg + '°', 'i = i\' = ' + iDeg + '°', { size: 18, weight: 700, fill: ARC_N, anchor: 'middle' });
    s += T(IX, 240, 'Góc tới i = 90° − ' + alpha + '° = ' + iDeg + '°', 'Incident i = 90° - ' + alpha + '° = ' + iDeg + '°', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    return svg(400, 278, s);
  }

  KL.labs.define({
    id: 'tc-p7-reflection', kind: 'teacher',
    lesson: 'p7-reflection', skill: 'p7-reflect-law', minutes: [1, 3, 2],
    use: B('Đổi góc giữa tia tới và mặt gương rồi so trực tiếp cung đỏ (với mặt gương) và cung xanh (góc tới i đo với pháp tuyến).',
      'Change the angle to the mirror surface and compare the red arc (to mirror) with the blue arc (incident angle i from normal).'),
    character: {
      name: B('Linh', 'Linh'),
      says: B('“Góc tới và góc phản xạ là góc kẹp giữa tia sáng với mặt gương phẳng.”',
        '“The angles of incidence and reflection are the angles between the light rays and the flat mirror surface.”')
    },
    hero: {
      tag: B('Con thử làm thầy cô', 'You be the teacher'),
      question: B('Linh nói góc tới và góc phản xạ là góc kẹp giữa tia sáng với mặt gương phẳng. Bạn ấy nói đúng không?',
        'Linh says incident and reflected angles are measured between the light rays and the mirror surface. Is Linh right?'),
      lead: B('Đổi góc tia tới tạo với mặt gương rồi so hai cung góc đỏ và xanh trên hình nhé.',
        'Change the angle to the mirror surface and compare the red and blue angle arcs.')
    },
    base: {
      text: B('Khi tia sáng hợp với mặt gương 45°, cung đỏ (45°) tình cờ bằng đúng cung xanh đo với pháp tuyến (i = 45°). Con thử đổi sang góc khác.',
        'At 45° to the mirror, the red arc (45°) happens to match the blue arc from the normal (i = 45°). Try other angles.'),
      draw: function () { return scene(45); },
      alt: B('Gương phẳng nằm ngang, pháp tuyến N thẳng đứng, tia tới hợp với mặt gương 45 độ và hợp với pháp tuyến cũng 45 độ.',
        'Horizontal flat mirror with vertical normal N; the incident ray makes 45° with both the mirror and the normal.')
    },
    predict: {
      question: B('Linh nói đúng không?', 'Is Linh right?'),
      options: [
        B('Sai: góc tới và góc phản xạ đo giữa tia sáng với đường pháp tuyến, không đo với mặt gương', 'Wrong: incident and reflected angles are measured from the normal line, not the mirror surface'),
        B('Đúng: góc tới là góc giữa tia tới với mặt gương còn góc phản xạ ở phía đối xứng', 'Right: the incident angle is between the ray and the mirror, with reflection symmetric'),
        B('Chỉ đúng khi chiếu tia sáng tới gương phẳng bằng đèn pin đặt sát mặt bàn', 'Only right when shining a flashlight flat along the table toward the mirror')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi góc giữa tia tới và mặt gương', 'Change the angle between incident ray and mirror'),
      keep: B('Giữ cố định gương phẳng nằm ngang và pháp tuyến N vuông góc mặt gương tại điểm tới I.',
        'Keep the horizontal flat mirror and perpendicular normal N fixed at point I.'),
      controls: [
        {
          id: 'alpha', kind: 'choice',
          label: B('Góc giữa tia tới và mặt gương', 'Angle to mirror surface'),
          values: [20, 30, 45, 60, 90], start: 45,
          text: function (a) { return B(a + '°', a + '°'); },
          spec: {
            change: B('góc giữa tia tới và mặt gương phẳng', 'angle between incident ray and mirror surface'),
            unit: B('độ (°)', 'degrees (°)'),
            range: B('20°, 30°, 45°, 60° hoặc 90°', '20°, 30°, 45°, 60°, or 90°'),
            keep: B('mặt gương phẳng nằm ngang và pháp tuyến vuông góc tại I', 'horizontal flat mirror and perpendicular normal at I'),
            rule: B('góc tới i đo với pháp tuyến bằng 90° trừ góc với mặt gương, và i\' = i',
              'incident angle i from the normal equals 90° minus the mirror angle, and i\' = i')
          }
        }
      ],
      /** Counterexample: angle to mirror differs from true incident angle i = 90 - alpha. */
      counter: function (v) { return v.alpha !== 45; },
      /** Special case: at 45°, mirror angle and normal angle happen to share the same number 45°. */
      special: function (v) { return v.alpha === 45; },
      example: { alpha: 20 },
      draw: function (v) { return scene(v.alpha); },
      alt: function (v) {
        var iDeg = 90 - v.alpha;
        return B('Tia tới hợp với mặt gương ' + v.alpha + '°, góc tới i đo với pháp tuyến bằng ' + iDeg + '° và góc phản xạ i\' = ' + iDeg + '°.',
          'Incident ray makes ' + v.alpha + '° with the mirror; incident angle i from the normal is ' + iDeg + '° and reflected angle i\' = ' + iDeg + '°.');
      },
      readout: function (v) {
        var iDeg = 90 - v.alpha;
        return [
          B('Góc với mặt gương = ' + v.alpha + '° · Góc tới i = 90° − ' + v.alpha + '° = ' + iDeg + '° · Góc phản xạ i\' = ' + iDeg + '°.',
            'Mirror angle = ' + v.alpha + '° · Incident i = 90° - ' + v.alpha + '° = ' + iDeg + '° · Reflected i\' = ' + iDeg + '°.'),
          B('Góc hợp bởi tia tới và tia phản xạ: i + i\' = ' + (2 * iDeg) + '°.',
            'Angle between incident and reflected rays: i + i\' = ' + (2 * iDeg) + '°.')
        ];
      }
    },
    explain: {
      title: B('Góc tới và góc phản xạ luôn đo so với đường pháp tuyến', 'Incident and reflected angles are always measured from the normal'),
      lines: [
        B('Pháp tuyến N là đường thẳng vuông góc với mặt gương tại điểm tới I, tạo với mặt gương góc 90°.',
          'The normal N is perpendicular to the mirror at point I, making 90° with the mirror.'),
        B('Khi tia tới hợp với mặt gương 20°, góc tới i đo với pháp tuyến là 90° − 20° = 70°, khác hẳn 20°.',
          'When the ray makes 20° with the mirror, the incident angle from the normal is 90° - 20° = 70°, not 20°.'),
        B('Khi chiếu vuông góc mặt gương (90° với gương), tia sáng trùng pháp tuyến nên i = 0°. Vậy định nghĩa của Linh sai.',
          'Aiming straight down (90° to the mirror) aligns with the normal so i = 0°. Thus Linh\'s definition is wrong.')
      ],
      limit: B('Chỉ duy nhất khi tia tới hợp với mặt gương 45° thì hai số đo mới tình cờ bằng nhau (45° = 90° − 45°), nhưng bản chất vẫn phải đo từ pháp tuyến.',
        'Only at 45° to the mirror do both numbers happen to match (45° = 90° - 45°), yet the definition is still measured from the normal.')
    },
    transfer: [
      {
        id: 'xp-tc-rf-explain',
        question: B('Con sửa lại định nghĩa góc tới cho Linh thế nào cho đúng?',
          'How should you correct the definition of the angle of incidence for Linh?'),
        options: [
          { text: B('Góc tới là góc hợp bởi tia tới và đường pháp tuyến vuông góc với mặt gương tại điểm tới.',
            'The incident angle is the angle between the incident ray and the normal perpendicular to the mirror at the point of incidence.') },
          { text: B('Góc tới là góc hợp bởi tia tới và tia phản xạ nằm ở phía trên mặt gương.',
            'The incident angle is the angle between the incident ray and the reflected ray above the mirror.'),
            hint: B('Góc giữa tia tới và tia phản xạ bằng tổng i + i\' = 2i, gấp đôi góc tới i.',
              'The angle between the two rays equals i + i\' = 2i, twice the incident angle i.') },
          { text: B('Góc tới là góc hợp bởi tia tới và mặt gương, nhưng chỉ tính với góc nhọn.',
            'The incident angle is the angle between the incident ray and the mirror, counted only for acute angles.'),
            hint: B('Con thử đặt góc với mặt gương 20° trên mô hình: cung xanh góc tới i đo với đường nào và bằng mấy độ?',
              'Set the mirror angle to 20° on the model: which line is the blue arc i measured from, and what is its value?') }
        ],
        correct: 0,
        proof: B('Theo quy ước quang học trong SGK KHTN 7, cả góc tới i và góc phản xạ i\' đều đo so với đường pháp tuyến N.',
          'By optical convention, both incident angle i and reflected angle i\' are measured from the normal line N.')
      },
      {
        id: 'xp-tc-rf-special',
        question: B('Góc giữa tia tới và mặt gương bằng bao nhiêu độ thì số đo đó tình cờ bằng đúng góc tới i?',
          'At what angle to the mirror surface does that angle happen to equal the incident angle i?'),
        options: [
          { text: B('45°', '45°') },
          { text: B('30°', '30°'),
            hint: B('Nếu góc với mặt gương là 30° thì góc tới i = 90° − 30° = 60°, hai số khác nhau.',
              'At 30° to the mirror, i = 90° - 30° = 60°, which do not match.') },
          { text: B('60°', '60°'),
            hint: B('Nếu góc với mặt gương là 60° thì góc tới i = 90° − 60° = 30°, hai số khác nhau.',
              'At 60° to the mirror, i = 90° - 60° = 30°, which do not match.') },
          { text: B('90°', '90°'),
            hint: B('Khi tia tới vuông góc mặt gương (90°), tia tới trùng pháp tuyến nên i = 0°.',
              'At 90° to the mirror, the ray lies along the normal so i = 0°.') }
        ],
        correct: 0,
        proof: B('Khi góc với mặt gương là 45°, ta có i = 90° − 45° = 45°.',
          'At 45° to the mirror, i = 90° - 45° = 45°.')
      },
      {
        id: 'xp-tc-rf-angle',
        question: B('Một tia sáng chiếu tới gương phẳng hợp với mặt gương một góc 35°. Góc tới i, góc phản xạ i\' và góc hợp bởi tia tới với tia phản xạ lần lượt bằng bao nhiêu?',
          'A light ray strikes a flat mirror at 35° to the mirror surface. What are i, i\', and the angle between the incident and reflected rays?'),
        options: [
          { text: B('i = 55°, i\' = 55°, góc giữa hai tia = 110°', 'i = 55°, i\' = 55°, angle between rays = 110°') },
          { text: B('i = 35°, i\' = 35°, góc giữa hai tia = 70°', 'i = 35°, i\' = 35°, angle between rays = 70°'),
            hint: B('35° là góc với mặt gương, chưa phải góc tới i. Con lấy 90° − 35° trước nhé.',
              '35° is the angle to the mirror, not i. Subtract 35° from 90° first.') },
          { text: B('i = 55°, i\' = 35°, góc giữa hai tia = 90°', 'i = 55°, i\' = 35°, angle between rays = 90°'),
            hint: B('Theo định luật phản xạ ánh sáng, góc phản xạ i\' luôn bằng góc tới i.',
              'By the law of reflection, reflected angle i\' always equals incident angle i.') },
          { text: B('i = 55°, i\' = 55°, góc giữa hai tia = 55°', 'i = 55°, i\' = 55°, angle between rays = 55°'),
            hint: B('Góc giữa tia tới và tia phản xạ bằng tổng của góc tới i và góc phản xạ i\'.',
              'The angle between the two rays equals the sum of the incident angle i and reflected angle i\'.') }
        ],
        correct: 0,
        proof: B('i = 90° − 35° = 55°, i\' = i = 55°, và góc giữa hai tia là 55° + 55° = 110°.',
          'i = 90° - 35° = 55°, i\' = i = 55°, and the angle between the rays is 55° + 55° = 110°.')
      }
    ],
    done: B('Con đã sửa đúng cho Linh: góc tới và góc phản xạ luôn đo từ tia sáng đến pháp tuyến, nên nhớ lấy 90° trừ góc với mặt gương.',
      'You corrected Linh: incident and reflected angles are always measured from the normal, so subtract the mirror angle from 90°.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
