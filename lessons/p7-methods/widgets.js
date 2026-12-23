/* p7-methods widgets (KHTN 7, Bài 1 "Phương pháp và kĩ năng học tập môn Khoa học tự nhiên", SGK tr.7–14).
 *
 * One widget, three modes — "p7-methods/lab" (steps.explore.widget):
 *   plan    : a fair test. Nhóm A is the reference; the child sets each factor of Nhóm B and names the factor he
 *             really wants to check. The machine counts how many factors differ (SGK bước 3: only the tested factor changes).
 *   measure : time the cart over the table three times with a stopwatch, read the three values, see the average line
 *             (same idea as SGK Bảng 1.1, which weighs the book three times).
 *   timer   : light gates + digital timing meter. Estimate, choose the thang đo (GHĐ – ĐCNN), send the cart through A then B
 *             (SGK section III: 9,999 s – 0,001 s and 99,99 s – 0,01 s, MODE A<>B, RESET).
 *
 * Pure model (no DOM, unit-tested): KL.widgets['p7-methods/lab'].model
 *   STEPS (5, SGK order, with the return-to-step-2 note), SKILLS (5), MEASURE_STEPS (4), REPORT_SECTIONS (5), TALK_PARTS (4),
 *   FACTORS, isFair(A, B, tested) -> { fair, changed }, average(list), trialTimes(seed),
 *   RANGES, ESTIMATES, fits, reading, pickRange, cartTime, fmtNum, planSvg, watchSvg, gateSvg.
 *
 * Simplifications (said in the lesson "model" callout): the plant test is a classroom example written by us; the
 * stopwatch numbers and the cart times are invented illustration, not measured values; the real meter also has
 * MODE A, MODE B and a socket for a nam châm điện in cổng C.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', OK = '#15803d', NO = '#b91c1c', BLUE = '#2563eb',
    AMBER = '#b45309', SAND = '#d6b37a', SOIL = '#6b4423';

  /* ---------------------------------------------------------------- data */
  var STEPS = [
    { n: 1, id: 'propose', vi: 'Đề xuất vấn đề cần tìm hiểu', en: 'Propose the problem to explore',
      short: { vi: 'Vấn đề', en: 'Problem' },
      detail: { vi: 'Quan sát và đặt câu hỏi cho vấn đề nảy sinh từ quan sát đó.', en: 'Observe, then ask a question about the problem that the observation raises.' } },
    { n: 2, id: 'predict', vi: 'Đưa ra dự đoán khoa học để giải quyết vấn đề', en: 'Make a scientific prediction',
      short: { vi: 'Dự đoán', en: 'Predict' },
      detail: { vi: 'Dựa trên tri thức phù hợp rút ra từ việc phân tích vấn đề để dự đoán câu trả lời.', en: 'Use knowledge drawn from analysing the problem to predict the answer.' } },
    { n: 3, id: 'plan', vi: 'Lập kế hoạch kiểm tra dự đoán', en: 'Plan a test of the prediction',
      short: { vi: 'Kế hoạch', en: 'Plan' },
      detail: { vi: 'Chọn phương pháp, kĩ thuật và kĩ năng thích hợp (thực nghiệm, điều tra,...) để kiểm tra dự đoán.', en: 'Choose the method, technique and skills (experiment, survey,...) needed to test it.' } },
    { n: 4, id: 'do', vi: 'Thực hiện kế hoạch kiểm tra dự đoán', en: 'Carry out the plan',
      short: { vi: 'Làm', en: 'Do' },
      detail: { vi: 'Làm đúng kế hoạch và ghi lại kết quả. Nếu kết quả không phù hợp, quay lại từ bước 2.', en: 'Follow the plan and record the results. If they do not fit, go back to step 2.' } },
    { n: 5, id: 'report', vi: 'Viết báo cáo. Thảo luận và trình bày báo cáo khi được yêu cầu', en: 'Write the report; discuss and present it on request',
      short: { vi: 'Báo cáo', en: 'Report' },
      detail: { vi: 'Viết báo cáo theo mẫu, thảo luận về kết quả và trình bày khi thầy cô yêu cầu.', en: 'Write the report in the given form, discuss the results and present them on request.' } }
  ];
  var SKILLS = [
    { id: 'observe', vi: 'quan sát', en: 'observing',
      note: { vi: 'Dùng một hay nhiều giác quan để thu nhận thông tin về đặc điểm, kích thước, hình dạng, kết cấu, vị trí của sự vật và hiện tượng.', en: 'Use one or more senses to gather information about features, size, shape, structure and position.' } },
    { id: 'classify', vi: 'phân loại', en: 'classifying',
      note: { vi: 'Ở lớp 7: nhóm các đối tượng, khái niệm hoặc sự kiện thành các danh mục theo những đặc điểm được chọn.', en: 'At grade 7: group objects, concepts or events into lists by features you choose.' } },
    { id: 'link', vi: 'liên kết', en: 'linking',
      note: { vi: 'Dùng số liệu quan sát, kết quả phân tích số liệu hay điều đã biết để xác định mối quan hệ mới.', en: 'Use observed data, analysed data or known facts to find a new relationship.' } },
    { id: 'measure', vi: 'đo', en: 'measuring',
      note: { vi: 'Biết chức năng, độ chính xác và giới hạn đo của dụng cụ để chọn và dùng dụng cụ đúng cách.', en: 'Know what a tool does, how exact it is and its range, so you choose and use it well.' } },
    { id: 'forecast', vi: 'dự báo', en: 'forecasting',
      note: { vi: 'Đề xuất điều sẽ xảy ra dựa trên quan sát, kiến thức và suy luận; có dự báo định tính và định lượng.', en: 'Say what will happen, from observation, knowledge and reasoning; qualitative and quantitative forecasts.' } }
  ];
  var MEASURE_STEPS = [
    { id: 'estimate', vi: 'Ước lượng để chọn dụng cụ đo phù hợp', en: 'Estimate first, then choose a suitable tool' },
    { id: 'record', vi: 'Thực hiện phép đo, ghi và xử lí số liệu', en: 'Measure, record and process the data' },
    { id: 'judge', vi: 'Nhận xét độ chính xác theo loại dụng cụ và cách đo', en: 'Judge how exact it is, from the tool and the way you measured' },
    { id: 'discuss', vi: 'Phân tích kết quả và thảo luận', en: 'Analyse the result and discuss it' }
  ];
  var REPORT_SECTIONS = [
    { n: 1, vi: 'Mục đích thí nghiệm', en: 'Aim of the experiment' },
    { n: 2, vi: 'Chuẩn bị', en: 'Preparation' },
    { n: 3, vi: 'Các bước tiến hành', en: 'Steps carried out' },
    { n: 4, vi: 'Kết quả: bảng số liệu, tính toán, nhận xét và kết luận', en: 'Results: data table, calculations, comments, conclusion' },
    { n: 5, vi: 'Trả lời các câu hỏi', en: 'Answers to the questions' }
  ];
  var TALK_PARTS = [
    { n: 1, vi: 'Mục đích báo cáo, thuyết trình', en: 'The aim of the talk' },
    { n: 2, vi: 'Chuẩn bị và các bước tiến hành', en: 'Preparation and steps' },
    { n: 3, vi: 'Kết quả và thảo luận', en: 'Results and discussion' },
    { n: 4, vi: 'Kết luận', en: 'Conclusion' }
  ];

  /* The classroom test: "Ánh sáng có làm cây đậu lớn nhanh hơn không?" */
  var FACTORS = [
    { id: 'light', vi: 'Ánh sáng', en: 'Light', values: [{ vi: 'gần cửa sổ', en: 'by the window' }, { vi: 'xó tối', en: 'dark corner' }] },
    { id: 'water', vi: 'Nước tưới', en: 'Water', values: [{ vi: '3 lần mỗi ngày', en: 'three times a day' }, { vi: '1 lần mỗi ngày', en: 'once a day' }] },
    { id: 'soil', vi: 'Loại đất', en: 'Soil', values: [{ vi: 'đất thịt', en: 'loam' }, { vi: 'đất cát', en: 'sandy soil' }] },
    { id: 'plant', vi: 'Cây giống', en: 'Young plant', values: [{ vi: 'cây cao 10 cm', en: 'a 10 cm plant' }, { vi: 'cây cao 5 cm', en: 'a 5 cm plant' }] }
  ];
  var DEFAULT_GROUP = { light: 0, water: 0, soil: 0, plant: 0 };
  function factorOf(id) { return FACTORS.filter(function (f) { return f.id === id; })[0] || null; }
  function factorName(id, lang) { var f = factorOf(id); return f ? f[lang === 'en' ? 'en' : 'vi'] : id; }
  /** Two pots may differ in several ways at once; a fair test changes only the factor under study. */
  function isFair(A, B, tested) {
    var changed = FACTORS.filter(function (f) { return A[f.id] !== B[f.id]; }).map(function (f) { return f.id; });
    return { fair: changed.length === 1 && changed[0] === tested, changed: changed };
  }

  function hash(i) { var v = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); }
  /** Three stopwatch timings of the same cart run, spread around 5 s (illustration, not a real measurement). */
  function trialTimes(seed) {
    var out = [], s = seed || 7;
    for (var i = 0; i < 3; i++) out.push(Math.round((4.6 + hash(s * 7 + i * 13) * 0.9) * 100) / 100);
    return out;
  }
  function average(list) {
    if (!list || !list.length) return 0;
    var s = 0;
    list.forEach(function (v) { s += v; });
    return Math.round(s / list.length * 100) / 100;
  }
  /** Number as text: Vietnamese uses a comma and spaces between thousands, English uses a dot. */
  function fmtNum(n, lang, digits) {
    var d = digits == null ? 2 : digits, neg = n < 0;
    var parts = Math.abs(n).toFixed(d).split('.');
    var whole = String(parts[0]).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (neg ? '−' : '') + whole + (parts[1] ? (lang === 'en' ? '.' : ',') + parts[1] : '');
  }

  /* the digital timing meter of SGK tr.12 */
  var RANGES = [
    { id: 'fine', max: 9.999, div: 0.001, vi: '9,999 s – 0,001 s', en: '9.999 s – 0.001 s', dec: 3 },
    { id: 'wide', max: 99.99, div: 0.01, vi: '99,99 s – 0,01 s', en: '99.99 s – 0.01 s', dec: 2 }
  ];
  var ESTIMATES = [
    { id: 'fast', t: 2.84, vi: 'ước lượng 3 s', en: 'about 3 s' },
    { id: 'slow', t: 12.4, vi: 'ước lượng 12 s', en: 'about 12 s' }
  ];
  /** The screen after RESET: as many zeros as the range shows decimals. */
  function zeroOf(id) { return rangeOf(id).dec === 3 ? '0.000' : '0.00'; }
  function rangeOf(id) { return RANGES.filter(function (r) { return r.id === id; })[0] || RANGES[0]; }
  function estimateOf(id) { return ESTIMATES.filter(function (e) { return e.id === id; })[0] || ESTIMATES[0]; }
  function cartTime(estimateId) { return estimateOf(estimateId).t; }
  function fits(rangeId, t) { return t <= rangeOf(rangeId).max; }
  /** What the screen shows: digits with a dot, like the real device; null when the time is over GHĐ. */
  function reading(rangeId, t) { return fits(rangeId, t) ? fmtNum(t, 'en', rangeOf(rangeId).dec) : null; }
  /** A time over the small range must be measured with the big one (SGK exercise tr.13). */
  function pickRange(estimate) { return estimate > RANGES[0].max ? 'wide' : 'fine'; }

  /* ---------------------------------------------------------------- SVG as strings (lesson.js reuses them) */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* the boards are 640 wide: 29 here is 18 on a 400-wide screen, so no label, Vietnamese or English, goes below it */
  function T(x, y, vi, en, size, fill, anchor, weight) {
    size = Math.max(29, size);
    var a = ' x="' + x + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (fill || INK) + '" font-weight="' + (weight || 800) + '"';
    var out = '<g class="bi-svg"><text' + (en && en !== vi ? ' class="vi"' : '') + a + ' y="' + y + '" font-size="' + size + '">' + esc(vi) + '</text>';
    if (en && en !== vi) out += '<text class="en"' + a + ' y="' + (y + Math.ceil(size * 1.1)) + '" font-size="29">' + esc(en) + '</text>';
    return out + '</g>';
  }
  function rect(x, y, w, h, fill, stroke, rx, sw) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 6 : rx) + '"' +
      (fill ? ' fill="' + fill + '"' : ' fill="none"') + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '"' : '') + '/>';
  }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 15, hw = 8.5, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a), px = -Math.sin(a) * hw, py = Math.cos(a) * hw;
    return seg(x1, y1, bx, by, color, w) + '<path d="M' + x2 + ',' + y2 + ' L' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) +
      ' L' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + ' Z" fill="' + color + '"/>';
  }
  function sun(x, y, r) {
    var s = '<g>';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += seg(x + Math.cos(a) * (r + 3), y + Math.sin(a) * (r + 3), x + Math.cos(a) * (r + 10), y + Math.sin(a) * (r + 10), '#f59e0b', 3.5);
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="2.5"/></g>';
  }
  function moon(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>' +
      '<circle cx="' + (x + r * 0.42) + '" cy="' + (y - r * 0.2) + '" r="' + (r * 0.8) + '" fill="#f8fafc"/>';
  }
  function drop(x, y) {
    return '<path d="M' + x + ',' + (y - 10) + ' c7,8 7,14 0,17 c-7,-3 -7,-9 0,-17 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>';
  }
  function sprout(x, baseY, h) {
    var s = seg(x, baseY, x, baseY - h, OK, 5);
    if (h > 20) s += '<ellipse cx="' + (x - 13) + '" cy="' + (baseY - h * 0.7) + '" rx="12" ry="6" fill="#4ade80" stroke="' + OK + '" stroke-width="2" transform="rotate(-24 ' + (x - 13) + ' ' + (baseY - h * 0.7) + ')"/>';
    return s + '<ellipse cx="' + (x + 13) + '" cy="' + (baseY - h * 0.9) + '" rx="12" ry="6" fill="#4ade80" stroke="' + OK + '" stroke-width="2" transform="rotate(24 ' + (x + 13) + ' ' + (baseY - h * 0.9) + ')"/>';
  }
  function pot(x, y, dark) {
    return '<path d="M' + (x - 27) + ',' + (y - 26) + ' L' + (x + 27) + ',' + (y - 26) + ' L' + (x + 19) + ',' + y + ' L' + (x - 19) + ',' + y + ' Z" fill="' + (dark ? SOIL : SAND) + '" stroke="#7c2d12" stroke-width="2.5"/>' +
      rect(x - 31, y - 32, 62, 8, dark ? '#43290f' : '#b8863f', '#7c2d12', 3, 2);
  }

  /** The fair-test board: a label column, then group A and group B; rows that differ are ringed in red.
   *  Every row is 66 high so the English sub-line stays inside its own ring. */
  var PLAN_H = 360, PLAN_ROWS = [{ id: 'light', y: 116 }, { id: 'water', y: 182 }, { id: 'soil', y: 248 }, { id: 'plant', y: 314 }];
  function planSvg(A, B) {
    var H = PLAN_H, ax = 335, bx = 535;
    var s = rect(0, 0, 640, H, '#f8fafc', '#cbd5e1', 14) +
      '<rect x="245" y="12" width="180" height="' + (H - 24) + '" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="445" y="12" width="180" height="' + (H - 24) + '" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
      T(ax, 40, 'Nhóm A', 'Group A', 30, INK) + T(bx, 40, 'Nhóm B', 'Group B', 30, INK);
    PLAN_ROWS.forEach(function (r) {
      var diff = A[r.id] !== B[r.id], cy = r.y - 4;
      if (diff) s += '<rect x="12" y="' + (r.y - 34) + '" width="616" height="68" rx="10" fill="none" stroke="' + NO + '" stroke-width="2.5" stroke-dasharray="8 5"/>';
      s += T(24, cy - 1, factorName(r.id, 'vi'), factorName(r.id, 'en'), 28, diff ? NO : MUTED, 'start');
      if (r.id === 'light') {
        s += (A.light === 0 ? sun(ax, cy, 14) : moon(ax, cy, 16));
        s += (B.light === 0 ? sun(bx, cy, 14) : moon(bx, cy, 16));
      } else if (r.id === 'water') {
        var na = A.water === 0 ? 3 : 1, nb = B.water === 0 ? 3 : 1, i;
        for (i = 0; i < na; i++) s += drop(ax - (na - 1) * 11 + i * 22, cy);
        for (i = 0; i < nb; i++) s += drop(bx - (nb - 1) * 11 + i * 22, cy);
      } else if (r.id === 'soil') {
        s += pot(ax, r.y + 22, A.soil === 0) + pot(bx, r.y + 22, B.soil === 0);
      } else {
        /* young plant: a 10 cm or a 5 cm seedling standing on a strip of soil */
        s += rect(ax - 34, r.y + 18, 68, 8, SOIL, null, 3) + sprout(ax, r.y + 18, A.plant === 0 ? 44 : 22);
        s += rect(bx - 34, r.y + 18, 68, 8, SOIL, null, 3) + sprout(bx, r.y + 18, B.plant === 0 ? 44 : 22);
      }
    });
    return '<svg viewBox="0 0 640 ' + H + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  /** Stopwatch plus the three bars with the average line; all numbers sit clear of the bars. */
  function watchSvg(list) {
    var H = 326, s = rect(0, 0, 640, H, '#f8fafc', '#cbd5e1', 14) +
      '<circle cx="110" cy="132" r="66" fill="#ffffff" stroke="' + MUTED + '" stroke-width="6"/>' +
      rect(98, 50, 24, 16, MUTED, null, 5) + '<circle cx="110" cy="132" r="5" fill="' + INK + '"/>' +
      rect(56, 98, 108, 72, '#0f172a', null, 8);
    var last = list.length ? list[list.length - 1] : null;
    s += T(110, 128, last == null ? '---' : fmtNum(last, 'vi', 2) + ' s', last == null ? '---' : fmtNum(last, 'en', 2) + ' s', 28, '#fbbf24');
    s += T(110, 240, list.length + ' lần đo', list.length + ' trials', 28, INK);
    var base = 214, x0 = 222, gap = 138, w = 74, maxH = 106;
    s += seg(212, base, 580, base, MUTED, 3);
    for (var i = 0; i < 3; i++) {
      var v = list[i], bx = x0 + i * gap;
      if (v == null) { s += rect(bx, base - 10, w, 10, '#e2e8f0', '#cbd5e1', 3); continue; }
      var h = 12 + Math.round((v - 4.4) / 1.3 * (maxH - 12));
      s += rect(bx, base - h, w, h, '#bfdbfe', BLUE, 4) + T(bx + w / 2, base - 16, String(i + 1), String(i + 1), 28, '#ffffff') +
        T(bx + w / 2, base + 36, fmtNum(v, 'vi', 2) + ' s', fmtNum(v, 'en', 2) + ' s', 28, BLUE);
    }
    if (list.length === 3) {
      var avg = average(list), ay = base - (12 + Math.round((avg - 4.4) / 1.3 * (maxH - 12)));
      /* the label sits above the tallest possible bar (top at y 122), so it never covers a bar */
      s += seg(212, ay, 580, ay, OK, 3, '9 6') + T(580, 60, 'TB ' + fmtNum(avg, 'vi', 2) + ' s', 'avg ' + fmtNum(avg, 'en', 2) + ' s', 28, OK, 'end');
    }
    return '<svg viewBox="0 0 640 ' + H + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  /** A data table like SGK Bảng 1.1: one column per trial, the last column is what you report. */
  function tableSvg(list, unit, digits) {
    unit = unit || 's';
    var d = digits == null ? 2 : digits;
    var heads = [{ vi: 'Lần 1', en: 'Trial 1' }, { vi: 'Lần 2', en: 'Trial 2' }, { vi: 'Lần 3', en: 'Trial 3' },
      { vi: 'TB', en: 'Avg' }];
    var vals = [list[0], list[1], list[2], average(list)];
    var H = 244, cw = 150, x0 = 20, s = rect(0, 0, 640, H, '#f8fafc', '#cbd5e1', 14);
    heads.forEach(function (hd, i) {
      var x = x0 + i * cw, isAvg = i === 3;
      s += rect(x, 40, cw, 62, isAvg ? '#dcfce7' : '#e2e8f0', isAvg ? OK : '#94a3b8', 0, isAvg ? 3 : 2) +
        T(x + cw / 2, 78, hd.vi, hd.en, 28, isAvg ? OK : INK);
      var ready = isAvg ? list.length === 3 : list.length > i;
      s += rect(x, 102, cw, 64, isAvg ? '#f0fdf4' : '#ffffff', isAvg ? OK : '#94a3b8', 0, isAvg ? 3 : 2) +
        T(x + cw / 2, 142, ready ? fmtNum(vals[i], 'vi', d) + ' ' + unit : '?', ready ? fmtNum(vals[i], 'en', d) + ' ' + unit : '?', 28, isAvg ? OK : BLUE);
    });
    s += T(320, 200, 'Ô TB: con ghi báo cáo', 'The TB cell: what you report', 28, MUTED);
    return '<svg viewBox="0 0 640 ' + H + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  /** Two light gates, the cart and the timing meter. */
  function gateSvg(state) {
    var H = 330;
    function gate(x, name) {
      return rect(x - 8, 152, 16, 82, '#cbd5e1', '#475569', 4) + rect(x - 34, 132, 68, 22, '#e2e8f0', '#475569', 6) +
        seg(x - 26, 190, x + 26, 190, NO, 3, '7 5') + T(x, 128, name, name, 30, INK);
    }
    var s = rect(0, 0, 640, H, '#f8fafc', '#cbd5e1', 14) + seg(30, 236, 612, 236, MUTED, 5) + gate(210, 'A') + gate(440, 'B') +
      T(210, 272, 'cổng A', 'gate A', 28, MUTED) + T(440, 272, 'cổng B', 'gate B', 28, MUTED);
    var cx = state.phase === 'start' ? 96 : state.phase === 'mid' ? 322 : 576;
    s += rect(cx - 34, 202, 68, 24, '#fbbf24', AMBER, 6) + '<circle cx="' + (cx - 20) + '" cy="232" r="9" fill="#334155"/>' +
      '<circle cx="' + (cx + 20) + '" cy="232" r="9" fill="#334155"/>' + seg(cx, 202, cx, 180, '#334155', 4) + rect(cx - 10, 164, 20, 16, '#334155', null, 3);
    if (state.phase !== 'start') s += arrow(cx - 62, 192, cx - 14, 192, OK, 4);
    s += rect(30, 16, 232, 70, '#0f172a', '#33455f', 10);
    /* after RESET the screen shows zeros (SGK tr.11: 0.000); past the range limit no number can be shown */
    var txt = state.over ? '- - - -' : state.shown == null ? (state.zero || '0.000') : state.shown;
    s += T(146, 64, txt, txt, 36, state.over ? '#f87171' : '#fbbf24');
    s += T(284, 50, 'MODE A<>B', 'MODE A<>B', 28, INK, 'start') + T(284, 88, 'hai cổng', 'two gates', 28, MUTED, 'start');
    s += T(566, 68, 'RESET', 'RESET', 28, MUTED);
    return '<svg viewBox="0 0 640 ' + H + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  var model = {
    STEPS: STEPS, SKILLS: SKILLS, MEASURE_STEPS: MEASURE_STEPS, REPORT_SECTIONS: REPORT_SECTIONS, TALK_PARTS: TALK_PARTS,
    FACTORS: FACTORS, DEFAULT_GROUP: DEFAULT_GROUP, RANGES: RANGES, ESTIMATES: ESTIMATES,
    isFair: isFair, factorOf: factorOf, factorName: factorName, average: average, trialTimes: trialTimes, fmtNum: fmtNum,
    rangeOf: rangeOf, zeroOf: zeroOf, estimateOf: estimateOf, cartTime: cartTime, fits: fits, reading: reading, pickRange: pickRange,
    planSvg: planSvg, watchSvg: watchSvg, tableSvg: tableSvg, gateSvg: gateSvg
  };

  /* ---------------------------------------------------------------- the widget */
  function lab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, I = KL.i18n;
    var seed = (ctx.props && ctx.props.seed) || 7;
    var st = {
      mode: 'plan', touched: false, tested: 'light',
      A: { light: 0, water: 0, soil: 0, plant: 0 }, B: { light: 0, water: 0, soil: 0, plant: 0 },
      list: [], estimate: 'slow', range: 'fine', phase: 'start', shown: null, over: false
    };
    KL.ui.addStyle('p7-methods', '.pm-row{display:flex;flex-wrap:wrap;gap:.5rem;margin:.5rem 0;align-items:center}' +
      '.pm-row>button{min-height:44px}.pm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:.5rem;margin:.5rem 0}' +
      '.pm-factor{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center;border:1px solid #cbd5e1;border-radius:12px;padding:.45rem .55rem}' +
      '.pm-factor>span{min-width:112px;font-weight:800}.pm-factor button{min-height:44px}' +
      '.pm-factor[data-diff="true"]{border-color:#b91c16;background:#fef2f2}');

    var svg = S.create(640, PLAN_H, { alt: { vi: 'Bàn thử của phương pháp tìm hiểu tự nhiên', en: 'A bench for exploring nature' } });
    var scene = el('g');
    svg.appendChild(scene);

    function button(role, value, label, handler) {
      return h('button.wk-btn', { type: 'button', 'data-value': value, onclick: function () { st.touched = true; handler(); draw(); } }, bi(label));
    }
    /** A row is the handle the app (and the tests) use: data-role on the row, data-value on each button. */
    function group(role, label, children) {
      return h('div.pm-row', { 'data-role': role }, (label ? [bi(label, 'span', 'wk-label')] : []).concat(children));
    }
    function on(node, flag) { node.setAttribute('aria-pressed', String(!!flag)); }

    var modes = [
      button('mode', 'plan', { vi: 'Một yếu tố', en: 'One factor' }, function () { st.mode = 'plan'; }),
      button('mode', 'measure', { vi: 'Đo nhiều lần', en: 'Measure 3 times' }, function () { st.mode = 'measure'; }),
      button('mode', 'timer', { vi: 'Cổng quang', en: 'Light gates' }, function () { st.mode = 'timer'; })
    ];

    /* --- plan --- */
    var testedButtons = FACTORS.map(function (f) {
      return button('tested', f.id, { vi: 'Kiểm tra: ' + f.vi, en: 'Test: ' + f.en }, function () { st.tested = f.id; });
    });
    var factorCells = FACTORS.map(function (f) {
      var cells = f.values.map(function (v, k) {
        return button('set', String(k), { vi: v.vi, en: v.en }, function () { st.B[f.id] = k; });
      });
      var row = h('div.pm-factor', { 'data-role': 'set-' + f.id, 'data-factor': f.id }, [bi({ vi: f.vi, en: f.en }, 'span')].concat(cells));
      return { f: f, row: row, cells: cells };
    });
    var planControls = h('div', null, [
      group('tested', { vi: 'Câu hỏi của con về yếu tố nào?', en: 'Which factor is your question about?' }, testedButtons),
      h('p.wk-msg', null, bi({ vi: 'Nhóm A là nhóm chuẩn. Con đặt từng ô của nhóm B.', en: 'Group A is the reference. Set each row of group B.' })),
      h('div.pm-grid', null, factorCells.map(function (c) { return c.row; }))
    ]);

    /* --- measure --- */
    var trialButton = button('trial', 'next', { vi: 'Bấm giờ xe chạy hết bàn', en: 'Time the cart run' }, function () {
      if (st.list.length < 3) st.list = trialTimes(seed).slice(0, st.list.length + 1);
    });
    var redoButton = button('trial', 'reset', { vi: 'Làm lại', en: 'Start again' }, function () { st.list = []; });
    var measureControls = group('trial', null, [trialButton, redoButton]);

    /* --- timer --- */
    var estimateButtons = ESTIMATES.map(function (e) {
      return button('estimate', e.id, { vi: e.vi, en: e.en }, function () { st.estimate = e.id; st.phase = 'start'; st.shown = null; st.over = false; });
    });
    var rangeButtons = RANGES.map(function (r) {
      return button('range', r.id, { vi: 'Thang ' + r.vi, en: 'Scale ' + r.en }, function () { st.range = r.id; st.phase = 'start'; st.shown = null; st.over = false; });
    });
    var runButton = button('run', 'run', { vi: 'Cho xe qua cổng A rồi cổng B', en: 'Send the cart through A, then B' }, function () {
      var t = cartTime(st.estimate);
      st.phase = 'end';
      st.over = !fits(st.range, t);
      st.shown = st.over ? null : reading(st.range, t);
    });
    var resetButton = button('reset', 'meter', { vi: 'RESET', en: 'RESET' }, function () { st.phase = 'start'; st.shown = null; st.over = false; });
    var timerControls = h('div', null, [
      group('estimate', { vi: 'Bước 1: ước lượng', en: 'Step 1: estimate' }, estimateButtons),
      group('range', { vi: 'Bước 2: chọn thang đo (GHĐ – ĐCNN)', en: 'Step 2: choose the scale (range – division)' }, rangeButtons),
      group('run', null, [runButton, resetButton])
    ]);

    var readout = h('div.wk-value', { 'data-role': 'readout' });
    var output = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'observation' });

    function planView() {
      var r = isFair(st.A, st.B, st.tested);
      if (st.touched && r.fair) ctx.done('one-factor');
      if (st.touched && r.changed.length > 1) ctx.done('two-changed');
      testedButtons.forEach(function (b, i) { on(b, FACTORS[i].id === st.tested); });
      factorCells.forEach(function (c) {
        var diff = r.changed.indexOf(c.f.id) >= 0;
        c.row.setAttribute('data-diff', String(diff));
        c.cells.forEach(function (b, k) { on(b, st.B[c.f.id] === k); });
      });
      scene.innerHTML = planSvg(st.A, st.B).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
      var names = r.changed.map(function (id) { return factorName(id, 'vi'); });
      var enames = r.changed.map(function (id) { return factorName(id, 'en'); });
      if (!r.changed.length) return { vi: 'Hai nhóm giống hệt nhau, cây nào cũng như cây nào: chưa so được gì. Hãy đổi đúng một ô.', en: 'The two groups are identical, so nothing can be compared. Change exactly one row.' };
      if (r.fair) return { vi: 'Công bằng: hai nhóm chỉ khác nhau về ' + names[0].toLowerCase() + ', các ô khác giữ nguyên. Lớn nhanh hay chậm chỉ có thể do ' + factorName(st.tested, 'vi').toLowerCase() + '.', en: 'Fair: the groups differ only in ' + enames[0] + '; everything else stays the same.' };
      if (r.changed.length === 1) return { vi: 'Con đang đổi ' + names[0].toLowerCase() + ' nhưng câu hỏi lại về ' + factorName(st.tested, 'vi').toLowerCase() + '. Hãy bấm lại ô cho đúng yếu tố con muốn kiểm tra.', en: 'You change ' + enames[0] + ' but the question is about ' + factorName(st.tested, 'en') + '. Pick the factor you really want to test.' };
      return { vi: 'Chưa công bằng: hai nhóm khác nhau tới ' + r.changed.length + ' ô (' + names.join(', ') + '). Cây lớn khác đi thì không biết do yếu tố nào.', en: 'Not fair: the groups differ in ' + r.changed.length + ' rows (' + enames.join(', ') + '). Any difference could come from any of them.' };
    }

    function measureView() {
      trialButton.disabled = st.list.length >= 3;
      var avg = average(st.list);
      var spread = st.list.length ? Math.round((Math.max.apply(null, st.list) - Math.min.apply(null, st.list)) * 100) / 100 : 0;
      if (st.touched && st.list.length === 3) ctx.done('three-trials');
      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Bảng số liệu: ' + (st.list.length ? st.list.map(function (v) { return fmtNum(v, 'vi', 2) + ' s'; }).join(' | ') : 'còn trống') +
          (st.list.length === 3 ? ' → trung bình ' + fmtNum(avg, 'vi', 2) + ' s' : ''),
        en: 'Data table: ' + (st.list.length ? st.list.map(function (v) { return fmtNum(v, 'en', 2) + ' s'; }).join(' | ') : 'empty') +
          (st.list.length === 3 ? ' → average ' + fmtNum(avg, 'en', 2) + ' s' : '')
      }));
      scene.innerHTML = watchSvg(st.list).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
      if (st.list.length < 3) return { vi: 'Còn ' + (3 - st.list.length) + ' lần nữa. Mỗi lần bấm tay con nhanh chậm khác một chút.', en: (3 - st.list.length) + ' reading(s) to go. Each press is a little faster or slower.' };
      return { vi: 'Ba lần đo lệch nhau ' + fmtNum(spread, 'vi', 2) + ' s. Kết quả con ghi là số trung bình ' + fmtNum(avg, 'vi', 2) + ' s, không phải một lần đo.', en: 'The readings differ by ' + fmtNum(spread, 'en', 2) + ' s. Write the average ' + fmtNum(avg, 'en', 2) + ' s, not one reading.' };
    }

    function timerView() {
      var t = cartTime(st.estimate), r = rangeOf(st.range);
      estimateButtons.forEach(function (b, i) { on(b, ESTIMATES[i].id === st.estimate); });
      rangeButtons.forEach(function (b, i) { on(b, RANGES[i].id === st.range); });
      if (st.touched && st.phase === 'end' && !st.over && st.estimate === 'slow' && st.range === 'wide') ctx.done('pick-range');
      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'GHĐ ' + r.vi.split(' – ')[0] + ' – ĐCNN ' + r.vi.split(' – ')[1] + '. Màn hình: ' + (st.shown == null ? (st.over ? 'không hiện được số' : zeroOf(st.range) + ' (chưa đo)') : st.shown + ' s'),
        en: 'Range ' + r.en.split(' – ')[0] + ' – division ' + r.en.split(' – ')[1] + '. Screen: ' + (st.shown == null ? (st.over ? 'cannot show a number' : zeroOf(st.range) + ' (not measured)') : st.shown + ' s')
      }));
      scene.innerHTML = gateSvg({ phase: st.phase, shown: st.shown, over: st.over, zero: zeroOf(st.range) }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
      if (st.over) return { vi: 'Xe đi lâu hơn giới hạn đo 9,999 s nên đồng hồ không hiện được số đo. Đổi sang thang 99,99 s – 0,01 s rồi bấm lại.', en: 'The run lasts longer than the 9.999 s limit, so the meter cannot show the time. Switch to the 99.99 s – 0.01 s scale.' };
      if (st.phase === 'start') return { vi: 'Cổng D1 phát tia hồng ngoại, cổng D2 thu. Dây nối vừa cấp điện vừa gửi tín hiệu. Chọn ước lượng và thang đo trước đã.', en: 'Gate D1 sends the infra-red beam, D2 receives it; one cable carries both power and signal. Pick an estimate and a scale first.' };
      return { vi: 'Xe qua cổng A thì đồng hồ mở, qua cổng B thì đồng hồ đóng, nên số hiện ra là thời gian xe đi từ A đến B. SGK: với KHTN 7 chỉ cần chọn thang 99,99 s – 0,01 s.', en: 'The meter starts when the cart passes gate A and stops at gate B, so the number is the time from A to B. The book says the 99.99 s – 0.01 s scale is enough for grade 7.' };
    }

    function draw() {
      st.msg = st.mode === 'plan' ? planView() : st.mode === 'measure' ? measureView() : timerView();
      modes.forEach(function (b, i) { on(b, ['plan', 'measure', 'timer'][i] === st.mode); });
      svg.setAttribute('viewBox', '0 0 640 ' + (st.mode === 'plan' ? PLAN_H : st.mode === 'measure' ? 326 : 330));
      planControls.style.display = st.mode === 'plan' ? '' : 'none';
      measureControls.style.display = st.mode === 'measure' ? '' : 'none';
      timerControls.style.display = st.mode === 'timer' ? '' : 'none';
      KL.ui.clear(output);
      output.appendChild(bi(st.msg));
      svg.setAttribute('aria-label', I.plain(st.msg));
    }

    host.appendChild(group('mode', null, modes));
    host.appendChild(svg);
    host.appendChild(planControls);
    host.appendChild(measureControls);
    host.appendChild(timerControls);
    host.appendChild(readout);
    host.appendChild(output);
    draw();
    return { destroy: function () { host.innerHTML = ''; } };
  }
  lab.model = model;
  KL.registerWidget('p7-methods/lab', lab);
})(typeof window !== 'undefined' ? window : globalThis);
