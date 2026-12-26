/* [Gemini] Lô LO-4 — KHTN 8 KNTT, Chương I Bài 5 (Định luật bảo toàn khối lượng và phương trình hoá học). Tự soạn 100%. */
/* Version 3, 2026-12-26: guess-first games, a learning part of six short lines, own pictures. Sources, read 2026-12-26:
 * - An effervescent tablet in an open container: CO₂ escapes and the reading drops; with the lid on it stays the same: Albert.io, "Conservation of Mass in Reactions Lesson Plan
 *   for 6th Grade", https://www.albert.io/blog/?p=135734 ; the same activity with open and closed bottles: Carleton College SERC, "Lab: Conservation of Mass",
 *   https://serc.carleton.edu/sp/mnstep/activities/35943.html
 * - O₃ is ozone, a gas of three oxygen atoms: US EPA, "What is Ozone?", https://epa.gov/ozone-pollution-and-your-patients-health/what-ozone
 * - H₂O₂ is hydrogen peroxide: PubChem, https://pubchem.ncbi.nlm.nih.gov/compound/hydrogen-peroxide */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* Two beakers on one digital scale (the scale leaves out the beakers and the water, as the hook says) */
  function beaker(cx, precipitate, empty) {
    return (empty ? '' : '<path d="M' + (cx - 29) + ',84 L' + (cx - 27) + ',120 H' + (cx + 27) + ' L' + (cx + 29) + ',84 Z" fill="#e0f2fe"/>') +
      (precipitate ? '<path class="precipitate" d="M' + (cx - 27) + ',120 L' + (cx - 28) + ',106 Q' + cx + ',98 ' + (cx + 28) + ',106 L' + (cx + 27) + ',120 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' : '') +
      '<path d="M' + (cx - 32) + ',58 L' + (cx - 27) + ',120 H' + (cx + 27) + ' L' + (cx + 32) + ',58" fill="none" stroke="#475569" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function scale(cx, reading) {
    return '<rect x="' + (cx - 78) + '" y="122" width="156" height="7" rx="3" fill="#94a3b8"/>' +
      '<rect x="' + (cx - 70) + '" y="129" width="140" height="66" rx="8" fill="#1e293b"/>' +
      '<rect x="' + (cx - 60) + '" y="134" width="120" height="56" rx="6" fill="#ecfdf5"/>' + reading;
  }
  function chem(x, y, s, fill) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" fill="' + fill + '" font-size="21" font-weight="800">' + s + '</text>'; }
  function grams(cx) { return T(cx, 157, '35,0 g', '35.0 g', { size: 23, weight: 800, fill: '#166534' }); }
  function beforeAfter(readingAfter) {
    return card(
      chem(60, 44, 'BaCl₂', '#0369a1') + chem(142, 44, 'Na₂SO₄', '#0369a1') + beaker(62) + beaker(138) + scale(100, grams(100)) +
      T(100, 224, 'Chưa trộn', 'Before mixing', { size: 23, weight: 700, fill: '#0369a1' }) +
      '<path d="M186,92 H212 M202,84 L212,92 L202,100" fill="none" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>' +
      chem(300, 44, 'BaSO₄↓ + 2NaCl', '#15803d') + beaker(262, true) + beaker(338, false, true) + scale(300, readingAfter) +
      T(300, 224, 'Sau khi trộn', 'After mixing', { size: 23, weight: 700, fill: '#15803d' }),
      262
    );
  }

  /* 1. Hook figure: Closed reaction before and after on digital scales (exact SGK p.25 masses: 20.8 + 14.2 = 35.0 g); the reading after shows ? g so the question is not spoiled */
  var picHook = beforeAfter('<text x="300" y="170" text-anchor="middle" fill="#b45309" font-size="25" font-weight="800">? g</text>');

  /* 1b. Solved scale figure for summary key point */
  var picHookSolved = beforeAfter(grams(300));

  /* 2. Why chain 1: Countable atom diagram 2H2 + O2 -> 2H2O (consistent H white/slate, O red, bent H2O; no answer text printed) */
  function atomH(x, y) { return '<circle class="atom-H" cx="' + x + '" cy="' + y + '" r="10" fill="#f8fafc" stroke="#475569" stroke-width="2.2"/>'; }
  function atomO(x, y) { return '<circle class="atom-O" cx="' + x + '" cy="' + y + '" r="14" fill="#fecaca" stroke="#dc2626" stroke-width="2.2"/>'; }
  function h2o(x, y) { return atomH(x - 18, y + 14) + atomH(x + 18, y + 14) + atomO(x, y); }   // bent: about 104 degrees between the two H
  var picAtoms = card(
    /* Left side: 2 H2 (4 H balls) + 1 O2 (2 O balls) */
    atomH(46, 54) + atomH(66, 54) + atomH(46, 98) + atomH(66, 98) +
    '<text x="98" y="84" text-anchor="middle" fill="#334155" font-size="24" font-weight="800">+</text>' +
    atomO(130, 76) + atomO(158, 76) +
    /* Arrow */
    '<path d="M186,76 H222 M212,68 L222,76 L212,84" fill="none" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>' +
    /* Right side: 2 bent H2O (2 O balls + 4 H balls) */
    h2o(272, 46) + h2o(340, 88) +
    '<text x="102" y="146" text-anchor="middle" fill="#1d4ed8" font-size="23" font-weight="800">2H₂ + O₂</text><text x="304" y="146" text-anchor="middle" fill="#15803d" font-size="23" font-weight="800">2H₂O</text>' +
    T(102, 176, 'Trước', 'Before', { size: 22, weight: 700, fill: '#1d4ed8' }) + T(304, 176, 'Sau', 'After', { size: 22, weight: 700, fill: '#15803d' }),
    208
  );

  /* 2b. Same mass on both sides: block widths are the masses, 50 + 70 = 90 + 30 */
  function block(x, w, name, fill, stroke) {
    return '<rect class="mass" x="' + x + '" y="98" width="' + w + '" height="40" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<text x="' + (x + w / 2) + '" y="126" text-anchor="middle" fill="#0f172a" font-size="22" font-weight="800">' + name + '</text>';
  }
  var picKeep = card(
    '<text x="200" y="44" text-anchor="middle" fill="#0f172a" font-size="23" font-weight="800">m(A) + m(B) = m(C) + m(D)</text>' + T(200, 72, 'm là khối lượng', 'm means mass', { size: 22, weight: 700, fill: '#475569' }) +
    '<g transform="translate(0 14)">' + block(40, 50, 'A', '#bfdbfe', '#2563eb') + block(90, 70, 'B', '#bfdbfe', '#2563eb') + block(240, 90, 'C', '#bbf7d0', '#15803d') + block(330, 30, 'D', '#bbf7d0', '#15803d') +
    '<path d="M30,140 H170 M230,140 H370" stroke="#475569" stroke-width="5" stroke-linecap="round"/>' +
    '<path class="beam" d="M100,152 H300 M100,142 V152 M300,142 V152" fill="none" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M200,154 L180,190 H220 Z" fill="#64748b"/></g>',
    218
  );

  /* 2c. Effervescent tablet in an open glass: the gas leaves, the reading goes down */
  function glass(cx, inside, reading) {
    return '<path d="M' + (cx - 34) + ',96 H' + (cx + 34) + ' L' + (cx + 28) + ',148 H' + (cx - 28) + ' Z" fill="#bae6fd"/>' + inside +
      '<path d="M' + (cx - 38) + ',72 L' + (cx - 28) + ',150 H' + (cx + 28) + ' L' + (cx + 38) + ',72" fill="none" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="' + (cx - 58) + '" y="153" width="116" height="7" rx="3" fill="#94a3b8"/><rect x="' + (cx - 50) + '" y="160" width="100" height="40" rx="8" fill="#1e293b"/>' +
      '<rect x="' + (cx - 34) + '" y="166" width="68" height="28" rx="4" fill="#ecfdf5"/>' + reading;
  }
  function bubble(p) { return '<circle class="bubble" cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>'; }
  var picOpen = card(
    glass(100, '<rect x="80" y="134" width="40" height="12" rx="5" fill="#fdba74" stroke="#c2410c" stroke-width="2"/>', '<path d="M82,180 H118" stroke="#166534" stroke-width="5" stroke-linecap="round"/>') +
    glass(300, '<rect x="291" y="139" width="18" height="7" rx="3" fill="#fdba74" stroke="#c2410c" stroke-width="2"/>' + [[284, 124, 5], [304, 118, 6], [318, 130, 4], [296, 104, 6]].map(bubble).join(''),
      '<path class="down" d="M300,171 V189 M291,181 L300,189 L309,181" fill="none" stroke="#b91c1c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>') +
    [[276, 80, 5], [322, 82, 6], [290, 62, 6], [312, 56, 5]].map(bubble).join('') +
    '<path d="M250,66 Q240,48 252,32 M243,40 L252,32 L255,44" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>' +
    '<text x="302" y="38" text-anchor="middle" fill="#0369a1" font-size="23" font-weight="800">CO₂</text>' +
    '<path d="M176,120 H222 M212,111 L222,120 L212,129" fill="none" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>' +
    T(100, 226, 'Lúc đầu', 'At first', { size: 23, weight: 700, fill: '#334155' }) + T(300, 226, 'Về sau', 'Later', { size: 23, weight: 700, fill: '#334155' }),
    262
  );

  /* 3. Three steps to 4Al + 3O₂ → 2Al₂O₃; the small line under each equation is the count made at that step */
  function stepRow(y, n, eq, vi, en, fill, stroke) {
    return '<rect x="10" y="' + y + '" width="380" height="90" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/><rect x="21" y="' + (y + 8) + '" width="34" height="33" rx="9" fill="' + stroke + '"/>' +
      '<text x="38" y="' + (y + 32) + '" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="800">' + n + '</text>' +
      '<text x="220" y="' + (y + 32) + '" text-anchor="middle" fill="#0f172a" font-size="23" font-weight="800">' + eq + '</text>' + T(210, y + 59, vi, en, { size: 22, weight: 700, fill: stroke });
  }
  var picSteps = card(
    stepRow(10, 1, 'Al + O₂ ⇢ Al₂O₃', 'O: 2 và 3, còn lệch', 'O: 2 and 3, not equal', '#f1f5f9', '#475569') +
    stepRow(108, 2, '4Al + 3O₂ ⇢ 2Al₂O₃', 'O: 6 = 6, Al: 4 = 4, đủ', 'O: 6 = 6, Al: 4 = 4, match', '#fff7ed', '#c2410c') +
    stepRow(206, 3, '4Al + 3O₂ → 2Al₂O₃', 'Viết mũi tên liền', 'Draw the solid arrow', '#dcfce7', '#15803d'),
    306
  );

  /* 3b. A coefficient adds molecules; a subscript makes another substance */
  var picSub = card(
    '<rect x="10" y="10" width="184" height="180" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><rect x="206" y="10" width="184" height="180" rx="12" fill="#fef2f2" stroke="#b91c1c" stroke-width="2"/>' +
    '<text x="102" y="42" text-anchor="middle" fill="#1d4ed8" font-size="24" font-weight="800">2H₂O</text><text x="298" y="42" text-anchor="middle" fill="#b91c1c" font-size="24" font-weight="800">H₂O₂</text>' +
    h2o(62, 86) + h2o(142, 86) +
    '<g class="peroxide">' + atomH(268, 108) + atomH(328, 76) + atomO(285, 92) + atomO(311, 92) + '</g>' +
    T(102, 150, 'Vẫn là nước', 'Still water', { size: 22, weight: 700, fill: '#1d4ed8' }) + T(298, 150, 'Chất khác', 'Not water', { size: 22, weight: 700, fill: '#b91c1c' }),
    200
  );

  /* 3c. Coefficients as a ratio of molecules and of moles, 2 : 1 : 2 */
  function big(x, y, s, fill) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" fill="' + (fill || '#0f172a') + '" font-size="24" font-weight="800">' + s + '</text>'; }
  var picRatio = card(
    big(154, 38, '2H₂') + big(200, 38, '+') + big(246, 38, 'O₂') + big(290, 38, '→') + big(344, 38, '2H₂O') +
    '<g class="ratio-h2">' + atomH(144, 70) + atomH(164, 70) + atomH(144, 104) + atomH(164, 104) + '</g><g class="ratio-o2">' + atomO(232, 87) + atomO(260, 87) + '</g><g class="ratio-h2o">' + h2o(344, 66) + h2o(344, 106) + '</g>' +
    '<rect x="10" y="134" width="380" height="58" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>' +
    T(64, 160, 'Số mol', 'Moles', { size: 22, weight: 700, fill: '#c2410c' }) + big(154, 171, '2', '#c2410c') + big(200, 171, ':', '#c2410c') + big(246, 171, '1', '#c2410c') + big(292, 171, ':', '#c2410c') + big(344, 171, '2', '#c2410c'),
    204
  );

  /* 4. Summary map: Atom conservation -> Mass conservation -> Chemical equation */
  var picSummary = card(
    '<rect x="10" y="10" width="380" height="68" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    T(200, 38, 'Số nguyên tử giữ nguyên', 'Atom counts stay unchanged', { size: 23, weight: 800, fill: '#0369a1' }) +
    '<rect x="10" y="90" width="184" height="124" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(102, 120, 'Khối lượng', 'Mass', { size: 23, weight: 700, fill: '#15803d' }) +
    T(102, 176, 'trước = sau', 'before = after', { size: 23, weight: 700, fill: '#334155' }) +
    '<rect x="206" y="90" width="184" height="124" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(298, 120, 'Tỉ lệ hệ số', 'Coefficients', { size: 23, weight: 700, fill: '#c2410c' }) +
    T(298, 176, '= tỉ lệ mol', '= mole ratio', { size: 23, weight: 700, fill: '#334155' }),
    224
  );

  /* 5. p1: gas X with five O₂, then three CO₂ and four H₂O; X stays closed, no totals written */
  function dot(x, y, r, kind) { var c = { H: ['#f8fafc', '#475569'], O: ['#fecaca', '#dc2626'], C: ['#475569', '#0f172a'] }[kind]; return '<circle class="p-' + kind + '" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2"/>'; }
  var picGasX = card(
    '<rect x="16" y="22" width="62" height="56" rx="12" fill="#fef9c3" stroke="#a16207" stroke-width="3" stroke-dasharray="7 5"/>' + big(47, 58, 'X', '#a16207') + big(98, 58, '+') +
    [134, 190, 246, 302, 358].map(function (x) { return dot(x - 10, 50, 11, 'O') + dot(x + 10, 50, 11, 'O'); }).join('') +
    '<path d="M200,92 V122 M191,113 L200,122 L209,113" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    [38, 100, 162].map(function (x) { return dot(x - 17, 160, 10, 'O') + dot(x + 17, 160, 10, 'O') + dot(x, 160, 10, 'C'); }).join('') + big(204, 168, '+') +
    [238, 282, 326, 370].map(function (x) { return dot(x - 11, 169, 6.5, 'H') + dot(x + 11, 169, 6.5, 'H') + dot(x, 158, 10, 'O'); }).join('') +
    big(100, 208, '3CO₂') + big(304, 208, '4H₂O'),
    224
  );

  root.KL.registerLesson({
    id: 'c8-conservation',
    version: 3,
    minutes: 30,
    summary: {
      vi: 'Đốt cháy một thanh củi thấy đống tro nhẹ hẫng — vậy khối lượng biến đi đâu, và cân bằng phương trình hoá học thế nào?',
      en: 'Burning a log leaves light ash behind—where did the rest of the mass go, and how do we balance chemical equations?'
    },
    terms: [
      { vi: 'định luật bảo toàn khối lượng', en: 'law of conservation of mass' },
      { vi: 'phương trình hoá học', en: 'chemical equation' },
      { vi: 'hệ số cân bằng', en: 'stoichiometric coefficient' },
      { vi: 'tỉ lệ số mol', en: 'mole ratio' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'thầy Hiếu', verified: '2026-12-17', title: { vi: 'Bảo toàn khối lượng và lập phương trình', en: 'Conservation of mass and balancing equations' }, url: 'https://www.youtube.com/watch?v=WqGEhXDICLU' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Định luật bảo toàn khối lượng', en: 'The law of conservation of mass' }, url: 'https://www.youtube.com/watch?v=L5gKdkNbI8g' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài giảng phương trình hoá học', en: 'Lesson on chemical equations' }, url: 'https://www.youtube.com/watch?v=jS1dbB3oYmA' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Định luật bảo toàn khối lượng trong phản ứng hoá học', en: 'Law of conservation of mass chemistry' },
        url: 'https://www.youtube.com/results?search_query=law+of+conservation+of+mass+middle+school+chemistry'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Hướng dẫn cân bằng phương trình hoá học cơ bản', en: 'How to balance chemical equations step by step' },
        url: 'https://www.youtube.com/results?search_query=how+to+balance+chemical+equations+step+by+step+beginner'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Trên cân có hai cốc dung dịch trong suốt, barium chloride và sodium sulfate. Cân đã trừ cốc và nước nên chỉ 35,0 g. Thầy cô đổ cốc này sang cốc kia. Một chất rắn màu trắng hiện ra.',
          en: 'Two beakers of clear solution, barium chloride and sodium sulfate, stand on a scale. The scale leaves out the beakers and the water, so it reads 35.0 g. The teacher pours one into the other. A white solid appears.'
        },
        prompt: {
          vi: 'Hai cốc vẫn ở trên cân. Sau khi trộn, số trên cân thay đổi thế nào?',
          en: 'Both beakers stay on the scale. After mixing, how does the reading change?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Trước khi trộn, cân có hai cốc dung dịch và chỉ 35,0 g. Sau khi trộn, một cốc có kết tủa trắng, cốc kia rỗng, số trên cân là dấu hỏi.',
            en: 'Before mixing, the scale holds two beakers of solution and reads 35.0 g. After mixing, one beaker has a white solid, the other is empty, and the reading is a question mark.'
          }
        },
        options: [
          { text: { vi: 'Giữ nguyên', en: 'Same reading' } },
          { text: { vi: 'Tăng lên', en: 'Higher reading' } },
          { text: { vi: 'Giảm đi', en: 'Lower reading' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Giữ nguyên. Các nguyên tử chỉ đổi chỗ, ghép thành chất mới. Không nguyên tử nào mất đi hay thêm vào, và cả hai cốc vẫn nằm trên cân. 20,8 g và 14,2 g lúc đầu thành 23,3 g chất rắn trắng và 11,7 g sodium chloride, vẫn đủ 35,0 g.',
          en: 'The same. The atoms only change places and join up into new substances. None is lost or added, and both beakers are still on the scale. The 20.8 g and 14.2 g became 23.3 g of white solid and 11.7 g of sodium chloride, still 35.0 g.'
        }
      },
      explore: {
        intro: {
          vi: 'Có ba trò, trò nào cũng phải đếm nguyên tử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu tiên. Xong cả ba trò, bàn thử mở ra để con tự cân bằng.',
          en: 'There are three games, and each one needs you to count atoms. Guess first, then see the result. Only your first guess counts. Finish all three and a workbench opens where you can balance equations yourself.'
        },
        widget: 'c8-conservation/balance-eq',
        tasks: [
          { id: 't-h2o', text: { vi: 'Đĩa nào chìm (H₂ + O₂ → H₂O): đoán đúng ngay lần đầu 4 câu.', en: 'Which pan sinks (H₂ + O₂ → H₂O): get 4 right on the first guess.' }, auto: true },
          { id: 't-al2o3', text: { vi: 'Soát phương trình (Al + O₂ → Al₂O₃): đoán đúng ngay lần đầu 4 câu.', en: 'Check the equation (Al + O₂ → Al₂O₃): get 4 right on the first guess.' }, auto: true },
          { id: 't-fe3o4', text: { vi: 'Tìm số còn thiếu (Fe + O₂ → Fe₃O₄): đoán đúng ngay lần đầu 4 câu.', en: 'Find the missing number (Fe + O₂ → Fe₃O₄): get 4 right on the first guess.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: { vi: 'Vì sao khối lượng giữ nguyên', en: 'Why the mass stays the same' },
            items: [
              {
                text: { vi: 'Đếm quả cầu ở hai bên mũi tên, H và O vẫn đủ. Nguyên tử chỉ tách ra rồi ghép theo cách mới.', en: 'Count the balls on both sides of the arrow. Every H and O is still there. Atoms only come apart and join up differently.' },
                alt: { vi: 'Mô hình hạt trước và sau phản ứng tạo nước cho thấy từng loại nguyên tử có số hạt bằng nhau ở hai vế.', en: 'Particle model before and after forming water showing equal counts of each atom type on both sides.' },
                svg: picAtoms
              },
              {
                text: { vi: 'Mỗi nguyên tử vẫn nặng như cũ. Vậy các chất tham gia nặng bao nhiêu thì các sản phẩm nặng đúng bấy nhiêu.', en: 'Each atom weighs what it did before. So the products together weigh exactly as much as the reactants did.' },
                alt: { vi: 'Cân thăng bằng. Đĩa trái có khối A và B, đĩa phải có khối C và D. Phía trên ghi m(A) + m(B) = m(C) + m(D).', en: 'A level balance with blocks A and B on the left pan and C and D on the right. Above it: m(A) + m(B) = m(C) + m(D).' },
                svg: picKeep
              },
              {
                text: { vi: 'Viên sủi tan trong cốc hở, số trên cân giảm dần. Khí CO₂ đã bay ra. Cộng cả phần khí thì vẫn đủ.', en: 'A fizzy tablet dissolves in an open glass and the reading slowly drops. CO₂ gas has left. Add that gas and nothing is missing.' },
                alt: { vi: 'Hai cốc nước trên cân. Lúc đầu viên sủi còn nguyên. Về sau bọt khí CO₂ bay khỏi miệng cốc, mũi tên trên cân chỉ xuống.', en: 'Two glasses of water on scales. At first the tablet is whole. Later CO₂ bubbles leave the glass and the arrow on the scale points down.' },
                svg: picOpen
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c8cv-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Trong bình kín, 6 g chất A đang phản ứng với 4 g chất B; mỗi chất mới phản ứng được một nửa. Các chất trong bình lúc này nặng tổng cộng bao nhiêu?',
                en: 'In a sealed flask, 6 g of A is reacting with 4 g of B; half of each has reacted so far. What is the total mass of substances in the flask now?'
              },
              explain: {
                vi: 'Nguyên tử không mất, không thêm, dù phản ứng xong hay chưa. Bình kín thì không chất nào vào hay ra, nên vẫn là 6 + 4 = 10 g.',
                en: 'Atoms are neither lost nor added, whether the reaction has finished or not. In a sealed flask nothing goes in or out, so it is still 6 + 4 = 10 g.'
              },
              options: [
                {
                  text: { vi: '10 g', en: '10 g' },
                  feedback: { vi: 'Lúc nào trong bình cũng đủ các nguyên tử ban đầu, nên tổng khối lượng vẫn là 10 g.', en: 'All the starting atoms are in the flask at every moment, so the total is still 10 g.' },
                  correct: true
                },
                {
                  text: { vi: '5 g', en: '5 g' },
                  feedback: { vi: 'Nửa đã phản ứng không mất đi mà thành sản phẩm, vẫn nằm trong bình.', en: 'The half that reacted is not gone. It became products, still in the flask.' }
                },
                {
                  text: { vi: '15 g', en: '15 g' },
                  feedback: { vi: 'Sản phẩm làm từ chính các chất ban đầu, không phải phần cộng thêm.', en: 'The products are made from the starting substances. They are not extra.' }
                }
              ]
            }
          },
          {
            type: 'chain',
            title: { vi: 'Viết và đọc phương trình', en: 'Writing and reading equations' },
            items: [
              {
                text: { vi: 'Lập phương trình theo ba bước: viết sơ đồ, thêm hệ số cho đủ nguyên tử, rồi viết mũi tên liền.', en: 'Write an equation in three steps: write the skeleton, add coefficients until the atoms match, then draw a solid arrow.' },
                alt: { vi: 'Ba bước lập phương trình 4Al + 3O₂ → 2Al₂O₃, dưới mỗi bước có số nguyên tử đếm được.', en: 'Three steps to 4Al + 3O₂ → 2Al₂O₃, with the atoms counted under each step.' },
                svg: picSteps
              },
              {
                text: { vi: 'Chỉ thêm hệ số, không sửa chỉ số. H₂O là nước, còn H₂O₂ là chất khác hẳn, có trong oxy già.', en: 'Add coefficients, never change subscripts. H₂O is water, but H₂O₂ is a different substance, hydrogen peroxide, used in antiseptic.' },
                alt: { vi: 'Bên trái là 2H₂O, hai phân tử nước. Bên phải là H₂O₂, một phân tử có hai O, là chất khác.', en: 'On the left 2H₂O, two water molecules. On the right H₂O₂, one molecule with two O atoms, a different substance.' },
                svg: picSub
              },
              {
                text: { vi: 'Hệ số cho tỉ lệ số mol. Cứ 2 mol H₂ cần 1 mol O₂, nên kĩ sư tính được lượng khí cần.', en: 'Coefficients give the mole ratio. Every 2 mol of H₂ needs 1 mol of O₂, so engineers can work out how much gas to supply.' },
                alt: { vi: 'Phương trình 2H₂ + O₂ → 2H₂O, bên dưới là các phân tử và tỉ lệ số mol 2 : 1 : 2.', en: 'The equation 2H₂ + O₂ → 2H₂O with its molecules and the mole ratio 2 : 1 : 2 below.' },
                svg: picRatio
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn:** Barium chloride độc, vôi sống (CaO) ăn da: chỉ thầy cô được làm, con chỉ quan sát. Không tự trộn hoá chất hay đốt thử ở nhà.',
              en: '**Safety:** Barium chloride is toxic and quicklime (CaO) burns skin: only the teacher handles them, you only watch. Never mix chemicals or try burning things at home.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"4Al + 3O₂ → 2Al₂O₃ nghĩa là 4 g Al phản ứng 3 g O₂."** Sai! Hệ số là tỉ lệ số hạt và số mol (4 : 3 : 2), không phải tỉ lệ gam.',
              en: '**"Coefficients in 4Al + 3O₂ → 2Al₂O₃ mean 4 g Al reacts with 3 g O₂."** Wrong. Coefficients give the ratio of particles and moles (4 : 3 : 2), not the ratio of masses!'
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Sơ đồ từ bảo toàn nguyên tử suy ra bảo toàn khối lượng và phương trình hoá học (tỉ lệ hệ số bằng tỉ lệ số mol).',
            en: 'Map from atom conservation to mass conservation and chemical equations (coefficient ratio equals mole ratio).'
          }
        },
        keyPoints: [
          { text: { vi: 'Tổng khối lượng sản phẩm bằng tổng khối lượng chất tham gia.', en: 'Total product mass equals total reactant mass.' }, svg: picHookSolved, alt: { vi: 'Hai cân điện tử chỉ cùng 35,0 g trước và sau phản ứng.', en: 'Two scales reading 35.0 g before and after the reaction.' } },
          { text: { vi: 'Chỉ thêm hệ số đứng trước, tuyệt đối không sửa chỉ số.', en: 'Only add coefficients in front; never alter subscripts.' }, svg: picSub, alt: { vi: 'Bên trái 2H₂O vẫn là nước. Bên phải H₂O₂ là chất khác.', en: 'On the left 2H₂O is still water. On the right H₂O₂ is not water.' } },
          { text: { vi: 'Tỉ lệ hệ số bằng tỉ lệ phân tử và số mol.', en: 'Coefficient ratios equal molecule and mole ratios.' }, svg: picRatio, alt: { vi: 'Phương trình 2H₂ + O₂ → 2H₂O với tỉ lệ số mol 2 : 1 : 2.', en: 'The equation 2H₂ + O₂ → 2H₂O with the mole ratio 2 : 1 : 2.' } }
        ],
        links: [
          {
            lesson: 'c8-reactions',
            note: {
              vi: 'Ở bài Phản ứng hoá học con đã thấy các nguyên tử chỉ đổi cách liên kết với nhau — chính điều đó dẫn trực tiếp đến định luật bảo toàn khối lượng và quy tắc cân bằng nguyên tử hai vế.',
              en: 'From Chemical Reactions, atoms only change how they bond — which directly causes conservation of mass and balanced equations.'
            }
          },
          {
            lesson: 'c8-mole',
            note: {
              vi: 'Kết hợp với bài Mol, tỉ lệ hệ số trong phương trình cân bằng chính là tỉ lệ số mol của các chất tham gia và sản phẩm.',
              en: 'Combined with Moles, the coefficients in a balanced equation give the exact mole ratios of reactants and products.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8cv-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với bài Phản ứng hoá học: khí X cháy theo phương trình X + 5O₂ → 3CO₂ + 4H₂O. Công thức phân tử của X là gì?',
              en: 'Connecting to Chemical Reactions: gas X burns as X + 5O₂ → 3CO₂ + 4H₂O. What is the molecular formula of X?'
            },
            figure: {
              svg: picGasX,
              alt: {
                vi: 'Ô kín ghi X cộng năm phân tử O₂. Mũi tên xuống ba phân tử CO₂ và bốn phân tử H₂O.',
                en: 'A closed box marked X plus five O₂ molecules. An arrow leads to three CO₂ and four H₂O molecules.'
              }
            },
            explain: {
              vi: 'Nguyên tử ở hai vế bằng nhau. C: 3 × 1 = 3. H: 4 × 2 = 8. O: 3 × 2 + 4 × 1 = 10, bằng 5O₂. Vậy X là C₃H₈ (propane).',
              en: 'Both sides have the same atoms. C: 3 × 1 = 3. H: 4 × 2 = 8. O: 3 × 2 + 4 × 1 = 10, the same as 5O₂. So X is C₃H₈ (propane).'
            },
            options: [
              {
                text: { vi: 'C₃H₈', en: 'C₃H₈' },
                feedback: { vi: 'Vế phải có 3 C, 8 H, 10 O. O₂ đã góp đủ 10 O, nên X gồm 3 C và 8 H.', en: 'The right side has 3 C, 8 H and 10 O. The O₂ supplies all 10 O, so X has 3 C and 8 H.' },
                correct: true
              },
              {
                text: { vi: 'C₃H₄', en: 'C₃H₄' },
                feedback: { vi: 'Con lấy hệ số 4 làm số H. Mỗi phân tử H₂O có 2 nguyên tử H.', en: 'You used the coefficient 4 as the number of H. Each H₂O molecule has 2 H atoms.' }
              },
              {
                text: { vi: 'C₃H₂', en: 'C₃H₂' },
                feedback: { vi: 'Con mới đếm H trong một phân tử H₂O. Phía trước còn hệ số 4.', en: 'You counted the H in one H₂O molecule. There is a 4 in front.' }
              }
            ]
          },
          {
            id: 'c8cv-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Để cân bằng Na + Cl₂ ⇢ NaCl, Nam viết Na + Cl₂ → NaCl₂. Đếm nguyên tử thì hai vế bằng nhau, nhưng cô bảo sai. Sửa thế nào mới đúng?',
              en: 'To balance Na + Cl₂ ⇢ NaCl, Nam writes Na + Cl₂ → NaCl₂. The atom counts match, but the teacher says it is wrong. Which correction is right?'
            },
            explain: {
              vi: 'NaCl₂ không phải muối ăn. Khi cân bằng, công thức của từng chất giữ nguyên, chỉ thêm hệ số ở trước rồi đếm lại từng nguyên tố.',
              en: 'NaCl₂ is not table salt. When balancing, keep every formula as it is, add coefficients in front, then count each element again.'
            },
            options: [
              {
                text: { vi: '2Na + Cl₂ → 2NaCl', en: '2Na + Cl₂ → 2NaCl' },
                feedback: { vi: 'Muối ăn vẫn là NaCl, chỉ thêm hệ số. Mỗi vế có 2 Na và 2 Cl.', en: 'Table salt is still NaCl; only coefficients were added. Each side has 2 Na and 2 Cl.' },
                correct: true
              },
              {
                text: { vi: 'Na + Cl₂ → 2NaCl', en: 'Na + Cl₂ → 2NaCl' },
                feedback: { vi: 'Cl đã đủ, nhưng vế trái có 1 Na còn vế phải có 2 Na.', en: 'Cl now matches, but the left has 1 Na and the right has 2 Na.' }
              },
              {
                text: { vi: 'Na₂ + Cl₂ → 2NaCl', en: 'Na₂ + Cl₂ → 2NaCl' },
                feedback: { vi: 'Số nguyên tử khớp, nhưng kim loại sodium viết là Na, không viết Na₂. Đây lại là sửa công thức.', en: 'The counts match, but sodium metal is written Na, not Na₂. That changes a formula again.' }
              }
            ]
          },
          {
            id: 'c8cv-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Vôi sống (CaO) phản ứng được với hơi nước và khí CO₂. Để một lọ vôi sống hở nắp nhiều ngày ngoài không khí. So với lúc đầu, chất trong lọ thế nào?',
              en: 'Quicklime (CaO) reacts with water vapour and with CO₂. A jar of quicklime is left open in the air for many days. How does the substance in the jar compare with the start?'
            },
            explain: {
              vi: 'CaO kết hợp với hơi nước và CO₂ thành Ca(OH)₂ và CaCO₃, nên chất trong lọ nặng thêm đúng bằng lượng đã nhận từ không khí. An toàn: vôi sống ăn da, trẻ em không chạm vào, không tự thử ở nhà.',
              en: 'CaO combines with water vapour and CO₂ to form Ca(OH)₂ and CaCO₃, so the jar gains exactly the mass of what came in. Safety: quicklime burns skin. Children never touch it or try this at home.'
            },
            options: [
              {
                text: { vi: 'Nặng hơn', en: 'Heavier' },
                feedback: { vi: 'Lọ hở nên hơi nước và CO₂ từ không khí vào, gắn thêm vào chất rắn.', en: 'The jar is open, so water vapour and CO₂ from the air get in and join the solid.' },
                correct: true
              },
              {
                text: { vi: 'Nhẹ hơn', en: 'Lighter' },
                feedback: { vi: 'Vôi sống là chất rắn, không bay hơi. Chất mới sinh ra cũng là chất rắn nằm lại trong lọ.', en: 'Quicklime is a solid and does not evaporate. What it forms is also solid and stays in the jar.' }
              },
              {
                text: { vi: 'Bằng lúc đầu', en: 'The same' },
                feedback: { vi: 'Khối lượng chỉ giữ nguyên khi tính đủ mọi chất. Lọ hở nhận thêm chất từ không khí.', en: 'Mass stays the same only when every substance is counted. An open jar takes in more from the air.' }
              }
            ]
          },
          {
            id: 'c8cv-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Giả sử trong bình kín xảy ra phản ứng A + B → C + D, biết 12 g chất A phản ứng vừa hết với 18 g chất B tạo thành 19 g chất C. Khối lượng chất D tạo thành là bao nhiêu?',
              en: 'Suppose a closed reaction A + B → C + D has 12 g of A reacting completely with 18 g of B to yield 19 g of C. What is the mass of D?'
            },
            explain: {
              vi: 'Theo định luật bảo toàn khối lượng, m(A) + m(B) = m(C) + m(D). Thay số: 12 + 18 = 19 + m(D), nên m(D) = 30 − 19 = 11 g.',
              en: 'By conservation of mass, m(A) + m(B) = m(C) + m(D). With the numbers: 12 + 18 = 19 + m(D), so m(D) = 30 − 19 = 11 g.'
            },
            options: [
              {
                text: { vi: '11 g', en: '11 g' },
                feedback: { vi: 'C và D cộng lại phải đủ 12 + 18 = 30 g, mà C đã chiếm 19 g.', en: 'C and D together must make 12 + 18 = 30 g, and C takes up 19 g of it.' },
                correct: true
              },
              {
                text: { vi: '30 g', en: '30 g' },
                feedback: { vi: '30 g là tổng khối lượng của C + D; cần trừ đi 19 g của chất C.', en: '30 g is the total mass of C + D; subtract 19 g of C.' }
              },
              {
                text: { vi: '49 g', en: '49 g' },
                feedback: { vi: 'Không cộng tất cả lại; vế trái (12 + 18) phải bằng vế phải (19 + m(D)).', en: 'Do not add all three; left side (12 + 18) must equal right side (19 + m(D)).' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng định luật bảo toàn khối lượng và ý nghĩa phương trình hoá học để đọc tỉ lệ phản ứng, giải thích gỉ sắt và đốt than.',
          en: 'Apply mass conservation and balanced equations to reaction ratios, rusting iron and burning coal.'
        },
        questions: [
          {
            id: 'c8cv-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Nhôm cháy theo phương trình 4Al + 3O₂ → 2Al₂O₃. Nếu có 12 nguyên tử Al phản ứng thì cần vừa đủ bao nhiêu phân tử O₂?',
              en: 'Aluminium burns as 4Al + 3O₂ → 2Al₂O₃. If 12 Al atoms react, exactly how many O₂ molecules are needed?'
            },
            explain: {
              vi: 'Hệ số cho tỉ lệ số hạt, cũng là tỉ lệ số mol: 4 : 3 : 2 = 12 : 9 : 6. Còn tỉ lệ khối lượng Al : O₂ : Al₂O₃ là 108 : 96 : 204 = 9 : 8 : 17.',
              en: 'Coefficients give the ratio of particles, which is also the ratio of moles: 4 : 3 : 2 = 12 : 9 : 6. The mass ratio Al : O₂ : Al₂O₃ is 108 : 96 : 204 = 9 : 8 : 17.'
            },
            options: [
              {
                text: { vi: '9 phân tử', en: '9 molecules' },
                feedback: { vi: '12 gấp 3 lần 4, nên số phân tử O₂ cũng gấp 3: 3 × 3 = 9.', en: '12 is 3 times 4, so the O₂ is also 3 times as many: 3 × 3 = 9.' },
                correct: true
              },
              {
                text: { vi: '3 phân tử', en: '3 molecules' },
                feedback: { vi: '3 phân tử O₂ chỉ đủ cho 4 nguyên tử Al.', en: '3 O₂ molecules are enough for only 4 Al atoms.' }
              },
              {
                text: { vi: '11 phân tử', en: '11 molecules' },
                feedback: { vi: 'Con cộng thêm 8 vào cả hai số. Tỉ lệ thì phải nhân, không cộng.', en: 'You added 8 to both numbers. A ratio is scaled by multiplying, not adding.' }
              }
            ]
          },
          {
            id: 'c8cv-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử đinh sắt 5,6 g gỉ một phần, nay nặng 5,9 g (gỉ thật ngậm nước, ở đây coi gần đúng là Fe₂O₃, chưa bong). 0,3 g tăng thêm là gì?',
              en: 'Suppose a 5.6 g iron nail partly rusts and now weighs 5.9 g (real rust holds water; treat it as Fe₂O₃, none flaked off). What is the extra 0.3 g?'
            },
            explain: {
              vi: '4Fe + 3O₂ → 2Fe₂O₃. Tính cả oxygen của không khí thì tổng khối lượng không đổi. Gỉ thật còn có nước, nên con số ở đây chỉ gần đúng.',
              en: '4Fe + 3O₂ → 2Fe₂O₃. Count the oxygen from the air and the total mass has not changed. Real rust also holds water, so these numbers are only approximate.'
            },
            options: [
              {
                text: { vi: 'Oxygen lấy từ không khí', en: 'Oxygen taken from the air' },
                feedback: { vi: 'Sắt đã có sẵn trong 5,6 g. Phần thêm chỉ là oxygen gắn vào sắt.', en: 'The iron was already in the 5.6 g. The extra is only the oxygen joined to it.' },
                correct: true
              },
              {
                text: { vi: 'Khối lượng của cả lớp gỉ', en: 'The mass of all the rust' },
                feedback: { vi: 'Lớp gỉ gồm cả sắt vốn có của đinh. Với Fe₂O₃, 0,3 g oxygen gắn với 0,7 g sắt, thành 1,0 g gỉ.', en: 'The rust also contains iron from the nail. In Fe₂O₃, 0.3 g of oxygen joins 0.7 g of iron to make 1.0 g of rust.' }
              },
              {
                text: { vi: 'Sắt mới do gỉ sinh ra', en: 'New iron made by rusting' },
                feedback: { vi: 'Khi gỉ, sắt không sinh thêm mà bớt đi, vì một phần đã thành gỉ.', en: 'Rusting makes no new iron. There is less iron metal, because some has turned into rust.' }
              }
            ]
          },
          {
            id: 'c8cv-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử viên than tổ ong 1 kg cháy hết, chỉ còn xỉ nhẹ hơn nhiều. Điều này có trái với định luật bảo toàn khối lượng không? Hãy giải thích.',
              en: 'Suppose a 1 kg honeycomb coal briquette burns out and leaves much lighter ash. Does this go against the law of conservation of mass? Explain.'
            },
            explain: {
              vi: 'Khối lượng xỉ + khí CO₂ và CO = khối lượng than + oxygen đã phản ứng. An toàn: khí CO không màu, không mùi, rất độc; tuyệt đối không đốt than trong phòng kín.',
              en: 'Ash + CO₂ and CO gases = coal + the oxygen that reacted. Safety: CO has no colour or smell and is very toxic. Never burn coal in a closed room.'
            },
            model: {
              vi: 'Không trái. Carbon phản ứng với oxygen tạo khí CO₂ và CO bay đi nên xỉ nhẹ hơn. Cộng cả khí bay đi, tổng khối lượng vẫn bằng than cộng oxygen. Khí CO rất độc, không đốt than trong phòng kín.',
              en: 'No. Carbon reacts with oxygen to form CO₂ and CO, which escape, so the ash is lighter. Count those gases and the total equals the coal plus the oxygen. CO is very toxic: never burn coal in a closed room.'
            },
            points: [
              { vi: 'Khẳng định không vi phạm định luật bảo toàn khối lượng', en: 'States clearly that it does not violate conservation of mass' },
              { vi: 'Có khí CO₂ và CO bay đi; lưu ý CO rất độc, không đốt than phòng kín', en: 'CO₂ and CO gases escape; CO is very toxic—never burn in a closed room' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8cv-r1',
            front: { vi: 'Phát biểu định luật bảo toàn khối lượng.', en: 'State the law of conservation of mass.' },
            back: { vi: 'Trong một phản ứng hoá học, tổng khối lượng các chất sản phẩm bằng tổng khối lượng các chất tham gia.', en: 'In a chemical reaction, the total mass of products equals the total mass of reactants.' }
          },
          {
            id: 'c8cv-r2',
            front: { vi: 'Giải thích định luật bảo toàn khối lượng theo nguyên tử.', en: 'Explain conservation of mass in terms of atoms.' },
            back: { vi: 'Trong phản ứng chỉ thay đổi liên kết giữa các nguyên tử, còn số nguyên tử mỗi nguyên tố giữ nguyên.', en: 'Only bonds between atoms rearrange; the number of atoms of every element stays unchanged.' }
          },
          {
            id: 'c8cv-r3',
            front: { vi: 'Nêu ba bước lập phương trình hoá học.', en: 'List the three steps to write a chemical equation.' },
            back: { vi: '1. Viết sơ đồ phản ứng; 2. Cân bằng hệ số mỗi nguyên tố hai vế; 3. Viết phương trình với mũi tên liền.', en: '1. Write the skeleton; 2. Balance coefficients on both sides; 3. Write the final equation with a solid arrow.' }
          },
          {
            id: 'c8cv-r4',
            front: { vi: 'Khi cân bằng phương trình hoá học, tuyệt đối không được sửa phần nào?', en: 'What must you never change when balancing a chemical equation?' },
            back: { vi: 'Không bao giờ sửa chỉ số nhỏ trong công thức hoá học (chỉ thêm hệ số đứng trước công thức).', en: 'Never change subscripts inside chemical formulas (only add coefficients in front).' }
          },
          {
            id: 'c8cv-r5',
            front: { vi: 'Vì sao cân một hệ hở sau phản ứng có thể thấy nặng hơn hoặc nhẹ hơn dù định luật bảo toàn khối lượng vẫn đúng?', en: 'Why can an open container appear heavier or lighter after a reaction even though mass is still conserved?' },
            back: { vi: 'Vì chất khí (như O₂, CO₂, hơi nước) có thể đi vào hoặc bay ra khỏi hệ hở; nếu tính cả phần khí đó thì tổng khối lượng vẫn bằng nhau.', en: 'Because gases (like O₂, CO₂, or water vapor) can enter or escape an open system; including those gases, total mass stays equal.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
