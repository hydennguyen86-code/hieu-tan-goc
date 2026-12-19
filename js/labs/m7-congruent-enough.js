/* Phòng thử · Toán 7 · m7-congruent-enough · bài m7-congruent-triangles · kỹ năng cong-case (Lô VD-7).
 * Sufficient vs insufficient sets of three equal parts for triangle congruence:
 *   Sufficient: SSS (c.c.c), SAS (c.g.c), ASA (g.c.g).
 *   Insufficient: AAA (g.g.g — different sizes) and SSA (two sides + non-included angle — two distinct triangles).
 * All triangles are computed from exact Math geometry at identical px/cm scale per pair.
 * SSA case: AB = 10 cm, AC = 6 cm, angle B = 30 deg -> BC = 5*sqrt(3) +- sqrt(11) ≈ 5.34 cm or 11.98 cm.
 * Grade 7 rules: font-size >= 18 in 400 px viewBox.
 * Hints never write out the calculation to the answer (luật 19).
 * Question ids xp-ce-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 7 KNTT Tập 1 Bài 12–14 (Tổng các góc trong một tam giác; Hai tam giác bằng nhau; Các trường hợp bằng nhau của tam giác), REPO-GOC commit 8f71218 (lessons/m7-congruent-triangles/lesson.js); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#b91c1c', PURPLE = '#7e22ce';

  var DEG = Math.PI / 180;
  function r2(x) { return Math.round(x * 100) / 100; }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  // Exact triangle coordinates in cm: returns [A, B, C] in standard mathematical (x right, y up)
  function buildPair(known) {
    if (known === 'sss') {
      // 3, 4, 5 cm right triangle: B=(0,0), C=(4,0), A=(0,3)
      var tri = [[0, 3], [0, 0], [4, 0]];
      return { scale: 34, x1: 36, x2: 228, y0: 224, t1: tri, t2: tri, enough: true };
    }
    if (known === 'sas') {
      // AB=4, BC=5, angle B=60 deg
      var A = [4 * Math.cos(60 * DEG), 4 * Math.sin(60 * DEG)];
      var triSas = [A, [0, 0], [5, 0]];
      return { scale: 28, x1: 34, x2: 224, y0: 224, t1: triSas, t2: triSas, enough: true };
    }
    if (known === 'asa') {
      // BC=5, angle B=40 deg, angle C=60 deg -> angle A=80 deg
      var ab = 5 * Math.sin(60 * DEG) / Math.sin(80 * DEG);
      var Aasa = [ab * Math.cos(40 * DEG), ab * Math.sin(40 * DEG)];
      var triAsa = [Aasa, [0, 0], [5, 0]];
      return { scale: 28, x1: 34, x2: 224, y0: 224, t1: triAsa, t2: triAsa, enough: true };
    }
    if (known === 'aaa') {
      // 30-60-90: hypotenuse 4 cm vs 8 cm (ratio 2)
      var b1 = 4 * Math.cos(30 * DEG), h1 = 4 * Math.sin(30 * DEG);
      var b2 = 8 * Math.cos(30 * DEG), h2 = 8 * Math.sin(30 * DEG);
      return {
        scale: 24, x1: 24, x2: 190, y0: 224,
        t1: [[b1, h1], [0, 0], [b1, 0]],
        t2: [[b2, h2], [0, 0], [b2, 0]],
        enough: false
      };
    }
    // ssa: AB=10 cm, AC=6 cm, angle B=30 deg -> BC = 5*sqrt(3) - sqrt(11) or 5*sqrt(3) + sqrt(11)
    var ax = 10 * Math.cos(30 * DEG), ay = 10 * Math.sin(30 * DEG);
    var delta = Math.sqrt(6 * 6 - ay * ay); // sqrt(11)
    var bc1 = ax - delta; // ~5.3436
    var bc2 = ax + delta; // ~11.9769
    return {
      scale: 15, x1: 22, x2: 192, y0: 224,
      t1: [[ax, ay], [0, 0], [bc1, 0]],
      t2: [[ax, ay], [0, 0], [bc2, 0]],
      enough: false,
      bc1: bc1,
      bc2: bc2
    };
  }

  function toPx(pt, x0, y0, scale) {
    return [r2(x0 + pt[0] * scale), r2(y0 - pt[1] * scale)];
  }
  function polyStr(pts) {
    return pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' ');
  }
  function tickMarks(p1, p2, count, color) {
    var dx = p2[0] - p1[0], dy = p2[1] - p1[1], d = Math.hypot(dx, dy);
    var nx = -dy / d, ny = dx / d, ux = dx / d, uy = dy / d;
    var s = '';
    for (var i = 0; i < count; i++) {
      var off = (i - (count - 1) / 2) * 6;
      var mx = (p1[0] + p2[0]) / 2 + off * ux;
      var my = (p1[1] + p2[1]) / 2 + off * uy;
      s += '<line x1="' + r2(mx - 5 * nx) + '" y1="' + r2(my - 5 * ny) + '" x2="' + r2(mx + 5 * nx) + '" y2="' + r2(my + 5 * ny) + '" stroke="' + color + '" stroke-width="2.5" stroke-linecap="round"/>';
    }
    return s;
  }
  function angleArc(v, u, w, rad, color) {
    var a1 = Math.atan2(u[1] - v[1], u[0] - v[0]);
    var a2 = Math.atan2(w[1] - v[1], w[0] - v[0]);
    var diff = a2 - a1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    var sweep = diff >= 0 ? 1 : 0;
    var sx = r2(v[0] + rad * Math.cos(a1)), sy = r2(v[1] + rad * Math.sin(a1));
    var ex = r2(v[0] + rad * Math.cos(a2)), ey = r2(v[1] + rad * Math.sin(a2));
    return '<path d="M ' + v[0] + ' ' + v[1] + ' L ' + sx + ' ' + sy + ' A ' + rad + ' ' + rad + ' 0 0 ' + sweep + ' ' + ex + ' ' + ey + ' Z" fill="' + color + '" fill-opacity="0.22" stroke="' + color + '" stroke-width="2"/>';
  }

  function drawBase() {
    var p = buildPair('aaa');
    var p1 = p.t1.map(function (pt) { return toPx(pt, 28, 214, 23); });
    var p2 = p.t2.map(function (pt) { return toPx(pt, 186, 214, 23); });
    var s = '<rect width="400" height="346" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'Hai ê ke cùng góc 30°, 60°, 90°', 'Two 30°–60°–90° set squares', { size: 19, weight: 800, fill: INK, anchor: 'middle' });

    s += '<rect x="14" y="68" width="372" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += '<polygon points="' + polyStr(p1) + '" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += angleArc(p1[1], p1[0], p1[2], 18, BLUE);
    s += angleArc(p1[0], p1[1], p1[2], 14, PURPLE);
    s += '<polygon points="' + polyStr(p2) + '" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += angleArc(p2[1], p2[0], p2[2], 24, BLUE);
    s += angleArc(p2[0], p2[1], p2[2], 18, PURPLE);
    s += '<text x="68" y="236" font-size="18" font-weight="800" fill="' + BLUE + '" text-anchor="middle">4 cm</text>';
    s += '<text x="268" y="236" font-size="18" font-weight="800" fill="' + ORANGE + '" text-anchor="middle">8 cm</text>';

    s += '<rect x="14" y="256" width="372" height="74" rx="10" fill="#fee2e2" stroke="#fca5a5" stroke-width="1.5"/>';
    s += T(200, 282, 'Hùng: Ba góc bằng nhau ⇒ bằng nhau', 'Hung: Equal angles ⇒ congruent', { size: 18, weight: 800, fill: RED, anchor: 'middle' });
    return svg(400, 346, s);
  }

  function drawModel(known) {
    var p = buildPair(known);
    var p1 = p.t1.map(function (pt) { return toPx(pt, p.x1, p.y0, p.scale); });
    var p2 = p.t2.map(function (pt) { return toPx(pt, p.x2, p.y0, p.scale); });

    var titles = {
      sss: B('c.c.c: 3 cm, 4 cm, 5 cm', 'SSS: 3 cm, 4 cm, 5 cm'),
      sas: B('c.g.c: 4 cm, 5 cm, góc xen 60°', 'SAS: 4 cm, 5 cm, included 60°'),
      asa: B('g.c.g: cạnh 5 cm, góc 40° và 60°', 'ASA: side 5 cm, angles 40° & 60°'),
      aaa: B('g.g.g: 30°, 60°, 90° (khác cỡ)', 'AAA: 30°, 60°, 90° (different size)'),
      ssa: B('2 cạnh 10, 6 cm · góc không xen 30°', 'Sides 10, 6 cm · non-included 30°')
    };

    var s = '<rect width="400" height="432" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, titles[known].vi, titles[known].en, { size: 18, weight: 800, fill: INK, anchor: 'middle' });

    // Drawing canvas
    s += '<rect x="12" y="68" width="376" height="218" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';

    // Triangle 1 & Triangle 2 (exact scale)
    s += '<polygon data-tri="1" data-scale="' + p.scale + '" points="' + polyStr(p1) + '" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<polygon data-tri="2" data-scale="' + p.scale + '" points="' + polyStr(p2) + '" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="2.5" stroke-linejoin="round"/>';

    // Evidence ticks & arcs on both triangles
    if (known === 'sss') {
      [p1, p2].forEach(function (q) {
        s += tickMarks(q[0], q[1], 1, BLUE);
        s += tickMarks(q[1], q[2], 2, GREEN);
        s += tickMarks(q[0], q[2], 3, PURPLE);
      });
    } else if (known === 'sas') {
      [p1, p2].forEach(function (q) {
        s += tickMarks(q[0], q[1], 1, BLUE);
        s += tickMarks(q[1], q[2], 2, GREEN);
        s += angleArc(q[1], q[0], q[2], 22, RED);
      });
    } else if (known === 'asa') {
      [p1, p2].forEach(function (q) {
        s += tickMarks(q[1], q[2], 1, GREEN);
        s += angleArc(q[1], q[0], q[2], 22, BLUE);
        s += angleArc(q[2], q[0], q[1], 20, PURPLE);
      });
    } else if (known === 'aaa') {
      [p1, p2].forEach(function (q, idx) {
        var r = idx === 0 ? 18 : 24;
        s += angleArc(q[1], q[0], q[2], r, BLUE);
        s += angleArc(q[0], q[1], q[2], r - 4, PURPLE);
        s += '<rect x="' + r2(q[2][0] - 10) + '" y="' + r2(q[2][1] - 10) + '" width="10" height="10" fill="none" stroke="' + GREEN + '" stroke-width="2"/>';
      });
    } else {
      [p1, p2].forEach(function (q) {
        s += tickMarks(q[0], q[1], 1, BLUE);
        s += tickMarks(q[0], q[2], 2, PURPLE);
        s += angleArc(q[1], q[0], q[2], 22, RED);
      });
    }

    // Bottom bilingual labels under each triangle
    var sub1Vi = known === 'aaa' ? 'Huyền 4 cm' : (known === 'ssa' ? 'BC ≈ 5,34 cm' : 'Hình 1');
    var sub1En = known === 'aaa' ? 'Hyp. 4 cm' : (known === 'ssa' ? 'BC ≈ 5.34 cm' : 'Shape 1');
    var sub2Vi = known === 'aaa' ? 'Huyền 8 cm' : (known === 'ssa' ? 'BC ≈ 11,98 cm' : 'Hình 2');
    var sub2En = known === 'aaa' ? 'Hyp. 8 cm' : (known === 'ssa' ? 'BC ≈ 11.98 cm' : 'Shape 2');
    var lx1 = Math.max(78, r2((p1[1][0] + p1[2][0]) / 2));
    var lx2 = Math.min(316, r2((p2[1][0] + p2[2][0]) / 2));
    s += T(lx1, 252, sub1Vi, sub1En, { size: 18, weight: 800, fill: BLUE, anchor: 'middle' });
    s += T(lx2, 252, sub2Vi, sub2En, { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' });

    // Verdict card below
    var vBg = p.enough ? '#dcfce7' : '#fee2e2';
    var vSt = p.enough ? '#86efac' : '#fca5a5';
    var vCol = p.enough ? GREEN : RED;
    s += '<rect x="12" y="298" width="376" height="118" rx="12" fill="' + vBg + '" stroke="' + vSt + '" stroke-width="1.5"/>';
    if (p.enough) {
      s += T(200, 326, 'Đủ: hai tam giác chồng khít', 'Enough: both triangles match', { size: 19, weight: 800, fill: vCol, anchor: 'middle' });
      s += T(200, 376, 'Cùng tỉ lệ 1 cm trên cả hai hình', 'Same 1 cm scale on both shapes', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    } else {
      s += T(200, 326, 'Chưa đủ: vẽ được 2 hình khác nhau', 'Not enough: 2 different triangles', { size: 19, weight: 800, fill: vCol, anchor: 'middle' });
      s += T(200, 376, 'Cùng tỉ lệ 1 cm trên cả hai hình', 'Same 1 cm scale on both shapes', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    }

    return svg(400, 432, s);
  }

  KL.labs.define({
    id: 'm7-congruent-enough',
    lesson: 'm7-congruent-triangles',
    skill: 'cong-case',
    minutes: [1, 3, 2],
    use: B('Chọn từng bộ ba yếu tố bằng nhau để phân biệt điều kiện đủ (c.c.c, c.g.c, g.c.g) với điều kiện chưa đủ (g.g.g và hai cạnh với góc không xen giữa).',
      'Test five sets of three equal parts to tell sufficient rules (SSS, SAS, ASA) from insufficient ones (AAA and SSA).'),
    hero: {
      tag: B('Điều kiện bằng nhau của tam giác', 'Triangle congruence conditions'),
      question: B('Biết ba yếu tố bằng nhau đã đủ để hai tam giác bằng nhau chưa?',
        'Are three equal parts enough for two triangles to be congruent?'),
      lead: B('Chọn từng bộ ba yếu tố rồi quan sát hai tam giác vẽ đúng số đo (số giả sử) cùng tỉ lệ.',
        'Pick each set of three equal parts and inspect two triangles drawn to exact scale (simulated values).')
    },
    base: {
      text: B('Hai chiếc ê ke có các góc đều là 30°, 60°, 90°, một chiếc nhỏ (cạnh huyền 4 cm) và một chiếc to (cạnh huyền 8 cm, số giả sử). Hùng nói: "Ba góc bằng nhau nên hai chiếc ê ke là hai tam giác bằng nhau."',
        'Two set squares both have angles 30°, 60°, 90°, one small (4 cm hypotenuse) and one large (8 cm hypotenuse, simulated). Hung says: "All three angles match, so the two set squares are congruent."'),
      draw: drawBase,
      alt: B('Hai chiếc ê ke góc 30°, 60°, 90° vẽ đúng tỉ lệ: chiếc nhỏ cạnh huyền 4 cm, chiếc to cạnh huyền 8 cm.',
        'Two 30°–60°–90° set squares drawn to scale: small with 4 cm hypotenuse and large with 8 cm hypotenuse.')
    },
    predict: {
      question: B('Theo bạn, câu nói của Hùng thế nào?', 'What do you think of Hung’s statement?'),
      options: [
        B('Sai, ba góc bằng nhau chưa đủ', 'Wrong, three equal angles are not enough'),
        B('Đúng', 'Right'),
        B('Chỉ đúng khi hai ê ke cùng màu', 'Only right when both set squares have the same colour')
      ],
      answer: 0
    },
    model: {
      title: B('Chọn bộ ba yếu tố bằng nhau từng cặp', 'Choose three matching equal parts'),
      keep: B('Cả hai tam giác luôn được vẽ trên cùng mặt phẳng với cùng tỉ lệ 1 cm theo đúng số đo giả sử.',
        'Both triangles are drawn on the same plane at the same 1 cm scale from simulated measurements.'),
      controls: [
        {
          id: 'known', kind: 'choice',
          label: B('Ba yếu tố đã biết', 'Three known equal parts'),
          values: ['sss', 'sas', 'asa', 'aaa', 'ssa'], start: 'aaa',
          text: function (v) {
            var map = {
              sss: B('c.c.c', 'SSS'),
              sas: B('c.g.c', 'SAS'),
              asa: B('g.c.g', 'ASA'),
              aaa: B('g.g.g', 'AAA'),
              ssa: B('2 cạnh, góc không xen', 'SSA (non-included)')
            };
            return map[v];
          },
          spec: {
            change: B('bộ ba yếu tố bằng nhau được cho trước giữa hai tam giác', 'which three matching parts are given for the two triangles'),
            unit: B('trường hợp (c.c.c, c.g.c, g.c.g, g.g.g, c.c.g không xen)', 'case (SSS, SAS, ASA, AAA, SSA)'),
            range: B('5 trường hợp: c.c.c, c.g.c, g.c.g, g.g.g và hai cạnh với góc không xen giữa', '5 cases: SSS, SAS, ASA, AAA, and two sides with a non-included angle'),
            keep: B('tỉ lệ vẽ 1 cm giống nhau giữa hai tam giác trên mặt phẳng', 'identical 1 cm drawing scale on both planar triangles'),
            rule: B('c.c.c, c.g.c và g.c.g là điều kiện đủ để hai tam giác bằng nhau; g.g.g và hai cạnh với góc không xen giữa chưa đủ vì vẽ được hai tam giác khác nhau',
              'SSS, SAS, and ASA are sufficient for congruence; AAA and SSA are not sufficient because two distinct triangles fit the data')
          }
        }
      ],
      draw: function (v) { return drawModel(v.known); },
      alt: function (v) {
        var map = {
          sss: B('Hai tam giác bằng nhau cạnh 3 cm, 4 cm, 5 cm theo trường hợp c.c.c.', 'Two congruent 3-4-5 cm triangles by SSS.'),
          sas: B('Hai tam giác bằng nhau cạnh 4 cm, 5 cm và góc xen giữa 60° theo trường hợp c.g.c.', 'Two congruent triangles with sides 4, 5 cm and included 60° angle by SAS.'),
          asa: B('Hai tam giác bằng nhau cạnh 5 cm và hai góc kề 40°, 60° theo trường hợp g.c.g.', 'Two congruent triangles with side 5 cm and adjacent 40°, 60° angles by ASA.'),
          aaa: B('Hai tam giác khác cỡ cùng góc 30°, 60°, 90°: cạnh huyền 4 cm và 8 cm.', 'Two different-sized 30°-60°-90° triangles with hypotenuses 4 cm and 8 cm.'),
          ssa: B('Hai tam giác khác nhau cùng có AB = 10 cm, AC = 6 cm, góc B = 30°: BC ≈ 5,34 cm và BC ≈ 11,98 cm.', 'Two different triangles with AB = 10 cm, AC = 6 cm, angle B = 30°: BC ≈ 5.34 cm and BC ≈ 11.98 cm.')
        };
        return map[v.known];
      },
      readout: function (v) {
        if (v.known === 'sss') {
          return [
            B('Đủ: đây là trường hợp c.c.c (ba cạnh 3 cm, 4 cm, 5 cm).', 'Sufficient: this is the SSS case (sides 3 cm, 4 cm, 5 cm).'),
            B('Mọi tam giác có ba cạnh 3 cm, 4 cm, 5 cm đều chồng khít lên nhau.', 'Every triangle with sides 3 cm, 4 cm, 5 cm fits identically.')
          ];
        }
        if (v.known === 'sas') {
          return [
            B('Đủ: đây là trường hợp c.g.c (hai cạnh 4 cm, 5 cm và góc xen giữa 60°).', 'Sufficient: this is the SAS case (sides 4 cm, 5 cm and included 60° angle).'),
            B('Hai tam giác chồng khít lên nhau, cạnh thứ ba đều dài khoảng 4,58 cm.', 'Both triangles fit identically, with third side about 4.58 cm.')
          ];
        }
        if (v.known === 'asa') {
          return [
            B('Đủ: đây là trường hợp g.c.g (cạnh 5 cm và hai góc kề 40°, 60°).', 'Sufficient: this is the ASA case (side 5 cm and adjacent angles 40°, 60°).'),
            B('Góc thứ ba đều là 80° và hai tam giác chồng khít lên nhau.', 'The third angle is 80° in both and the triangles fit identically.')
          ];
        }
        if (v.known === 'aaa') {
          return [
            B('Chưa đủ: đây là hai tam giác khác nhau cùng có ba góc 30°, 60°, 90°.', 'Not sufficient: two different triangles share angles 30°, 60°, 90°.'),
            B('Tam giác thứ hai có các cạnh dài gấp 2 lần tam giác thứ nhất (cạnh huyền 8 cm so với 4 cm).', 'The second triangle has sides twice as long as the first (8 cm vs 4 cm hypotenuse).')
          ];
        }
        return [
          B('Chưa đủ: đây là hai tam giác khác nhau cùng có AB = 10 cm, AC = 6 cm và góc B = 30° (không xen giữa).', 'Not sufficient: two different triangles share AB = 10 cm, AC = 6 cm, and non-included angle B = 30°.'),
          B('Cạnh BC có thể dài xấp xỉ 5,34 cm hoặc xấp xỉ 11,98 cm nên hai tam giác không bằng nhau.', 'Side BC can be about 5.34 cm or about 11.98 cm, so the triangles are not congruent.')
        ];
      }
    },
    explain: {
      title: B('Phân biệt điều kiện đủ và điều kiện chưa đủ', 'Tell sufficient conditions from insufficient ones'),
      lines: [
        B('Ba trường hợp c.c.c, c.g.c (góc xen giữa) và g.c.g (hai góc kề cạnh) là điều kiện đủ để hai tam giác bằng nhau.',
          'SSS, SAS (included angle), and ASA (angles at both ends of a side) are sufficient conditions for two triangles to be congruent.'),
        B('Ba góc bằng nhau (g.g.g) chưa đủ vì hai tam giác có thể khác cỡ; hai cạnh và một góc không xen giữa cũng chưa đủ vì có thể vẽ được hai tam giác khác dạng.',
          'Three equal angles (AAA) are not enough because sizes can differ; two sides and a non-included angle (SSA) are also not enough because two distinct triangles can fit.'),
        B('Chú ý chiều suy luận: nếu hai tam giác bằng nhau thì chắc chắn có ba góc tương ứng bằng nhau (chiều này đúng), nhưng chiều ngược lại sai (ba góc bằng nhau chưa chắc hai tam giác đã bằng nhau).',
          'Watch the direction: if two triangles are congruent, their matching angles are definitely equal (true), but the converse is false (equal angles do not guarantee congruence).'),
        B('Ngoài đời, ê ke to và ê ke nhỏ hay ảnh phóng to đều giữ nguyên góc nhưng khác cỡ; còn thợ mộc đóng khung tam giác chắc chắn vì biết ba cạnh là cố định được hình (khung c.c.c không bị xô lệch).',
          'In real life, small and large set squares or enlarged photos keep angles while changing size; carpenters brace frames with triangles because three side lengths lock the shape (SSS).')
      ],
      limit: B('Bài này chỉ xét các tam giác trên mặt phẳng, và các số đo trong ví dụ là số giả sử.',
        'This lab considers planar triangles only, using simulated measurements.')
    },
    transfer: [
      {
        id: 'xp-ce-calc',
        question: B('Cho ΔABC và ΔDEF có AB = DE = 5 cm, ∠A = ∠D = 40°, ∠B = ∠E = 60° (số giả sử). Số đo ∠F bằng bao nhiêu?',
          'Triangles ABC and DEF have AB = DE = 5 cm, ∠A = ∠D = 40°, and ∠B = ∠E = 60° (simulated). What is ∠F?'),
        options: [
          { text: B('80°', '80°') },
          { text: B('100°', '100°'),
            hint: B('Đó là tổng hai góc D và E, chưa phải số đo góc F. Nhớ rằng tổng ba góc trong một tam giác bằng 180°.',
              'That is the sum of angles D and E, not angle F. Remember the three angles of a triangle sum to 180°.') },
          { text: B('60°', '60°'),
            hint: B('60° là số đo góc E; đề bài không cho góc F bằng góc E. Hãy dùng tổng ba góc của ΔDEF.',
              '60° is angle E; nothing says angle F equals angle E. Use the angle sum of ΔDEF.') },
          { text: B('40°', '40°'),
            hint: B('40° là số đo góc D; hãy tìm góc còn lại của ΔDEF bằng tổng ba góc trong một tam giác.',
              '40° is angle D; find the remaining angle of ΔDEF from the triangle angle sum.') }
        ],
        correct: 0,
        proof: B('Hai tam giác bằng nhau theo g.c.g (và trong ΔDEF có ∠D = 40°, ∠E = 60°), nên ∠F = 180° − (40° + 60°) = 80°.',
          'The triangles are congruent by ASA (and in ΔDEF, ∠D = 40° and ∠E = 60°), so ∠F = 180° − (40° + 60°) = 80°.')
      },
      {
        id: 'xp-ce-error',
        question: B('Lan nói: "Tam giác có các góc 50°, 60°, 70° và cạnh 3 cm bằng tam giác có các góc 50°, 60°, 70° và cạnh 6 cm, vì ba góc bằng nhau." Nhận xét nào đúng?',
          'Lan says: "A triangle with angles 50°, 60°, 70° and a 3 cm side is congruent to one with angles 50°, 60°, 70° and a 6 cm side because all three angles match." Which statement is right?'),
        options: [
          { text: B('Sai, ba góc bằng nhau chưa đủ; hai tam giác này khác cỡ nên không bằng nhau',
            'Wrong, three equal angles are not enough; these two triangles differ in size so they are not congruent') },
          { text: B('Đúng, ba góc tương ứng bằng nhau là đủ để kết luận hai tam giác bằng nhau',
            'Right, three matching angles are sufficient to prove two triangles congruent'),
            hint: B('Hãy nhớ lại ví dụ hai chiếc ê ke cùng góc 30°, 60°, 90°: cùng ba góc nhưng kích thước cạnh vẫn có thể khác nhau.',
              'Recall the two 30°–60°–90° set squares: equal angles do not stop the side lengths from differing.') },
          { text: B('Sai, hai tam giác này có tổng ba góc khác nhau nên không thể bằng nhau',
            'Wrong, these two triangles have different angle sums so they cannot be congruent'),
            hint: B('Cả hai tam giác đều có cùng bộ góc 50°, 60°, 70° với tổng bằng 180°. Điểm khác nhau nằm ở độ dài cạnh.',
              'Both triangles share 50°, 60°, 70° summing to 180°. The difference is in their side lengths.') },
          { text: B('Đúng, chỉ cần hai tam giác có hình dạng giống nhau là chúng bằng nhau',
            'Right, having the same shape is enough for two triangles to be congruent'),
            hint: B('Hai tam giác bằng nhau phải chồng khít lên nhau, tức là vừa giống hình dạng vừa có cùng kích thước cạnh.',
              'Congruent triangles must fit exactly on top of each other—matching in both shape and side lengths.') }
        ],
        correct: 0,
        proof: B('Ba góc bằng nhau chưa đủ để hai tam giác bằng nhau; hai tam giác của Lan khác kích thước cạnh (3 cm so với 6 cm) nên không bằng nhau.',
          'Three equal angles do not guarantee congruence; Lan’s triangles have different sizes (3 cm vs 6 cm), so they are not congruent.')
      },
      {
        id: 'xp-ce-more',
        question: B('Hai tam giác đã có ba góc tương ứng bằng nhau. Biết thêm điều gì thì chắc chắn chúng bằng nhau?',
          'Two triangles already have three pairs of equal matching angles. What extra fact guarantees they are congruent?'),
        options: [
          { text: B('Thêm một cặp cạnh tương ứng bằng nhau',
            'One pair of corresponding sides is equal') },
          { text: B('Thêm rằng cả hai đều là tam giác nhọn',
            'Both are acute triangles'),
            hint: B('Biết hai tam giác đều nhọn vẫn không cố định độ dài cạnh; một tam giác vẫn có thể to hơn tam giác kia.',
              'Knowing both are acute still leaves side lengths unfixed; one triangle can still be larger than the other.') },
          { text: B('Thêm rằng hai tam giác có cùng màu',
            'Both triangles have the same colour'),
            hint: B('Màu sắc không ảnh hưởng đến độ dài cạnh hay việc hai tam giác có chồng khít lên nhau hay không.',
              'Colour has nothing to do with side lengths or whether two triangles fit exactly.') },
          { text: B('Thêm rằng hai tam giác có chung một đỉnh',
            'Both triangles share one vertex'),
            hint: B('Hai tam giác chung một đỉnh vẫn có thể một hình nhỏ nằm lọt trong hình to nếu độ dài cạnh khác nhau.',
              'Two triangles sharing a vertex can still have one smaller nested inside the larger if sides differ.') }
        ],
        correct: 0,
        proof: B('Khi đã có ba góc tương ứng bằng nhau, biết thêm một cặp cạnh tương ứng bằng nhau thì hai góc kề cạnh đó cũng bằng nhau, nên hai tam giác chắc chắn bằng nhau theo trường hợp g.c.g.',
          'With all three matching angles already equal, adding one equal pair of corresponding sides gives ASA congruence.')
      }
    ],
    done: B('Ba trường hợp c.c.c, c.g.c và g.c.g là điều kiện đủ để hai tam giác bằng nhau; g.g.g và hai cạnh với góc không xen giữa chưa đủ. Hai tam giác bằng nhau thì chắc chắn có ba góc tương ứng bằng nhau, nhưng chiều ngược lại sai.',
      'SSS, SAS, and ASA are sufficient for triangle congruence; AAA and SSA are not. Congruent triangles always have equal matching angles, but the converse is false.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
