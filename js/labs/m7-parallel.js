/* Phòng thử · Toán 7 · m7-parallel · kỹ năng par-test (Lô PT-3).
 * Line a horizontal at y=112. Transversal c crosses a at A=(220,112) with 60 deg angle (down-left to B=(172,195.14)).
 * Line b passes through B with angle phi = (theta - 60) deg from horizontal right, so alternate interior angle at B is strictly theta.
 * Controls: theta in {50, 55, 60, 65, 70} deg (range), pair in {alt, corr} (choice) -> 10 combos.
 * Parallel iff theta === 60; when theta !== 60, shows convergence side arrow (Right if theta < 60, Left if theta > 60).
 * Question ids xp-pl-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 7 Kết nối tri thức (Hai đường thẳng song song và dấu hiệu nhận biết) và bài m7-parallel; lời và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', LINE_A = '#1e293b', LINE_B = '#0369a1', LINE_C = '#475569';
  var ANG_A = '#d97706', ANG_B = '#0f766e', PAR_C = '#0f766e', CUT_C = '#b91c1c';
  var AX = 220, AY = 112, DIST = 96;
  var RAD60 = 60 * Math.PI / 180;
  var BX = AX - DIST * Math.cos(RAD60); // 172
  var BY = AY + DIST * Math.sin(RAD60); // 195.138

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }

  function arcPath(cx, cy, r, degStart, degEnd) {
    var a1 = degStart * Math.PI / 180, a2 = degEnd * Math.PI / 180;
    var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    var x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    var sweep = degEnd > degStart ? 1 : 0;
    return 'M ' + fmt(cx) + ' ' + fmt(cy) + ' L ' + fmt(x1) + ' ' + fmt(y1) + ' A ' + r + ' ' + r + ' 0 0 ' + sweep + ' ' + fmt(x2) + ' ' + fmt(y2) + ' Z';
  }

  function drawLines(theta, pair, showHeader) {
    var isPar = (theta === 60);
    var phiDeg = theta - 60; // angle of line b from +x axis (downward positive in SVG)
    var phiRad = phiDeg * Math.PI / 180;
    var dxB = Math.cos(phiRad), dyB = Math.sin(phiRad);

    // Endpoints of line a (y = AY)
    var ax1 = 26, ay1 = AY, ax2 = 374, ay2 = AY;
    // Endpoints of line b through B
    var bx1 = BX - 146 * dxB, by1 = BY - 146 * dyB;
    var bx2 = BX + 196 * dxB, by2 = BY + 196 * dyB;
    // Endpoints of transversal c through A and B (direction (-0.5, +0.866))
    var cx1 = AX + 36 * 0.5, cy1 = AY - 36 * Math.sin(RAD60);
    var cx2 = BX - 38 * 0.5, cy2 = BY + 38 * Math.sin(RAD60);

    var s = '';
    if (showHeader) {
      var hVi = isPar ? 'a // b (hai góc bằng nhau: 60° = 60°)' : 'a cắt b (60° ≠ ' + theta + '° · gặp nhau bên ' + (theta < 60 ? 'phải)' : 'trái)');
      var hEn = isPar ? 'a // b (equal angles: 60° = 60°)' : 'a meets b (60° ≠ ' + theta + '° · meet on ' + (theta < 60 ? 'right)' : 'left)');
      s += T(200, 22, hVi, hEn, { size: 18, weight: 700, fill: isPar ? PAR_C : CUT_C, anchor: 'middle' });
    } else {
      s += T(200, 22, 'Cát tuyến c cắt a và b: cặp góc 60° và 60°', 'Transversal c cuts a and b: 60° and 60°', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    }

    // Angle wedges (drawn before lines so lines stay crisp)
    // At A: interior left-down angle between ray A->B (120 deg) and ray A->left (180 deg) = 60 deg
    s += '<path d="' + arcPath(AX, AY, 26, 120, 180) + '" fill="' + ANG_A + '" opacity="0.32"/>';

    if (pair === 'alt') {
      // Alternate interior at B: between ray B->A (-60 deg) and ray B->right (phiDeg) = theta
      s += '<path d="' + arcPath(BX, BY, 26, -60, phiDeg) + '" fill="' + ANG_B + '" opacity="0.32"/>';
    } else {
      // Corresponding at B: between ray B->down-left (120 deg) and ray B->left (180 + phiDeg) = theta
      s += '<path d="' + arcPath(BX, BY, 26, 120, 180 + phiDeg) + '" fill="' + ANG_B + '" opacity="0.32"/>';
    }

    // Lines a, b, c with data attributes for exact coordinate verification
    s += '<line data-line="a" x1="' + fmt(ax1) + '" y1="' + fmt(ay1) + '" x2="' + fmt(ax2) + '" y2="' + fmt(ay2) + '" stroke="' + LINE_A + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<line data-line="b" data-theta="' + theta + '" x1="' + fmt(bx1) + '" y1="' + fmt(by1) + '" x2="' + fmt(bx2) + '" y2="' + fmt(by2) + '" stroke="' + LINE_B + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<line data-line="c" x1="' + fmt(cx1) + '" y1="' + fmt(cy1) + '" x2="' + fmt(cx2) + '" y2="' + fmt(cy2) + '" stroke="' + LINE_C + '" stroke-width="2.5" stroke-linecap="round"/>';

    // Points A and B
    s += '<circle cx="' + AX + '" cy="' + AY + '" r="4" fill="' + INK + '"/>';
    s += '<circle cx="' + fmt(BX) + '" cy="' + fmt(BY) + '" r="4" fill="' + INK + '"/>';

    // Line names a, b, c (placed safely away from angle labels)
    s += T(362, AY - 10, 'a', 'a', { size: 18, weight: 700, fill: LINE_A, anchor: 'middle' });
    s += T(358, by2 + 22, 'b', 'b', { size: 18, weight: 700, fill: LINE_B, anchor: 'middle' });
    s += T(cx1 + 14, cy1 + 4, 'c', 'c', { size: 18, weight: 700, fill: LINE_C, anchor: 'start' });

    // Angle labels: 60 deg at A (left-down), theta at B
    s += T(AX - 48, AY + 24, '60°', '60°', { size: 18, weight: 700, fill: ANG_A, anchor: 'middle' });
    if (pair === 'alt') {
      s += T(BX + 46, BY - 16, theta + '°', theta + '°', { size: 18, weight: 700, fill: ANG_B, anchor: 'middle' });
    } else {
      s += T(BX - 52, BY + 34, theta + '°', theta + '°', { size: 18, weight: 700, fill: ANG_B, anchor: 'middle' });
    }

    // Bottom pair indicator
    var pVi = pair === 'alt' ? 'Đang tô: cặp góc so le trong' : 'Đang tô: cặp góc đồng vị';
    var pEn = pair === 'alt' ? 'Highlighted: alternate interior angles' : 'Highlighted: corresponding angles';
    s += T(200, 256, pVi, pEn, { size: 18, weight: 700, fill: INK, anchor: 'middle' });

    return svg(400, 288, s);
  }

  KL.labs.define({
    lesson: 'm7-parallel',
    skill: 'par-test',
    minutes: [1, 3, 2],
    use: B('Xoay đường thẳng b quanh giao điểm B và đổi cặp góc so le trong / đồng vị để thấy khi nào a // b.',
      'Tilt line b around intersection B and switch between alternate interior and corresponding angles to see when a // b.'),
    hero: {
      tag: B('Dấu hiệu hai đường thẳng song song', 'Testing parallel lines'),
      question: B('Chỉ cần đo một cặp góc với cát tuyến, làm sao biết hai thanh ray có song song không?',
        'By measuring just one pair of angles with a transversal, how can you tell if two rails are parallel?'),
      lead: B('Con thử đổi góc tại B và chuyển giữa cặp góc so le trong với cặp góc đồng vị để kiểm tra nhé!',
        'Try changing the angle at B and switching between alternate interior and corresponding angles!')
    },
    base: {
      text: B('Đường thẳng c cắt đường thẳng a tại A tạo góc 60° và cắt đường thẳng b tại B tạo góc so le trong cũng bằng 60°.',
        'Transversal c cuts line a at A at 60° and cuts line b at B with an alternate interior angle of 60°.'),
      draw: function () { return drawLines(60, 'alt', false); },
      alt: B('Cát tuyến c cắt đường thẳng a và b tạo cặp góc so le trong bằng nhau cùng 60°.',
        'Transversal c cutting lines a and b with equal alternate interior angles of 60°.')
    },
    predict: {
      question: B('Đường thẳng c cắt hai đường thẳng a và b, tạo cặp góc so le trong cùng bằng 60°. Kết luận nào đúng?',
        'Line c cuts lines a and b, forming equal alternate interior angles of 60°. What can you conclude?'),
      options: [
        B('a song song với b', 'a is parallel to b'),
        B('Chưa biết, phải đo thêm góc khác nữa', 'Cannot tell yet; more angles must be measured'),
        B('a và b chắc chắn cắt nhau', 'a and b definitely intersect')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi góc tại B và chọn cặp góc cần so sánh', 'Change the angle at B and choose the angle pair'),
      keep: B('Giữ nguyên đường thẳng a nằm ngang và cát tuyến c cắt a tạo góc 60° tại A.',
        'Keep horizontal line a and transversal c at 60° at A fixed.'),
      controls: [
        {
          id: 'theta', kind: 'range',
          label: B('Góc tại B', 'Angle at B'),
          values: [50, 55, 60, 65, 70], start: 60,
          text: function (t) { return B(t + '°', t + '°'); },
          spec: {
            change: B('góc tạo bởi đường thẳng b và cát tuyến c tại B', 'angle between line b and transversal c at B'),
            unit: B('độ (°)', 'degrees (°)'),
            range: B('50° đến 70°', '50° to 70°'),
            keep: B('đường thẳng a và góc 60° tại A', 'line a and the 60° angle at A'),
            rule: B('a // b khi và chỉ khi góc tại B bằng đúng 60°; khác 60° thì a và b sẽ cắt nhau', 'a // b if and only if the angle at B equals 60°; otherwise a and b intersect')
          }
        },
        {
          id: 'pair', kind: 'choice',
          label: B('Cặp góc đang xét', 'Angle pair shown'),
          values: ['alt', 'corr'], start: 'alt',
          text: function (p) { return p === 'alt' ? B('So le trong', 'Alternate interior') : B('Đồng vị', 'Corresponding'); },
          spec: {
            change: B('vị trí cặp góc được tô màu (so le trong hoặc đồng vị)', 'which angle pair is highlighted (alternate interior or corresponding)'),
            unit: B('loại cặp góc', 'angle pair type'),
            range: B('so le trong hoặc đồng vị', 'alternate interior or corresponding'),
            keep: B('đường thẳng a, b, c và số đo góc tại B', 'lines a, b, c and angle at B'),
            rule: B('cả hai cặp so le trong và đồng vị đều có số đo bằng nhau tại B (do đối đỉnh) nên đều kiểm song song như nhau', 'both pairs share the same measure at B (vertical angles) and give the same parallel test')
          }
        }
      ],
      draw: function (v) { return drawLines(v.theta, v.pair, true); },
      alt: function (v) {
        return B('Cát tuyến c cắt a (60°) và b (' + v.theta + '°): ' + (v.theta === 60 ? 'a song song với b.' : 'a cắt b.'),
          'Transversal c cuts a (60°) and b (' + v.theta + '°): ' + (v.theta === 60 ? 'a is parallel to b.' : 'a intersects b.'));
      },
      readout: function (v) {
        var pairVi = v.pair === 'alt' ? 'so le trong' : 'đồng vị';
        var pairEn = v.pair === 'alt' ? 'alternate interior' : 'corresponding';
        if (v.theta === 60) {
          return [
            B('Cặp góc ' + pairVi + ' bằng nhau (60° = 60°) → a // b.', 'The ' + pairEn + ' angles are equal (60° = 60°) → a // b.'),
            B('Hai đường thẳng a và b song song, không bao giờ cắt nhau.', 'Lines a and b are parallel and never meet.')
          ];
        }
        var sideVi = v.theta < 60 ? 'bên phải' : 'bên trái';
        var sideEn = v.theta < 60 ? 'on the right' : 'on the left';
        return [
          B('Cặp góc ' + pairVi + ' không bằng nhau (60° ≠ ' + v.theta + '°) → a cắt b.', 'The ' + pairEn + ' angles differ (60° ≠ ' + v.theta + '°) → a meets b.'),
          B('Kéo dài ra, a và b sẽ tiến lại gần và cắt nhau ở ' + sideVi + '.', 'Extended further, a and b converge and meet ' + sideEn + '.')
        ];
      }
    },
    explain: {
      title: B('Cặp góc so le trong hoặc đồng vị bằng nhau khi và chỉ khi hai đường thẳng song song', 'Equal alternate interior or corresponding angles if and only if the lines are parallel'),
      lines: [
        B('Dấu hiệu nhận biết: nếu một cát tuyến cắt hai đường thẳng tạo ra một cặp góc so le trong (hoặc một cặp góc đồng vị) bằng nhau thì hai đường thẳng đó song song.',
          'Test for parallel lines: if a transversal creates equal alternate interior (or corresponding) angles, the two lines are parallel.'),
        B('Chiều ngược lại (tính chất): nếu hai đường thẳng đã song song thì mọi cặp góc so le trong bằng nhau và mọi cặp góc đồng vị bằng nhau.',
          'Converse property: if two lines are parallel, then all alternate interior and corresponding angle pairs are equal.'),
        B('Chỉ cần góc tại B lệch khỏi 60° dù chỉ 5° (như 55° hay 65°), hai đường thẳng sẽ nghiêng về nhau và chắc chắn cắt nhau.',
          'If the angle at B differs from 60° by even 5° (such as 55° or 65°), the lines tilt together and must intersect.')
      ],
      limit: B('Chỉ xét các góc tạo bởi một cát tuyến cắt hai đường thẳng trong cùng một mặt phẳng; riêng cặp góc trong cùng phía thì phải bù nhau (tổng 180°) khi song song, chứ không phải bằng nhau.',
        'Applies to angles formed by one transversal cutting two coplanar lines; co-interior angles must sum to 180° (supplementary) when parallel, not be equal.')
    },
    transfer: [
      {
        id: 'xp-pl-verify',
        question: B('Cát tuyến c cắt hai đường thẳng a và b tạo ra cặp góc so le trong đều bằng 72°. Kết luận nào đúng về a, b và cặp góc đồng vị tương ứng?',
          'Transversal c cuts lines a and b forming equal alternate interior angles of 72°. What follows for a, b and the corresponding angle?'),
        options: [
          { text: B('a // b và góc đồng vị tương ứng cũng bằng 72°', 'a // b and the corresponding angle is also 72°') },
          { text: B('a // b nhưng góc đồng vị tương ứng bằng 108°', 'a // b but the corresponding angle is 108°'),
            hint: B('Góc đồng vị và góc so le trong ở cùng một giao điểm là hai góc đối đỉnh; hai góc đối đỉnh có bằng nhau không?',
              'The corresponding and alternate interior angles at the same vertex are vertical angles; are vertical angles equal?') },
          { text: B('Chưa đủ điều kiện kết luận a // b vì góc phải bằng 60°', 'Not enough to conclude a // b because the angle must be 60°'),
            hint: B('Hai đường thẳng song song cần cặp góc so le trong bằng nhau, hay bắt buộc phải đúng số 60°?',
              'Do parallel lines require equal alternate interior angles, or specifically 60°?') },
          { text: B('a cắt b vì 72° lớn hơn 60°', 'a meets b because 72° is larger than 60°'),
            hint: B('Ta so sánh hai góc so le trong với nhau (72° với 72°), không phải so với 60° của hình mẫu!',
              'Compare the two alternate interior angles with each other (72° vs. 72°), not with 60°!') }
        ],
        correct: 0,
        proof: B('Bước 1: Hai góc so le trong bằng nhau (72° = 72°) nên a // b. Bước 2: Khi a // b, cặp góc đồng vị tương ứng cũng bằng nhau và bằng 72°.',
          'Step 1: Equal alternate interior angles (72° = 72°) imply a // b. Step 2: Therefore the corresponding angle also equals 72°.')
      },
      {
        id: 'xp-pl-cointerior-error',
        question: B('Huy đo được hai góc trong cùng phía tạo bởi cát tuyến c với hai đường a, b đều bằng 110°, rồi kết luận "vì hai góc bằng nhau nên a // b". Huy sai ở đâu?',
          'Huy measures two co-interior angles as 110° and 110°, then concludes "a // b because they are equal." Where is Huy wrong?'),
        options: [
          { text: B('Hai góc trong cùng phía phải có tổng 180°, còn 110° + 110° = 220° ≠ 180°', 'Co-interior angles must sum to 180°, but 110° + 110° = 220° ≠ 180°') },
          { text: B('Huy nói đúng vì bất kì cặp góc nào bằng nhau cũng suy ra a // b', 'Huy is right because any pair of equal angles implies a // b'),
            hint: B('Với góc trong cùng phía, nếu một góc là 110° thì góc kề bù (so le trong với góc kia) là 180° − 110° = 70°, có bằng 110° không?',
              'If one co-interior angle is 110°, its supplement (alternate interior to the other) is 180° - 110° = 70°; does 70° equal 110°?') },
          { text: B('Hai góc trong cùng phía phải có tổng 90° mới suy ra song song', 'Co-interior angles must sum to 90° for parallel lines'),
            hint: B('Hai góc kề bù có tổng bằng bao nhiêu độ: 90° hay 180°?',
              'What is the sum of supplementary angles: 90° or 180°?') },
          { text: B('Hai góc trong cùng phía không bao giờ bằng nhau kể cả khi a // b', 'Co-interior angles can never be equal even when a // b'),
            hint: B('Thử trường hợp cát tuyến vuông góc với cả a và b: hai góc trong cùng phía đều bằng 90° và 90° + 90° = 180° đấy!',
              'What if the transversal is perpendicular to both a and b? Both co-interior angles are 90° and 90° + 90° = 180°!') }
        ],
        correct: 0,
        proof: B('Bước 1: Khi a // b, hai góc trong cùng phía bù nhau (tổng bằng 180°). Bước 2: Ở đây 110° + 110° = 220° ≠ 180° nên a và b không song song.',
          'Step 1: For a // b, co-interior angles must be supplementary (sum to 180°). Step 2: Here 110° + 110° = 220° ≠ 180°, so a and b are not parallel.')
      },
      {
        id: 'xp-pl-calc-obtuse',
        question: B('Cho hai đường thẳng song song a // b bị cát tuyến c cắt. Biết một góc tù tạo bởi c và a bằng 125°. Tính số đo góc nhọn so le trong còn lại (góc kề bù với góc 125° tại A, so le trong với góc tại B)?',
          'Parallel lines a // b are cut by transversal c. An obtuse angle between c and a is 125°. What is the measure of the acute alternate interior angle?'),
        options: [
          { text: B('55°', '55°') },
          { text: B('125° (lấy luôn góc tù 125° mà quên tìm góc nhọn kề bù)', '125° (taking the obtuse angle directly instead of its acute supplement)'),
            hint: B('Đề hỏi góc nhọn (< 90°) kề bù với góc tù 125°. Tính 180° − 125° bằng bao nhiêu độ?',
              'The question asks for the acute (< 90°) angle supplementary to 125°. What is 180° - 125°?') },
          { text: B('65° (tính nhầm 180° − 125° thành 65°)', '65° (miscalculating 180° - 125° as 65°)'),
            hint: B('Thử cộng ngược lại: 125° + 65° bằng 190°, lớn hơn 180° rồi!',
              'Check by adding back: 125° + 65° = 190°, which exceeds 180°!') },
          { text: B('35° (lấy nhầm 125° − 90°)', '35° (subtracting 90° from 125° instead)'),
            hint: B('Hai góc kề bù có tổng bằng 180°, nên ta lấy 180° trừ 125°.',
              'Supplementary angles add up to 180°, so subtract 125° from 180°.') }
        ],
        correct: 0,
        proof: B('Bước 1: Góc nhọn kề bù với góc 125° tại A bằng 180° − 125° = 55°. Bước 2: Vì a // b nên góc nhọn so le trong với nó tại B cũng bằng 55°.',
          'Step 1: The acute angle supplementary to 125° at A is 180° - 125° = 55°. Step 2: Since a // b, its alternate interior angle at B is also 55°.')
      }
    ],
    done: B('Với một cát tuyến cắt hai đường thẳng đồng phẳng: a // b khi và chỉ khi có một cặp góc so le trong hoặc đồng vị bằng nhau (hoặc cặp góc trong cùng phía bù nhau 180°).',
      'For a transversal cutting two coplanar lines: a // b if and only if alternate interior or corresponding angles are equal (or co-interior angles sum to 180°).')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
