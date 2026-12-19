/* Phòng thử · Toán 3 · m3-pack-price · bài m3-money · kỹ năng mo-count (Lô VD-3).
 * Does buying in a pack always cost less than buying singles? (Simulated prices: "Giá giả sử").
 * Prices: single = 3 000 dong/pencil; pack of 4 = 10 000 dong (2 500/pencil); pack of 10 = 32 000 dong (3 200/pencil).
 * Controls: need in [3, 4, 8, 10] x way in ['single', 'pack4', 'pack10'] -> 12 combos.
 * Equal-cost boundary case: need = 10, pack4 -> 3 packs (12 pencils, 2 extra), 30 000 = 30 000 (single).
 * Grade 3 rules: all vi text font-size >= 22 in 400 px viewBox; no %, no decimals, no >=/<=; space thousands; ':' for division in vi.
 * Question ids xp-pp-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 3 Kết nối tri thức (Tiền Việt Nam, phép nhân chia), REPO-GOC commit 8f71218 (lessons/m3-money/lesson.js); lời, giá giả sử và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var GOOD = '#15803d', BAD = '#b91c1c', SAME = '#1d4ed8';

  var SINGLE_PRICE = 3000;
  var PACK4_PRICE = 10000;
  var PACK10_PRICE = 32000;

  function sp(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function calcPurchase(need, way) {
    var packs = 0, bought = need, cost = need * SINGLE_PRICE;
    if (way === 'pack4') {
      packs = Math.ceil(need / 4);
      bought = packs * 4;
      cost = packs * PACK4_PRICE;
    } else if (way === 'pack10') {
      packs = Math.ceil(need / 10);
      bought = packs * 10;
      cost = packs * PACK10_PRICE;
    }
    var singleCost = need * SINGLE_PRICE;
    return {
      need: need,
      way: way,
      packs: packs,
      bought: bought,
      extra: bought - need,
      cost: cost,
      singleCost: singleCost,
      diff: cost - singleCost
    };
  }

  /* Draw one upright countable pencil centered at cx, top at y, height h (default 58) */
  function pencil(cx, y, isExtra, tag) {
    var fillBody = isExtra ? '#e2e8f0' : '#f59e0b';
    var strokeBody = isExtra ? '#94a3b8' : '#92400e';
    var fillTip = isExtra ? '#f1f5f9' : '#fde68a';
    var fillLead = isExtra ? '#94a3b8' : '#1e293b';
    var fillEraser = isExtra ? '#cbd5e1' : '#f43f5e';
    var dash = isExtra ? ' stroke-dasharray="3 2"' : '';
    var s = '<g data-pencil="' + (tag || '1') + '" data-extra="' + (isExtra ? '1' : '0') + '">';
    // Tip triangle (top)
    s += '<polygon points="' + cx + ',' + y + ' ' + (cx - 7) + ',' + (y + 13) + ' ' + (cx + 7) + ',' + (y + 13) + '" fill="' + fillTip + '" stroke="' + strokeBody + '" stroke-width="1.5"/>';
    s += '<polygon points="' + cx + ',' + y + ' ' + (cx - 3) + ',' + (y + 6) + ' ' + (cx + 3) + ',' + (y + 6) + '" fill="' + fillLead + '"/>';
    // Body
    s += '<rect x="' + (cx - 7) + '" y="' + (y + 13) + '" width="14" height="36" fill="' + fillBody + '" stroke="' + strokeBody + '" stroke-width="1.5"' + dash + '/>';
    // Eraser
    s += '<rect x="' + (cx - 7) + '" y="' + (y + 49) + '" width="14" height="9" rx="2" fill="' + fillEraser + '" stroke="' + strokeBody + '" stroke-width="1.5"/>';
    s += '</g>';
    return s;
  }

  /* Small horizontal pencil icon for base price list */
  function miniPencil(cx, y) {
    return '<g>' +
      '<polygon points="' + cx + ',' + y + ' ' + (cx - 4) + ',' + (y + 8) + ' ' + (cx + 4) + ',' + (y + 8) + '" fill="#fde68a" stroke="#92400e" stroke-width="1.2"/>' +
      '<rect x="' + (cx - 4) + '" y="' + (y + 8) + '" width="8" height="22" fill="#f59e0b" stroke="#92400e" stroke-width="1.2"/>' +
      '<rect x="' + (cx - 4) + '" y="' + (y + 30) + '" width="8" height="5" rx="1" fill="#f43f5e" stroke="#92400e" stroke-width="1.2"/>' +
      '</g>';
  }

  function drawBase() {
    var s = '<rect width="400" height="332" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, 'Giá giả sử: 3 cách mua bút', 'Simulated prices: 3 ways', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Row 1: Single
    s += '<rect x="14" y="76" width="372" height="74" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += miniPencil(54, 96);
    s += T(238, 108, 'Mua lẻ 1 bút: 3 000 đ', 'Single (1): 3,000 dong', { size: 22, weight: 700, fill: INK, anchor: 'middle' });

    // Row 2: Pack of 4
    s += '<rect x="14" y="160" width="372" height="74" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>';
    for (var i = 0; i < 4; i++) s += miniPencil(32 + i * 14, 180);
    s += T(238, 192, 'Hộp 4 bút: 10 000 đ', 'Pack of 4: 10,000 dong', { size: 22, weight: 700, fill: '#1d4ed8', anchor: 'middle' });

    // Row 3: Pack of 10
    s += '<rect x="14" y="244" width="372" height="74" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>';
    for (var j = 0; j < 5; j++) s += miniPencil(26 + j * 14, 250);
    for (var k = 0; k < 5; k++) s += miniPencil(26 + k * 14, 282);
    s += T(238, 276, 'Hộp 10 bút: 32 000 đ', 'Pack of 10: 32,000 dong', { size: 22, weight: 700, fill: '#c2410c', anchor: 'middle' });

    return svg(400, 332, s);
  }

  function drawModel(need, way) {
    var p = calcPurchase(need, way);
    var s = '<rect width="400" height="364" rx="14" fill="#f8fafc"/>';

    // Top title
    var wayVi = way === 'single' ? 'Mua lẻ ' + p.bought + ' bút'
      : (way === 'pack4' ? 'Mua ' + p.packs + ' hộp 4 (' + p.bought + ' bút)' : 'Mua 1 hộp 10 (10 bút)');
    var wayEn = way === 'single' ? 'Buy ' + p.bought + ' singles'
      : (way === 'pack4' ? 'Buy ' + p.packs + (p.packs === 1 ? ' pack' : ' packs') + ' of 4 (' + p.bought + ')' : 'Buy 1 pack of 10');

    s += T(200, 26, 'Giá giả sử · Cần ' + need + ' bút', 'Simulated · Need ' + need, { size: 22, weight: 800, fill: INK, anchor: 'middle' });
    s += T(200, 74, wayVi, wayEn, { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });

    // Draw countable pencils in boxes (for packs) or loose row (for singles)
    var py = 128;
    var idx = 0;
    if (way === 'single') {
      var step = 28;
      var totalW = (p.bought - 1) * step;
      var startX = 200 - totalW / 2;
      for (var i = 0; i < p.bought; i++) {
        s += pencil(startX + i * step, py, false, '1');
      }
    } else if (way === 'pack4') {
      var boxW = 112, gap = 14;
      var groupW = p.packs * boxW + (p.packs - 1) * gap;
      var bx0 = 200 - groupW / 2;
      for (var b = 0; b < p.packs; b++) {
        var bx = bx0 + b * (boxW + gap);
        s += '<rect data-box="pack4" x="' + bx + '" y="' + (py - 8) + '" width="' + boxW + '" height="74" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>';
        for (var k = 0; k < 4; k++) {
          var cx = bx + 17 + k * 26;
          s += pencil(cx, py, idx >= need, '1');
          idx++;
        }
      }
    } else {
      // pack10: 1 box of 10 pencils in a clean single row
      s += '<rect data-box="pack10" x="28" y="' + (py - 8) + '" width="344" height="74" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>';
      for (var m = 0; m < 10; m++) {
        s += pencil(47 + m * 34, py, m >= need, '1');
      }
    }

    // Count & extra line
    var cntVi = 'Dùng ' + need + ' bút · Thừa ' + p.extra + ' bút';
    var cntEn = 'Use ' + need + ' · Extra ' + p.extra;
    s += T(200, 232, cntVi, cntEn, { size: 22, weight: 700, fill: p.extra > 0 ? MUTED : INK, anchor: 'middle' });

    // Cost bar at bottom
    var col = p.diff < 0 ? GOOD : (p.diff > 0 ? BAD : SAME);
    var bg = p.diff < 0 ? '#dcfce7' : (p.diff > 0 ? '#fee2e2' : '#dbeafe');
    s += '<rect x="24" y="278" width="352" height="70" rx="12" fill="' + bg + '" stroke="' + col + '" stroke-width="2.2"/>';
    s += T(200, 308, 'Trả: ' + sp(p.cost) + ' đồng', 'Pay: ' + p.cost.toLocaleString('en-US') + ' dong', { size: 22, weight: 800, fill: col, anchor: 'middle' });

    return svg(400, 364, s);
  }

  KL.labs.define({
    id: 'm3-pack-price',
    lesson: 'm3-money',
    skill: 'mo-count',
    minutes: [1, 3, 2],
    use: B('Thử số bút cần dùng và ba cách mua (lẻ, hộp 4, hộp 10) để biết mua hộp to không hẳn rẻ hơn, cần so giá mỗi cái và xem có mua thừa không.',
      'Test needed pencils and three buying options (singles, pack of 4, pack of 10) to see that bigger packs are not always cheaper—compare unit price and extra items.'),
    hero: {
      tag: B('So sánh giá mua', 'Comparing prices'),
      question: B('Mua bút theo hộp có luôn rẻ hơn mua lẻ không?', 'Is buying pencils by the box always cheaper than buying singles?'),
      lead: B('Chọn số bút cần dùng và cách mua để xem phải trả bao nhiêu tiền và thừa mấy cái bút.',
        'Pick how many pencils you need and how to buy them to see total cost and any extra pencils.')
    },
    base: {
      text: B('Cửa hàng bán bút chì theo ba cách (giá giả sử): mua lẻ 3 000 đồng một cái; hộp 4 cái giá 10 000 đồng; hộp 10 cái giá 32 000 đồng. Bin nói: "Mua hộp càng to thì càng rẻ."',
        'A shop sells pencils three ways (simulated prices): 3,000 dong each; a pack of 4 for 10,000 dong; a pack of 10 for 32,000 dong. Bin says: "The bigger the pack, the cheaper it is."'),
      draw: drawBase,
      alt: B('Bảng giá giả sử ba cách mua bút chì: mua lẻ 1 bút 3 000 đồng, hộp 4 bút 10 000 đồng, hộp 10 bút 32 000 đồng.',
        'Simulated price list for pencils: 1 single for 3,000 dong, pack of 4 for 10,000 dong, pack of 10 for 32,000 dong.')
    },
    predict: {
      question: B('Câu nói của Bin: "Mua hộp càng to thì càng rẻ" thế nào?', 'What do you think of Bin’s claim: "The bigger the pack, the cheaper it is"?'),
      options: [
        B('Sai, có hộp to mà mỗi cái lại đắt hơn', 'Wrong, a bigger pack can cost more per pencil'),
        B('Đúng, hộp càng nhiều bút thì càng rẻ', 'Right, more pencils in a pack means cheaper'),
        B('Đúng, khi mua nhiều bút thì hộp to rẻ hơn', 'Right, when buying many pencils a big pack is cheaper')
      ],
      answer: 0
    },
    model: {
      title: B('Thử số bút cần dùng và cách mua', 'Try pencil counts and buying options'),
      keep: B('Giữ nguyên bảng giá giả sử: mua lẻ 3 000 đồng một cái, hộp 4 giá 10 000 đồng, hộp 10 giá 32 000 đồng.',
        'Keep the simulated prices fixed: 3,000 dong single, 10,000 dong pack of 4, 32,000 dong pack of 10.'),
      controls: [
        {
          id: 'need', kind: 'choice',
          label: B('Số bút cần dùng', 'Pencils needed'),
          values: [3, 4, 8, 10], start: 4,
          text: function (n) { return B(n + ' bút', n + ' pencils'); },
          spec: {
            change: B('số bút chì cần dùng', 'number of pencils needed'),
            unit: B('cái bút', 'pencils'),
            range: B('3, 4, 8 hoặc 10 bút', '3, 4, 8, or 10 pencils'),
            keep: B('bảng giá giả sử và cách mua đang chọn', 'the simulated prices and selected buying option'),
            rule: B('mua theo hộp thì phải mua đủ số hộp nguyên để có ít nhất số bút cần dùng, nên có lúc thừa bút', 'buying packs requires whole packs to reach at least the needed count, which can leave extra pencils')
          }
        },
        {
          id: 'way', kind: 'choice',
          label: B('Cách mua', 'Way to buy'),
          values: ['single', 'pack4', 'pack10'], start: 'pack4',
          text: function (w) {
            return w === 'single' ? B('Mua lẻ', 'Singles') : (w === 'pack4' ? B('Hộp 4', 'Pack of 4') : B('Hộp 10', 'Pack of 10'));
          },
          spec: {
            change: B('cách mua: mua lẻ từng cái, mua hộp 4 cái hay mua hộp 10 cái', 'buying method: singles, pack of 4, or pack of 10'),
            unit: B('cách mua', 'option'),
            range: B('mua lẻ, hộp 4 hoặc hộp 10', 'singles, pack of 4, or pack of 10'),
            keep: B('số bút cần dùng đang chọn và bảng giá giả sử', 'the selected pencil count and simulated prices'),
            rule: B('giá mỗi cái ở hộp 4 là 2 500 đồng (rẻ hơn mua lẻ 3 000 đồng), còn ở hộp 10 là 3 200 đồng (đắt hơn mua lẻ)', 'unit price is 2,500 dong in a pack of 4 (less than 3,000) and 3,200 dong in a pack of 10 (more than 3,000)')
          }
        }
      ],
      draw: function (v) { return drawModel(v.need, v.way); },
      alt: function (v) {
        var p = calcPurchase(v.need, v.way);
        return B('Cần ' + p.need + ' bút, mua ' + p.bought + ' bút (thừa ' + p.extra + ' bút), trả ' + sp(p.cost) + ' đồng (giá giả sử).',
          'Need ' + p.need + ' pencils, bought ' + p.bought + ' (' + p.extra + ' extra), pay ' + p.cost.toLocaleString('en-US') + ' dong (simulated).');
      },
      readout: function (v) {
        var p = calcPurchase(v.need, v.way);
        var line1 = B('Trả ' + sp(p.cost) + ' đồng (mua ' + p.bought + ' bút, thừa ' + p.extra + ' bút).',
          'Pay ' + p.cost.toLocaleString('en-US') + ' dong (buy ' + p.bought + ', ' + p.extra + ' extra).');
        var line2;
        if (v.way === 'single') {
          line2 = B('Đây là cách mua lẻ: 3 000 đồng mỗi bút, không thừa bút nào.',
            'This is buying singles: 3,000 dong each, with no extra pencils.');
        } else if (p.diff < 0) {
          line2 = B('Rẻ hơn mua lẻ ' + sp(-p.diff) + ' đồng (mua lẻ hết ' + sp(p.singleCost) + ' đồng).',
            'Saves ' + (-p.diff).toLocaleString('en-US') + ' dong vs singles (' + p.singleCost.toLocaleString('en-US') + ' dong).');
        } else if (p.diff === 0) {
          line2 = B('Bằng tiền mua lẻ (' + sp(p.singleCost) + ' đồng), còn thừa ' + p.extra + ' bút.',
            'Same cost as singles (' + p.singleCost.toLocaleString('en-US') + ' dong), with ' + p.extra + ' extra pencils.');
        } else {
          line2 = B('Đắt hơn mua lẻ ' + sp(p.diff) + ' đồng (mua lẻ hết ' + sp(p.singleCost) + ' đồng).',
            'Costs ' + p.diff.toLocaleString('en-US') + ' dong more than singles (' + p.singleCost.toLocaleString('en-US') + ' dong).');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('So giá mỗi cái rồi xem có phải mua thừa không', 'Compare unit price and check for extra items'),
      lines: [
        B('Muốn biết hộp nào rẻ hơn, lấy giá hộp chia cho số cái để tìm giá mỗi cái: hộp 4 có giá 10 000 : 4 = 2 500 đồng một bút (rẻ hơn mua lẻ 3 000 đồng).',
          'To compare packs, divide pack price by count to find unit price: pack of 4 is 10,000 ÷ 4 = 2,500 dong each (less than 3,000).'),
        B('Hộp 10 có giá 32 000 : 10 = 3 200 đồng một bút, đắt hơn mua lẻ 3 000 đồng nên mua hộp to hơn chưa chắc rẻ hơn.',
          'Pack of 10 is 32,000 ÷ 10 = 3,200 dong each—more than buying singles at 3,000 dong—so a bigger pack is not automatically cheaper.'),
        B('Khi cần 10 bút, mua 3 hộp 4 hết 30 000 đồng, bằng tiền mua lẻ 10 bút và còn thừa 2 bút.',
          'When you need 10 pencils, 3 packs of 4 cost 30,000 dong—the same as 10 singles, with 2 pencils left over.')
      ],
      limit: B('Giá mỗi cái rẻ hơn mà phải mua thừa thì có lúc vẫn tốn hơn (cần 3 bút: hộp 4 hết 10 000 đồng, mua lẻ 9 000 đồng). Nếu giá mỗi cái rẻ hơn và dùng hết số bút trong hộp thì chắc chắn không tốn hơn mua lẻ.',
        'A lower unit price can still cost more when you buy extras (needing 3 pencils: pack of 4 is 10,000 vs 9,000 for 3 singles). If unit price is lower and you use every pencil in the pack, it will not cost more than singles.')
    },
    transfer: [
      {
        id: 'xp-pp-save',
        question: B('Vở mua lẻ 6 000 đồng một quyển; lốc 5 quyển giá 25 000 đồng. Cần đúng 5 quyển, mua lốc rẻ hơn mua lẻ bao nhiêu?',
          'Notebooks cost 6,000 dong each, or 25,000 dong for a pack of 5. Needing 5 notebooks, how much does the pack save over buying singles?'),
        options: [
          { text: B('5 000 đồng', '5,000 dong') },
          { text: B('1 000 đồng', '1,000 dong'),
            hint: B('1 000 đồng là tiền rẻ hơn trên mỗi quyển vở. Con cần mua tất cả mấy quyển?',
              '1,000 dong is the saving on one notebook. How many notebooks are you buying in total?') },
          { text: B('25 000 đồng', '25,000 dong'),
            hint: B('25 000 đồng là giá cả lốc 5 quyển. Đề hỏi mua lốc rẻ hơn mua lẻ bao nhiêu tiền.',
              '25,000 dong is the price of the pack. The question asks how much you save compared with singles.') },
          { text: B('30 000 đồng', '30,000 dong'),
            hint: B('30 000 đồng là tiền mua lẻ 5 quyển. Con hãy trừ đi giá của lốc 5 quyển để tìm phần rẻ hơn.',
              '30,000 dong is the cost of 5 singles. Subtract the pack price to find the savings.') }
        ],
        correct: 0,
        proof: B('Mua lẻ 5 quyển hết 6 000 × 5 = 30 000 đồng. Mua lốc 5 quyển hết 25 000 đồng. Mua lốc rẻ hơn 30 000 − 25 000 = 5 000 đồng.',
          'Five singles cost 6,000 × 5 = 30,000 dong. One pack costs 25,000 dong. The pack saves 30,000 − 25,000 = 5,000 dong.')
      },
      {
        id: 'xp-pp-error',
        question: B('Lan nói: "Hộp 10 bút giá 32 000 đồng rẻ hơn mua lẻ, vì một lần mua được nhiều bút." Nhận xét nào đúng?',
          'Lan says: "The 10-pencil pack for 32,000 dong is cheaper than singles because you get more pencils at once." Which statement is right?'),
        options: [
          { text: B('Mỗi bút trong hộp 10 giá 3 200 đồng, đắt hơn mua lẻ 3 000 đồng', 'Each pencil in the pack of 10 is 3,200 dong, more than 3,000 single') },
          { text: B('Lan nói đúng, mua hộp 10 bút giá 32 000 đồng rẻ hơn mua lẻ', 'Lan is right, the 32,000 dong pack of 10 is cheaper than singles'),
            hint: B('Con thử chia 32 000 đồng cho 10 cái bút xem mỗi cái trong hộp 10 giá bao nhiêu tiền.',
              'Divide 32,000 dong by 10 pencils to see the price of one pencil in the pack.') },
          { text: B('Hộp 10 bút giá 32 000 đồng nên mỗi bút chỉ có 2 500 đồng', 'The 32,000 dong pack of 10 costs 2,500 dong per pencil'),
            hint: B('2 500 đồng là giá mỗi bút của hộp nào? Con tính lại 32 000 : 10.',
              'Which pack has a unit price of 2,500 dong? Recalculate 32,000 ÷ 10.') },
          { text: B('Mua lẻ 10 bút hết 35 000 đồng nên đắt hơn hộp 10 bút', 'Ten singles cost 35,000 dong, more than the pack of 10'),
            hint: B('Mua lẻ 3 000 đồng một cái thì 10 cái hết bao nhiêu tiền? Con nhân 3 000 × 10.',
              'At 3,000 dong each, how much do 10 singles cost? Multiply 3,000 × 10.') }
        ],
        correct: 0,
        proof: B('Giá mỗi bút trong hộp 10 là 32 000 : 10 = 3 200 đồng, đắt hơn giá mua lẻ 3 000 đồng mỗi bút (mua lẻ 10 bút chỉ hết 30 000 đồng).',
          'Each pencil in the pack of 10 costs 32,000 ÷ 10 = 3,200 dong, more than 3,000 dong each (10 singles cost 30,000 dong).')
      },
      {
        id: 'xp-pp-need3',
        question: B('Chỉ cần 3 cái bút chì theo bảng giá giả sử ở trên; cách nào trả ít tiền nhất?',
          'You only need 3 pencils using the simulated prices above; which option costs the least?'),
        options: [
          { text: B('Mua lẻ 3 cái', 'Buy 3 singles') },
          { text: B('Mua 1 hộp 4 cái', 'Buy 1 pack of 4'),
            hint: B('Con thử chọn số bút cần dùng là 3 trên mô hình rồi đổi giữa mua lẻ và hộp 4 để so tiền phải trả.',
              'Set pencils needed to 3 on the model and switch between singles and pack of 4 to compare the total cost.') },
          { text: B('Mua 1 hộp 10 cái', 'Buy 1 pack of 10'),
            hint: B('Mua 1 hộp 10 cái thì phải trả bao nhiêu tiền và thừa mấy cái bút so với lúc chỉ cần 3 cái?',
              'How much does 1 pack of 10 cost, and how many extra pencils would you have when you need 3?') },
          { text: B('Mua lẻ 4 cái', 'Buy 4 singles'),
            hint: B('Con chỉ cần 3 cái bút thôi. Mua lẻ 4 cái có tốn nhiều tiền hơn mua lẻ 3 cái không?',
              'You only need 3 pencils. Does buying 4 singles cost more than buying 3 singles?') }
        ],
        correct: 0,
        proof: B('Mua lẻ 3 cái hết 3 000 × 3 = 9 000 đồng, ít tiền hơn mua 1 hộp 4 cái (10 000 đồng, thừa 1 bút) và hộp 10 cái (32 000 đồng).',
          'Buying 3 singles costs 3,000 × 3 = 9,000 dong, less than 1 pack of 4 (10,000 dong, 1 extra) or 1 pack of 10 (32,000 dong).')
      }
    ],
    done: B('Muốn biết cách mua nào ít tốn tiền hơn, so giá mỗi cái rồi xem có phải mua thừa không; nếu giá mỗi cái rẻ hơn và dùng hết số bút trong hộp thì chắc chắn không tốn hơn mua lẻ.',
      'To find the cheaper way to buy, compare unit prices and check for extras; if unit price is lower and you use every item in the pack, it will not cost more than singles.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
