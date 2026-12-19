/* Phòng thử · Khoa học 5 · s5-soil-drain · bài s5-soil · kỹ năng s5-sl-role (Lô VD-15).
 * Pour 200 ml of water into three dry soil funnels (sand, humus-rich garden soil, clay) and measure drained vs kept water.
 * Simulated data ("số giả sử", cumulative ml drained into beaker; kept = 200 - drained):
 *   soil in ['sand', 'garden', 'clay'] x minutes in [1, 5, 10] -> 9 combos:
 *     sand:   1 min -> 120 (kept  80), 5 min -> 160 (kept  40), 10 min -> 160 (kept  40)
 *     garden: 1 min ->  30 (kept 170), 5 min ->  90 (kept 110), 10 min -> 120 (kept  80)
 *     clay:   1 min ->  10 (kept 190), 5 min ->  30 (kept 170), 10 min ->  50 (kept 150)
 * Equal case: garden after 10 min = sand after 1 min = 120 ml drained (80 ml kept); sand drains many times faster.
 * SVG: funnel with distinct soil texture/color, measuring beaker 0-200 ml with proportional water level (data-ml),
 * proportional drained vs kept bars on shared 0-200 ml scale. Base SVG does NOT leak the clay answer (luật 18). font-size >= 22.
 * Grade 5 constraints: no %, no decimals, no >= or <=. No "theo SGK" (lớp 5 không có SGK gốc trong dự án).
 * Hints never write out the calculation to the answer (luật 19). No parentheses on transfer options (luật 18).
 * Question ids xp-sd5-* are new and appear in no lesson.
 * Nguồn tham khảo: Chương trình giáo dục phổ thông 2018 môn Khoa học lớp 5 (chủ đề Đất) và bài REPO-GOC/lessons/s5-soil/lesson.js
 * (commit 8f71218, widget soil-lab); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0284c7', WATER = '#38bdf8', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#b91c1c';

  var TOTAL_ML = 200;

  var SOILS = {
    sand:   { vi: 'đất cát',   titleVi: 'Đất cát',   titleEn: 'Sand soil',   fill: '#eab308', stroke: '#a16207', dot: '#fef08a', drain: { 1: 120, 5: 160, 10: 160 } },
    garden: { vi: 'đất vườn',  titleVi: 'Đất vườn',  titleEn: 'Garden soil', fill: '#78350f', stroke: '#451a03', dot: '#a16207', drain: { 1: 30,  5: 90,  10: 120 } },
    clay:   { vi: 'đất sét',   titleVi: 'Đất sét',   titleEn: 'Clay soil',   fill: '#9ca3af', stroke: '#4b5563', dot: '#d1d5db', drain: { 1: 10,  5: 30,  10: 50  } }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function drawSoilTexture(cx, topY, soilKey) {
    var st = SOILS[soilKey];
    var s = '<polygon points="' + (cx - 44) + ',' + topY + ' ' + (cx + 44) + ',' + topY + ' ' + (cx + 12) + ',' + (topY + 46) + ' ' + (cx - 12) + ',' + (topY + 46) + '" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="1.8"/>';
    if (soilKey === 'sand') {
      // Coarse sand grains
      var pts = [[-26,10],[-12,14],[6,10],[22,12],[-18,24],[0,26],[16,24],[-8,36],[8,36]];
      for (var i = 0; i < pts.length; i++) {
        s += '<circle cx="' + (cx + pts[i][0]) + '" cy="' + (topY + pts[i][1]) + '" r="3.2" fill="' + st.dot + '" stroke="' + st.stroke + '" stroke-width="0.8"/>';
      }
    } else if (soilKey === 'garden') {
      // Humus bits and medium grains
      var gpts = [[-22,12],[-4,10],[18,14],[-14,26],[6,24],[0,36]];
      for (var j = 0; j < gpts.length; j++) {
        s += '<rect x="' + (cx + gpts[j][0] - 4) + '" y="' + (topY + gpts[j][1] - 2) + '" width="8" height="4" rx="2" fill="' + st.dot + '"/>';
      }
    } else {
      // Tight fine horizontal clay lines
      s += '<line x1="' + (cx - 32) + '" y1="' + (topY + 14) + '" x2="' + (cx + 32) + '" y2="' + (topY + 14) + '" stroke="' + st.stroke + '" stroke-width="1.2" opacity="0.6"/>';
      s += '<line x1="' + (cx - 22) + '" y1="' + (topY + 28) + '" x2="' + (cx + 22) + '" y2="' + (topY + 28) + '" stroke="' + st.stroke + '" stroke-width="1.2" opacity="0.6"/>';
    }
    return s;
  }

  function drawBase() {
    var s = '<rect width="400" height="464" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'Đổ 200 ml nước vào 3 phễu đất', 'Pour 200 ml into 3 soil funnels', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Three identical funnels with empty cups (no answer revealed, luật 18)
    s += '<rect x="14" y="64" width="372" height="254" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    var cols = [
      { key: 'sand',   cx: 80,  vi: 'Cát',  en: 'Sand' },
      { key: 'garden', cx: 200, vi: 'Vườn', en: 'Garden' },
      { key: 'clay',   cx: 320, vi: 'Sét',  en: 'Clay' }
    ];
    for (var i = 0; i < cols.length; i++) {
      var c = cols[i];
      s += T(c.cx, 90, c.vi, c.en, { size: 22, weight: 800, fill: INK, anchor: 'middle' });
      // Funnel cone + stem
      s += '<polygon points="' + (c.cx - 48) + ',134 ' + (c.cx + 48) + ',134 ' + (c.cx + 10) + ',186 ' + (c.cx - 10) + ',186" fill="#f8fafc" stroke="#475569" stroke-width="2.2"/>';
      s += drawSoilTexture(c.cx, 138, c.key);
      s += '<rect x="' + (c.cx - 6) + '" y="186" width="12" height="22" fill="#f8fafc" stroke="#475569" stroke-width="2"/>';
      // Empty beaker below
      s += '<path d="M ' + (c.cx - 34) + ' 216 L ' + (c.cx - 34) + ' 298 L ' + (c.cx + 34) + ' 298 L ' + (c.cx + 34) + ' 216" fill="none" stroke="#334155" stroke-width="2.5"/>';
      s += '<text x="' + c.cx + '" y="266" text-anchor="middle" font-size="22" font-weight="800" fill="' + MUTED + '">?</text>';
    }

    // Bottom claim box (Bin's misconception)
    s += '<rect x="14" y="330" width="372" height="122" rx="12" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 360, 'Bin: Nước chảy qua nhiều nhất', 'Bin: Most water drained means', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    s += T(200, 412, 'là đất tốt nhất cho cây?', 'the best soil for plants?', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    return svg(400, 464, s);
  }

  function drawModel(soilKey, minutes) {
    var st = SOILS[soilKey];
    var drained = st.drain[minutes];
    var kept = TOTAL_ML - drained;

    var s = '<rect width="400" height="528" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, st.titleVi + ' · sau ' + minutes + ' phút',
      st.titleEn + ' · after ' + minutes + (minutes === 1 ? ' minute' : ' minutes'),
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Left panel: Funnel + proportional 0-200 ml beaker (0.6 px per ml -> 120 px tall)
    s += '<rect x="14" y="64" width="194" height="278" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    var fcx = 114;
    // Funnel
    s += '<polygon points="' + (fcx - 52) + ',80 ' + (fcx + 52) + ',80 ' + (fcx + 12) + ',134 ' + (fcx - 12) + ',134" fill="#f8fafc" stroke="#475569" stroke-width="2.2"/>';
    s += drawSoilTexture(fcx, 86, soilKey);
    s += '<rect x="' + (fcx - 7) + '" y="134" width="14" height="24" fill="#f8fafc" stroke="#475569" stroke-width="2"/>';
    // Water drop from stem
    s += '<circle cx="' + fcx + '" cy="168" r="4.5" fill="' + BLUE + '"/>';

    // Measuring beaker (y=192 to y=312 => height 120 px = 200 ml)
    var bLeft = 64, bWidth = 104, bTop = 192, bBot = 312;
    var waterH = Math.round(drained * 0.6);
    var waterY = bBot - waterH;
    s += '<rect data-soil="' + soilKey + '" data-minutes="' + minutes + '" data-ml="' + drained + '" x="' + bLeft + '" y="' + waterY + '" width="' + bWidth + '" height="' + waterH + '" fill="' + WATER + '" opacity="0.82"/>';
    s += '<path d="M ' + bLeft + ' ' + (bTop - 8) + ' L ' + bLeft + ' ' + bBot + ' L ' + (bLeft + bWidth) + ' ' + bBot + ' L ' + (bLeft + bWidth) + ' ' + (bTop - 8) + '" fill="none" stroke="#334155" stroke-width="2.8" stroke-linejoin="round"/>';
    // Tick lines 200, 100, 0
    s += '<line x1="' + bLeft + '" y1="' + bTop + '" x2="' + (bLeft + 14) + '" y2="' + bTop + '" stroke="#334155" stroke-width="2"/>';
    s += '<line x1="' + bLeft + '" y1="' + (bTop + 60) + '" x2="' + (bLeft + 14) + '" y2="' + (bTop + 60) + '" stroke="#334155" stroke-width="2"/>';
    s += '<text x="' + (bLeft - 6) + '" y="' + (bTop + 7) + '" text-anchor="end" font-size="22" font-weight="700" fill="' + MUTED + '">200</text>';
    s += '<text x="' + (bLeft - 6) + '" y="' + (bTop + 67) + '" text-anchor="end" font-size="22" font-weight="700" fill="' + MUTED + '">100</text>';
    s += '<text x="' + (bLeft - 6) + '" y="' + (bBot + 6) + '" text-anchor="end" font-size="22" font-weight="700" fill="' + MUTED + '">0</text>';

    // Right panel: Proportional drained vs kept bars (0.6 px per ml, 120 px tall)
    s += '<rect x="216" y="64" width="170" height="278" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(301, 90, 'Chia 200 ml', 'Split 200 ml', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    var barTop = 148, barBot = 268; // 120 px = 200 ml
    var drainH = Math.round(drained * 0.6);
    var keepH = Math.round(kept * 0.6);

    // Drained bar
    s += '<rect x="242" y="' + barTop + '" width="44" height="120" rx="5" fill="#e2e8f0"/>';
    s += '<rect data-bar="drained" data-ml="' + drained + '" x="242" y="' + (barBot - drainH) + '" width="44" height="' + drainH + '" rx="5" fill="' + BLUE + '"/>';
    s += T(264, 294, 'Chảy', 'Out', { size: 22, weight: 700, fill: BLUE, anchor: 'middle' });

    // Kept bar
    s += '<rect x="316" y="' + barTop + '" width="44" height="120" rx="5" fill="#e2e8f0"/>';
    s += '<rect data-bar="kept" data-ml="' + kept + '" x="316" y="' + (barBot - keepH) + '" width="44" height="' + keepH + '" rx="5" fill="' + GREEN + '"/>';
    s += T(338, 294, 'Giữ', 'Kept', { size: 22, weight: 700, fill: GREEN, anchor: 'middle' });

    // Bottom readout card
    s += '<rect x="14" y="354" width="372" height="162" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 382, 'Chảy xuống: ' + drained + ' ml', 'Drained: ' + drained + ' ml', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' });
    s += T(200, 434, 'Đất giữ lại: ' + kept + ' ml', 'Soil keeps: ' + kept + ' ml', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });
    var tagVi = soilKey === 'sand' ? 'Thoát nhanh, mau khô' : (soilKey === 'clay' ? 'Giữ nhiều, dễ úng nước' : 'Giữ vừa đủ, vẫn thoát bớt');
    var tagEn = soilKey === 'sand' ? 'Drains fast, dries quickly' : (soilKey === 'clay' ? 'Holds lots, waterlogs' : 'Holds enough, still drains');
    s += T(200, 486, tagVi, tagEn, { size: 22, weight: 700, fill: (soilKey === 'garden' ? GREEN : ORANGE), anchor: 'middle' });

    return svg(400, 528, s);
  }

  KL.labs.define({
    id: 's5-soil-drain',
    lesson: 's5-soil',
    skill: 's5-sl-role',
    minutes: [1, 3, 2],
    use: B('Đổ 200 ml nước vào phễu đất cát, đất vườn nhiều mùn và đất sét rồi theo dõi nước chảy xuống sau 1, 5 và 10 phút để thấy đất nào giữ nước vừa đủ và vẫn thoát bớt cho cây.',
      'Pour 200 ml of water through funnels of sand, humus-rich garden soil, and clay over 1, 5, and 10 minutes to see which soil holds enough water while still draining excess for plants.'),
    hero: {
      tag: B('Đất giữ nước cho cây', 'How soil holds water'),
      question: B('Đổ cùng một lượng nước vào ba loại đất: đất nào giữ nước tốt nhất cho cây?',
        'Pour the same amount of water into three soils: which soil holds water best for plants?'),
      lead: B('Chọn loại đất khô và thời gian hứng (số giả sử) để so lượng nước chảy xuống cốc và lượng nước đất giữ lại.',
        'Pick the dry soil type and collection time (simulated) to compare water drained into the cup and water kept in the soil.')
    },
    base: {
      text: B('Có ba phễu giống nhau, mỗi phễu đựng cùng một lượng đất khô: đất cát, đất vườn nhiều mùn và đất sét (số giả sử). Đổ vào mỗi phễu 200 ml nước rồi hứng nước chảy xuống bằng cốc có vạch. Bin nói: "Đất nào cho nước chảy qua nhiều nhất là đất tốt nhất."',
        'Three identical funnels each hold the same amount of dry soil: sand, humus-rich garden soil, and clay (simulated). Pour 200 ml of water into each and catch the runoff in a measuring cup. Bin says: "The soil that lets the most water drain through is the best soil."'),
      draw: drawBase,
      alt: B('Ba phễu giống nhau đựng đất cát, đất vườn và đất sét khô đặt trên ba cốc hứng có dấu hỏi, kèm lời nhận xét của Bin.',
        'Three identical funnels of dry sand, garden soil, and clay over measuring cups with question marks, plus Bin’s claim.')
    },
    predict: {
      question: B('Sau 10 phút đổ 200 ml nước, loại đất nào giữ lại nhiều nước nhất?',
        'Ten minutes after pouring 200 ml of water, which soil keeps the most water?'),
      options: [
        B('Đất sét giữ nhiều nhất', 'Clay soil keeps the most'),
        B('Đất cát giữ nhiều nhất', 'Sand soil keeps the most'),
        B('Ba loại đất giữ như nhau', 'All three keep the same')
      ],
      answer: 0
    },
    model: {
      title: B('Chọn loại đất và thời gian hứng nước', 'Choose soil type and collection time'),
      keep: B('Giữ giống nhau lượng đất khô, lượng nước đổ vào (200 ml) và cỡ phễu; chỉ đổi loại đất để so sánh công bằng (số giả sử).',
        'Keep dry soil amount, water poured (200 ml), and funnel size identical; change only the soil type for a fair test (simulated).'),
      controls: [
        {
          id: 'soil', kind: 'choice',
          label: B('Loại đất trong phễu', 'Soil type in funnel'),
          values: ['sand', 'garden', 'clay'], start: 'garden',
          text: function (val) { return B(SOILS[val].titleVi, SOILS[val].titleEn); },
          spec: {
            change: B('loại đất khô đặt trong phễu', 'type of dry soil placed in the funnel'),
            unit: B('loại đất', 'soil type'),
            range: B('đất cát, đất vườn nhiều mùn hoặc đất sét', 'sand, humus-rich garden soil, or clay'),
            keep: B('cùng lượng đất khô, cùng 200 ml nước, cùng cỡ phễu và cùng thời gian hứng', 'same dry soil amount, 200 ml water, funnel size, and collection time'),
            rule: B('hạt cát to nên thoát nước rất nhanh, hạt sét mịn khít nên giữ nước nhiều nhưng bí, còn đất vườn nhiều mùn giữ vừa đủ và vẫn thoát bớt',
              'coarse sand drains very fast, tight clay holds lots of water but gets waterlogged, and humus-rich garden soil holds enough while still draining')
          }
        },
        {
          id: 'minutes', kind: 'choice',
          label: B('Thời gian hứng nước', 'Collection time'),
          values: [1, 5, 10], start: 10,
          text: function (val) { return B('Sau ' + val + ' phút', 'After ' + val + (val === 1 ? ' minute' : ' minutes')); },
          spec: {
            change: B('thời gian tính từ lúc đổ 200 ml nước vào phễu', 'elapsed time since pouring 200 ml of water into the funnel'),
            unit: B('phút', 'minutes'),
            range: B('1 phút, 5 phút hoặc 10 phút', '1, 5, or 10 minutes'),
            keep: B('cùng phễu đất đã chọn và cùng 200 ml nước ban đầu', 'same chosen soil funnel and initial 200 ml of water'),
            rule: B('nước chảy xuống cộng dồn theo thời gian và lượng giữ lại luôn bằng 200 ml trừ lượng đã chảy xuống',
              'drained water accumulates over time and retained water always equals 200 ml minus drained water')
          }
        }
      ],
      draw: function (v) { return drawModel(v.soil, v.minutes); },
      alt: function (v) {
        var st = SOILS[v.soil];
        var drained = st.drain[v.minutes];
        var kept = TOTAL_ML - drained;
        return B('Phễu ' + st.vi + ' sau ' + v.minutes + ' phút: nước chảy xuống cốc ' + drained + ' ml, đất giữ lại ' + kept + ' ml trong tổng 200 ml.',
          st.titleEn + ' funnel after ' + v.minutes + (v.minutes === 1 ? ' minute' : ' minutes') + ': ' + drained + ' ml drained into the cup, ' + kept + ' ml kept in soil out of 200 ml.');
      },
      readout: function (v) {
        var st = SOILS[v.soil];
        var drained = st.drain[v.minutes];
        var kept = TOTAL_ML - drained;

        var line1 = B(st.titleVi + ' sau ' + v.minutes + ' phút (số giả sử): chảy xuống cốc ' + drained + ' ml, đất giữ lại 200 − ' + drained + ' = ' + kept + ' ml.',
          st.titleEn + ' after ' + v.minutes + (v.minutes === 1 ? ' minute' : ' minutes') + ' (simulated): ' + drained + ' ml drained, soil keeps 200 − ' + drained + ' = ' + kept + ' ml.');

        var line2;
        if (v.soil === 'sand' && v.minutes === 1) {
          line2 = B('Ca bằng nhau: chỉ sau 1 phút đất cát đã cho chảy 120 ml, bằng cả 10 phút của đất vườn; nước thoát rất nhanh khiến đất cát mau khô, cây dễ thiếu nước.',
            'Equal case: in just 1 minute sand drains 120 ml, matching 10 minutes of garden soil; rapid drainage makes sand dry out fast so plants easily lack water.');
        } else if (v.soil === 'sand' && v.minutes === 5) {
          line2 = B('Đến phút thứ 5 đất cát đã cho chảy 160 ml và chỉ giữ 40 ml: nước thoát nhanh, đất mau khô, cây dễ thiếu nước.',
            'By 5 minutes sand has drained 160 ml and kept only 40 ml: water drains fast, the soil dries quickly, and plants lack water.');
        } else if (v.soil === 'sand') {
          line2 = B('Sau 10 phút đất cát vẫn chỉ giữ 40 ml (nước đã thoát gần hết từ phút thứ 5): đất mau khô, cây dễ thiếu nước, bác lời Bin rằng chảy qua nhiều nhất là tốt nhất.',
            'After 10 minutes sand still keeps only 40 ml (nearly done draining by minute 5): it dries fast and starves plants, refuting Bin’s claim.');
        } else if (v.soil === 'garden' && v.minutes === 1) {
          line2 = B('Sau 1 phút đất vườn nhiều mùn mới cho chảy 30 ml và đang giữ 170 ml: nước thấm từ từ vào lớp mùn thay vì trôi tuột ngay.',
            'After 1 minute humus-rich garden soil drains only 30 ml and holds 170 ml: water soaks gradually into the humus instead of rushing out.');
        } else if (v.soil === 'garden' && v.minutes === 5) {
          line2 = B('Sau 5 phút đất vườn đã cho chảy 90 ml và giữ lại 110 ml: đất giữ nước đều đồng thời vẫn để nước thừa thoát bớt.',
            'After 5 minutes garden soil has drained 90 ml and kept 110 ml: it holds steady moisture while still letting excess water drain.');
        } else if (v.soil === 'garden') {
          line2 = B('Ca bằng nhau: sau 10 phút đất vườn chảy xuống 120 ml (bằng đất cát chỉ sau 1 phút) và giữ lại 80 ml — giữ nước vừa đủ và vẫn thoát bớt nên hợp với nhiều loại cây.',
            'Equal case: after 10 minutes garden soil drains 120 ml (matching sand after just 1 minute) and keeps 80 ml—holding enough water while draining excess for most plants.');
        } else if (v.soil === 'clay' && v.minutes === 1) {
          line2 = B('Sau 1 phút đất sét mới nhỏ xuống 10 ml và giữ tới 190 ml: hạt sét mịn, xếp khít nên nước thấm qua rất chậm.',
            'After 1 minute clay lets only 10 ml drip through and holds 190 ml: fine, tightly packed clay particles slow drainage greatly.');
        } else if (v.soil === 'clay' && v.minutes === 5) {
          line2 = B('Sau 5 phút đất sét mới chảy 30 ml và giữ tới 170 ml: giữ nhiều nước nhưng thoát rất chậm, dễ làm đất bí.',
            'After 5 minutes clay drains only 30 ml and still holds 170 ml: it holds lots of water but drains slowly and becomes airless.');
        } else {
          line2 = B('Sau 10 phút đất sét giữ nhiều nước nhất (150 ml) nhưng thoát rất chậm: đất dễ úng nước, rễ cây thiếu không khí nên giữ nhiều nhất vẫn chưa đủ để tốt cho cây.',
            'After 10 minutes clay keeps the most water (150 ml) but drains very slowly: it easily waterlogs and deprives roots of air, so holding the most water is not enough.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Cây cần đất giữ được nước nhưng vẫn thoát bớt', 'Plants need soil that holds water yet still drains'),
      lines: [
        B('Đất cho nước chảy qua nhiều nhất (như đất cát) không phải là đất tốt nhất vì đất mau khô, cây thiếu nước. Cây cần đất giữ được nước — đây là điều kiện cần.',
          'The soil that drains the most water (like sand) is not the best because it dries quickly and starves plants. Holding water is a necessary condition.'),
        B('Nhưng giữ nước nhiều nhất cũng chưa đủ: đất sét giữ tới 150 ml sau 10 phút nhưng thoát chậm và bí, dễ úng làm rễ thiếu không khí. Đất vườn nhiều mùn giữ nước vừa phải (80 ml) và vẫn thoát bớt nên hợp với nhiều loại cây.',
          'Holding the most water is not sufficient either: clay keeps 150 ml after 10 minutes but drains slowly, waterlogging roots. Humus-rich garden soil holds a balanced 80 ml while still draining.'),
        B('Ngoài đời: chậu cây phải có lỗ thoát nước để tránh úng; có thể trộn cát hoặc mùn vào đất sét cho tơi, bón phân hữu cơ để đất cát giữ nước tốt hơn, và trải cát cho sân chơi mau khô sau mưa.',
          'In daily life: plant pots need drainage holes to prevent waterlogging; mixing sand or compost loosens clay, adding organic matter helps sand hold water, and sandy playgrounds dry faster after rain.')
      ],
      limit: B('Số ml trong bài là số giả sử với điều kiện cả ba mẫu đất đều khô, cùng lượng đất, cùng cỡ phễu và cùng 200 ml nước. Đất thật mỗi nơi mỗi khác, đất đã ướt sẵn sẽ cho kết quả khác đất khô, và mỗi loài cây có nhu cầu nước riêng (như cây xương rồng ưa đất cát thoát nước nhanh).',
        'These ml values are simulated assuming identical dry soil amounts, funnels, and 200 ml of water. Real soils vary by place, already-wet soil behaves differently, and different plants have different needs (for example, cacti prefer fast-draining sandy soil).')
    },
    transfer: [
      {
        id: 'xp-sd5-keep',
        question: B('Đổ 200 ml nước vào một phễu đất khô (số giả sử). Sau 10 phút hứng được 70 ml nước ở cốc bên dưới. Đất đã giữ lại bao nhiêu ml nước?',
          'Pour 200 ml of water into a funnel of dry soil (simulated). After 10 minutes, 70 ml drains into the cup below. How many ml of water did the soil keep?'),
        options: [
          { text: B('130 ml', '130 ml') },
          { text: B('70 ml', '70 ml'),
            hint: B('70 ml là lượng nước đã chảy xuống cốc; đề hỏi phần nước còn ở lại trong đất.',
              '70 ml is the water that drained into the cup; the question asks for the water remaining in the soil.') },
          { text: B('270 ml', '270 ml'),
            hint: B('Ban đầu chỉ đổ vào 200 ml nước nên lượng đất giữ lại không thể lớn hơn lượng đổ vào.',
              'Only 200 ml was poured in, so the soil cannot keep more water than was poured.') },
          { text: B('200 ml', '200 ml'),
            hint: B('Đã có một phần nước chảy xuống cốc bên dưới nên đất không giữ lại hết toàn bộ nước đổ vào.',
              'Part of the water already drained into the cup, so the soil did not keep all of it.') }
        ],
        correct: 0,
        proof: B('Lượng nước đất giữ lại bằng lượng nước đổ vào trừ lượng nước đã chảy xuống cốc: 200 − 70 = 130 ml.',
          'Water kept by the soil equals water poured minus water drained: 200 − 70 = 130 ml.')
      },
      {
        id: 'xp-sd5-error',
        question: B('Bin nói: "Đất cho nước chảy qua nhiều nhất là đất tốt nhất cho cây." Nhận xét nào đúng?',
          'Bin says: "The soil that lets the most water drain through is the best for plants." Which statement is right?'),
        options: [
          { text: B('Sai; nước chảy đi hết thì đất mau khô, cây thiếu nước; cần đất giữ được nước nhưng vẫn thoát bớt',
            'Wrong; if water rushes out the soil dries fast and plants lack water; soil must hold water yet still drain') },
          { text: B('Đúng; nước chảy qua càng nhanh thì rễ cây hút được càng nhiều nước trong một lần tưới',
            'Right; the faster water drains through, the more water plant roots can absorb from one watering'),
            hint: B('Nếu nước vừa tưới đã chảy tuột hết xuống dưới như đất cát thì rễ cây có kịp giữ ẩm lâu không?',
              'If water rushes straight through like in sand, does the soil stay moist long enough for roots?') },
          { text: B('Sai; đất giữ nước càng nhiều càng tốt, không cần thoát nước bớt để cây luôn ngập nước',
            'Wrong; the more water soil holds the better, with no drainage needed so roots stay underwater'),
            hint: B('Nhớ lại đất sét: nếu nước đọng kín hết các khe hở trong đất thì rễ cây bị thiếu thứ gì?',
              'Recall clay soil: if water fills every tiny air space in the soil, what do plant roots lack?') },
          { text: B('Đúng; mọi loại đất đều giữ nước như nhau nên đất thoát nước nhanh hơn sẽ sạch hơn cho cây',
            'Right; all soils hold the same amount of water, so faster-draining soil is cleaner for plants'),
            hint: B('Con xem lại bảng kết quả sau 10 phút: đất cát, đất vườn và đất sét có giữ cùng lượng nước không?',
              'Check the 10-minute results: do sand, garden soil, and clay hold the same amount of water?') }
        ],
        correct: 0,
        proof: B('Nếu nước chảy qua hết như đất cát thì đất mau khô, cây dễ thiếu nước; ngược lại giữ quá nhiều mà không thoát như đất sét lại dễ úng. Phần lớn cây cần đất giữ được nước vừa đủ và vẫn thoát bớt.',
          'If water rushes out like sand, soil dries too fast; if it barely drains like clay, roots waterlog. Most plants need soil that holds moisture while draining excess.')
      },
      {
        id: 'xp-sd5-fair',
        question: B('Muốn so khả năng giữ nước của hai loại đất cho công bằng bằng phễu, cần giữ giống nhau điều gì?',
          'To fairly compare how well two soils hold water using funnels, what must you keep the same?'),
        options: [
          { text: B('Cùng lượng đất khô, cùng lượng nước, cùng cỡ phễu và cùng thời gian hứng',
            'Same amount of dry soil, same water volume, same funnel size, and same collection time') },
          { text: B('Đất cát dùng phễu to hơn, còn đất sét dùng phễu nhỏ hơn cho gọn',
            'Use a wider funnel for sand and a smaller funnel for clay'),
            hint: B('Nếu hai phễu khác cỡ nhau thì kết quả khác biệt là do loại đất hay do cỡ phễu?',
              'If the funnels are different sizes, is the difference caused by the soil or by the funnel?') },
          { text: B('Đổ lượng nước vào phễu đất sét nhiều hơn để nước chảy xuống nhanh hơn',
            'Pour more water into the clay funnel so it drains faster'),
            hint: B('Muốn so công bằng hai mẫu đất thì chỉ nên đổi đúng một điều kiện là loại đất.',
              'For a fair comparison between two soils, only one condition—the soil type—should change.') },
          { text: B('Hứng nước đất cát trong 1 phút, còn hứng nước đất sét trong 10 phút',
            'Collect water from sand for 1 minute and from clay for 10 minutes'),
            hint: B('Đo trong hai khoảng thời gian khác nhau có cho biết đúng loại đất nào giữ nước tốt hơn không?',
              'Measuring over two different time spans does not give a fair comparison between the soils.') }
        ],
        correct: 0,
        proof: B('Thí nghiệm so sánh công bằng chỉ thay đổi đúng yếu tố cần thử (loại đất), còn lượng đất khô, lượng nước đổ vào, cỡ phễu và thời gian hứng phải giữ giống nhau.',
          'A fair test changes only the factor being tested (soil type), keeping dry soil amount, water volume, funnel size, and collection time identical.')
      }
    ],
    done: B('Cây cần đất giữ được nước (điều kiện cần), nhưng giữ nhiều nhất như đất sét vẫn chưa đủ vì dễ úng làm rễ thiếu không khí. Đất vườn nhiều mùn giữ nước vừa phải và vẫn thoát bớt nên hợp với nhiều loại cây; khi so hai loại đất cần giữ giống mọi điều kiện khác.',
      'Plants need soil that holds water (necessary), yet holding the most like clay is not sufficient because waterlogging starves roots of air. Humus-rich garden soil balances retention and drainage; always keep all other conditions identical in a fair test.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
