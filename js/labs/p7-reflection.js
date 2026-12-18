/* Phòng thử · KHTN 7 (Bài 16) · p7-reflection · kỹ năng p7-reflect-law (Lô PT-1).
 * Flat horizontal mirror, dashed vertical normal, symmetric incident and reflected rays at angle i = i'.
 * Control i in 10..80 deg (step 10), show in ['normal', 'mirror'] (marks i vs 90 - i).
 * Question ids xp-rf-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK KHTN 7 Kết nối tri thức, Bài 16 Sự phản xạ ánh sáng (trang 78); lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var INC_C = '#d97706', REF_C = '#0f766e', NORM_C = '#64748b', MIR_C = '#1e293b', ARC_N = '#0284c7', ARC_M = '#dc2626';
  var IX = 200, IY = 204, RAY_L = 136;

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }

  function arrowHead(x1, y1, x2, y2, color) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    var ang = Math.atan2(y2 - y1, x2 - x1);
    var sz = 9;
    var p1x = mx - sz * Math.cos(ang - 0.45), p1y = my - sz * Math.sin(ang - 0.45);
    var p2x = mx - sz * Math.cos(ang + 0.45), p2y = my - sz * Math.sin(ang + 0.45);
    return '<polygon points="' + fmt(mx) + ',' + fmt(my) + ' ' + fmt(p1x) + ',' + fmt(p1y) + ' ' + fmt(p2x) + ',' + fmt(p2y) + '" fill="' + color + '"/>';
  }

  function drawOptics(iDeg, show) {
    var rad = iDeg * Math.PI / 180;
    var sx = IX - RAY_L * Math.sin(rad), sy = IY - RAY_L * Math.cos(rad);
    var rx = IX + RAY_L * Math.sin(rad), ry = IY - RAY_L * Math.cos(rad);
    var surfDeg = 90 - iDeg;

    var s = '';
    // Mirror + hatching
    s += '<line x1="36" y1="' + IY + '" x2="364" y2="' + IY + '" stroke="' + MIR_C + '" stroke-width="4"/>';
    for (var hx = 44; hx <= 360; hx += 16) {
      s += '<line x1="' + hx + '" y1="' + IY + '" x2="' + (hx - 10) + '" y2="' + (IY + 12) + '" stroke="#94a3b8" stroke-width="1.5"/>';
    }
    // Normal
    s += '<line data-normal="true" x1="' + IX + '" y1="46" x2="' + IX + '" y2="' + IY + '" stroke="' + NORM_C + '" stroke-width="2" stroke-dasharray="6,5"/>';
    s += T(IX, 30, 'Pháp tuyến N', 'Normal N', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });

    // Angle arcs
    var rArc = 46;
    var dispDeg = show === 'normal' ? iDeg : surfDeg;
    s += '<g data-show="' + show + '" data-angle-label="' + dispDeg + '">';
    if (show === 'normal') {
      var aIx = IX - rArc * Math.sin(rad), aIy = IY - rArc * Math.cos(rad);
      var aRx = IX + rArc * Math.sin(rad), aRy = IY - rArc * Math.cos(rad);
      s += '<path d="M ' + fmt(aIx) + ' ' + fmt(aIy) + ' A ' + rArc + ' ' + rArc + ' 0 0 1 ' + IX + ' ' + (IY - rArc) + '" fill="none" stroke="' + ARC_N + '" stroke-width="2.5"/>';
      s += '<path d="M ' + IX + ' ' + (IY - rArc) + ' A ' + rArc + ' ' + rArc + ' 0 0 1 ' + fmt(aRx) + ' ' + fmt(aRy) + '" fill="none" stroke="' + ARC_N + '" stroke-width="2.5"/>';
      s += T(84, 68, 'i = ' + iDeg + '°', 'i = ' + iDeg + '°', { size: 19, weight: 700, fill: INC_C, anchor: 'middle' });
      s += T(316, 68, 'i\' = ' + iDeg + '°', 'i\' = ' + iDeg + '°', { size: 19, weight: 700, fill: REF_C, anchor: 'middle' });
    } else {
      var mIx = IX - rArc * Math.sin(rad), mIy = IY - rArc * Math.cos(rad);
      var mRx = IX + rArc * Math.sin(rad), mRy = IY - rArc * Math.cos(rad);
      s += '<path d="M ' + (IX - rArc) + ' ' + IY + ' A ' + rArc + ' ' + rArc + ' 0 0 1 ' + fmt(mIx) + ' ' + fmt(mIy) + '" fill="none" stroke="' + ARC_M + '" stroke-width="2.5"/>';
      s += '<path d="M ' + fmt(mRx) + ' ' + fmt(mRy) + ' A ' + rArc + ' ' + rArc + ' 0 0 1 ' + (IX + rArc) + ' ' + IY + '" fill="none" stroke="' + ARC_M + '" stroke-width="2.5"/>';
      s += T(74, 62, 'Với gương: ' + surfDeg + '°', 'To mirror: ' + surfDeg + '°', { size: 18, weight: 700, fill: ARC_M, anchor: 'middle' });
      s += T(326, 62, 'Với gương: ' + surfDeg + '°', 'To mirror: ' + surfDeg + '°', { size: 18, weight: 700, fill: ARC_M, anchor: 'middle' });
    }
    s += '</g>';

    // Rays
    s += '<line data-ray="incident" x1="' + fmt(sx) + '" y1="' + fmt(sy) + '" x2="' + IX + '" y2="' + IY + '" stroke="' + INC_C + '" stroke-width="3.5" stroke-linecap="round"/>';
    s += arrowHead(sx, sy, IX, IY, INC_C);
    s += '<line data-ray="reflected" x1="' + IX + '" y1="' + IY + '" x2="' + fmt(rx) + '" y2="' + fmt(ry) + '" stroke="' + REF_C + '" stroke-width="3.5" stroke-linecap="round"/>';
    s += arrowHead(IX, IY, rx, ry, REF_C);
    s += '<circle cx="' + IX + '" cy="' + IY + '" r="4.5" fill="' + INK + '"/>';

    var footVi = show === 'normal'
      ? ('Góc tới i = ' + iDeg + '°  ·  Góc phản xạ i\' = ' + iDeg + '°')
      : ('Góc với mặt gương = ' + surfDeg + '°  ·  Góc tới i = ' + iDeg + '°');
    var footEn = show === 'normal'
      ? ('Incident i = ' + iDeg + '°  ·  Reflected i\' = ' + iDeg + '°')
      : ('Mirror angle = ' + surfDeg + '°  ·  Incident i = ' + iDeg + '°');
    s += T(IX, 244, footVi, footEn, { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    return svg(400, 280, s);
  }

  KL.labs.define({
    lesson: 'p7-reflection',
    skill: 'p7-reflect-law',
    minutes: [1, 3, 2],
    use: B('Thử nghiêng tia sáng tới và đổi cách đánh dấu góc để thấy góc phản xạ luôn bằng góc tới đo với pháp tuyến.',
      'Tilt the incident ray and switch the angle marker to see that the reflected angle always equals the incident angle from the normal.'),
    hero: {
      tag: B('Tia sáng gặp gương', 'Light hits a mirror'),
      question: B('Chiếu đèn pin xiên vào gương. Nghiêng đèn nhiều hơn thì tia phản xạ đi đâu?',
        'Shine a flashlight at an angle on a mirror. Tilt it further: where does the reflected ray go?'),
      lead: B('Con thử tăng góc tới i rồi chuyển giữa góc với pháp tuyến và góc với mặt gương nhé!',
        'Try increasing the incident angle i and switching between the normal angle and the mirror angle!')
    },
    base: {
      text: B('Gương phẳng nằm ngang, pháp tuyến N dựng vuông góc với mặt gương tại điểm tới I. Tia sáng đang chiếu tới với góc tới i = 30°.',
        'A flat mirror lies horizontally with the normal N perpendicular at point I. The incident ray currently arrives at i = 30° from the normal.'),
      draw: function () { return drawOptics(30, 'normal'); },
      alt: B('Gương phẳng nằm ngang, pháp tuyến nét đứt thẳng đứng, tia tới và tia phản xạ đối xứng nhau với góc tới 30 độ.',
        'Horizontal flat mirror with dashed vertical normal and symmetric incident and reflected rays at 30 degrees.')
    },
    predict: {
      question: B('Nếu nghiêng tia tới để góc tới i tăng từ 30° lên 60°, góc phản xạ i\' sẽ thế nào?',
        'If you tilt the incident ray so angle i increases from 30° to 60°, what happens to reflected angle i\'?'),
      options: [
        B('Cũng tăng thành 60°', 'Also increases to 60°'),
        B('Giảm xuống còn 30°', 'Drops to 30°'),
        B('Giữ nguyên 30°', 'Stays at 30°')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi góc tới i và cách đánh dấu góc', 'Change incident angle i and angle reference'),
      keep: B('Giữ cố định gương phẳng nằm ngang và pháp tuyến vuông góc với gương tại điểm tới I.',
        'Keep the flat horizontal mirror and the perpendicular normal fixed at point I.'),
      controls: [
        {
          id: 'i', kind: 'range',
          label: B('Góc tới i so với pháp tuyến', 'Incident angle i from normal'),
          values: [10, 20, 30, 40, 50, 60, 70, 80], start: 30,
          text: function (i) { return B(i + '°', i + '°'); },
          spec: {
            change: B('góc tới i giữa tia tới và pháp tuyến', 'incident angle i between incident ray and normal'),
            unit: B('độ (°)', 'degrees (°)'),
            range: B('10° đến 80°, bước 10°', '10° to 80° in steps of 10°'),
            keep: B('gương phẳng nằm ngang và điểm tới I', 'horizontal flat mirror and incidence point I'),
            rule: B('góc phản xạ i\' luôn bằng góc tới i và góc giữa hai tia bằng 2i', 'reflected angle i\' always equals i and the angle between rays is 2i')
          }
        },
        {
          id: 'show', kind: 'choice',
          label: B('Đánh dấu góc so với', 'Mark angle relative to'),
          values: ['normal', 'mirror'], start: 'normal',
          text: function (m) {
            return m === 'normal' ? B('Pháp tuyến (i)', 'Normal (i)') : B('Mặt gương (90° − i)', 'Mirror (90° - i)');
          },
          spec: {
            change: B('cung góc được tô sáng trên hình', 'which angle arc is highlighted on the diagram'),
            unit: B('độ (°)', 'degrees (°)'),
            range: B('so với pháp tuyến hoặc so với mặt gương', 'from the normal or from the mirror surface'),
            keep: B('vị trí thực của tia tới và tia phản xạ', 'actual positions of incident and reflected rays'),
            rule: B('góc với mặt gương cộng góc tới i luôn bằng 90°', 'mirror angle plus incident angle i always equals 90°')
          }
        }
      ],
      draw: function (v) { return drawOptics(v.i, v.show); },
      alt: function (v) {
        return B('Tia tới và tia phản xạ đối xứng qua pháp tuyến với i = i\' = ' + v.i + '° (góc với mặt gương ' + (90 - v.i) + '°).',
          'Incident and reflected rays symmetric across the normal with i = i\' = ' + v.i + '° (mirror angle ' + (90 - v.i) + '°).');
      },
      readout: function (v) {
        var surf = 90 - v.i;
        return [
          B('Góc tới i = ' + v.i + '°, góc phản xạ i\' = ' + v.i + '° (góc giữa hai tia = ' + (2 * v.i) + '°).',
            'Incident i = ' + v.i + '°, reflected i\' = ' + v.i + '° (angle between rays = ' + (2 * v.i) + '°).'),
          B('Góc giữa tia tới và mặt gương là 90° − ' + v.i + '° = ' + surf + '°.',
            'Angle between incident ray and mirror surface is 90° - ' + v.i + '° = ' + surf + '°.')
        ];
      }
    },
    explain: {
      title: B('Góc phản xạ bằng góc tới — cả hai đều đo với pháp tuyến', 'Reflected angle equals incident angle — both measured from the normal'),
      lines: [
        B('Định luật phản xạ ánh sáng: tia phản xạ nằm trong mặt phẳng tới và góc phản xạ luôn bằng góc tới (i\' = i).',
          'Law of reflection: the reflected ray lies in the plane of incidence and i\' = i.'),
        B('Pháp tuyến vuông góc với mặt gương, nên góc tới i là góc giữa tia tới và pháp tuyến, không phải góc giữa tia tới và mặt gương.',
          'The normal is perpendicular to the mirror, so angle i is measured from the normal, not from the mirror surface.'),
        B('Khi đề cho góc với mặt gương, phải lấy 90° trừ đi góc đó trước để tìm i.',
          'When a problem gives the angle to the mirror surface, subtract it from 90° first to find i.')
      ],
      limit: B('Định luật này áp dụng cho gương phẳng và bề mặt nhẵn bóng; với bề mặt nhám, ánh sáng phản xạ khuếch tán theo nhiều hướng.',
        'This applies to smooth flat mirrors; rough surfaces scatter light diffusely in many directions.')
    },
    transfer: [
      {
        id: 'xp-rf-surface',
        question: B('Một tia sáng chiếu tới gương phẳng hợp với mặt gương một góc 50°. Góc phản xạ i\' bằng bao nhiêu?',
          'A light ray strikes a flat mirror at 50° to the mirror surface. What is the angle of reflection i\'?'),
        options: [
          { text: B('40°', '40°') },
          { text: B('50° (lấy luôn góc tạo với mặt gương)', '50° (using the angle to the mirror directly)'),
            hint: B('Góc tới i đo từ tia tới đến pháp tuyến (vuông góc với gương), không đo từ mặt gương. Hãy lấy 90° trừ 50°.',
              'Angle i is measured from the normal (90° to the mirror), not from the mirror itself. Subtract 50° from 90°.') },
          { text: B('130°', '130°'),
            hint: B('Pháp tuyến hợp với mặt gương góc 90°, không phải 180°. Con thử lấy 90° trừ 50° xem được bao nhiêu.',
              'The normal is at 90° to the mirror, not 180°. Try 90° minus 50°.') },
          { text: B('80°', '80°'),
            hint: B('80° là tổng cả hai góc i và i\' (góc giữa tia tới và tia phản xạ), còn đề hỏi riêng góc phản xạ i\'.',
              '80° is the sum i + i\' between both rays, while the question asks for i\' alone.') }
        ],
        correct: 0,
        proof: B('Góc tới i = 90° − 50° = 40°. Theo định luật phản xạ ánh sáng, i\' = i = 40°.',
          'Incident angle i = 90° - 50° = 40°. By the law of reflection, i\' = i = 40°.')
      },
      {
        id: 'xp-rf-total',
        question: B('Góc hợp bởi tia tới và tia phản xạ bằng 80°. Góc tới i bằng bao nhiêu?',
          'The angle between the incident ray and the reflected ray is 80°. What is the incident angle i?'),
        options: [
          { text: B('40°', '40°') },
          { text: B('80° (bằng đúng góc giữa hai tia)', '80° (equal to the angle between both rays)'),
            hint: B('Pháp tuyến nằm chính giữa chia đôi góc giữa tia tới và tia phản xạ thành hai góc bằng nhau là i và i\'.',
              'The normal bisects the angle between the incident and reflected rays into two equal angles, i and i\'.') },
          { text: B('10°', '10°'),
            hint: B('80° là tổng i + i\', không phải góc tạo với mặt gương nên không lấy 90° trừ 80°.',
              '80° is the sum i + i\', not the angle to the mirror, so do not subtract 80° from 90°.') },
          { text: B('50°', '50°'),
            hint: B('Chia đôi 80° ra để tìm góc tới i, rồi kiểm tra i + i\' có bằng 80° không.',
              'Halve 80° to find i, then check whether i + i\' equals 80°.') }
        ],
        correct: 0,
        proof: B('Vì i = i\' và i + i\' = 80° nên i = 80° : 2 = 40°.',
          'Since i = i\' and i + i\' = 80°, we get i = 80° / 2 = 40°.')
      },
      {
        id: 'xp-rf-retro',
        question: B('Muốn tia phản xạ bật ngược lại đúng theo đường của tia tới thì cần chiếu tia tới như thế nào?',
          'How must you aim a light ray so the reflected ray bounces straight back along the incident path?'),
        options: [
          { text: B('Vuông góc với mặt gương (i = 0°)', 'Perpendicular to the mirror (i = 0°)') },
          { text: B('Hợp với mặt gương góc 45° để hai góc bằng nhau', 'At 45° to the mirror so both angles match'),
            hint: B('Khi chiếu góc 45°, tia phản xạ cũng lệch 45° sang phía bên kia pháp tuyến nên tạo với tia tới góc 90°, không quay ngược lại.',
              'At 45°, the reflected ray leaves 45° on the other side of the normal (90° apart), rather than returning along the same path.') },
          { text: B('Song song với mặt gương (i = 90°)', 'Parallel to the mirror (i = 90°)'),
            hint: B('Tia song song với mặt gương sẽ lướt dọc theo gương chứ không dội ngược lại.',
              'A ray parallel to the mirror skims along the surface instead of bouncing back.') },
          { text: B('Nghiêng 60° so với pháp tuyến', 'At 60° to the normal'),
            hint: B('Khi i = 60° thì i\' = 60° ở phía bên kia pháp tuyến, hai tia tách nhau tới 120°.',
              'At i = 60°, i\' = 60° on the opposite side of the normal, so the rays are 120° apart.') }
        ],
        correct: 0,
        proof: B('Chiếu vuông góc với mặt gương thì tia tới trùng pháp tuyến (i = 0°), suy ra i\' = 0° nên tia phản xạ đi ngược lại đúng đường cũ.',
          'Aiming perpendicular to the mirror makes i = 0° along the normal, so i\' = 0° and the ray retraces its path.')
      }
    ],
    done: B('Tia phản xạ luôn đối xứng với tia tới qua pháp tuyến (i\' = i); nhớ đổi góc với mặt gương bằng cách lấy 90° trừ đi.',
      'The reflected ray is always symmetric to the incident ray across the normal (i\' = i); convert mirror angles using 90° minus the given angle.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
