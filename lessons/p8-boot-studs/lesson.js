/* Lesson p8-boot-studs (version 1): Giày đá banh: sao có đôi 11 đinh dài, có đôi 71 gai lùn?
 * Khoa học tự nhiên 8 — Mở rộng (Áp suất).
 *
 * Nguồn đã đọc (2026-12-31):
 * - Sun và cộng sự 2017, Đại học West of Scotland (myresearchspace.uws.ac.uk/ws/portalfiles/portal/53641279/2016_04_01_Sun_et_al_Different_accepted.pdf) [trích]:
 *   giày sân cỏ tự nhiên có 11 đinh dài 12 tới 16 mm; giày nhiều gai có 71 gai dài 3 tới 7 mm;
 *   áp suất dưới bàn chân ở đôi 11 đinh cao hơn đôi 71 gai ở phần trước bàn chân.
 * - Loud và cộng sự 2024, Orthopaedic Journal of Sports Medicine (pmc.ncbi.nlm.nih.gov/articles/PMC11311168/) [trích]:
 *   sân mềm ướt dùng đinh dài để lún sâu vô đất và bám chắc; sân cỏ nhân tạo dùng nhiều đinh nhỏ hơn.
 * - AN TOÀN: NHS (nhs.uk/conditions/head-injury-and-concussion/) té đập đầu mà ngất, khó tỉnh thì gọi cấp cứu;
 *   QĐ 1166/QĐ-TTg (115 hoặc 113).
 * - Video (2027-01-01): NEYMARSPORT, Pitch Layer.
 * - Số liệu trong các câu hỏi, bảng bốn đôi giày và trò chơi là số giả sử để rèn luyện kỹ năng.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N|cm²|N\/cm²|mm|cm|lít|giây|đinh|gai|cây|đôi|lần|chỗ|khay|cái|câu|nút)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N|cm²|N\/cm²|mm|cm|L|s|sec|studs?|pairs?|times?|spots?|trays?|buttons?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['p8-boot-studs/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c';

  function card(body, h) { return KL.svg.card(body, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }
  function arr(x1, y1, x2, y2, col) { return KL.svg.arrow(x1, y1, x2, y2, col || SLATE); }

  /* ---------- Figures ---------- */
  function figHook() {
    var b = D.boot(102, 82, 1.05) +
      t(102, 152, '11 đinh dài', '11 long studs', { size: 22, weight: 700, fill: BLUE }) +
      D.path('M200,18 V186', '#cbd5e1', 2) +
      D.boot(298, 86, 1.05, { kind: 'turf' }) +
      t(298, 152, '71 gai lùn ?', '71 short ?', { size: 22, weight: 700, fill: RED });
    return {
      svg: card(b, 194),
      alt: q('Bên trái là giày đá banh có 11 đinh dài và thưa; bên phải là đôi có 71 gai lùn dày khít.',
        'Left shows a football boot with 11 long sparse studs; right shows 71 short closely packed studs.')
    };
  }

  function figChain(kind) {
    var b = '';
    if (kind === 'formula') {
      b = D.forceArrow(110, 24, 62) +
        D.boot(110, 92, 0.95) +
        D.rect(206, 36, 172, 76, '#eff6ff', null, 0, 10) +
        t(292, 68, 'p = F : S', 'p = F / S', { size: 24, weight: 800, fill: BLUE }) +
        t(200, 160, 'Lực chia đều các đầu đinh', 'Weight shared on tips', { size: 22, weight: 700, fill: INK });
      return card(b, 192);
    }
    if (kind === 'soft') {
      b = D.forceArrow(118, 22, 56) +
        D.boot(118, 86, 0.95) +
        D.softGround(44, 104, 148, 24) +
        arr(196, 86, 226, 86, ORANGE) +
        t(302, 78, 'Đinh tì đất', 'Studs grip', { size: 22, weight: 700, fill: GREEN }) +
        t(200, 162, 'Ít đinh → p lớn → dễ lún', 'Few studs → high p → sinks', { size: 22, weight: 700, fill: BLUE });
      return card(b, 194);
    }
    if (kind === 'hard') {
      b = D.boot(102, 78, 0.9) +
        D.hardGround(36, 108, 132, 22) +
        D.path('M200,18 V140', '#cbd5e1', 2) +
        D.boot(298, 86, 0.9, { kind: 'turf' }) +
        D.hardGround(232, 108, 132, 22) +
        t(200, 164, 'Sân cứng: gai nhiều êm hơn', 'Hard pitch: more studs spread', { size: 22, weight: 700, fill: GREEN });
      return card(b, 196);
    }
    b = D.boot(200, 82, 1.05, { kind: 'turf' }) +
      D.hardGround(64, 104, 272, 22) +
      t(200, 162, 'S lớn → lực chia nhiều chỗ', 'Big S → force spread out', { size: 22, weight: 700, fill: BLUE });
    return card(b, 194);
  }

  function figRealNum() {
    var b = t(200, 28, 'Số liệu thật', 'Real figures', { size: 22, weight: 800, fill: INK }) +
      D.rect(10, 62, 380, 58, '#eff6ff', null, 0, 10) +
      t(200, 86, '11 đinh: dài 12–16 mm', '11 studs: 12–16 mm', { size: 22, weight: 700, fill: BLUE }) +
      D.rect(10, 132, 380, 58, '#fef3c7', null, 0, 10) +
      t(200, 154, '71 gai: dài 3–7 mm', '71 studs: 3–7 mm', { size: 22, weight: 700, fill: ORANGE });
    return {
      svg: card(b, 208),
      alt: q('Số liệu thật: đôi sân cỏ tự nhiên có 11 đinh dài 12 tới 16 mm; đôi nhiều gai có 71 gai dài 3 tới 7 mm.',
        'Real figures: natural-grass boot has 11 studs 12 to 16 mm long; turf boot has 71 studs 3 to 7 mm long.')
    };
  }

  function figQ(kind) {
    var b = '';
    if (kind === 'c1') {
      b = D.boot(102, 74, 0.9) + D.softGround(32, 92, 140, 26) +
        t(102, 152, 'X: 10 đinh', 'X: 10 studs', { size: 22, weight: 700, fill: BLUE }) +
        D.path('M200,18 V180', '#cbd5e1', 2) +
        D.boot(298, 76, 0.9, { kind: 'turf' }) + D.softGround(228, 92, 140, 26) +
        t(298, 152, 'Y: 50 gai ?', 'Y: 50 studs ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 188), alt: q('Bạn X mang giày 10 đinh lún sâu hơn bạn Y mang giày 50 gai trên cùng khay đất nặn.', 'Player X in 10 studs sinks deeper than player Y in 50 studs on clay.') };
    }
    if (kind === 'c2') {
      b = D.rect(10, 34, 116, 76, '#f1f5f9', LINE, 1.5, 8) +
        t(68, 66, 'Ít đinh', 'Few', { size: 22, weight: 700, fill: INK }) +
        D.rect(142, 34, 116, 76, '#f1f5f9', LINE, 1.5, 8) +
        t(200, 66, 'Vừa', 'Medium', { size: 22, weight: 700, fill: INK }) +
        D.rect(274, 34, 116, 76, '#f1f5f9', LINE, 1.5, 8) +
        t(332, 66, 'Nhiều', 'Many', { size: 22, weight: 700, fill: INK }) +
        t(200, 156, 'Thử cách nào chắc ?', 'Best test ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 188), alt: q('Ba đế giày có ít đinh, vừa và nhiều đinh; hỏi cách nào thử chắc nhất.', 'Three soles with few, medium and many studs; asking which test is most reliable.') };
    }
    if (kind === 'p1') {
      b = D.forceArrow(92, 24, 62) +
        D.boot(92, 92, 0.9) +
        arr(164, 86, 214, 86, ORANGE) +
        t(298, 94, '?', '?', { size: 36, weight: 800, fill: RED }) +
        t(200, 160, 'Chuyện nào giống ?', 'Which matches ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 192), alt: q('Cùng lực ép, diện tích chạm nhỏ cho áp suất lớn; hỏi chuyện nào cùng cách đó.', 'Same force on smaller area gives larger pressure; asking which case matches.') };
    }
    if (kind === 'p2') {
      b = D.forceArrow(110, 20, 54) +
        D.boot(110, 82, 0.9) +
        D.hardGround(36, 112, 148, 22) +
        t(300, 68, 'p = 0 ?', 'p = 0 ?', { size: 22, weight: 800, fill: RED }) +
        t(300, 126, 'Sân cứng', 'Concrete', { size: 22, weight: 700, fill: BLUE });
      return { svg: card(b, 174), alt: q('Giày đinh đứng trên sân bê tông cứng không lún; bạn Bảo nói áp suất bằng không.', 'Studded boot on hard concrete not sinking; Bao claims pressure equals zero.') };
    }
    if (kind === 'p3') {
      b = D.boot(110, 82, 0.95, { kind: 'half' }) +
        D.softGround(34, 112, 152, 22) +
        t(300, 66, 'Còn 9/18 đinh', '9/18 studs left', { size: 22, weight: 700, fill: BLUE }) +
        t(300, 134, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 178), alt: q('Giày 18 đinh rớt mất 9 đinh còn một nửa; hỏi áp suất dưới đinh còn lại đổi sao.', '18-stud boot loses 9 studs leaving half; asking how pressure changes.') };
    }
    if (kind === 'p4') {
      b = D.rect(10, 18, 172, 140, '#f1f5f9', null, 0, 10) +
        t(96, 56, 'F = 480 N', 'F = 480 N', { size: 22, weight: 800, fill: INK }) +
        t(96, 108, '2 × 12 đinh', '2 × 12 studs', { size: 22, weight: 700, fill: BLUE }) +
        arr(186, 88, 206, 88, SLATE) +
        D.rect(210, 18, 180, 140, '#eff6ff', null, 0, 10) +
        t(300, 56, '0,5 cm²/đầu', '0.5 cm²/tip', { size: 22, weight: 700, fill: BLUE }) +
        t(300, 108, '? N/cm²', '? N/cm²', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 176), alt: q('Người nặng 480 N đứng đều trên 2 chiếc giày, mỗi chiếc 12 đinh, mỗi đầu 0,5 cm²; tính áp suất.', '480 N player on 2 boots of 12 studs each at 0.5 cm² per tip; compute pressure.') };
    }
    if (kind === 'p5') {
      b = [1, 2, 3, 4, 5].map(function (n, i) {
        var x = 16 + i * 76;
        return D.rect(x, 34, 62, 62, '#f1f5f9', null, 0, 10) +
          t(x + 31, 74, String(n), String(n), { size: 24, weight: 800, fill: INK });
      }).join('');
      return { svg: card(b, 128), alt: q('Năm ô trống đánh số 1 đến 5 để xếp thứ tự năm chặng một bước chạy trên đất mềm.', 'Five empty numbered boxes 1 to 5 for ordering five steps of running on soft soil.') };
    }
    if (kind === 'p6') {
      var rows = [
        ['A', 34, 3],
        ['B', 68, 9],
        ['C', 46, 7],
        ['D', 57, 12]
      ];
      b = D.rect(12, 10, 376, 58, '#e2e8f0', null, 0, 6) +
        t(60, 34, 'Đôi?', 'Pair?', { size: 22, weight: 800, fill: INK }) +
        t(166, 34, 'N/cm²', 'N/cm²', { size: 22, weight: 800, fill: INK }) +
        t(308, 34, 'Lún (mm)', 'Sink (mm)', { size: 22, weight: 800, fill: INK });
      rows.forEach(function (r, i) {
        var y = 74 + i * 62;
        b += '<rect class="trow" data-pair="' + r[0] + '" data-p="' + r[1] + '" data-mm="' + r[2] + '" x="12" y="' + y + '" width="376" height="54" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' +
          t(60, y + 34, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
          '<text x="166" y="' + (y + 34) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[1] + '</text>' +
          '<text x="312" y="' + (y + 34) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[2] + '</text>';
      });
      return { svg: card(b, 330), alt: q('Bảng bốn đôi giày A, B, C, D với áp suất N/cm² và độ sâu lún tính bằng mm.', 'Table of four boot pairs A, B, C, D with pressure in N/cm² and sinking depth in mm.') };
    }
    if (kind === 'a1') {
      b = D.boot(104, 78, 0.95) +
        D.softGround(32, 108, 144, 22) +
        t(286, 66, '12 đinh · nông', '12 studs · low', { size: 22, weight: 700, fill: BLUE }) +
        t(286, 134, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 178), alt: q('Đôi giày cũ vẫn đủ 12 đinh nhưng vết in trên đất nông hơn đôi mới cùng loại.', 'Old boots still have 12 studs yet leave shallower prints than a new pair.') };
    }
    if (kind === 'a2') {
      b = D.rect(24, 34, 92, 72, '#e7cba9', '#92400e', 1.5, 6) +
        t(70, 64, '0 L', '0 L', { size: 22, weight: 700, fill: INK }) +
        D.rect(154, 34, 92, 72, '#d6b892', '#92400e', 1.5, 6) +
        t(200, 64, '1 L', '1 L', { size: 22, weight: 700, fill: INK }) +
        D.rect(284, 34, 92, 72, '#b89468', '#92400e', 1.5, 6) +
        t(330, 64, '2 L', '2 L', { size: 22, weight: 700, fill: INK }) +
        t(200, 152, 'So công bằng sao ?', 'Fair test ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 184), alt: q('Ba khay đất tưới 0 lít, 1 lít và 2 lít nước để kiểm tra độ lún đinh giày.', 'Three soil trays with 0 L, 1 L, and 2 L water to test stud sinking depth.') };
    }
    /* a3: strictly neutral colors (no green, blue, purple, orange, brown) */
    b = D.rect(24, 42, 124, 94, '#f1f5f9', LINE, 1.8, 6) +
      D.path('M24,88 H148 M86,42 V136', '#94a3b8', 1.4) +
      D.path('M112,118 H130 V102 H144 V86', LINE, 2.2) +
      t(274, 68, 'Gạch · cầu thang', 'Tiles · stairs', { size: 22, weight: 700, fill: INK }) +
      t(274, 138, '?', '?', { size: 36, weight: 800, fill: RED });
    return { svg: card(b, 182), alt: q('Nền gạch bông trong nhà dẫn ra cầu thang khi em nhỏ mang giày đinh chạy tới.', 'Indoor tiled floor leading to stairs as a young child runs in studded boots.') };
  }

  function figSummary() {
    var b = D.boot(96, 76, 0.9) + D.softGround(32, 106, 128, 22) +
      D.path('M200,18 V140', '#cbd5e1', 2) +
      D.boot(304, 84, 0.9, { kind: 'turf' }) + D.hardGround(240, 106, 128, 22) +
      t(200, 162, 'Mềm: ít đinh · Cứng: nhiều', 'Soft: few · Hard: many', { size: 22, weight: 700, fill: BLUE });
    return {
      svg: card(b, 194),
      alt: q('Tóm tắt: sân đất mềm dùng ít đinh dài để lún bám; sân cứng dùng nhiều gai lùn chia lực êm chân.',
        'Summary: soft soil uses few long studs to sink and grip; hard pitches use many short studs to spread force.')
    };
  }

  function kpSvg(kind) {
    var b = kind === 'long' ? D.boot(48, 34, 0.72)
      : kind === 'turf' ? D.boot(48, 36, 0.72, { kind: 'turf' })
      : D.forceArrow(48, 10, 56);
    return '<svg viewBox="0 0 96 68" xmlns="http://www.w3.org/2000/svg">' + b + '</svg>';
  }

  /* ---------- Questions ---------- */
  var Q_C1 = {
    id: 'p8gn-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử hai bạn nặng bằng nhau đứng lên khay đất nặn. X mang giày 10 đinh, Y mang 50 gai cùng cỡ đầu. Vết X sâu hơn. Vì sao?',
      'Suppose two equal-weight players stand on clay. X wears 10 studs, Y wears 50 studs of the same tip size. X leaves deeper prints. Why?'),
    figure: figQ('c1'),
    options: [
      {
        text: q('Giày ít đinh làm cho bạn X đứng lên khay thì nặng hơn bạn Y.', 'Fewer studs make player X press with more weight than player Y.'),
        correct: false,
        feedback: q('Đề đã cho hai bạn nặng bằng nhau rồi; số đinh có làm người nặng thêm không?',
          'Both players have equal weight—does having fewer studs add weight?')
      },
      {
        text: q('Nặng bằng nhau nhưng tổng chỗ chạm nhỏ hơn nên áp suất lớn hơn.', 'Same weight on a smaller total contact area gives higher pressure.'),
        correct: true,
        feedback: q('Cả hai cùng trọng lượng F, nhưng 10 đầu đinh có tổng diện tích S nhỏ hơn nhiều nên p = F : S lớn hơn.',
          'Both have equal weight F, yet 10 tips have a much smaller total area S so p = F / S is larger.')
      },
      {
        text: q('50 cái gai cùng đẩy xuống nên bạn Y ép xuống khay mạnh hơn bạn X nhiều.', 'All 50 short studs push together so player Y presses much harder.'),
        correct: false,
        feedback: q('Lực ép xuống sàn bằng trọng lượng người đứng; thêm gai có tăng lực ép không?',
          'Downward force equals the player’s weight—do extra studs increase force?')
      },
      {
        text: q('Đất nặn chỉ chịu lún dưới vật dài, còn gai lùn không thể làm lõm.',
          'Clay only dents under long objects and cannot dent under short ones.'),
        correct: false,
        feedback: q('Ấn cục tẩy lùn vô đất nặn thì có để lại vết không?', 'If you press a short eraser into clay, does it leave a mark?')
      }
    ],
    explain: q('Hai bạn có cùng trọng lượng ép xuống đất nặn, nhưng đôi 10 đinh có tổng diện tích chạm S nhỏ hơn hẳn đôi 50 gai nên áp suất p = F : S lớn hơn, tạo vết sâu hơn.',
      'Both exert equal force on the clay, but 10 studs have far smaller total contact area S than 50 studs, so pressure p = F / S is greater and prints are deeper.')
  };

  var Q_C2 = {
    id: 'p8gn-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử muốn biết riêng SỐ CÂY đinh có làm vết lún nông đi không. Cách thử nào chắc nhất?',
      'Suppose you want to test whether STUD COUNT alone makes dents shallower. Which test is best?'),
    figure: figQ('c2'),
    options: [
      {
        text: q('Cùng đế, quả nặng, cỡ đinh; chỉ đổi 6, 12, 24 cây, mỗi số ép đúng 5 lần.', 'Same sole, weight and tip size; try 6, 12, 24 studs, 5 presses each.'),
        correct: true,
        feedback: q('Giữ nguyên đế, quả nặng, cỡ đầu đinh và chỉ đổi số đinh 6, 12, 24 cây giúp tách riêng ảnh hưởng số đinh.',
          'Keeping sole, weight, and tip size fixed while varying only 6, 12, 24 studs isolates stud count.')
      },
      {
        text: q('Đổi đồng thời cả số đinh lẫn quả nặng trên mỗi lần thử cho mau xong.',
          'Change both stud count and weight in every trial to finish faster.'),
        correct: false,
        feedback: q('Đổi cả hai thứ cùng lúc thì sao biết vết nông đi do số đinh hay do quả nặng?',
          'If both change together, how can you tell whether count or weight caused it?')
      },
      {
        text: q('Mượn ba đôi giày khác hãng, khác cỡ đế rồi cho ba bạn khác nhau đứng thử.',
          'Borrow three pairs of different brands and sizes for three different players.'),
        correct: false,
        feedback: q('Khác người, khác cân nặng lẫn khác cỡ đầu đinh thì kết quả có chắc do số đinh?',
          'Different players, weights, and tip sizes—can that isolate stud count?')
      },
      {
        text: q('Hỏi cảm nhận các bạn trong đội xem đôi giày nào mang đá thấy bám sân nhất.',
          'Ask teammates which boots feel grippiest when playing on the pitch.'),
        correct: false,
        feedback: q('Cảm nhận cá nhân có đo được riêng ảnh hưởng của số cây đinh lên độ sâu lún không?',
          'Do personal opinions measure how stud count alone affects dent depth?')
      }
    ],
    explain: q('Phép thử chắc nhất giữ cùng tấm đế, cùng quả nặng, cùng cỡ đinh, chỉ đổi số đinh 6, 12, 24 cây và ép 5 lần mỗi kiểu lên đất nặn mới để đo.',
      'The cleanest test keeps sole, weight, and tip size identical, changing only 6, 12, and 24 studs across 5 presses each on fresh clay.')
  };

  var Q_P1 = {
    id: 'p8gn-p1', type: 'mcq', kind: 'connect',
    prompt: q('Diện tích chạm nhỏ thì cùng lực mà áp suất lớn. Chuyện nào cũng cùng cách đó?',
      'Smaller contact area gives higher pressure for the same force. Which case works the same way?'),
    figure: figQ('p1'),
    options: [
      {
        text: q('Xe tải chở thêm nhiều gạch nên bánh xe lún sâu hơn xuống đường đất.',
          'A truck loaded with extra bricks sinks deeper into a dirt road.'),
        correct: false,
        feedback: q('Chở thêm gạch thì lực ép đổi hay chỗ chạm đổi?', 'With more bricks, does the force change or the contact area?')
      },
      {
        text: q('Rắc thêm cát khô lên đoạn đường trơn để người đi bộ đỡ bị trượt ngã.',
          'Spreading dry sand on a slick path helps walkers avoid slipping.'),
        correct: false,
        feedback: q('Rắc cát thì mặt đường đổi ra sao? Có chỗ nào ép mạnh hơn không?', 'How does sand change the path? Does anything press harder on one spot?')
      },
      {
        text: q('Que xiên vót nhọn ghim vô miếng dứa dễ hơn hẳn đầu đũa tròn to.', 'A pointed skewer pierces pineapple more easily than a chopstick.'),
        correct: true,
        feedback: q('Đầu que xiên nhọn có diện tích chạm rất nhỏ nên cùng lực ấn mà áp suất lớn hơn nhiều.',
          'The sharp skewer tip has a tiny contact area, creating far higher pressure for the same push.')
      },
      {
        text: q('Quả banh bơm căng hơi hơn nên khi thả rơi xuống sân thì nảy cao hơn.',
          'A firmer inflated football bounces higher when dropped on the pitch.'),
        correct: false,
        feedback: q('Banh nảy là nhờ hơi bên trong hay nhờ chỗ chạm nhỏ?', 'Does the ball bounce because of the air inside or a small contact area?')
      }
    ],
    explain: q('Cùng lực ấn của tay, đầu que xiên vót nhọn có diện tích chạm S nhỏ hơn hẳn đầu đũa tròn nên áp suất lớn hơn và xuyên vô miếng dứa dễ hơn.',
      'For the same hand push, a sharp skewer has far smaller contact area S than a blunt chopstick, giving higher pressure to pierce pineapple.')
  };

  var Q_P2 = {
    id: 'p8gn-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Bạn Bảo nói: “Sân bê tông cứng quá, đinh không lún chút nào, nên áp suất ở đầu đinh bằng không”. Bảo nhầm ở đâu?',
      'Bao says: "Concrete is so hard the studs do not sink at all, so pressure at the tips is zero." Where is Bao wrong?'),
    figure: figQ('p2'),
    options: [
      {
        text: q('Đinh vẫn lún sâu vài xăng-ti-mét xuống bê tông mà mắt mình không thấy được.', 'Studs actually sink several centimetres into concrete, but we cannot see it.'),
        correct: false,
        feedback: q('Bê tông mà thủng vài xăng-ti-mét thì mình có thấy lỗ không?', 'If concrete had holes several centimetres deep, would we see them?')
      },
      {
        text: q('Chỉ khi chạy thật nhanh mới có áp suất, còn đứng yên thì không có áp suất.', 'Pressure exists only while you are sprinting, never while you are standing still.'),
        correct: false,
        feedback: q('Người đứng yên có trọng lượng ép lên sân không?',
          'Does a standing player still press their weight onto the ground?')
      },
      {
        text: q('Mặt sân cứng đẩy ngược bàn chân lên nên đã đỡ hết sức ép của đầu đinh.', 'The hard surface pushes the foot back up, so it cancels all the pressing.'),
        correct: false,
        feedback: q('Bạn ấy đứng trên sân thì các đầu đinh có còn đè lên sân không?', 'While the player stands there, do the stud tips still press on the pitch?')
      },
      {
        text: q('Áp suất tính theo lực ép và diện tích chạm; người vẫn đè xuống nên vẫn có.', 'Pressure comes from force and area; the weight still presses, so it exists.'),
        correct: true,
        feedback: q('Không lún chỉ vì bê tông cứng; người vẫn đè trọng lượng lên các đầu đinh nhỏ nên p = F : S vẫn lớn.',
          'Concrete does not dent because it is hard, yet weight still presses on small tips so p = F / S stays large.')
      }
    ],
    explain: q('Áp suất p = F : S tính từ lực ép và diện tích chạm, không đòi hỏi mặt sân phải lún; người vẫn đứng đè trọng lượng lên các đầu đinh nhỏ nên áp suất vẫn lớn.',
      'Pressure p = F / S depends on pressing force and contact area, not whether the surface dents; weight still rests on small tips so pressure remains high.')
  };

  var Q_P3 = {
    id: 'p8gn-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử mỗi chiếc giày có 18 đinh như nhau mà 9 đinh bị rớt mất, người mang vẫn vậy và đứng đều. Áp suất dưới các đinh còn lại đổi sao?',
      'Suppose 9 of 18 identical studs fall off each boot while the same player stands evenly. How does pressure under the remaining studs change?'),
    figure: figQ('p3'),
    options: [
      {
        text: q('Giảm còn một nửa vì số cây đinh dưới mỗi đế giày đã ít đi một nửa.',
          'It drops by half because half the studs under each sole are gone.'),
        correct: false,
        feedback: q('Chỗ chạm ít đi thì mỗi cây đinh còn lại phải đỡ nhiều hơn hay ít hơn?', 'With less contact, does each stud left carry more or less?')
      },
      {
        text: q('Tăng gấp đôi vì diện tích chạm còn một nửa mà lực ép vẫn vậy.', 'It doubles because contact area halves while the force stays equal.'),
        correct: true,
        feedback: q('Trọng lượng F giữ nguyên còn tổng diện tích S giảm một nửa nên áp suất p = F : S tăng gấp đôi.',
          'Weight F stays the same while total area S halves, so pressure p = F / S doubles.')
      },
      {
        text: q('Giữ nguyên vì cân nặng của người mang giày không hề thay đổi chút nào.',
          'It stays unchanged because the player’s body weight did not change.'),
        correct: false,
        feedback: q('Áp suất chỉ phụ thuộc lực ép F hay còn phụ thuộc diện tích chạm S?',
          'Does pressure depend only on force F, or also on contact area S?')
      },
      {
        text: q('Tăng gấp bốn vì cả hai chiếc giày đều mất đi 9 cây đinh như nhau.',
          'It quadruples because both boots lost 9 studs each at the same time.'),
        correct: false,
        feedback: q('Mỗi chiếc mất một nửa, vậy cả hai chiếc cộng lại mất mấy phần?', 'Each boot lost half. What share is lost across both boots together?')
      }
    ],
    explain: q('Mất 9 trên 18 đinh ở mỗi chiếc làm tổng diện tích chạm giảm còn đúng một nửa trong khi trọng lượng người đứng không đổi, nên áp suất tăng gấp đôi.',
      'Losing 9 of 18 studs per boot halves total contact area while the player’s weight stays unchanged, so pressure doubles.')
  };

  var Q_P4 = {
    id: 'p8gn-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử một bạn nặng 480 N đứng đều trên hai chiếc giày. Mỗi chiếc có 12 đinh, mỗi đầu đinh chạm sân 0,5 cm². Áp suất dưới các đầu đinh là bao nhiêu N/cm²?',
      'Suppose a 480 N player stands evenly on two boots. Each boot has 12 studs, each tip touching 0.5 cm². What is the pressure under the stud tips in N/cm²?'),
    figure: figQ('p4'),
    answer: 40, tolerance: 0,
    unit: q('N/cm²', 'N/cm²'),
    commonErrors: [
      {
        value: 80,
        feedback: q('Bạn ấy đứng trên mấy chiếc giày?', 'How many boots is the player standing on?')
      },
      {
        value: 20,
        feedback: q('Áp suất chia cho số cây đinh hay chia cho diện tích chạm?', 'Is pressure divided by the number of studs or by the contact area?')
      },
      {
        value: 960,
        feedback: q('Tổng cộng có bao nhiêu đầu đinh chạm sân?', 'How many stud tips touch the pitch in total?')
      }
    ],
    wrongFeedback: q('Có bao nhiêu đầu đinh chạm sân, và tất cả chạm một diện tích bao nhiêu?', 'How many tips touch the pitch, and what is their total contact area?'),
    hint: q('Con tìm tổng diện tích chạm trước, rồi lấy lực ép chia cho số nào?', 'Find the total contact area first. Then which number do you divide the force by?'),
    explain: q('Tổng số đinh: 2 × 12 = 24 đinh. Tổng diện tích: 24 × 0,5 = 12 cm². Áp suất: 480 : 12 = 40 N/cm².',
      'Total studs: 2 × 12 = 24. Total area: 24 × 0.5 = 12 cm². Pressure: 480 / 12 = 40 N/cm².')
  };

  var Q_P5 = {
    id: 'p8gn-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp 5 chặng của một bước chạy trên đất mềm theo đúng thứ tự từ lúc đặt chân tới khi phóng tới.',
      'Order the 5 stages of one running stride on soft soil from foot strike to push-off.'),
    figure: figQ('p5'),
    items: [
      { id: 'o1', text: q('Bàn chân đạp xuống sân', 'The foot presses down onto the pitch') },
      { id: 'o2', text: q('Các đầu đinh chạm đất trước', 'The stud tips touch the soil first') },
      { id: 'o3', text: q('Đinh lún vô đất mềm', 'The studs sink into the soft soil') },
      { id: 'o4', text: q('Chân đạp ra sau, cạnh đinh tì vô đất', 'The foot pushes back as stud sides brace soil') },
      { id: 'o5', text: q('Đất giữ giày lại và người phóng tới', 'The ground holds the boot and launches the player') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Trình tự: bàn chân đạp xuống → đầu đinh chạm đất trước → đinh lún vô đất mềm → chân đạp ra sau, cạnh đinh tì vô đất → đất giữ giày lại, người phóng tới.',
      'Order: foot presses down → stud tips touch first → studs sink into soft soil → foot pushes back with stud sides bracing → ground holds boot so player launches forward.')
  };

  var Q_P6 = {
    id: 'p8gn-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bảng ghi bốn đôi giày thử cùng sân (áp suất 34 tới 68 N/cm²; lún 3 tới 12 mm). Đội cần lún 6 tới 10 mm và áp suất không quá 50 N/cm². Chọn đôi nào?',
      'Suppose a table lists four boots on one pitch (pressure 34 to 68 N/cm²; sink 3 to 12 mm). The team needs 6 to 10 mm sink and at most 50 N/cm². Which pair fits?'),
    figure: figQ('p6'),
    options: [
      {
        text: q('Đôi A vì có áp suất thấp nhất bảng (34 N/cm²) nên êm chân nhất.',
          'Pair A because it has the lowest pressure (34 N/cm²) in the table.'),
        correct: false,
        feedback: q('Đôi A chỉ lún 3 mm, chưa đạt mức tối thiểu 6 mm mà đội cần.',
          'Pair A sinks only 3 mm, below the 6 mm minimum the team needs.')
      },
      {
        text: q('Đôi B vì đinh lún 9 mm nằm đẹp trong khoảng 6 tới 10 mm.',
          'Pair B because its 9 mm sink sits right inside 6 to 10 mm.'),
        correct: false,
        feedback: q('Đôi B có áp suất tới 68 N/cm², vượt mức tối đa 50 N/cm².',
          'Pair B has 68 N/cm² pressure, well above the 50 N/cm² limit.')
      },
      {
        text: q('Đôi C vì đạt cả lún 7 mm lẫn áp suất 46 N/cm² trong ngưỡng.',
          'Pair C because both 7 mm sink and 46 N/cm² pressure meet limits.'),
        correct: true,
        feedback: q('Lún 7 mm nằm trong khoảng 6 tới 10 mm, áp suất 46 N/cm² chưa tới 50: đạt cả hai điều.', 'A 7 mm sink is between 6 and 10 mm, and 46 N/cm² is under 50: both are met.')
      },
      {
        text: q('Đôi D vì đinh lún sâu 12 mm nhất bảng nên sẽ bám sân nhất.',
          'Pair D because 12 mm is the deepest sink in the whole table.'),
        correct: false,
        feedback: q('Đôi D vừa vượt ngưỡng 10 mm (12 mm) vừa có áp suất 57 N/cm² (quá 50 N/cm²).',
          'Pair D exceeds both 10 mm (12 mm) and 50 N/cm² (57 N/cm²).')
      }
    ],
    explain: q('Chỉ đôi C đạt đồng thời độ lún 7 mm (trong khoảng 6 tới 10 mm) và áp suất 46 N/cm² (không quá 50 N/cm²).',
      'Only Pair C meets both 7 mm sink (within 6 to 10 mm) and 46 N/cm² pressure (at most 50 N/cm²).')
  };

  var Q_A1 = {
    id: 'p8gn-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bạn mang cùng đôi giày đá sân đất mềm cũ; năm nay hay trượt dù cân nặng và 12 đinh y cũ, vết in nông hơn đôi mới. Nghi gì và kiểm sao?',
      'Suppose a player wears the same boots on the same soft pitch; this year they slip despite equal weight and 12 studs, leaving shallower prints than a new pair. Suspect and check?'),
    figure: figQ('a1'),
    options: [
      {
        text: q('Nghi đầu đinh mòn bè ra; đo đinh so với đôi mới, rồi ép thử lên đất nặn.', 'Suspect worn, wide tips; measure against a new pair, then press on clay.'),
        correct: true,
        feedback: q('Đo chiều cao, bề ngang đầu đinh so với đôi mới và ép cùng quả nặng lên đất nặn kiểm tra đúng nghi ngờ.',
          'Measuring tip height and width against a new pair and pressing both with equal weight tests wear directly.')
      },
      {
        text: q('Nghi thân giày dính bùn khô nên nặng; giặt sạch thân giày rồi chạy thử.', 'Suspect dried mud made the boots heavy; wash the uppers and run again.'),
        correct: false,
        feedback: q('Giày nặng thêm chút thì vết in phải sâu hơn hay nông hơn?', 'If the boots were a bit heavier, would the print be deeper or shallower?')
      },
      {
        text: q('Nghi dây giày cũ dãn ra; thay dây giày mới rồi xem vết đinh có sâu hơn không.',
          'Suspect stretched old laces; swap to fresh laces and check print depth.'),
        correct: false,
        feedback: q('Thay dây giày có giải thích được vì sao vết đinh in nông hơn đôi mới không?',
          'Could new laces explain why the stud prints are shallower than a new pair?')
      },
      {
        text: q('Nghi đôi giày bị giãn rộng ra; nhét thêm miếng lót rồi mang chạy thử lại.', 'Suspect the boots stretched wide; add insoles and go for another run.'),
        correct: false,
        feedback: q('Giày rộng thì chân lỏng, nhưng vết in trên đất có nông đi vì vậy không?', 'A loose boot wobbles, but would that make the print in the soil shallower?')
      }
    ],
    explain: q('Đầu đinh dùng lâu bị mòn lùn và bè ra nên diện tích chạm lớn hơn, áp suất nhỏ đi và lún nông; kiểm tra bằng cách đo chiều cao, bề ngang đầu đinh so với đôi mới và ép cả hai bằng cùng quả nặng lên đất nặn.',
      'Worn tips get shorter and wider, raising contact area and lowering pressure; check by measuring tip height and width against a new pair and pressing both with equal weight on clay.')
  };

  var Q_A2 = {
    id: 'p8gn-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử muốn biết tưới sân bao nhiêu nước thì đinh lún vừa. Cách so nào công bằng nhất?',
      'Suppose you want to know how much water on a pitch gives ideal stud depth. Which test is fairest?'),
    figure: figQ('a2'),
    options: [
      {
        text: q('Tưới 0, 1, 2 lít lên ba loại đất khác nhau rồi dùng ba đôi giày khác nhau ép.',
          'Pour 0, 1, 2 L onto three different soils and press with three different boots.'),
        correct: false,
        feedback: q('Khác cả loại đất lẫn đôi giày thì sao biết độ lún thay đổi do lượng nước?',
          'Different soils and different boots—how can you isolate the water amount?')
      },
      {
        text: q('Chỉ tưới 2 lít lên một khay đất duy nhất rồi ép thử một lần để ghi số đo.',
          'Pour 2 L on just one soil tray and press once to record the depth.'),
        correct: false,
        feedback: q('Không có khay 0 lít hay 1 lít để so thì sao biết mức nước nào lún vừa?',
          'Without 0 L or 1 L trays to compare, how do you know which water level is right?')
      },
      {
        text: q('Tưới 0, 1, 2 lít lên ba khay đất có bề dày khác nhau rồi đo một chỗ mỗi khay.',
          'Pour 0, 1, 2 L on trays of different depths and measure one spot each.'),
        correct: false,
        feedback: q('Bề dày đất khác nhau và chỉ ép một chỗ dễ sai lệch vì đất không đều.',
          'Different soil thicknesses and a single press per tray can skew results.')
      },
      {
        text: q('Ba khay đất giống nhau, tưới 0, 1, 2 L; cùng đế, cùng quả nặng, ép 5 chỗ.', 'Three matching soil trays with 0, 1, 2 L; same sole and weight, 5 spots.'),
        correct: true,
        feedback: q('Giữ nguyên loại đất, bề dày, đế giày, quả nặng, chỉ đổi lượng nước và ép 5 chỗ mỗi khay rất công bằng.',
          'Matching soil, depth, sole, and weight while varying only water across 5 presses per tray is fair.')
      }
    ],
    explain: q('Phép so công bằng dùng ba khay đất cùng loại, cùng bề dày, chỉ khác lượng nước 0, 1, 2 lít; dùng cùng đế giày, cùng quả nặng, mỗi khay ép 5 chỗ rồi đo độ sâu.',
      'A fair test uses three matching soil trays of equal depth with 0, 1, and 2 L water, pressing 5 spots per tray with the same sole and weight.')
  };

  var Q_A3 = {
    id: 'p8gn-a3', type: 'open', kind: 'explain',
    prompt: q('Em nhỏ mới được mua giày đinh, mang chạy lộp cộp trên nền gạch bông trong nhà, sắp chạy xuống cầu thang. Con nói gì và làm gì?',
      'A young child puts on new studded boots, runs noisily across indoor tiles, and heads for the stairs. What do you say and do?'),
    figure: figQ('a3'),
    points: [
      q('Kêu em đứng lại ngay và ngồi xuống cởi giày đinh ra.',
        'Tell the child to stop at once and sit down to take the boots off.'),
      q('Giải thích đinh không lún vô nền gạch cứng nên rất dễ trượt té.',
        'Explain studs cannot sink into hard tiles so they slip very easily.'),
      q('Rủ em cất giày để dành ra sân đất có người lớn đi cùng.',
        'Invite the child to save the boots for a soil pitch with an adult.')
    ],
    model: q('Giày mới đẹp quá, nhưng em đứng lại ngồi xuống cởi ra liền nha! Đinh giày không lún vô nền gạch bông được nên trơn lắm, đi cầu thang rất dễ trượt té. Mình cất giày để dành chiều ra sân đất có người lớn đi cùng nha.',
      'Cool new boots, but stop and sit down to take them off right now! Studs cannot sink into hard tiles so they are very slippery, especially on stairs. Let us save them for the soil pitch with an adult.'),
    explain: q('Trên gạch cứng và cầu thang, đinh không lún được nên rất dễ trượt; cần kêu em dừng lại, cởi giày và để dành ra sân đất cùng người lớn.', 'On hard tiles and stairs, studs cannot sink and slip easily; stop the child calmly, have them remove the boots, and save them for a soil pitch with an adult.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'p8-boot-studs',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng: sao giày đá banh có đôi 11 đinh dài thưa, có đôi tới 71 gai lùn dày khít?',
      'Extension: why does one football boot have 11 long sparse studs while another has 71 short packed ones?'),
    terms: [
      q('áp suất', 'pressure'),
      q('lực ép', 'pressing force'),
      q('trọng lượng', 'weight'),
      q('diện tích bị ép', 'area pressed'),
      q('N/cm²', 'N/cm²')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'NEYMARSPORT', verified: '2027-01-01',
        title: q('Các loại đế giày đá banh và mặt sân hợp với từng loại', 'Football boot soles and the pitch each one suits (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=DeGPv959j4w'
      },
      {
        kind: 'video', lang: 'en', source: 'Pitch Layer', verified: '2027-01-01',
        title: q('Sáu kiểu đế giày đá banh (tiếng Anh)', 'Every football boot soleplate explained'),
        url: 'https://www.youtube.com/watch?v=ovWTZ64Ay-c'
      }
    ],
    steps: {
      hook: {
        scenario: q('Tiệm giày treo hai đôi giày đá banh. Lật đế lên: một đôi có 11 cây đinh dài, thưa; một đôi có 71 cái gai lùn, dày khít. Chú bán hàng hỏi liền: “Con đá sân đất cỏ hay sân cỏ nhân tạo?”',
          'A shoe shop displays two football boots. Flip the soles: one has 11 long sparse studs; the other has 71 short packed studs. The seller asks right away: "Natural grass or artificial turf?"'),
        prompt: q('Theo con, vì sao sân đất cỏ mềm lại dùng đôi ít đinh dài hơn?',
          'Why does a soft natural-grass pitch use fewer, longer studs?'),
        figure: figHook(),
        options: [
          { text: q('Ít đinh thì đôi giày nhẹ hơn, chân nhấc lên lẹ nên khó bị lún xuống đất.', 'Fewer studs make the boots lighter, so feet lift quickly and do not sink.') },
          { text: q('Ít đinh cho diện tích chạm nhỏ, áp suất lớn nên đinh dễ lún vô đất mềm.', 'Fewer studs give smaller area and higher pressure to sink in.') },
          { text: q('Đinh dài kê bàn chân lên cao nên giày khỏi dính nước và đất trên sân ướt.', 'Long studs hold the foot up so the boot stays clear of water and dirt.') }
        ],
        answer: 1,
        reveal: q('Coi như người đứng yên và lực chia đều cho các đinh. Ít đinh thì tổng diện tích đầu đinh nhỏ nên áp suất p = F : S lớn, đinh dễ lún vô đất mềm để bám sân. Sân cứng thì ngược lại, cần nhiều gai lùn chia lực ra.',
          'Assuming a standing player shares weight evenly across studs, fewer studs mean smaller total area and higher pressure p = F / S to sink into soft soil. Hard pitches need many short studs to spread force.')
      },
      explore: {
        intro: q('Vào phòng thử với các ca giả sử để đoán đinh lún nông hay sâu hơn và nhận ra mỗi thay đổi đụng tới yếu tố nào.',
          'Enter the lab with made-up cases to predict stud depth and spot which factor each change affects.'),
        widget: 'p8-boot-studs/lab',
        tasks: [
          {
            id: 'p8gn-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Đinh lún nông hơn hay sâu hơn?”.',
              'Get 4 cases right on the first try in "Do studs sink shallower or deeper?".')
          },
          {
            id: 'p8gn-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Đổi vậy là đụng tới thứ nào?”.',
              'Get 4 cases right on the first try in "Which factor does this change?".')
          },
          {
            id: 'p8gn-t3', auto: false,
            text: q('Nói miệng lại với người lớn một câu: sao sân đất mềm hợp ít đinh dài còn sân cứng hợp nhiều gai lùn?',
              'Tell an adult in one sentence: why soft soil suits few long studs while hard turf suits many short ones?')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Lực ép, diện tích chạm và áp suất dưới đầu đinh', 'Force, contact area, and stud pressure'),
            items: [
              {
                svg: figChain('formula'),
                alt: q('Trọng lượng ép xuống qua các đầu đinh; áp suất p = F chia S.', 'Weight presses down through stud tips; pressure p = F / S.'),
                text: q('Coi như người đứng yên và lực chia đều cho các đinh; áp suất p = F : S.',
                  'Assume a standing player shares weight evenly across studs; pressure p = F / S.')
              },
              {
                svg: figChain('soft'),
                alt: q('Ít đinh cho diện tích chạm nhỏ, áp suất lớn giúp đinh lún vô đất mềm và bám chắc.', 'Few studs give small area and high pressure so studs sink into soft soil and grip.'),
                text: q('Ít đinh thì tổng diện tích chạm nhỏ, áp suất lớn nên đinh dễ lún vô đất mềm.',
                  'Fewer studs mean smaller total contact area and higher pressure, sinking into soft soil.')
              },
              {
                svg: card(D.boot(150, 78, 1.05) + D.softGround(60, 96, 180, 26) + arr(260, 88, 336, 88, GREEN) + t(200, 160, 'Cạnh đinh tì đất → khó trượt', 'Stud sides brace → less slip', { size: 22, weight: 700, fill: GREEN }), 192),
                alt: q('Khi đinh đã lún vô đất, cạnh đinh tì vô đất nên chân đạp ra sau khó trượt.', 'Once studs sink into soil, their sides brace against earth so the foot does not slip.'),
                text: q('Đinh đã lún thì cạnh đinh tì vô đất, chân đạp ra sau khó bị trượt.',
                  'Once sunk, stud sides brace against soil so pushing back resists slipping.')
              }
            ]
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Chuyện gì xảy ra trên sân cỏ nhân tạo nền cứng?', 'What happens on a hard artificial pitch?'),
            items: [
              {
                svg: figChain('hard'),
                alt: q('Trên nền cứng đinh dài không lún hết được nên kê cao và cộm bàn chân.', 'On a hard base long studs cannot sink, propping the foot up uncomfortably.'),
                text: q('Sân cỏ nhân tạo có nền cứng nên đinh dài không lún hết được, đứng bị cộm.',
                  'Artificial turf has a hard base so long studs cannot sink, leaving feet propped up.')
              },
              {
                svg: figChain('spread'),
                alt: q('Nhiều gai lùn tăng tổng diện tích chạm, chia lực ép ra nhiều chỗ cho êm chân.', 'Many short studs enlarge total contact area, spreading force smoothly.'),
                text: q('Gai lùn mà nhiều thì tổng diện tích chạm lớn hơn, lực ép chia ra nhiều chỗ.',
                  'Many short studs give larger total area, spreading pressing force across many points.')
              },
              {
                svg: card(D.boot(200, 80, 1.05, { kind: 'turf' }) + D.hardGround(64, 102, 272, 22) + t(200, 160, 'Áp suất nhỏ → đứng êm, vững', 'Lower p → steady, comfy', { size: 22, weight: 700, fill: GREEN }), 192),
                alt: q('Trên sân cứng, nhiều gai lùn cho áp suất nhỏ nên đứng êm và vững hơn.', 'On hard ground, many short studs lower pressure for a steadier, comfier stance.'),
                text: q('Nhờ chia lực ra nhiều đầu gai lùn, người mang đứng êm và vững hơn trên sân cứng.',
                  'Spreading force across many short studs keeps your stance steadier on hard turf.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            figure: figRealNum(),
            text: q('Trong thí nghiệm đại học, đôi sân cỏ tự nhiên có 11 đinh dài 12 tới 16 mm; đôi nhiều gai có 71 gai dài 3 tới 7 mm.',
              'In a university study, natural-grass boots had 11 studs 12–16 mm long; turf boots had 71 studs 3–7 mm long.')
          },
          {
            type: 'callout', kind: 'myth',
            figure: { svg: card(D.forceArrow(100, 20, 56) + D.boot(100, 86, 0.85) + D.forceArrow(300, 20, 56) + D.boot(300, 92, 0.85, { kind: 'turf' }), 136), alt: q('Hai đôi giày có cùng trọng lượng người đứng; thêm đinh không làm lực ép mạnh thêm.', 'Both pairs carry the same player weight; extra studs do not increase force.') },
            text: q('Hiểu nhầm: càng nhiều đinh thì ép xuống đất càng mạnh. Sự thật: lực ép vẫn là trọng lượng người, thêm đinh chỉ chia lực ra.',
              'Myth: more studs press harder on the ground. Fact: force stays your weight; extra studs only spread it out.')
          },
          {
            type: 'callout', kind: 'myth',
            figure: { svg: card(D.boot(200, 62, 0.9) + D.hardGround(80, 92, 240, 24), 136), alt: q('Trên nền cứng, đinh dài không lún xuống được nên không bám sân.', 'On a hard surface, long studs cannot sink in to grip.') },
            text: q('Hiểu nhầm: giày đinh dài thì sân nào cũng bám. Sự thật: nền cứng thì đinh dài không lún được.',
              'Myth: long studs grip every pitch. Fact: on a hard base, long studs cannot sink in.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Giày đinh rất trơn trên gạch: đừng mang trong nhà, trên cầu thang. Té đập đầu mà ngất hay lơ mơ: kêu người lớn gọi 115 hoặc 113.',
              'Studded boots slip on tiles: never wear them indoors or on stairs. After a head hit with fainting or drowsiness: have an adult call 115 or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      practice: {
        intro: q('Luyện tập 6 bài về áp suất dưới đầu đinh, tính N/cm² và chọn đôi giày hợp từ bảng số liệu giả sử.',
          'Practise 6 tasks on stud pressure, computing N/cm², and choosing a boot pair from a made-up table.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Vận dụng vào ba tình huống giả sử trên sân bóng và thí nghiệm nút áo trên đất nặn an toàn tại nhà.',
          'Apply ideas to three made-up pitch cases and a safe button-and-clay experiment at home.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Nhiệm vụ ở nhà (không cần giày): cán một bánh đất nặn dày chừng 2 cm. Để 4 cái nút áo giống nhau lên bánh đất, đậy miếng bìa cứng, đặt chai nước đầy nửa lít lên 30 giây rồi đo vết lún. Làm phẳng lại, làm y vậy với 12 cái nút. Mỗi kiểu làm 3 lần, ghi bảng; viết 2 câu: kiểu nào lún sâu hơn, và vì sao cùng một chai nước mà vết khác nhau.',
          'Home task (no boots needed): roll a clay slab ~2 cm thick. Place 4 identical buttons on it, cover with stiff card, set a full half-litre water bottle on top for 30 s, and measure dent depth. Flatten and repeat with 12 buttons. Do 3 trials each, log a table, and write 2 sentences on which sinks deeper and why the same bottle makes different dents.')
      },
      summary: {
        figure: figSummary(),
        keyPoints: [
          {
            svg: kpSvg('force'),
            alt: q('Mũi tên đỏ chỉ lực ép xuống theo trọng lượng người đứng.', 'Red arrow showing downward pressing force from weight.'),
            text: q('Áp suất p = F : S; lực ép chia đều các đinh.',
              'Pressure p = F / S; weight is shared across studs.')
          },
          {
            svg: kpSvg('long'),
            alt: q('Giày 11 đinh dài cho diện tích chạm nhỏ, áp suất lớn.', '11-stud boot giving small area and high pressure.'),
            text: q('Ít đinh dài cho áp suất lớn, dễ lún bám trên sân đất mềm.',
              'Few long studs give high pressure to sink into soft soil.')
          },
          {
            svg: kpSvg('turf'),
            alt: q('Giày 71 gai lùn chia lực ép ra nhiều chỗ trên sân cứng.', '71-stud turf boot spreading force on hard ground.'),
            text: q('Nhiều gai lùn tăng diện tích chạm, đứng êm trên sân cứng.',
              'Many short studs widen area for comfort on hard turf.')
          }
        ],
        links: [
          {
            lesson: 'p8-pressure',
            note: q('Ôn lại áp lực, diện tích bị ép và công thức áp suất p = F/S.',
              'Review pressing force, contact area, and pressure p = F/S.')
          },
          {
            lesson: 'p8-density',
            note: q('Ôn lại phép chia đưa về một đơn vị như D = m/V và p = F/S.',
              'Review per-unit ratios like D = m/V alongside p = F/S.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8gn-r1',
            front: q('Vì sao giày sân đất cỏ mềm thường chỉ có ít đinh dài?',
              'Why do soft-ground football boots usually have fewer, longer studs?'),
            back: q('Ít đinh làm tổng diện tích chạm nhỏ nên áp suất p = F : S lớn, giúp đinh dễ lún vô đất mềm để bám sân.',
              'Fewer studs shrink total contact area so pressure p = F / S is larger, helping studs sink into soft soil and grip.')
          },
          {
            id: 'p8gn-r2',
            front: q('Vì sao giày sân cỏ nhân tạo nền cứng lại có nhiều gai lùn?',
              'Why do boots for hard artificial turf have many short studs?'),
            back: q('Trên nền cứng đinh dài không lún được; nhiều gai lùn làm diện tích chạm lớn, chia lực ra cho êm và vững.',
              'Long studs cannot sink into hard turf; many short studs enlarge contact area and spread force for comfort and stability.')
          },
          {
            id: 'p8gn-r3',
            front: q('Trong thí nghiệm đại học, hai đôi giày sân cỏ tự nhiên và sân nhiều gai khác nhau số liệu ra sao?',
              'In the university study, how did the natural-grass and turf boots differ in numbers?'),
            back: q('Đôi sân cỏ tự nhiên có 11 đinh dài 12 tới 16 mm; đôi nhiều gai có 71 gai dài 3 tới 7 mm.',
              'The natural-grass pair had 11 studs 12 to 16 mm long; the turf pair had 71 studs 3 to 7 mm long.')
          },
          {
            id: 'p8gn-r4',
            front: q('Thêm nhiều đinh dưới đế có làm lực ép xuống đất mạnh hơn không?',
              'Does adding more studs under the sole make you press harder on the ground?'),
            back: q('Không: lực ép vẫn là trọng lượng của người đứng, thêm đinh chỉ chia lực ra nhiều chỗ nên áp suất giảm.',
              'No: downward force stays your weight; extra studs only spread that force over more area, lowering pressure.')
          },
          {
            id: 'p8gn-r5',
            front: q('Quy tắc an toàn khi mang giày đinh trong nhà và khi té đập đầu là gì?',
              'What is the safety rule for studded boots indoors and after a head hit?'),
            back: q('Giày đinh rất trơn trên gạch: đừng mang trong nhà, trên cầu thang. Té đập đầu mà ngất hay lơ mơ: kêu người lớn gọi 115 hoặc 113.',
              'Studded boots slip on tiles: never wear them indoors or on stairs. After a head hit with fainting or drowsiness: have an adult call 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
