/* Phòng thử · KHTN 7 · p7-friction-fair · bài p7-friction · kỹ năng p7-force-friction (Lô VD-6).
 * Fair comparison of sliding friction across surfaces (control of variables).
 * Simulated data ("Số giả sử"): glass = 1 N/box, wood = 2 N/box, carpet = 3 N/box; boxes in [1, 2, 3] -> 9 combos.
 * Always-visible benchmark: 1 box on glass = 1 N.
 * Equal-N pairs across different surfaces & box counts:
 *   2 N: (glass, 2) = (wood, 1)
 *   3 N: (glass, 3) = (carpet, 1)
 *   6 N: (wood, 3)  = (carpet, 2)
 * Grade 7 rules: font-size >= 18 in 400 px viewBox.
 * Hints never write out the calculation to the answer (luật 19).
 * Question ids xp-ff-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK KHTN 7 KNTT Bài 20 (Lực ma sát — lực ma sát trượt và các yếu tố ảnh hưởng), REPO-GOC commit 8f71218 (lessons/p7-friction/lesson.js); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#b91c1c';

  var RATE = { glass: 1, wood: 2, carpet: 3 };
  var SURF_VI = { glass: 'kính', wood: 'gỗ', carpet: 'thảm' };
  var SURF_EN = { glass: 'glass', wood: 'wood', carpet: 'carpet' };
  var SCALE_X0 = 36, SCALE_STEP = 32.8; // 0..10 N -> 36..364 px

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function r1(x) { return Math.round(x * 10) / 10; }

  function drawSurfaceStrip(surface, x, y, w) {
    var s = '';
    if (surface === 'glass') {
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="18" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>';
      for (var gx = x + 16; gx < x + w - 12; gx += 38) {
        s += '<line x1="' + gx + '" y1="' + (y + 14) + '" x2="' + (gx + 10) + '" y2="' + (y + 4) + '" stroke="#7dd3fc" stroke-width="2"/>';
      }
    } else if (surface === 'wood') {
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="18" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="2"/>';
      s += '<line x1="' + (x + 8) + '" y1="' + (y + 6) + '" x2="' + (x + w - 8) + '" y2="' + (y + 6) + '" stroke="#d97706" stroke-width="1.5"/>';
      s += '<line x1="' + (x + 20) + '" y1="' + (y + 12) + '" x2="' + (x + w - 20) + '" y2="' + (y + 12) + '" stroke="#d97706" stroke-width="1.5"/>';
    } else {
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="18" rx="4" fill="#fecdd3" stroke="#be123c" stroke-width="2"/>';
      var pts = [];
      for (var cx = x + 4; cx <= x + w - 4; cx += 10) {
        pts.push(cx + ',' + (y + 2));
        pts.push((cx + 5) + ',' + (y - 3));
      }
      s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#be123c" stroke-width="2"/>';
    }
    return s;
  }

  function drawBase() {
    var s = '<rect width="400" height="360" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'Hai lần kéo của Bin (số giả sử)', 'Bin’s two pulls (simulated)', { size: 19, weight: 800, fill: INK, anchor: 'middle' });

    // Left panel: 3 boxes on glass -> 3 N
    s += '<rect x="16" y="70" width="176" height="162" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += T(104, 92, 'Kính · 3 hộp', 'Glass · 3 boxes', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' });
    for (var i = 0; i < 3; i++) {
      var by = 186 - i * 20;
      s += '<rect x="34" y="' + by + '" width="56" height="18" rx="3" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>';
    }
    s += '<line x1="92" y1="195" x2="132" y2="195" stroke="' + ORANGE + '" stroke-width="3.5"/>';
    s += '<polygon points="132,190 142,195 132,200" fill="' + ORANGE + '"/>';
    s += '<text x="160" y="201" font-size="18" font-weight="800" fill="' + ORANGE + '" text-anchor="middle">3 N</text>';
    s += drawSurfaceStrip('glass', 26, 206, 156);

    // Right panel: 1 box on carpet -> 3 N
    s += '<rect x="208" y="70" width="176" height="162" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += T(296, 92, 'Thảm · 1 hộp', 'Carpet · 1 box', { size: 18, weight: 800, fill: RED, anchor: 'middle' });
    s += '<rect x="226" y="186" width="56" height="18" rx="3" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>';
    s += '<line x1="284" y1="195" x2="324" y2="195" stroke="' + ORANGE + '" stroke-width="3.5"/>';
    s += '<polygon points="324,190 334,195 324,200" fill="' + ORANGE + '"/>';
    s += '<text x="352" y="201" font-size="18" font-weight="800" fill="' + ORANGE + '" text-anchor="middle">3 N</text>';
    s += drawSurfaceStrip('carpet', 218, 206, 156);

    s += '<rect x="16" y="246" width="368" height="58" rx="10" fill="#fee2e2" stroke="#fca5a5" stroke-width="1.5"/>';
    s += T(200, 270, 'Bin: Kính và thảm cản như nhau', 'Bin: Glass and carpet resist equally', { size: 18, weight: 800, fill: RED, anchor: 'middle' });
    s += T(200, 326, 'Sơ đồ, không vẽ theo tỉ lệ', 'Sketch, not to scale', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    return svg(400, 360, s);
  }

  function drawModel(surface, boxes) {
    var force = RATE[surface] * boxes;
    var fair = boxes === 1;
    var s = '<rect width="400" height="456" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'Mặt ' + SURF_VI[surface] + ' · ' + boxes + ' hộp → ' + force + ' N (số giả sử)',
      SURF_EN[surface] + ' · ' + boxes + (boxes === 1 ? ' box' : ' boxes') + ' → ' + force + ' N (sim.)',
      { size: 19, weight: 800, fill: INK, anchor: 'middle' });

    // Benchmark banner (always visible)
    var bBg = fair ? '#dcfce7' : '#fef3c7';
    var bSt = fair ? '#86efac' : '#fcd34d';
    var bCol = fair ? GREEN : ORANGE;
    s += '<rect x="16" y="66" width="368" height="54" rx="10" fill="' + bBg + '" stroke="' + bSt + '" stroke-width="1.5"/>';
    var bVi = fair ? 'Mốc: 1 hộp kính = 1 N · Cùng 1 hộp' : 'Mốc: 1 hộp kính = 1 N · Khác số hộp';
    var bEn = fair ? 'Benchmark: 1 box glass = 1 N · Same 1 box' : 'Benchmark: 1 box glass = 1 N · Box count differs';
    s += T(200, 88, bVi, bEn, { size: 18, weight: 800, fill: bCol, anchor: 'middle' });

    // Scene card: surface, countable stacked boxes, proportional pull arrow
    s += '<rect x="16" y="132" width="368" height="140" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    var baseY = 236;
    for (var i = 0; i < boxes; i++) {
      var by = baseY - (i + 1) * 26;
      s += '<rect data-box="' + (i + 1) + '" x="34" y="' + by + '" width="66" height="24" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>';
      s += '<text x="67" y="' + (by + 18) + '" font-size="18" font-weight="800" fill="#92400e" text-anchor="middle">' + (i + 1) + '</text>';
    }
    // Proportional arrow: 26 px per N (1 N -> 26 px, 9 N -> 234 px; x1=102, x2<=336)
    var ax1 = 102;
    var aLen = force * 26;
    var ax2 = ax1 + aLen;
    var ay = baseY - 13;
    s += '<line data-arrow="pull" data-n="' + force + '" x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 8) + '" y2="' + ay + '" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="butt"/>';
    s += '<polygon points="' + (ax2 - 10) + ',' + (ay - 7) + ' ' + ax2 + ',' + ay + ' ' + (ax2 - 10) + ',' + (ay + 7) + '" fill="' + ORANGE + '"/>';
    s += '<text x="' + Math.min(ax2 + 24, 362) + '" y="' + (ay + 6) + '" font-size="18" font-weight="800" fill="' + ORANGE + '" text-anchor="middle">' + force + ' N</text>';
    s += drawSurfaceStrip(surface, 26, baseY + 2, 348);

    // Spring scale card (0..10 N countable ticks + pointer at exact N)
    s += '<rect x="16" y="284" width="368" height="156" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += T(30, 308, 'Lực kế (0 đến 10 N)', 'Spring scale (0 to 10 N)', { size: 18, weight: 800, fill: INK, anchor: 'start' });

    var barY = 358;
    var fillW = r1(force * SCALE_STEP);
    var ptrX = r1(SCALE_X0 + fillW);
    // Scale track & filled bar
    s += '<rect x="' + SCALE_X0 + '" y="' + barY + '" width="' + r1(10 * SCALE_STEP) + '" height="16" rx="4" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>';
    s += '<rect data-bar="force" data-n="' + force + '" x="' + SCALE_X0 + '" y="' + barY + '" width="' + fillW + '" height="16" rx="4" fill="#fb923c"/>';

    // Countable ticks 0..10
    for (var n = 0; n <= 10; n++) {
      var tx = r1(SCALE_X0 + n * SCALE_STEP);
      s += '<line data-tick="' + n + '" x1="' + tx + '" y1="' + (barY + 16) + '" x2="' + tx + '" y2="' + (barY + 26) + '" stroke="' + INK + '" stroke-width="2"/>';
      s += '<text x="' + tx + '" y="' + (barY + 46) + '" font-size="18" font-weight="700" fill="' + MUTED + '" text-anchor="middle">' + n + '</text>';
    }

    // Pointer triangle above exact force reading
    s += '<polygon data-pointer="scale" data-n="' + force + '" data-x="' + ptrX + '" points="' + (ptrX - 7) + ',' + (barY - 12) + ' ' + (ptrX + 7) + ',' + (barY - 12) + ' ' + ptrX + ',' + (barY - 1) + '" fill="' + RED + '"/>';

    return svg(400, 456, s);
  }

  KL.labs.define({
    id: 'p7-friction-fair',
    lesson: 'p7-friction',
    skill: 'p7-force-friction',
    minutes: [1, 3, 2],
    use: B('Đổi mặt sàn và số hộp chồng để thấy muốn so độ cản trượt giữa hai mặt cho công bằng, cần giữ nguyên vật kéo, vật đè và cách kéo đều.',
      'Change the surface and stacked boxes to see why comparing sliding friction fairly requires keeping the load and steady pull unchanged.'),
    hero: {
      tag: B('So sánh công bằng lực ma sát', 'Fair friction comparison'),
      question: B('Mặt nào cản trượt nhiều hơn? So thế nào cho công bằng?',
        'Which surface resists sliding more? How to compare fairly?'),
      lead: B('Đổi mặt sàn và số hộp chồng (số giả sử) rồi đối chiếu với mốc 1 hộp trên kính.',
        'Change the surface and number of stacked boxes (simulated) and compare with 1 box on glass.')
    },
    base: {
      text: B('Bin kéo đều hộp gỗ bằng lực kế trên ba mặt: kính, gỗ, thảm (số giả sử). Kéo 3 hộp chồng trên kính thì lực kế chỉ 3 N. Kéo 1 hộp trên thảm thì lực kế cũng chỉ 3 N. Bin nói: "Vậy kính và thảm cản như nhau."',
        'Bin pulls wooden boxes steadily with a spring scale on glass, wood, and carpet (simulated). Pulling 3 stacked boxes on glass reads 3 N; pulling 1 box on carpet also reads 3 N. Bin says: "So glass and carpet resist equally."'),
      draw: drawBase,
      alt: B('Sơ đồ hai lần kéo của Bin: 3 hộp chồng trên kính cho lực kế 3 N, và 1 hộp trên thảm cũng cho lực kế 3 N.',
        'Schematic of Bin’s two pulls: 3 stacked boxes on glass read 3 N, and 1 box on carpet also reads 3 N.')
    },
    predict: {
      question: B('Bin kết luận như vậy thế nào?', 'What do you think of Bin’s conclusion?'),
      options: [
        B('Chưa đúng, vì số hộp khác nhau', 'Not right, because the number of boxes differs'),
        B('Đúng', 'Right'),
        B('Chưa đúng, vì kéo sai hướng', 'Not right, because the pull direction is wrong')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi mặt sàn và số hộp chồng', 'Change the surface and stacked boxes'),
      keep: B('Giữ nguyên mốc so là 1 hộp trên kính (1 N), cùng loại hộp gỗ và cách kéo đều nằm ngang. Số lực (kính 1 N/hộp, gỗ 2 N/hộp, thảm 3 N/hộp) là số giả sử.',
        'Keep the benchmark at 1 box on glass (1 N), same wooden box type, and steady horizontal pull. Force values (glass 1, wood 2, carpet 3 N/box) are simulated.'),
      controls: [
        {
          id: 'surface', kind: 'choice',
          label: B('Mặt sàn tiếp xúc', 'Contact surface'),
          values: ['glass', 'wood', 'carpet'], start: 'glass',
          text: function (v) { return B('Mặt ' + SURF_VI[v], SURF_EN[v]); },
          spec: {
            change: B('loại mặt sàn mà hộp trượt trên đó', 'type of surface the boxes slide on'),
            unit: B('loại mặt (kính, gỗ, thảm)', 'surface type (glass, wood, carpet)'),
            range: B('kính (1 N/hộp), gỗ (2 N/hộp) hoặc thảm (3 N/hộp)', 'glass (1 N/box), wood (2 N/box), or carpet (3 N/box)'),
            keep: B('số hộp chồng, loại hộp và cách kéo đều nằm ngang', 'number of stacked boxes, box type, and steady horizontal pull'),
            rule: B('cùng số hộp và cùng cách kéo đều, mặt càng nhám (kính → gỗ → thảm) thì lực ma sát trượt và số chỉ lực kế càng lớn',
              'with the same box count and steady pull, rougher surfaces (glass → wood → carpet) give larger sliding friction and spring-scale readings')
          }
        },
        {
          id: 'boxes', kind: 'choice',
          label: B('Số hộp chồng nhau', 'Stacked boxes'),
          values: [1, 2, 3], start: 3,
          text: function (n) { return B(n + ' hộp', n + (n === 1 ? ' box' : ' boxes')); },
          spec: {
            change: B('số hộp gỗ chồng lên nhau', 'number of stacked wooden boxes'),
            unit: B('hộp', 'boxes'),
            range: B('1, 2 hoặc 3 hộp', '1, 2, or 3 boxes'),
            keep: B('mặt sàn tiếp xúc, loại hộp và cách kéo đều nằm ngang', 'surface type, box type, and steady horizontal pull'),
            rule: B('trên cùng một mặt sàn, chồng thêm hộp làm vật đè nặng hơn nên lực ma sát trượt tăng theo số hộp',
              'on the same surface, stacking more boxes increases the load and sliding friction proportionally')
          }
        }
      ],
      draw: function (v) { return drawModel(v.surface, v.boxes); },
      alt: function (v) {
        var f = RATE[v.surface] * v.boxes;
        return B(v.boxes + ' hộp chồng trên mặt ' + SURF_VI[v.surface] + ', lực kế chỉ ' + f + ' N trên thang 0 đến 10 N; mốc 1 hộp trên kính là 1 N.',
          v.boxes + ' stacked boxes on ' + SURF_EN[v.surface] + ', spring scale reads ' + f + ' N on a 0 to 10 N scale; benchmark 1 box on glass is 1 N.');
      },
      readout: function (v) {
        var f = RATE[v.surface] * v.boxes;
        var lines = [
          B('Số chỉ lực kế: ' + f + ' N (' + v.boxes + ' hộp trên mặt ' + SURF_VI[v.surface] + '). Mốc so: 1 hộp trên kính = 1 N.',
            'Spring scale: ' + f + ' N (' + v.boxes + (v.boxes === 1 ? ' box' : ' boxes') + ' on ' + SURF_EN[v.surface] + '). Benchmark: 1 box on glass = 1 N.')
        ];
        if (v.boxes === 1 && v.surface === 'glass') {
          lines.push(B('Đây là ca mốc (1 hộp trên kính = 1 N). Giữ nguyên 1 hộp, cùng loại hộp và kéo đều rồi đổi mặt để so công bằng.',
            'This is the benchmark (1 box on glass = 1 N). Keep 1 box, same box type, and steady pull while changing the surface to compare fairly.'));
        } else if (v.boxes === 1) {
          lines.push(B('Phép so với mốc công bằng vì giữ cùng 1 hộp, cùng loại hộp và cùng cách kéo đều: mặt ' + SURF_VI[v.surface] + ' cho ' + f + ' N, cản nhiều hơn kính (1 N).',
            'This comparison with the benchmark is fair (same 1 box, same box type, steady pull): ' + SURF_EN[v.surface] + ' reads ' + f + ' N, resisting more than glass (1 N).'));
        } else {
          lines.push(B('Phép so với mốc chưa công bằng vì số hộp khác nhau (' + v.boxes + ' hộp so với 1 hộp). Muốn so hai mặt công bằng, cần giữ cùng số hộp, cùng loại hộp và kéo đều.',
            'Not a fair comparison with the benchmark because box counts differ (' + v.boxes + ' vs 1). Keep the same box count, box type, and steady pull to compare surfaces.'));
        }
        if (f === 2) {
          lines.push(B('Cùng số chỉ 2 N ở ca 2 hộp trên kính và 1 hộp trên gỗ, nhưng cùng số N không chứng tỏ hai mặt cản như nhau vì số hộp khác nhau.',
            'Both 2 boxes on glass and 1 box on wood read 2 N, yet equal N does not prove equal surface resistance because box counts differ.'));
        } else if (f === 3) {
          lines.push(B('Cùng số chỉ 3 N ở ca 3 hộp trên kính và 1 hộp trên thảm, nhưng cùng số N không chứng tỏ hai mặt cản như nhau vì số hộp khác nhau.',
            'Both 3 boxes on glass and 1 box on carpet read 3 N, yet equal N does not prove equal surface resistance because box counts differ.'));
        } else if (f === 6) {
          lines.push(B('Cùng số chỉ 6 N ở ca 3 hộp trên gỗ và 2 hộp trên thảm, nhưng cùng số N không chứng tỏ hai mặt cản như nhau vì số hộp khác nhau.',
            'Both 3 boxes on wood and 2 boxes on carpet read 6 N, yet equal N does not prove equal surface resistance because box counts differ.'));
        }
        return lines;
      }
    },
    explain: {
      title: B('Giữ nguyên vật kéo, vật đè và cách kéo đều khi so hai mặt', 'Keep the object, load, and steady pull fixed when comparing surfaces'),
      lines: [
        B('Khi kéo vật chuyển động đều trên mặt nằm ngang, số chỉ lực kế cho biết độ lớn của lực ma sát trượt.',
          'When pulling an object at steady speed across a flat surface, the spring scale shows the size of sliding friction.'),
        B('Muốn so độ cản của hai mặt cho công bằng, cần giữ nguyên vật kéo và vật đè (cùng loại hộp, cùng số hộp), cùng hướng và cùng cách kéo đều, chỉ thay đổi mặt sàn. Vật đè càng nặng thì lực ma sát càng lớn.',
          'To compare two surfaces fairly, keep the object, load (same box type and count), pull direction, and steady motion fixed, changing only the surface. Heavier loads increase friction.'),
        B('Ngoài đời, ma sát vừa có lợi vừa có hại: đế giày có gai để bớt trơn, nền nhà ướt trơn hơn do ma sát giảm, còn xe chở nặng khó kéo hơn vì áp lực lên mặt đường lớn hơn.',
          'In daily life, friction can help or hinder: shoe treads reduce slipping, wet floors are more slippery, and heavily loaded carts are harder to pull.')
      ],
      limit: B('Số liệu trong phòng thử là số giả sử. Ngoài đời, nếu kéo giật mạnh thì lực kế chỉ khác, và lực ma sát nghỉ lúc bắt đầu kéo có thể lớn hơn lực ma sát khi vật đang trượt đều.',
        'Numbers here are simulated. In real experiments, yanking gives different readings, and static friction at start can exceed sliding friction during steady motion.')
    },
    transfer: [
      {
        id: 'xp-ff-calc',
        question: B('Trên mặt gỗ, kéo đều mỗi hộp gỗ cần lực kế chỉ 2 N (số giả sử). Khi chồng 4 hộp gỗ giống nhau và kéo đều trên mặt gỗ, lực kế chỉ bao nhiêu?',
          'On wood, pulling each wooden box steadily takes 2 N (simulated). Pulling 4 identical stacked boxes steadily on wood reads how many N?'),
        options: [
          { text: B('8 N', '8 N') },
          { text: B('6 N', '6 N'),
            hint: B('Đề bài chồng 4 hộp chứ không phải 3 hộp. Hãy xem mỗi hộp trên mặt gỗ cần mấy N rồi tính cho đủ 4 hộp.',
              'There are 4 stacked boxes, not 3. Check the force per box on wood and count for all 4 boxes.') },
          { text: B('2 N', '2 N'),
            hint: B('2 N là lực kéo cho 1 hộp. Khi chồng thêm hộp, vật đè nặng hơn nên lực ma sát trượt tăng theo số hộp.',
              '2 N is for 1 box. Stacking more boxes makes the load heavier, increasing sliding friction.') },
          { text: B('4 N', '4 N'),
            hint: B('Số chỉ lực kế phụ thuộc vào cả số hộp lẫn lực cần cho mỗi hộp trên mặt gỗ, không chỉ bằng số hộp.',
              'The reading depends on both the number of boxes and the force per box on wood, not just the box count.') }
        ],
        correct: 0,
        proof: B('Trên mặt gỗ mỗi hộp cần 2 N, nên kéo đều 4 hộp chồng cần 2 × 4 = 8 N.',
          'At 2 N per box on wood, pulling 4 stacked boxes steadily takes 2 × 4 = 8 N.')
      },
      {
        id: 'xp-ff-error',
        question: B('Na kéo đều 2 hộp trên mặt gỗ được 4 N, kéo đều 1 hộp trên mặt thảm được 3 N (số giả sử). Na kết luận: "Mặt gỗ cản nhiều hơn mặt thảm." Nhận xét nào đúng?',
          'Na pulls 2 boxes steadily on wood (4 N) and 1 box on carpet (3 N) (simulated), then concludes: "Wood resists more than carpet." Which statement is right?'),
        options: [
          { text: B('Chưa đúng, số hộp khác nhau; cùng 1 hộp thì gỗ 2 N còn thảm 3 N',
            'Not right, box counts differ; for 1 box wood is 2 N while carpet is 3 N') },
          { text: B('Đúng, vì số chỉ 4 N trên mặt gỗ lớn hơn số chỉ 3 N trên mặt thảm',
            'Right, because 4 N on wood is greater than 3 N on carpet'),
            hint: B('Na vừa đổi mặt sàn vừa đổi số hộp (2 hộp so với 1 hộp) nên chưa thể kết luận mặt nào cản nhiều hơn. Hãy so ở cùng 1 hộp.',
              'Na changed both the surface and the number of boxes (2 vs 1), so the test is unfair. Compare using the same 1 box.') },
          { text: B('Chưa đúng, số hộp khác nhau; cùng 2 hộp thì gỗ 4 N còn thảm 4 N',
            'Not right, box counts differ; for 2 boxes wood is 4 N while carpet is 4 N'),
            hint: B('Trên mặt thảm, 1 hộp đã cần 3 N nên khi chồng 2 hộp thì lực kéo tăng gấp đôi, không phải 4 N.',
              'On carpet, 1 box already takes 3 N, so stacking 2 boxes doubles the pull rather than giving 4 N.') },
          { text: B('Chưa đúng, số hộp khác nhau; cùng 1 hộp thì gỗ 4 N còn thảm 3 N',
            'Not right, box counts differ; for 1 box wood is 4 N while carpet is 3 N'),
            hint: B('4 N là số chỉ khi kéo 2 hộp trên gỗ, không phải 1 hộp. Hãy tính lực kéo cho riêng 1 hộp trên gỗ.',
              '4 N was measured with 2 boxes on wood, not 1. Find the force for a single box on wood.') }
        ],
        correct: 0,
        proof: B('Hai lần kéo khác số hộp nên so không công bằng. Khi đưa về cùng 1 hộp: gỗ cần 4 : 2 = 2 N, còn thảm cần 3 N, nên thảm cản nhiều hơn gỗ.',
          'The pulls used different box counts. Comparing 1 box on each: wood takes 4 / 2 = 2 N while carpet takes 3 N, so carpet resists more.')
      },
      {
        id: 'xp-ff-design',
        question: B('Muốn biết loại sàn nào làm giày ít trơn hơn, nên thử thế nào?',
          'How should you test which floor type makes shoes less slippery?'),
        options: [
          { text: B('Dùng cùng một chiếc giày, cùng vật đè, kéo đều trên từng loại sàn và đọc lực kế',
            'Use the same shoe and same load, pull steadily across each floor, and read the spring scale') },
          { text: B('Mỗi loại sàn thử một chiếc giày khác nhau rồi so số chỉ lực kế',
            'Try a different shoe on each floor and compare the spring-scale readings'),
            hint: B('Nếu đổi cả giày lẫn sàn thì không biết sự khác nhau do đế giày hay do mặt sàn. Cần giữ nguyên chiếc giày và vật đè.',
              'Changing both the shoe and the floor mixes two variables. Keep the shoe and load unchanged.') },
          { text: B('Giật mạnh lực kế trên từng loại sàn rồi ghi lại số lớn nhất',
            'Yank the spring scale hard on each floor and record the peak reading'),
            hint: B('Kéo giật mạnh làm số chỉ lực kế thay đổi theo lực giật chứ không phản ánh đúng lực ma sát trượt ổn định.',
              'Yanking changes the reading based on how hard you jerk rather than steady sliding friction.') },
          { text: B('Nhìn bằng mắt xem bề mặt loại sàn nào trông nhám hơn rồi kết luận',
            'Look by eye to see which floor looks rougher and decide'),
            hint: B('Nhìn bằng mắt dễ nhầm vì độ trơn còn tùy chất liệu bề mặt và đế giày; nên đo bằng lực kế trong cùng điều kiện.',
              'Judging by eye can mislead because slipperiness depends on both surfaces; measure with a spring scale under the same conditions.') }
        ],
        correct: 0,
        proof: B('Muốn so công bằng các loại sàn, cần giữ nguyên chiếc giày, vật đè và cách kéo đều nằm ngang, chỉ thay đổi loại sàn rồi đọc số chỉ lực kế.',
          'For a fair floor test, keep the shoe, load, and steady horizontal pull fixed, changing only the floor and reading the spring scale.')
      }
    ],
    done: B('Muốn so độ cản trượt giữa các mặt cho công bằng, cần giữ nguyên vật kéo, vật đè và cách kéo đều nằm ngang, chỉ đổi mặt tiếp xúc; cùng số N khi khác số hộp không chứng tỏ hai mặt cản như nhau.',
      'To compare surface friction fairly, keep the object, load, and steady horizontal pull fixed and change only the surface; equal N with different box counts does not prove equal resistance.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
