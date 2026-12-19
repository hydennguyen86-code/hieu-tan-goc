/* Phòng thử · KHTN 6 · p6-stack-measure · bài p6-measuring · kỹ năng p6-ms-apply (Lô VD-15).
 * Indirect measurement of thin paper thickness by stacking n identical pressed sheets against a 1 mm ruler and dividing by n.
 * Simulated data ("số giả sử"):
 *   paper in ['print' (0.08 mm), 'notebook' (0.12 mm)] x n in [1, 10, 50, 100, 200] -> 10 combos:
 *     n=1:   print 0,08 -> 0 mm (không đo được)      | notebook 0,12 -> 0 mm (không đo được)
 *     n=10:  print 0,8  -> 1 mm -> 0,1 ± 0,05 mm     | notebook 1,2  -> 1 mm -> 0,1 ± 0,05 mm   (TRAP: equal 0,1 mm!)
 *     n=50:  print 4    -> 4 mm -> 0,08 ± 0,01 mm    | notebook 6    -> 6 mm -> 0,12 ± 0,01 mm
 *     n=100: print 8    -> 8 mm -> 0,08 ± 0,005 mm   | notebook 12   -> 12 mm -> 0,12 ± 0,005 mm
 *     n=200: print 16   -> 16 mm -> 0,08 ± 0,0025 mm | notebook 24   -> 24 mm -> 0,12 ± 0,0025 mm
 * SVG: ruler with mm ticks, nearest mm tick highlighted, proportional stack height ("Phóng to" when zoomed),
 * n=1 clearly below the 1 mm tick. Base SVG does NOT reveal 100 sheets / 0,08 mm (luật 18). font-size >= 22.
 * Hints never write out the calculation to the answer (luật 19). No parentheses on transfer options (luật 18).
 * Question ids xp-sm-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK KHTN 6 (Kết nối tri thức), bài Đo chiều dài (bản OCR HK2-LOP4-LOP8/SGK-OCR/k6 chỉ có từ Chương V
 * trở đi nên không ghi số trang; phần xếp chồng giấy là mở rộng từ cách dùng thước, SGK không có ví dụ này) và bài
 * REPO-GOC/lessons/p6-measuring/lesson.js (commit 8f71218, widget read-tool); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0284c7', ORANGE = '#c2410c', GREEN = '#15803d', RED = '#b91c1c', RULER = '#fef3c7', RULER_STROKE = '#b45309';

  var PAPERS = {
    print:    { thick: 0.08, vi: 'giấy in', titleVi: 'Giấy in', titleEn: 'Printer paper', fill: '#e0f2fe', stroke: '#0284c7' },
    notebook: { thick: 0.12, vi: 'giấy vở', titleVi: 'Giấy vở', titleEn: 'Notebook paper', fill: '#dcfce7', stroke: '#15803d' }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function fmtEn(num) {
    // Clean floating point noise (e.g. 0.08000000000000002)
    return String(Number(num.toFixed(4)));
  }

  function fmtVi(num) {
    return fmtEn(num).replace('.', ',');
  }

  function calcMeasure(n, paperKey) {
    var thick = PAPERS[paperKey].thick;
    var actual = Number((n * thick).toFixed(4));
    var readMm = Math.round(actual);
    var est = n === 1 ? null : Number((readMm / n).toFixed(4));
    var err = Number((0.5 / n).toFixed(4));
    return { n: n, thick: thick, actual: actual, readMm: readMm, est: est, err: err };
  }

  function drawBase() {
    var s = '<rect width="400" height="464" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'Thước ĐCNN 1 mm & 1 tờ giấy', '1 mm ruler & 1 paper sheet', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Zoomed-in card showing 1 sheet way below 1 mm tick (no answer revealed, luật 18)
    s += '<rect x="14" y="64" width="372" height="254" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 90, 'Phóng to gần vạch 0 mm', 'Zoomed near 0 mm mark', { size: 22, weight: 700, fill: BLUE, anchor: 'middle' });

    // Ruler strip on the left (y=292 is 0 mm, y=212 is 1 mm, y=132 is 2 mm -> 80 px/mm)
    var baseY = 292;
    s += '<rect x="52" y="132" width="76" height="164" rx="4" fill="' + RULER + '" stroke="' + RULER_STROKE + '" stroke-width="2"/>';
    for (var mm = 0; mm <= 2; mm++) {
      var ty = baseY - mm * 80;
      s += '<line x1="94" y1="' + ty + '" x2="128" y2="' + ty + '" stroke="' + RULER_STROKE + '" stroke-width="2.5"/>';
      s += '<text x="86" y="' + (ty + 7) + '" text-anchor="end" font-size="22" font-weight="800" fill="' + INK + '">' + mm + '</text>';
    }
    // Single paper sheet (6 px tall, far below 1 mm tick)
    s += '<rect x="142" y="' + (baseY - 7) + '" width="150" height="7" fill="#bae6fd" stroke="' + BLUE + '" stroke-width="1.8"/>';
    s += T(258, 224, '1 tờ giấy', '1 sheet', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' });
    s += '<line x1="258" y1="262" x2="258" y2="282" stroke="' + BLUE + '" stroke-width="2.5"/>';

    // Bottom claim box (Lan's misconception)
    s += '<rect x="14" y="330" width="372" height="122" rx="12" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 360, 'Lan: Chưa tới vạch 1 mm,', 'Lan: Below the 1 mm mark,', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    s += T(200, 412, 'vậy tờ giấy dày 0 mm?', 'so the sheet is 0 mm thick?', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    return svg(400, 464, s);
  }

  function drawModel(n, paperKey) {
    var p = PAPERS[paperKey];
    var m = calcMeasure(n, paperKey);

    // Choose adaptive scale so every stack height is proportional and clear
    var maxMm, stepMm, zoomed;
    if (n <= 10) {
      maxMm = 2; stepMm = 1; zoomed = true;
    } else if (n === 50) {
      maxMm = 8; stepMm = 2; zoomed = true;
    } else {
      maxMm = 25; stepMm = 5; zoomed = false;
    }
    var plotH = 160;
    var pxPerMm = plotH / maxMm;
    var baseY = 304;

    var s = '<rect width="400" height="532" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, p.titleVi + ' · chồng ' + n + ' tờ',
      p.titleEn + ' · ' + n + (n === 1 ? ' sheet' : ' sheets'),
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Main ruler + stack card
    s += '<rect x="14" y="64" width="372" height="278" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    var scaleVi = zoomed ? 'Phóng to thước: 0–' + maxMm + ' mm' : 'Thước chia 1 mm: 0–' + maxMm + ' mm';
    var scaleEn = zoomed ? 'Zoomed ruler: 0–' + maxMm + ' mm' : '1 mm ruler: 0–' + maxMm + ' mm';
    s += T(200, 90, scaleVi, scaleEn, { size: 22, weight: 700, fill: (zoomed ? ORANGE : BLUE), anchor: 'middle' });

    // Ruler body on left (x=54..136)
    s += '<rect x="54" y="' + (baseY - plotH - 8) + '" width="82" height="' + (plotH + 16) + '" rx="4" fill="' + RULER + '" stroke="' + RULER_STROKE + '" stroke-width="2"/>';

    // Draw every 1 mm tick; label every stepMm
    for (var mm = 0; mm <= maxMm; mm++) {
      var ty = Math.round(baseY - mm * pxPerMm);
      var isRead = (mm === m.readMm);
      var isMajor = (mm % stepMm === 0);
      var tickStart = isMajor ? 104 : 118;
      s += '<line x1="' + tickStart + '" y1="' + ty + '" x2="136" y2="' + ty + '" stroke="' + (isRead ? RED : RULER_STROKE) + '" stroke-width="' + (isRead ? 3.5 : (isMajor ? 2.2 : 1.2)) + '"/>';
      if (isMajor) {
        s += '<text x="98" y="' + (ty + 7) + '" text-anchor="end" font-size="22" font-weight="' + (isRead ? 800 : 700) + '" fill="' + (isRead ? RED : INK) + '">' + mm + '</text>';
      }
    }

    // Highlight dashed alignment line at nearest readMm tick
    var readY = Math.round(baseY - m.readMm * pxPerMm);
    s += '<line data-highlight-mm="' + m.readMm + '" x1="136" y1="' + readY + '" x2="366" y2="' + readY + '" stroke="' + RED + '" stroke-width="2.2" stroke-dasharray="6 4"/>';

    // Paper stack (x=152..330) with proportional height
    var stackH = Math.max(5, Math.round(m.actual * pxPerMm));
    var stackY = baseY - stackH;
    s += '<rect data-n="' + n + '" data-paper="' + paperKey + '" data-actual-mm="' + fmtEn(m.actual) + '" data-read-mm="' + m.readMm + '" data-zoom="' + (zoomed ? 1 : 0) + '" x="152" y="' + stackY + '" width="178" height="' + stackH + '" fill="' + p.fill + '" stroke="' + p.stroke + '" stroke-width="2"/>';

    // Subtle horizontal lines inside stack to show stacked sheets
    var lineCount = Math.min(8, Math.floor(stackH / 8));
    for (var li = 1; li < lineCount; li++) {
      var ly = Math.round(stackY + (stackH * li) / lineCount);
      s += '<line x1="154" y1="' + ly + '" x2="328" y2="' + ly + '" stroke="' + p.stroke + '" stroke-width="1" opacity="0.45"/>';
    }

    // Bottom readout card
    s += '<rect x="14" y="354" width="372" height="166" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 382, 'Chồng thật: ' + fmtVi(m.actual) + ' mm · Đọc: ' + m.readMm + ' mm',
      'Actual: ' + fmtEn(m.actual) + ' mm · Read: ' + m.readMm + ' mm',
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    if (n === 1) {
      s += T(200, 438, '1 tờ: không đo được', '1 sheet: cannot measure', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
      s += T(200, 490, 'Mỏng hơn vạch 1 mm', 'Thinner than 1 mm mark', { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });
    } else {
      s += T(200, 438, '1 tờ ≈ ' + fmtVi(m.est) + ' mm (±' + fmtVi(m.err) + ' mm)',
        '1 sheet ≈ ' + fmtEn(m.est) + ' mm (±' + fmtEn(m.err) + ' mm)',
        { size: 22, weight: 800, fill: (n === 10 ? ORANGE : GREEN), anchor: 'middle' });
      var noteVi = n === 10 ? '10 tờ chưa tách được 2 giấy' : 'Tách rõ 0,08 mm và 0,12 mm';
      var noteEn = n === 10 ? '10 sheets cannot tell papers apart' : 'Clearly separates 0.08 & 0.12 mm';
      s += T(200, 490, noteVi, noteEn, { size: 22, weight: 700, fill: (n === 10 ? ORANGE : BLUE), anchor: 'middle' });
    }

    return svg(400, 532, s);
  }

  KL.labs.define({
    id: 'p6-stack-measure',
    lesson: 'p6-measuring',
    skill: 'p6-ms-apply',
    minutes: [1, 3, 2],
    use: B('Xếp chồng 1, 10, 50, 100 và 200 tờ giấy in hoặc giấy vở cạnh thước có độ chia nhỏ nhất 1 mm rồi chia cho số tờ để thấy vì sao phải xếp đủ nhiều tờ mới đo chính xác và phân biệt được hai loại giấy.',
      'Stack 1, 10, 50, 100, and 200 sheets of printer or notebook paper beside a 1 mm ruler and divide by the count to see why enough sheets are needed to measure and distinguish thin objects.'),
    hero: {
      tag: B('Đo gián tiếp vật quá mỏng', 'Measuring thin objects by stacking'),
      question: B('Thước chỉ chia tới 1 mm. Làm sao đo được bề dày một tờ giấy mỏng hơn 1 mm?',
        'A ruler only marks 1 mm. How can you measure a sheet of paper thinner than 1 mm?'),
      lead: B('Chọn số tờ trong chồng ép chặt và loại giấy (số giả sử) để xem thước đọc bao nhiêu và sai số trên một tờ nhỏ đi thế nào.',
        'Pick the number of pressed sheets and paper type (simulated) to see the ruler reading and how per-sheet error shrinks.')
    },
    base: {
      text: B('Thước kẻ có độ chia nhỏ nhất 1 mm, đọc làm tròn tới mm gần nhất. Có hai loại giấy giả sử: giấy in dày 0,08 mm và giấy vở dày 0,12 mm. Lan đặt thước lên một tờ giấy và nói: "Một tờ giấy dày 0 mm."',
        'A ruler has 1 mm divisions and rounds to the nearest millimetre. Two simulated papers are 0.08 mm (printer paper) and 0.12 mm (notebook paper). Lan puts the ruler on one sheet and says: "One sheet is 0 mm thick."'),
      draw: drawBase,
      alt: B('Hình phóng to vạch 0 mm và 1 mm của thước kẻ bên cạnh một tờ giấy nằm rất thấp dưới vạch 1 mm, kèm lời nhận xét của Lan.',
        'Zoomed ruler showing 0 mm and 1 mm marks beside a single paper sheet far below 1 mm, with Lan’s claim.')
    },
    predict: {
      question: B('Muốn biết bề dày một tờ giấy in bằng thước chia 1 mm, nên làm gì?',
        'How should you find the thickness of one printer sheet using a 1 mm ruler?'),
      options: [
        B('Xếp 100 tờ, ép chặt, đo rồi chia 100', 'Stack 100 sheets, press, divide by 100'),
        B('Đo đi đo lại một tờ giấy thật nhiều lần', 'Measure one single sheet many times'),
        B('Không thể đo được bằng thước chia 1 mm', 'Cannot measure with a 1 mm ruler')
      ],
      answer: 0
    },
    model: {
      title: B('Chọn số tờ xếp chồng và loại giấy', 'Choose number of stacked sheets and paper type'),
      keep: B('Giữ nguyên thước có độ chia nhỏ nhất 1 mm (sai số đọc ±0,5 mm cho cả chồng) và giả sử các tờ giấy giống hệt nhau, ép chặt không phồng (số giả sử).',
        'Keep the 1 mm ruler (±0.5 mm reading error for the whole stack) and assume identical sheets pressed flat without air gaps (simulated).'),
      controls: [
        {
          id: 'n', kind: 'choice',
          label: B('Số tờ trong chồng (n)', 'Number of sheets in stack (n)'),
          values: [1, 10, 50, 100, 200], start: 100,
          text: function (val) { return B(val + ' tờ', val + (val === 1 ? ' sheet' : ' sheets')); },
          spec: {
            change: B('số tờ giấy giống nhau xếp khít, ép chặt thành một chồng', 'number of identical sheets stacked tightly together'),
            unit: B('tờ', 'sheets'),
            range: B('1, 10, 50, 100 hoặc 200 tờ', '1, 10, 50, 100, or 200 sheets'),
            keep: B('cùng loại giấy, thước ĐCNN 1 mm và chồng giấy ép chặt không khe hở', 'same paper type, 1 mm ruler, and tightly pressed stack'),
            rule: B('xếp n tờ rồi chia cho n làm sai số đọc trên một tờ giảm còn ±0,5 : n mm, nhưng cách này cần các tờ giống nhau và ép chặt (không sửa được lỗi chồng bị phồng)',
              'stacking n sheets and dividing by n reduces reading error per sheet to ±0.5 ÷ n mm, provided the sheets are identical and pressed flat')
          }
        },
        {
          id: 'paper', kind: 'choice',
          label: B('Loại giấy cần đo', 'Type of paper'),
          values: ['print', 'notebook'], start: 'print',
          text: function (val) {
            return val === 'print'
              ? B('Giấy in (0,08 mm)', 'Printer paper (0.08 mm)')
              : B('Giấy vở (0,12 mm)', 'Notebook paper (0.12 mm)');
          },
          spec: {
            change: B('bề dày thật của mỗi tờ giấy trong chồng', 'actual thickness of each sheet in the stack'),
            unit: B('mm', 'mm'),
            range: B('giấy in 0,08 mm hoặc giấy vở 0,12 mm', 'printer paper 0.08 mm or notebook paper 0.12 mm'),
            keep: B('số tờ n và thước có độ chia nhỏ nhất 1 mm', 'number of sheets n and 1 mm ruler'),
            rule: B('với n = 10 tờ cả hai loại đều đọc 1 mm (0,1 mm/tờ) nên chưa phân biệt được; phải xếp nhiều tờ hơn để hai chồng cách nhau quá 1 mm; trong các mức của bài, tới n = 50 tờ thì tách rõ giấy in và giấy vở',
              'at n = 10 both papers read 1 mm (0.1 mm/sheet) and cannot be told apart; you need more sheets so the two stacks differ by more than 1 mm; among the settings here, n = 50 separates them clearly')
          }
        }
      ],
      draw: function (v) { return drawModel(v.n, v.paper); },
      alt: function (v) {
        var p = PAPERS[v.paper];
        var m = calcMeasure(v.n, v.paper);
        if (v.n === 1) {
          return B('Hình phóng to 1 tờ ' + p.vi + ' (' + fmtVi(m.actual) + ' mm) nằm dưới vạch 1 mm của thước: thước đọc 0 mm, không đo được.',
            'Zoomed 1 sheet of ' + p.titleEn.toLowerCase() + ' (' + fmtEn(m.actual) + ' mm) below the 1 mm mark: ruler reads 0 mm, cannot measure.');
        }
        return B('Chồng ' + v.n + ' tờ ' + p.vi + ' (thật ' + fmtVi(m.actual) + ' mm) cạnh thước chia 1 mm: thước đọc ' + m.readMm + ' mm, ước lượng mỗi tờ ' + fmtVi(m.est) + ' ± ' + fmtVi(m.err) + ' mm.',
          'Stack of ' + v.n + ' sheets of ' + p.titleEn.toLowerCase() + ' (actual ' + fmtEn(m.actual) + ' mm) beside a 1 mm ruler: reads ' + m.readMm + ' mm, estimate ' + fmtEn(m.est) + ' ± ' + fmtEn(m.err) + ' mm per sheet.');
      },
      readout: function (v) {
        var p = PAPERS[v.paper];
        var m = calcMeasure(v.n, v.paper);
        var line1, line2;

        if (v.n === 1) {
          line1 = B(p.titleVi + ', 1 tờ (số giả sử): chồng thật ' + fmtVi(m.actual) + ' mm → thước đọc 0 mm → không đo được bề dày 1 tờ (sai số đọc ±0,5 mm lớn hơn hẳn bề dày tờ giấy).',
            p.titleEn + ', 1 sheet (simulated): actual ' + fmtEn(m.actual) + ' mm → ruler reads 0 mm → cannot measure 1 sheet (±0.5 mm error is far larger than the sheet).');
          line2 = B('1 tờ ' + p.vi + ' nằm thấp dưới vạch 1 mm đầu tiên nên đọc 0 mm không có nghĩa là giấy dày 0 mm — bác lời Lan.',
            'One sheet of ' + p.titleEn.toLowerCase() + ' lies well below the first 1 mm tick, so reading 0 mm does not mean 0 mm thickness—refuting Lan.');
        } else {
          line1 = B(p.titleVi + ', ' + v.n + ' tờ (số giả sử): chồng thật ' + fmtVi(m.actual) + ' mm → thước đọc ' + m.readMm + ' mm → ước lượng 1 tờ là ' + fmtVi(m.est) + ' mm (sai số đọc ±' + fmtVi(m.err) + ' mm).',
            p.titleEn + ', ' + v.n + ' sheets (simulated): actual ' + fmtEn(m.actual) + ' mm → ruler reads ' + m.readMm + ' mm → 1 sheet ≈ ' + fmtEn(m.est) + ' mm (reading error ±' + fmtEn(m.err) + ' mm).');

          if (v.n === 10) {
            line2 = B('Ca bẫy bằng nhau: với 10 tờ, cả giấy in (0,8 mm) và giấy vở (1,2 mm) đều làm tròn thành 1 mm nên cùng cho 0,1 mm/tờ (±0,05 mm). Chưa phân biệt được hai loại giấy; phải xếp nhiều tờ hơn, như 50 tờ, để hai chồng cách nhau rõ qua các vạch mm.',
              'Equal-reading trap: with 10 sheets, both printer paper (0.8 mm) and notebook paper (1.2 mm) round to 1 mm, giving 0.1 mm/sheet (±0.05 mm). You need more sheets, such as 50, so the two stacks differ clearly across the mm marks.');
          } else if (v.n === 50) {
            line2 = B('Với 50 tờ ' + p.vi + ', sai số đọc trên một tờ giảm còn ±0,01 mm: đã phân biệt rõ giấy in (4 mm → 0,08 mm/tờ) với giấy vở (6 mm → 0,12 mm/tờ).',
              'With 50 sheets of ' + p.titleEn.toLowerCase() + ', reading error per sheet drops to ±0.01 mm, clearly separating printer paper (4 mm → 0.08 mm) from notebook paper (6 mm → 0.12 mm).');
          } else if (v.n === 100) {
            line2 = B('Với 100 tờ ' + p.vi + ', phép chia cho 100 rất gọn và sai số đọc trên mỗi tờ chỉ còn ±0,005 mm (chỉ đúng khi các tờ giống nhau và ép chặt).',
              'With 100 sheets of ' + p.titleEn.toLowerCase() + ', dividing by 100 is simple and reading error shrinks to ±0.005 mm per sheet (provided sheets are identical and pressed flat).');
          } else {
            line2 = B('Với 200 tờ ' + p.vi + ', sai số đọc trên mỗi tờ nhỏ nhất trong bài (±0,0025 mm), nhưng vẫn phải ép thật chặt để tránh khe hở làm chồng bị phồng.',
              'With 200 sheets of ' + p.titleEn.toLowerCase() + ', reading error per sheet is smallest (±0.0025 mm), yet pressing flat remains essential to avoid air-gap inflation.');
          }
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Đo gián tiếp: xếp nhiều vật giống nhau rồi chia cho số vật', 'Indirect measurement: stack many identical items and divide'),
      lines: [
        B('Khi một vật mỏng hơn độ chia nhỏ nhất của thước (1 mm), ta đo nhiều vật giống nhau xếp liền nhau rồi chia kết quả cho số vật. Xếp n tờ làm sai số đọc (±0,5 mm cho cả chồng) khi chia cho n chỉ còn ±0,5 : n mm trên một tờ.',
          'When an object is thinner than the ruler’s 1 mm division, measure many identical objects together and divide by the count. Dividing the stack’s ±0.5 mm reading error by n shrinks per-sheet error to ±0.5 ÷ n mm.'),
        B('Cách đo này cần hai điều kiện: các vật phải giống hệt nhau và phải xếp khít, ép chặt. Thiếu điều kiện đó thì phép chia sai. Xếp nhiều tờ làm giảm sai số đọc nhưng không sửa được lỗi do chồng giấy bị phồng hay có khe hở.',
          'This method requires two conditions: identical objects and tight pressing without gaps. Stacking more sheets reduces reading error but cannot fix air gaps or a loose stack.'),
        B('Ngoài đời: quấn 20 vòng dây đồng hay sợi chỉ sát nhau quanh bút chì rồi đo bề rộng cuộn chia cho 20 để tìm đường kính sợi; cân 100 hạt gạo rồi chia để biết khối lượng một hạt; hoặc đo ruột sách (bỏ bìa) rồi chia cho số tờ (lưu ý 1 tờ có 2 trang).',
          'In daily life: wrap 20 tight turns of thin wire around a pencil, measure the coil width, and divide by 20; weigh 100 rice grains to find one grain’s mass; or measure a book’s pages (excluding covers) and divide by the sheet count.')
      ],
      limit: B('Bề dày giấy trong bài là số giả sử (phần xếp chồng giấy là mở rộng từ cách dùng thước, không có ví dụ này trong SGK). Thước thật đọc theo mắt có thể lệch thêm, giấy thật có thể không đều, và nếu chồng giấy không ép chặt thì kết quả đo sẽ dày hơn thật.',
        'Paper thicknesses are simulated (this stacking method is an extension of ruler use). Real eye readings add parallax error, real sheets may vary, and an unpressed stack reads thicker than reality.')
    },
    transfer: [
      {
        id: 'xp-sm-calc',
        question: B('Một cuốn sách có 300 tờ (không tính bìa), phần ruột ép chặt dày 24 mm (số giả sử). Mỗi tờ giấy dày bao nhiêu?',
          'A book has 300 sheets (excluding covers) and its pressed pages measure 24 mm thick (simulated). How thick is each sheet?'),
        options: [
          { text: B('0,08 mm', '0.08 mm') },
          { text: B('0,8 mm', '0.8 mm'),
            hint: B('Con thử lại: 300 tờ, mỗi tờ dày 0,8 mm thì cả ruột sách dày bao nhiêu mm? Có bằng 24 mm không?',
              'Check it: if each of 300 sheets were 0.8 mm, how thick would the inside of the book be? Is that 24 mm?') },
          { text: B('12,5 mm', '12.5 mm'),
            hint: B('12,5 mm dày hơn nửa cuốn sách rồi! Để tìm bề dày 1 tờ, ta lấy bề dày cả chồng chia cho số tờ chứ không chia ngược lại.',
              '12.5 mm is over half the whole book! Divide total thickness by the number of sheets, not the other way around.') },
          { text: B('7,2 mm', '7.2 mm'),
            hint: B('Một tờ giấy mỏng hơn 1 mm rất nhiều, còn 7,2 mm đã gần bằng một phần ba cả ruột sách; con lấy bề dày cả chồng chia cho số tờ.',
              'One sheet is much thinner than 1 mm, and 7.2 mm is almost a third of the whole book; divide the stack thickness by the number of sheets.') }
        ],
        correct: 0,
        proof: B('Bề dày mỗi tờ bằng bề dày phần ruột chia cho số tờ: 24 : 300 = 0,08 mm.',
          'Thickness per sheet equals page-block thickness divided by number of sheets: 24 ÷ 300 = 0.08 mm.')
      },
      {
        id: 'xp-sm-error',
        question: B('Lan đo 10 tờ giấy in được 1 mm, đo 10 tờ giấy vở cũng được 1 mm, rồi nói: "Hai loại giấy dày bằng nhau." Nhận xét nào đúng?',
          'Lan measures 10 printer sheets as 1 mm and 10 notebook sheets as 1 mm, then says: "Both papers have the same thickness." Which statement is right?'),
        options: [
          { text: B('Chưa kết luận được; 10 tờ quá ít so với độ chia 1 mm của thước, phải xếp nhiều tờ hơn, như 50 tờ, để hai chồng cách nhau rõ qua các vạch mm',
            'Cannot conclude yet; 10 sheets is too few for a 1 mm ruler, so stack more sheets, such as 50, until the two stacks differ clearly across the mm marks') },
          { text: B('Đúng; vì cùng đo đúng 10 tờ trên cùng một thước mà đều ra 1 mm nên hai loại giấy chắc chắn dày bằng nhau',
            'Right; since both stacks of 10 sheets read 1 mm on the same ruler, the two papers must have equal thickness'),
            hint: B('Nhớ lại ca bẫy 10 tờ: 0,8 mm và 1,2 mm khi làm tròn tới mm gần nhất đều đọc thành mấy mm?',
              'Recall the 10-sheet trap: what do 0.8 mm and 1.2 mm both round to on a 1 mm ruler?') },
          { text: B('Chưa kết luận được; Lan chỉ cần đo lại đúng 1 tờ giấy in và 1 tờ giấy vở thật kĩ thì sẽ thấy khác nhau ngay',
            'Cannot conclude yet; Lan only needs to measure 1 sheet of each very carefully to see the difference right away'),
            hint: B('1 tờ giấy còn mỏng hơn 10 tờ rất nhiều; thước chia 1 mm có đọc được bề dày 1 tờ không?',
              'One sheet is even thinner than 10 sheets; can a 1 mm ruler read the thickness of 1 sheet?') },
          { text: B('Sai; giấy vở luôn dày gấp đôi giấy in nên đo 10 tờ mà cùng ra 1 mm chắc chắn là do thước bị hỏng',
            'Wrong; notebook paper is always twice as thick, so getting 1 mm for both means the ruler must be broken'),
            hint: B('Thước không hỏng; sai số làm tròn ±0,5 mm mới là nguyên nhân khiến hai chồng gần 1 mm đọc giống nhau.',
              'The ruler is not broken; ±0.5 mm rounding error is why two stacks near 1 mm give the same reading.') }
        ],
        correct: 0,
        proof: B('Với 10 tờ, cả 0,8 mm lẫn 1,2 mm đều làm tròn thành 1 mm (sai số trên một tờ tới ±0,05 mm). Cần xếp đủ nhiều tờ để hai chồng chênh nhau hơn 1 mm; như 50 tờ: giấy in 4 mm, giấy vở 6 mm, tách rõ qua các vạch mm.',
          'With 10 sheets, both 0.8 mm and 1.2 mm round to 1 mm (±0.05 mm per sheet). Stack enough sheets that the two stacks differ by more than 1 mm; with 50 sheets, printer paper gives 4 mm and notebook paper 6 mm, clearly apart.')
      },
      {
        id: 'xp-sm-wire',
        question: B('Muốn đo đường kính một sợi dây đồng rất nhỏ bằng thước chia mm, nên làm thế nào?',
          'How should you measure the diameter of a very thin copper wire using a millimetre ruler?'),
        options: [
          { text: B('Quấn 20 vòng sát nhau quanh bút chì, đo bề rộng cả cuộn rồi chia cho 20',
            'Wrap 20 tight touching turns around a pencil, measure the coil width, and divide by 20') },
          { text: B('Đặt thước trực tiếp lên một sợi dây đơn rồi ước chừng phần lẻ dưới 1 mm',
            'Place the ruler directly across one single wire and guess below 1 mm'),
            hint: B('Một sợi dây nhỏ hơn độ chia 1 mm sẽ gặp đúng khó khăn giống khi đo 1 tờ giấy đơn.',
              'A single wire thinner than 1 mm has the exact same problem as measuring one single sheet of paper.') },
          { text: B('Quấn 20 vòng thưa cách đều nhau quanh bút chì, đo bề rộng cuộn rồi chia cho 20',
            'Wrap 20 spaced-out turns around a pencil, measure the coil width, and divide by 20'),
            hint: B('Nếu giữa các vòng dây có khe hở thì bề rộng đo được còn tính thêm cả khoảng trống — giống chồng giấy bị phồng.',
              'If there are gaps between turns, the measured width includes empty space—just like a loose paper stack.') },
          { text: B('Kéo thẳng sợi dây ra, đo tổng chiều dài cả sợi dây rồi chia cho 20',
            'Stretch the wire straight, measure its total length, and divide by 20'),
            hint: B('Chiều dài sợi dây không cho biết bề ngang (đường kính) của sợi dây đó.',
              'The total length of a wire does not tell you its width (diameter).') }
        ],
        correct: 0,
        proof: B('Quấn 20 vòng dây sát nhau (không khe hở) quanh bút chì tương tự xếp chồng 20 tờ giấy ép chặt: đo tổng bề rộng cuộn dây rồi chia cho 20 sẽ ra đường kính một sợi dây với sai số đọc giảm 20 lần.',
          'Wrapping 20 touching turns around a pencil works like stacking 20 pressed sheets: measuring total coil width and dividing by 20 gives the wire diameter with 20× smaller reading error.')
      }
    ],
    done: B('Để đo vật quá mỏng hơn độ chia nhỏ nhất của thước, ta xếp nhiều vật giống hệt nhau thật khít, ép chặt rồi đo cả chồng và chia cho số vật. Xếp đủ nhiều tờ (như 50–200 tờ) giúp giảm sai số đọc trên mỗi tờ, nhưng không sửa được lỗi nếu chồng giấy bị phồng hay có khe hở.',
      'To measure an object thinner than a ruler’s smallest division, stack many identical items tightly, measure the stack, and divide by the count. Using enough sheets (50–200) shrinks reading error per sheet, though it cannot fix gaps in a loose stack.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
