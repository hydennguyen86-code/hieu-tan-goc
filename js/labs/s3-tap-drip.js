/* Phòng thử · TNXH 3 · s3-tap-drip · bài s3-use-wisely · kỹ năng s3-uw-save (Lô VD-11).
 * Measuring a dripping tap for 1 hour and multiplying up (only reliable when the tap drips evenly).
 * Simulated data ("số giả sử"):
 *   rate = 'slow' (200 ml/hour): 1 h -> 200 ml; 5 h -> 1 000 ml (1 l); 10 h -> 2 000 ml (2 l); 24 h -> 4 800 ml (4 l 800 ml)
 *   rate = 'fast' (400 ml/hour): 1 h -> 400 ml; 5 h -> 2 000 ml (2 l); 10 h -> 4 000 ml (4 l); 24 h -> 9 600 ml (9 l 600 ml)
 * Controls: rate (2 choices) x hours (1, 5, 10, 24) = 8 combos.
 * Equal case: slow 10 hours (2 000 ml = 2 l) = fast 5 hours (2 000 ml = 2 l).
 * Grade 3 rules: font-size >= 22 in 400 px viewBox; no %, no decimals, no >=/<=.
 * Hints never write out the calculation to the answer (luật 19).
 * Question ids xp-td-* are new and appear in no lesson.
 * Nguồn tham khảo: REPO-GOC commit 8f71218 (lessons/s3-use-wisely/lesson.js, câu s3-uw-apply-save-water), ý tưởng máy tính giọt nước của Cục Khảo sát Địa chất Hoa Kỳ (USGS, Drip Calculator) và chương trình WaterSense của Cơ quan Bảo vệ Môi trường Hoa Kỳ (EPA, Fix a Leak Week) (đọc đối chiếu ngày 19/12/2026, chỉ lấy ý tưởng, không chép số liệu hay chữ); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0284c7', BLUE_LIGHT = '#bae6fd', ORANGE = '#c2410c', RED = '#b91c1c', GREEN = '#15803d';

  var RATES = {
    slow: { ml: 200, label: B('Chậm: 200 ml mỗi giờ', 'Slow: 200 ml per hour'), shortVi: 'Chậm 200 ml/giờ', shortEn: 'Slow 200 ml/h' },
    fast: { ml: 400, label: B('Nhanh: 400 ml mỗi giờ', 'Fast: 400 ml per hour'), shortVi: 'Nhanh 400 ml/giờ', shortEn: 'Fast 400 ml/h' }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function fmtNum(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function fmtLitreVi(ml) {
    var l = Math.floor(ml / 1000);
    var rem = ml % 1000;
    if (l === 0) return fmtNum(rem) + ' ml';
    if (rem === 0) return l + ' l';
    return l + ' l ' + fmtNum(rem) + ' ml';
  }

  function fmtLitreEn(ml) {
    var l = Math.floor(ml / 1000);
    var rem = ml % 1000;
    if (l === 0) return fmtNum(rem) + ' ml';
    if (rem === 0) return l + ' l';
    return l + ' l ' + fmtNum(rem) + ' ml';
  }

  function drawTapAndCup(cx, topY, rateMl, showDrops) {
    var s = '';
    // Wall pipe and tap spout
    s += '<rect x="' + (cx - 46) + '" y="' + (topY + 12) + '" width="44" height="12" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2"/>';
    s += '<path d="M' + (cx - 6) + ' ' + (topY + 18) + ' Q' + (cx + 8) + ' ' + (topY + 18) + ' ' + (cx + 8) + ' ' + (topY + 34) + '" fill="none" stroke="#64748b" stroke-width="11" stroke-linecap="round"/>';
    s += '<rect x="' + (cx - 32) + '" y="' + (topY + 2) + '" width="22" height="8" rx="3" fill="#0369a1"/>';
    // Water drop(s)
    if (showDrops >= 1) {
      s += '<path d="M' + (cx + 8) + ' ' + (topY + 42) + ' Q' + (cx + 15) + ' ' + (topY + 54) + ' ' + (cx + 8) + ' ' + (topY + 57) + ' Q' + (cx + 1) + ' ' + (topY + 54) + ' ' + (cx + 8) + ' ' + (topY + 42) + 'Z" fill="' + BLUE + '"/>';
    }
    if (showDrops >= 2) {
      s += '<path d="M' + (cx + 8) + ' ' + (topY + 62) + ' Q' + (cx + 14) + ' ' + (topY + 72) + ' ' + (cx + 8) + ' ' + (topY + 75) + ' Q' + (cx + 2) + ' ' + (topY + 72) + ' ' + (cx + 8) + ' ' + (topY + 62) + 'Z" fill="' + BLUE + '"/>';
    }
    // Measuring cup (500 ml scale, height 68 px)
    var cupX = cx - 22, cupY = topY + 86, cupW = 56, cupH = 68;
    if (rateMl > 0) {
      var fillH = Math.round((rateMl / 500) * (cupH - 6));
      s += '<rect x="' + (cupX + 2) + '" y="' + (cupY + cupH - fillH - 2) + '" width="' + (cupW - 4) + '" height="' + fillH + '" rx="3" fill="' + BLUE_LIGHT + '"/>';
    }
    s += '<rect x="' + cupX + '" y="' + cupY + '" width="' + cupW + '" height="' + cupH + '" rx="6" fill="none" stroke="#334155" stroke-width="2.4"/>';
    // 4 graduation ticks on cup (100, 200, 300, 400 ml)
    for (var i = 1; i <= 4; i++) {
      var ty = cupY + cupH - Math.round((i * 100 / 500) * (cupH - 6)) - 2;
      s += '<line x1="' + (cupX + 2) + '" y1="' + ty + '" x2="' + (cupX + 14) + '" y2="' + ty + '" stroke="#334155" stroke-width="2"/>';
    }
    return s;
  }

  function drawOneBottle(x, y, fillRatio, idx, remMl) {
    var bodyW = 30, bodyH = 54, capW = 14, capH = 8;
    var s = '';
    var isFull = fillRatio >= 1;
    var attrs = isFull
      ? 'data-bottle="full" data-idx="' + idx + '"'
      : 'data-bottle="partial" data-idx="' + idx + '" data-ml="' + remMl + '"';
    s += '<g ' + attrs + '>';
    // Cap
    s += '<rect x="' + (x + (bodyW - capW) / 2) + '" y="' + y + '" width="' + capW + '" height="' + capH + '" rx="2" fill="#0369a1"/>';
    // Bottle outline
    var by = y + capH;
    s += '<rect x="' + x + '" y="' + by + '" width="' + bodyW + '" height="' + bodyH + '" rx="6" fill="#ffffff" stroke="#0369a1" stroke-width="2.2"/>';
    // Water fill proportional to ml
    var waterH = Math.max(4, Math.round((bodyH - 4) * fillRatio));
    var wy = by + bodyH - 2 - waterH;
    s += '<rect x="' + (x + 2) + '" y="' + wy + '" width="' + (bodyW - 4) + '" height="' + waterH + '" rx="4" fill="' + (isFull ? BLUE : '#7dd3fc') + '"/>';
    s += '</g>';
    return s;
  }

  function drawBottles(totalMl) {
    var s = '<rect x="142" y="64" width="244" height="176" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    var full = Math.floor(totalMl / 1000);
    var rem = totalMl % 1000;
    var totalSlots = full + (rem > 0 ? 1 : 0);
    var cols = 5;
    var pitchX = 44;
    var startX = 162;
    for (var i = 0; i < totalSlots; i++) {
      var col = i % cols;
      var row = Math.floor(i / cols);
      var bx = startX + col * pitchX;
      var by = 78 + row * 80;
      if (i < full) {
        s += drawOneBottle(bx, by, 1, i + 1, 1000);
      } else {
        s += drawOneBottle(bx, by, rem / 1000, i + 1, rem);
      }
    }
    return s;
  }

  function drawBase() {
    var s = '<rect width="400" height="412" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, 'Vòi rỉ nhỏ giọt đều (1 giờ)', 'Evenly dripping tap (1 hour)', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    s += '<rect x="14" y="64" width="124" height="176" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += drawTapAndCup(74, 72, 200, 1);

    s += '<rect x="146" y="64" width="240" height="176" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(266, 106, 'Cô đặt cốc có vạch ml', 'Teacher sets a ml cup', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' });
    s += T(266, 166, 'hứng nước trong 1 giờ', 'to collect for 1 hour', { size: 22, weight: 700, fill: INK, anchor: 'middle' });

    s += '<rect x="14" y="254" width="372" height="142" rx="12" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 286, 'Bin: Vài giọt thôi,', 'Bin: Just a few drops,', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    s += T(200, 340, 'chẳng đáng bao nhiêu!', 'barely anything at all!', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    return svg(400, 412, s);
  }

  function drawModel(rateId, hours) {
    var r = RATES[rateId];
    var totalMl = r.ml * hours;
    var full = Math.floor(totalMl / 1000);
    var rem = totalMl % 1000;
    var accent = totalMl >= 4000 ? RED : (totalMl >= 1000 ? ORANGE : BLUE);

    var s = '<rect width="400" height="468" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, r.ml + ' ml/giờ × ' + hours + ' giờ (giả sử)',
      r.ml + ' ml/h × ' + hours + ' h (simulated)',
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Left: tap + 1-hour cup
    s += '<rect x="14" y="64" width="120" height="176" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += drawTapAndCup(72, 72, r.ml, rateId === 'fast' ? 2 : 1);

    // Right: countable 1 l bottles
    s += drawBottles(totalMl);

    // Bottom readout card
    s += '<rect x="14" y="254" width="372" height="200" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    var line1Vi = totalMl >= 1000
      ? 'Tổng: ' + fmtNum(totalMl) + ' ml (' + fmtLitreVi(totalMl) + ')'
      : 'Tổng: ' + fmtNum(totalMl) + ' ml';
    var line1En = totalMl >= 1000
      ? 'Total: ' + fmtNum(totalMl) + ' ml (' + fmtLitreEn(totalMl) + ')'
      : 'Total: ' + fmtNum(totalMl) + ' ml';
    s += T(200, 282, line1Vi, line1En, { size: 22, weight: 800, fill: accent, anchor: 'middle' });

    var line2Vi, line2En;
    if (rem === 0) {
      line2Vi = full + ' chai 1 l đầy';
      line2En = full + (full === 1 ? ' full 1 l bottle' : ' full 1 l bottles');
    } else if (full === 0) {
      line2Vi = 'Chưa đầy chai nào: ' + rem + ' ml';
      line2En = 'No full bottle yet: ' + rem + ' ml';
    } else {
      line2Vi = full + ' chai đầy, 1 chai ' + rem + ' ml';
      line2En = full + ' full, 1 bottle of ' + rem + ' ml';
    }
    s += T(200, 338, line2Vi, line2En, { size: 22, weight: 700, fill: INK, anchor: 'middle' });

    var line3Vi, line3En, line3Col = MUTED;
    if (rateId === 'slow' && hours === 10) {
      line3Vi = 'Bằng nhanh 5 giờ (2 000 ml)';
      line3En = 'Equals fast 5 h (2 000 ml)';
      line3Col = GREEN;
    } else if (rateId === 'fast' && hours === 5) {
      line3Vi = 'Bằng chậm 10 giờ (2 000 ml)';
      line3En = 'Equals slow 10 h (2 000 ml)';
      line3Col = GREEN;
    } else {
      line3Vi = 'Giả sử vòi rỉ đều suốt ' + hours + ' giờ';
      line3En = 'Assuming even drip for ' + hours + ' h';
    }
    s += T(200, 396, line3Vi, line3En, { size: 22, weight: 700, fill: line3Col, anchor: 'middle' });

    return svg(400, 468, s);
  }

  KL.labs.define({
    id: 's3-tap-drip',
    lesson: 's3-use-wisely',
    skill: 's3-uw-save',
    minutes: [1, 3, 2],
    use: B('Đo lượng nước vòi rỉ hứng được trong 1 giờ rồi nhân lên theo số giờ (khi vòi rỉ đều) để thấy vòi nhỏ giọt lâu phí bao nhiêu lít nước.',
      'Measure water from a dripping tap in 1 hour and multiply by hours (when dripping evenly) to see how many litres are wasted.'),
    hero: {
      tag: B('Đo vòi nước nhỏ giọt', 'Measuring a dripping tap'),
      question: B('Vòi nhỏ giọt vài giọt thì có phí nước không?',
        'Does a slowly dripping tap waste much water?'),
      lead: B('Chọn tốc độ vòi rỉ (số giả sử) và số giờ để xem tổng lượng nước và số chai 1 l bị phí.',
        'Pick a simulated drip rate and number of hours to see the total water and 1 l bottles wasted.')
    },
    base: {
      text: B('Vòi rửa tay ở trường bị rỉ, nhỏ giọt đều. Bin nói: "Vài giọt thôi, chẳng đáng bao nhiêu." Cô đặt một cốc có vạch ml dưới vòi và hứng nước trong 1 giờ.',
        'A school sink tap is leaking steadily, drop by drop. Bin says: "Just a few drops, barely anything." The teacher puts a cup with ml marks under the tap for 1 hour.'),
      draw: drawBase,
      alt: B('Vòi nước nhỏ giọt vào cốc có vạch ml trong 1 giờ và câu nói của Bin cho rằng vài giọt không đáng bao nhiêu.',
        'A tap dripping into a marked ml cup for 1 hour, alongside Bin’s claim that a few drops barely matter.')
    },
    predict: {
      question: B('Để vòi rỉ như vậy cả ngày đêm (24 giờ) thì phí khoảng bao nhiêu nước?',
        'If the tap drips like that for a full day and night (24 hours), about how much water is wasted?'),
      options: [
        B('Vài ca nước, khoảng vài lít', 'About a few litres'),
        B('Chỉ vài giọt', 'Only a few drops'),
        B('Đúng bằng một cốc', 'Exactly one cup')
      ],
      answer: 0
    },
    model: {
      title: B('Chọn tốc độ vòi rỉ và số giờ', 'Choose drip rate and number of hours'),
      keep: B('Giữ nguyên giả thiết vòi rỉ đều với cùng tốc độ suốt khoảng thời gian đã chọn và mỗi chai đầy chứa đúng 1 000 ml (1 l) (số giả sử).',
        'Assume the tap drips evenly at the same rate throughout the chosen time and each full bottle holds 1 000 ml (1 l) (simulated data).'),
      controls: [
        {
          id: 'rate', kind: 'choice',
          label: B('Tốc độ vòi rỉ (1 giờ)', 'Drip rate (1 hour)'),
          values: ['slow', 'fast'], start: 'slow',
          text: function (id) { return RATES[id].label; },
          spec: {
            change: B('lượng nước hứng được trong 1 giờ (chậm 200 ml hay nhanh 400 ml)', 'water collected in 1 hour (slow 200 ml or fast 400 ml)'),
            unit: B('ml mỗi giờ', 'ml per hour'),
            range: B('200 ml mỗi giờ hoặc 400 ml mỗi giờ', '200 ml per hour or 400 ml per hour'),
            keep: B('số giờ đã chọn và điều kiện vòi rỉ đều suốt thời gian đó', 'chosen hours and the even-drip condition'),
            rule: B('cùng số giờ và khi vòi rỉ đều, tốc độ rỉ gấp đôi làm tổng lượng nước bị phí gấp đôi',
              'for the same hours with an even drip, doubling the rate doubles the total water wasted')
          }
        },
        {
          id: 'hours', kind: 'choice',
          label: B('Số giờ', 'Hours'),
          values: [1, 5, 10, 24], start: 1,
          text: function (h) { return B(h + ' giờ', h + (h === 1 ? ' hour' : ' hours')); },
          spec: {
            change: B('thời gian để vòi nhỏ giọt', 'time the tap is left dripping'),
            unit: B('giờ', 'hours'),
            range: B('1, 5, 10 hoặc 24 giờ', '1, 5, 10, or 24 hours'),
            keep: B('tốc độ vòi rỉ trong 1 giờ và điều kiện vòi rỉ đều', '1-hour drip rate and the even-drip condition'),
            rule: B('phép nhân lượng nước 1 giờ với số giờ chỉ đáng tin khi vòi rỉ đều với cùng tốc độ suốt thời gian đó',
              'multiplying the 1-hour volume by hours is reliable only when the tap drips evenly at the same rate throughout')
          }
        }
      ],
      draw: function (v) { return drawModel(v.rate, v.hours); },
      alt: function (v) {
        var r = RATES[v.rate];
        var totalMl = r.ml * v.hours;
        var full = Math.floor(totalMl / 1000);
        var rem = totalMl % 1000;
        var bottlesText = rem === 0
          ? full + ' chai 1 l đầy'
          : full + ' chai 1 l đầy và 1 chai ' + rem + ' ml';
        return B('Vòi rỉ ' + r.ml + ' ml mỗi giờ trong ' + v.hours + ' giờ, tổng ' + fmtNum(totalMl) + ' ml, vẽ ' + bottlesText + '.',
          'Tap dripping ' + r.ml + ' ml per hour for ' + v.hours + ' hours, total ' + fmtNum(totalMl) + ' ml, showing ' + full + ' full 1 l bottles' + (rem ? ' and 1 partial ' + rem + ' ml bottle' : '') + '.');
      },
      readout: function (v) {
        var r = RATES[v.rate];
        var totalMl = r.ml * v.hours;
        var full = Math.floor(totalMl / 1000);
        var rem = totalMl % 1000;
        var lTextVi = totalMl >= 1000 ? ' (' + fmtLitreVi(totalMl) + ')' : '';
        var lTextEn = totalMl >= 1000 ? ' (' + fmtLitreEn(totalMl) + ')' : '';
        var bottleVi = rem === 0
          ? full + ' chai 1 l đầy'
          : (full === 0 ? 'chưa đầy chai 1 l nào, mới có một chai ' + rem + ' ml' : full + ' chai 1 l đầy và một chai có ' + rem + ' ml');
        var bottleEn = rem === 0
          ? full + (full === 1 ? ' full 1 l bottle' : ' full 1 l bottles')
          : (full === 0 ? 'not one full 1 l bottle yet, just one bottle with ' + rem + ' ml' : full + (full === 1 ? ' full 1 l bottle' : ' full 1 l bottles') + ' and one bottle with ' + rem + ' ml');

        var line1 = B(r.shortVi + ' trong ' + v.hours + ' giờ (số giả sử): tổng ' + fmtNum(totalMl) + ' ml' + lTextVi + ', gồm ' + bottleVi + '.',
          r.shortEn + ' for ' + v.hours + (v.hours === 1 ? ' hour' : ' hours') + ' (simulated): ' + fmtNum(totalMl) + ' ml' + lTextEn + ', which is ' + bottleEn + '.');

        var line2;
        if (v.rate === 'slow' && v.hours === 10) {
          line2 = B('Ca bằng nhau: vòi rỉ chậm 10 giờ (2 000 ml) bằng đúng vòi rỉ nhanh 5 giờ (2 000 ml). Vòi rỉ nhanh gấp đôi thì chỉ cần nửa thời gian để phí cùng lượng nước.',
            'Equal case: slow drip for 10 hours (2 000 ml) equals fast drip for 5 hours (2 000 ml). Twice the rate takes half the time to waste the same water.');
        } else if (v.rate === 'fast' && v.hours === 5) {
          line2 = B('Ca bằng nhau: vòi rỉ nhanh 5 giờ (2 000 ml) bằng đúng vòi rỉ chậm 10 giờ (2 000 ml). Vòi rỉ nhanh gấp đôi thì chỉ cần nửa thời gian để phí cùng lượng nước.',
            'Equal case: fast drip for 5 hours (2 000 ml) equals slow drip for 10 hours (2 000 ml). Twice the rate takes half the time to waste the same water.');
        } else if (v.hours === 24) {
          line2 = B('Để vòi rỉ cả ngày đêm (24 giờ) làm phí nhiều lít nước sạch; kết quả nhân này giả sử vòi rỉ đều suốt 24 giờ.',
            'Leaving the tap dripping all day and night (24 hours) wastes several litres of clean water; this product assumes an even drip all 24 hours.');
        } else if (v.hours === 1) {
          line2 = B('Đây là lượng nước đo được trong 1 giờ đầu tiên; muốn ước lượng nhiều giờ hơn, ta nhân lên khi vòi rỉ đều.',
            'This is the water measured in the first hour; to estimate longer times, multiply up when the tap drips evenly.');
        } else {
          line2 = B('Càng để lâu, lượng nước bị phí càng tăng theo phép nhân khi vòi rỉ đều với cùng tốc độ.',
            'The longer it drips, the more water is wasted by multiplication when the drip rate stays steady.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Đo trong 1 giờ rồi nhân lên khi vòi rỉ đều', 'Measure for 1 hour and multiply when dripping evenly'),
      lines: [
        B('Vài giọt nước nhìn tưởng ít nhưng chảy suốt nhiều giờ sẽ cộng dồn thành nhiều lít nước sạch. Muốn biết lượng nước bị phí, ta đo bằng cốc có vạch ml trong 1 giờ rồi nhân với số giờ.',
          'A few drops look tiny, but over many hours they add up to litres of clean water. To find out how much is wasted, measure with a ml cup for 1 hour and multiply by the hours.'),
        B('Phép nhân chỉ đáng tin khi vòi rỉ đều với cùng tốc độ suốt khoảng thời gian đó; nếu vòi rỉ lúc nhanh lúc chậm thì kết quả nhân có thể sai lệch.',
          'Multiplying is reliable only when the tap drips evenly at the same rate throughout; if the drip speeds up or slows down, the estimate can be off.'),
        B('Ngoài đời: khóa chặt vòi sau khi rửa tay, thấy vòi rỉ thì báo người lớn hoặc cô chú bảo vệ sửa, và con có thể tự đo thử ở nhà bằng cốc có vạch ml.',
          'In real life: turn taps off tightly after washing, tell an adult or school staff about any leak, and try measuring with a marked cup at home.')
      ],
      limit: B('Số ml trong bài là số giả sử; vòi thật ngoài đời có thể rỉ nhanh hay chậm khác nhau và có lúc rỉ không đều. Phép nhân chỉ là ước lượng khi giả sử tốc độ vòi rỉ không đổi suốt khoảng thời gian đó.',
        'The ml numbers here are simulated; real taps leak at different speeds and may not drip evenly. Multiplying is an estimate that assumes a constant drip rate.')
    },
    transfer: [
      {
        id: 'xp-td-calc',
        question: B('Một vòi nước rỉ đều hứng được 300 ml mỗi giờ (số giả sử). Sau 10 giờ, vòi đó phí bao nhiêu nước?',
          'An evenly dripping tap collects 300 ml per hour (simulated). After 10 hours, how much water is wasted?'),
        options: [
          { text: B('3 000 ml, tức 3 l', '3 000 ml, or 3 l') },
          { text: B('310 ml', '310 ml'),
            hint: B('Mỗi giờ đều phí thêm 300 ml suốt 10 giờ liền; con dùng phép nhân với số giờ, không cộng thêm 10.',
              'Each of the 10 hours wastes 300 ml; multiply by the number of hours instead of adding 10.') },
          { text: B('30 000 ml', '30 000 ml'),
            hint: B('Khi nhân một số với 10, ta chỉ viết thêm một chữ số 0 vào bên phải số đó.',
              'When multiplying a whole number by 10, append just one zero to the right.') },
          { text: B('300 ml', '300 ml'),
            hint: B('300 ml mới là lượng nước phí trong 1 giờ; đề bài hỏi tổng lượng nước sau 10 giờ.',
              '300 ml is only the water wasted in 1 hour; the question asks for 10 hours.') }
        ],
        correct: 0,
        proof: B('Vòi rỉ đều 300 ml mỗi giờ nên sau 10 giờ phí 300 × 10 = 3 000 ml. Vì 1 000 ml = 1 l nên 3 000 ml = 3 l.',
          'At an even 300 ml per hour, 10 hours waste 300 × 10 = 3 000 ml. Since 1 000 ml = 1 l, 3 000 ml = 3 l.')
      },
      {
        id: 'xp-td-error',
        question: B('Na hứng nước từ vòi rỉ đều trong 1 giờ được 200 ml rồi nói: "Vậy cả ngày cũng chỉ phí 200 ml." Nhận xét nào đúng?',
          'Na collects 200 ml from an evenly dripping tap in 1 hour and says: "So a whole day only wastes 200 ml." Which statement is right?'),
        options: [
          { text: B('Sai, cả ngày có 24 giờ, nếu rỉ đều thì phí khoảng 4 800 ml',
            'Wrong; a full day has 24 hours, so an even drip wastes about 4 800 ml') },
          { text: B('Đúng, vì vòi nhỏ giọt rất ít nên cả ngày vẫn chỉ có 200 ml',
            'Right; the drops are tiny so a whole day still wastes only 200 ml'),
            hint: B('200 ml là lượng nước Na hứng được trong bao nhiêu giờ, và một ngày đêm có bao nhiêu giờ?',
              'How many hours did Na measure to get 200 ml, and how many hours are in a full day and night?') },
          { text: B('Sai, cả ngày có 10 giờ, nếu rỉ đều thì phí khoảng 2 000 ml',
            'Wrong; a full day has 10 hours, so an even drip wastes about 2 000 ml'),
            hint: B('Một ngày đêm có tất cả bao nhiêu giờ chứ không phải 10 giờ?',
              'How many hours are in a full day and night instead of 10?') },
          { text: B('Đúng, vì đo 1 giờ là biết cả ngày nước không chảy thêm nữa',
            'Right; measuring 1 hour means no more water drips for the rest of the day'),
            hint: B('Nếu chưa khóa hoặc chưa sửa vòi thì sau giờ đầu tiên nước có ngừng nhỏ giọt không?',
              'If the tap is not fixed, does the water stop dripping after the first hour?') }
        ],
        correct: 0,
        proof: B('200 ml mới là lượng nước phí trong 1 giờ. Cả ngày đêm có 24 giờ, nếu vòi rỉ đều thì phí 200 × 24 = 4 800 ml (4 l 800 ml).',
          '200 ml is only for 1 hour. A full day has 24 hours, so an even drip wastes 200 × 24 = 4 800 ml (4 l 800 ml).')
      },
      {
        id: 'xp-td-plan',
        question: B('Muốn biết vòi nước ở nhà rỉ phí khoảng bao nhiêu nước mỗi giờ, cách đo nào tốt nhất?',
          'To find out about how much water a leaking tap at home wastes per hour, which measurement method is best?'),
        options: [
          { text: B('Đặt cốc có vạch ml hứng đúng 1 giờ rồi đọc vạch', 'Place a cup with ml marks under the tap for 1 hour and read the mark') },
          { text: B('Đếm 3 giọt nước rơi rồi đoán', 'Count 3 drops and guess'),
            hint: B('Chỉ đếm 3 giọt không cho biết 1 giọt có bao nhiêu ml và trong 1 giờ rơi bao nhiêu giọt.',
              'Counting 3 drops does not tell you the ml per drop or how many drops fall in an hour.') },
          { text: B('Nhìn vòi rỉ bằng mắt rồi đoán', 'Look at the tap and guess'),
            hint: B('Nhìn bằng mắt rất dễ tưởng vài giọt là ít; muốn biết rõ cần dùng dụng cụ đo có vạch chia.',
              'Guessing by eye easily underestimates leaks; you need a marked measuring container.') },
          { text: B('Hứng 1 phút vào cốc không có vạch', 'Collect for 1 minute in an unmarked cup'),
            hint: B('Cốc không có vạch ml thì con không đọc được chính xác lượng nước đã hứng là bao nhiêu ml.',
              'Without ml marks on the cup, you cannot read how many ml you collected.') }
        ],
        correct: 0,
        proof: B('Đặt cốc có vạch ml hứng đúng 1 giờ rồi đọc vạch giúp biết số ml bị phí mỗi giờ một cách rõ ràng, rồi mới nhân lên để ước lượng nhiều giờ.',
          'Using a marked ml cup for 1 hour gives a clear hourly measurement before multiplying to estimate longer periods.')
      }
    ],
    done: B('Vòi nhỏ giọt lâu vẫn phí nhiều lít nước sạch. Muốn ước lượng lượng nước bị phí, ta đo bằng cốc có vạch ml trong 1 giờ rồi nhân với số giờ — phép nhân này chỉ đáng tin khi vòi rỉ đều suốt thời gian đó. Thấy vòi rỉ, nhớ khóa chặt hoặc báo người lớn sửa ngay.',
      'A slowly dripping tap still wastes litres of clean water over time. Measure with a marked ml cup for 1 hour and multiply by the hours—reliable only when the tap drips evenly throughout. Turn taps off tightly or tell an adult to fix leaks.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
