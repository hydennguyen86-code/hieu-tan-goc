/* p7-methods: KHTN 7 Bài 1 "Phương pháp và kĩ năng học tập môn Khoa học tự nhiên" (SGK Kết nối tri thức, tr.7–14).
 * Sources read page by page: Book Source/ocr/txt/k7/007.txt (5 bước + mũi tên quay lại bước 2), 008.txt (thí nghiệm
 * ma sát trượt với khối gỗ 12 × 6 × 3 cm), 009–011.txt (quan sát, phân loại, liên kết, đo, dự báo; Bảng 1.1),
 * 011–012.txt (cổng quang D1/D2, đồng hồ đo thời gian hiện số: 9,999 s – 0,001 s và 99,99 s – 0,01 s, MODE A<>B, RESET),
 * 013.txt (mẫu báo cáo 5 mục + câu hỏi chọn thang đo), 014.txt (4 nội dung tối thiểu khi trình bày).
 * Picture-first (SPEC §21): every chain item and key point is { svg, alt, text }. Figures drawn here are 400 wide, VI and EN labels ≥18;
 * the pot, stopwatch and light-gate boards come from the lab model (640 wide, labels ≥29) so the figures match the widget.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function bi(vi, en) { return { vi: vi, en: en }; }
  function option(vi, en, feedVi, feedEn, correct) {
    return { text: bi(vi, en), feedback: bi(feedVi, feedEn), correct: !!correct };
  }
  function q(id, kind, vi, en, options, whyVi, whyEn) {
    return { id: id, type: 'mcq', kind: kind, prompt: bi(vi, en), options: options, explain: bi(whyVi, whyEn) };
  }
  function card(id, askVi, askEn, answerVi, answerEn) {
    return { id: id, front: bi(askVi, askEn), back: bi(answerVi, answerEn) };
  }
  function pic(inner, h) {
    return '<svg viewBox="0 0 400 ' + (h || 170) + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + (h || 170) + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  /* L always gets an explicit size: both VI and EN stay >= 18px in a 400 frame. */
  function escSvg(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function L(x, y, vi, en, size, color, anchor) {
    var sz = Math.max(18, size || 24), fill = color || '#1e293b', anc = anchor || 'middle';
    if (!en || en === vi) return '<text x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="800" fill="' + fill + '">' + escSvg(vi) + '</text>';
    var enSz = Math.max(18, Math.round(sz * 0.82)), gap = Math.max(22, Math.round(sz * 1.12));
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="800" fill="' + fill + '">' + escSvg(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="700" fill="' + fill + '">' + escSvg(en) + '</text></g>';
  }
  var INK = '#1e293b', MUTED = '#64748b', OK = '#15803d', NO = '#b91c1c', BLUE = '#2563eb', AMBER = '#b45309';

  function r(x, y, w, h, fill, stroke, rx, sw) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 8 : rx) + '"' +
      (fill ? ' fill="' + fill + '"' : ' fill="none"') + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '"' : '') + '/>';
  }
  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function ar(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), Lh = 14, hw = 8.5, bx = x2 - Lh * Math.cos(a), by = y2 - Lh * Math.sin(a), px = -Math.sin(a) * hw, py = Math.cos(a) * hw;
    return ln(x1, y1, bx, by, color, w) + '<path d="M' + x2 + ',' + y2 + ' L' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) +
      ' L' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + ' Z" fill="' + color + '"/>';
  }
  function box(x, y, w, h, n, lit) {
    return r(x, y, w, h, lit ? '#dbeafe' : '#ffffff', lit ? BLUE : '#94a3b8', 10, lit ? 3.5 : 2.5) +
      L(x + w / 2, y + h / 2 + 11, String(n), String(n), lit ? 34 : 30, lit ? BLUE : MUTED);
  }
  /* one little pot with a plant; sun = true draws a sun above it */
  function pot(x, y, sun, tall, dark) {
    var s = '<path d="M' + (x - 24) + ',' + (y - 22) + ' L' + (x + 24) + ',' + (y - 22) + ' L' + (x + 17) + ',' + y + ' L' + (x - 17) + ',' + y +
      ' Z" fill="' + (dark ? '#6b4423' : '#d6b37a') + '" stroke="#7c2d12" stroke-width="2.5"/>';
    s += ln(x, y - 22, x, y - 22 - (tall ? 40 : 22), OK, 5);
    s += '<ellipse cx="' + (x + 12) + '" cy="' + (y - 22 - (tall ? 38 : 20)) + '" rx="11" ry="6" fill="#4ade80" stroke="' + OK + '" stroke-width="2"/>';
    if (tall) s += '<ellipse cx="' + (x - 12) + '" cy="' + (y - 22 - 28) + '" rx="11" ry="6" fill="#4ade80" stroke="' + OK + '" stroke-width="2"/>';
    if (sun) s += '<circle cx="' + x + '" cy="' + (y - 84) + '" r="14" fill="#fbbf24" stroke="#f59e0b" stroke-width="2.5"/>';
    return s;
  }
  function bars(x, y, vals, w, maxH, color) {
    var s = ln(x - 12, y, x + vals.length * (w + 14) - 2, y, MUTED, 3), hi = Math.max.apply(null, vals);
    vals.forEach(function (v, i) {
      var hh = Math.max(10, Math.round(v / hi * maxH));
      /* the trial number (same in both languages) sits on the bar; the values themselves are in the alt text and the big figure */
      s += r(x + i * (w + 14), y - hh, w, hh, '#bfdbfe', color, 4) + L(x + i * (w + 14) + w / 2, y - 8, String(i + 1), String(i + 1), 24, color);
    });
    return s;
  }
  function sheet(x, y, rows) {
    var s = r(x, y, 150, 21 * rows + 10, '#ffffff', '#94a3b8', 8);
    for (var i = 0; i < rows; i++) s += L(x + 18, y + 22 + i * 21, String(i + 1), String(i + 1), 18, BLUE) + ln(x + 34, y + 16 + i * 21, x + 134, y + 16 + i * 21, '#cbd5e1', 5);
    return s;
  }
  function eye(x, y, k) {
    return '<path d="M' + (x - 30 * k) + ',' + y + ' q' + (30 * k) + ',' + (-24 * k) + ' ' + (60 * k) + ',0 q' + (-30 * k) + ',' + (24 * k) + ' ' + (-60 * k) + ',0 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (9 * k) + '" fill="' + INK + '"/>';
  }
  function bulb(x, y, k) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (17 * k) + '" fill="#fef3c7" stroke="#f59e0b" stroke-width="3"/>' +
      r(x - 8 * k, y + 15 * k, 16 * k, 10 * k, '#94a3b8', null, 3) +
      ln(x - 26 * k, y - 20 * k, x - 16 * k, y - 13 * k, '#f59e0b', 3) + ln(x + 26 * k, y - 20 * k, x + 16 * k, y - 13 * k, '#f59e0b', 3);
  }
  function woodBlock(x, y, w, h, tilt) {
    return '<g transform="rotate(' + (tilt || 0) + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')">' + r(x, y, w, h, '#e0a96d', '#92400e', 4, 3) + '</g>';
  }

  var LAB = KL.widgets['p7-methods/lab'].model;
  var STEPS = LAB.STEPS, SKILLS = LAB.SKILLS, MEASURE_STEPS = LAB.MEASURE_STEPS, REPORT = LAB.REPORT_SECTIONS, TALK = LAB.TALK_PARTS;

  /* ---------- picture cards: art between y 20 and 130, one Vietnamese label at y 150 ---------- */
  var CH = 192;                                    // chain / key card height (EN line sits at 175)
  function bot(vi, en) { return L(200, 150, vi, en, 24, INK); }

  function stepPic(i) {
    if (i === 0) return pic(
      ln(26, 96, 206, 96, '#94a3b8', 5) + woodBlock(56, 66, 120, 30) + eye(300, 62, 1.0) +
      L(352, 96, '?', '?', 36, NO) + bot('Quan sát rồi đặt câu hỏi', 'Observe, then ask'), CH);
    if (i === 1) return pic(
      bulb(92, 74, 1.3) + L(276, 32, 'Lớn hơn?', 'Bigger?', 22, INK) + L(276, 94, 'Bằng nhau?', 'Equal?', 22, BLUE) +
      bot('Một dự đoán để mà kiểm tra', 'One guess, made to be tested'), CH);
    if (i === 2) return pic(
      pot(110, 118, true, true, true) + pot(285, 118, false, true, true) +
      '<rect x="238" y="16" width="94" height="90" rx="12" fill="none" stroke="' + NO + '" stroke-width="3" stroke-dasharray="9 6"/>' +
      bot('Chỉ một ô khác nhau', 'One row differs'), CH);
    if (i === 3) return pic(
      '<circle cx="86" cy="74" r="50" fill="#fff" stroke="' + MUTED + '" stroke-width="5"/>' + r(46, 44, 80, 60, '#0f172a', null, 8) +
      L(86, 68, '5,00 s', '5.00 s', 20, '#fbbf24') +
      bars(206, 112, [4.8, 5, 5.2], 38, 78, BLUE) + bot('Làm theo kế hoạch và ghi', 'Carry it out and record'), CH);
    return pic(
      sheet(46, 5, 5) + ar(212, 58, 254, 58, OK, 5) + '<circle cx="300" cy="56" r="15" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<path d="M278,98 q22,-20 44,0 l6,26h-56z" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<path d="M330,60 q14,10 0,22" fill="none" stroke="' + OK + '" stroke-width="3"/>' +
      bot('Viết báo cáo rồi trình bày', 'Write it up, then tell'), CH);
  }

  function measurePic(i) {
    if (i === 0) return pic(
      r(36, 44, 150, 72, '#ffffff', '#94a3b8', 10) + L(111, 76, 'ước 12 s', 'guess 12 s', 26, INK) +
      ar(196, 80, 244, 80, BLUE, 5) + r(252, 44, 122, 72, '#ffffff', BLUE, 10, 3) + L(313, 76, '99,99 s', '99.99 s', 24, BLUE) +
      bot('Ước lượng trước khi chọn', 'Estimate, then choose'), CH);
    if (i === 1) return pic(
      bars(46, 112, [4.8, 5, 5.2], 44, 82, BLUE) + r(262, 44, 116, 68, '#f0fdf4', OK, 10, 3) + L(320, 76, 'một bảng', 'one table', 20, OK) +
      bot('Ghi đủ cả ba lần', 'Record all three'), CH);
    if (i === 2) return pic(
      r(28, 44, 164, 72, '#ffffff', '#94a3b8', 10) + L(110, 76, '0,01 s', '0.01 s', 26, INK) +
      r(208, 44, 164, 72, '#ffffff', BLUE, 10, 3) + L(290, 76, '0,001 s', '0.001 s', 26, BLUE) +
      bot('ĐCNN nói chữ số cuối', 'The division sets the last digit'), CH);
    return pic(
      bars(46, 112, [4.8, 5, 5.2], 44, 82, BLUE) +
      '<rect x="40" y="20" width="176" height="96" rx="10" fill="none" stroke="' + NO + '" stroke-width="3" stroke-dasharray="8 5"/>' +
      r(262, 44, 116, 68, '#fef2f2', NO, 10, 3) + L(320, 76, 'vì sao?', 'why?', 26, NO) +
      bot('Lệch nhau thì bàn bạc', 'Discuss the gap'), CH);
  }

  var LOOP_NAMES = ['Vấn đề', 'Dự đoán', 'Kế hoạch', 'Làm + ghi', 'Báo cáo'];
  var LOOP_NAMES_EN = ['Problem', 'Predict', 'Plan', 'Do + record', 'Report'];
  /* Năm ô có mũi tên quay lại từ bước 4 sang bước 2 (SGK tr.7). */
  function loopFig(k) {
    var y = 92, s = '';
    for (var i = 0; i < 5; i++) {
      var cx = 48 + i * 76, low = i % 2 === 1, col = k === i ? BLUE : INK;
      s += box(cx - 30, y, 60, 54, i + 1, k === i);
      if (i < 4) s += ar(cx + 30, y + 27, cx + 46, y + 27, MUTED, 4);
      /* labels 2 and 4 sit one row lower, joined to their box by a thin line, so 18px names never touch */
      if (low) s += ln(cx, y + 58, cx, y + 114, '#cbd5e1', 2.5);
      s += L(cx, y + (low ? 134 : 80), LOOP_NAMES[i], LOOP_NAMES_EN[i], 18, col);
    }
    /* the return path runs above the boxes so it never crosses the labels under them */
    s += ln(276, y, 276, y - 24, NO, 3, '9 6') + ln(276, y - 24, 124, y - 24, NO, 3, '9 6') + ar(124, y - 24, 124, y - 4, NO, 3);
    s += L(200, 26, 'Kết quả không khớp: quay lại bước 2', 'If it does not fit: back to step 2', 18, NO);
    return pic(s, y + 168);
  }

  var hookFig = pic(
    ln(14, 152, 386, 152, '#94a3b8', 5) +
    /* one block 12 × 6 × 3 cm at 10 px per cm: lying flat it shows 12 × 3 from the side, on its side 12 × 6 */
    woodBlock(26, 120, 120, 30) + woodBlock(220, 90, 120, 60) +
    ar(148, 135, 184, 135, BLUE, 6) + ar(342, 120, 378, 120, BLUE, 6) +
    r(20, 12, 132, 58, '#ffffff', '#94a3b8', 8) + L(86, 36, 'lực kế F1', 'meter F1', 20, INK) +
    r(214, 12, 132, 58, '#ffffff', '#94a3b8', 8) + L(280, 36, 'lực kế F2', 'meter F2', 20, INK) +
    L(100, 180, 'Mặt chạm 12 × 6 cm', 'contact 12 × 6 cm', 18, INK) + L(300, 180, 'Mặt chạm 12 × 3 cm', 'contact 12 × 3 cm', 18, INK), 214);

  /* Năm kĩ năng tiến trình, đúng tên và thứ tự SGK tr.8 (quan sát, phân loại, liên kết, đo, dự báo). */
  function skillIcon(id, x, y) {
    if (id === 'observe') return eye(x, y, 0.8);
    if (id === 'classify') return r(x - 34, y - 6, 28, 26, '#e0f2fe', BLUE, 4, 2.5) + r(x + 6, y - 6, 28, 26, '#fef3c7', AMBER, 4, 2.5) +
      '<circle cx="' + (x - 20) + '" cy="' + (y - 18) + '" r="6" fill="' + BLUE + '"/><circle cx="' + (x + 20) + '" cy="' + (y - 18) + '" r="6" fill="' + AMBER + '"/>';
    if (id === 'link') return '<circle cx="' + (x - 22) + '" cy="' + y + '" r="13" fill="#dcfce7" stroke="' + OK + '" stroke-width="3"/>' +
      '<circle cx="' + (x + 22) + '" cy="' + y + '" r="13" fill="#dcfce7" stroke="' + OK + '" stroke-width="3"/>' + ln(x - 9, y, x + 9, y, OK, 4);
    if (id === 'measure') {
      var t = r(x - 40, y - 12, 80, 24, '#fef3c7', AMBER, 3, 2.5);
      for (var i = 0; i <= 8; i++) t += ln(x - 36 + i * 9, y - 12, x - 36 + i * 9, y - (i % 4 === 0 ? 0 : 5), AMBER, 2);
      return t;
    }
    return ar(x - 36, y + 10, x + 30, y - 8, BLUE, 4) + L(x + 32, y + 8, '?', '?', 24, BLUE, 'start');
  }
  var skillsFig = pic((function () {
    var s = '';
    SKILLS.forEach(function (k, i) {
      var row = i < 3 ? 0 : 1, w = 122, x = (row === 0 ? 12 : 76) + (i - row * 3) * 127, y = 12 + row * 138;
      s += r(x, y, w, 128, '#ffffff', '#94a3b8', 12) + L(x + 16, y + 26, String(i + 1), String(i + 1), 20, BLUE) +
        skillIcon(k.id, x + w / 2 + 6, y + 48) + L(x + w / 2, y + 92, k.vi, k.en, 20, INK);
    });
    return s;
  })(), 290);

  var REPORT_SHORT = ['Mục đích', 'Chuẩn bị', 'Các bước', 'Kết quả', 'Trả lời câu hỏi'];
  var REPORT_SHORT_EN = ['Aim', 'Preparation', 'Steps', 'Results', 'Questions'];
  var TALK_SHORT = ['Mục đích', 'Các bước', 'Kết quả', 'Kết luận'];
  var TALK_SHORT_EN = ['Aim', 'Steps', 'Results', 'Conclusion'];
  /* The report form (SGK tr.12): five numbered parts in two columns, then the four talk parts (SGK tr.13).
   * Rows are 54 apart so each English sub-line has its own space. */
  var reportFig = pic((function () {
    var s = L(200, 28, 'Mẫu báo cáo thực hành', 'Practical report form', 20, INK);
    REPORT_SHORT.forEach(function (n, i) {
      var x = i < 3 ? 14 : 200, y = 88 + (i % 3) * 54;
      s += '<circle cx="' + (x + 16) + '" cy="' + (y - 6) + '" r="16" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
        L(x + 16, y, String(i + 1), String(i + 1), 18, BLUE) + L(x + 40, y, n, REPORT_SHORT_EN[i], 18, INK, 'start');
    });
    s += ln(16, 236, 384, 236, '#cbd5e1', 2) + L(200, 262, 'Khi trình bày: tối thiểu 4 nội dung', 'In the talk: at least 4 parts', 18, INK);
    TALK_SHORT.forEach(function (n, i) {
      var x = i % 2 ? 206 : 14, y = 300 + Math.floor(i / 2) * 68;
      s += r(x, y, 180, 60, '#eff6ff', BLUE, 10, 2.5) + L(x + 22, y + 38, String(i + 1), String(i + 1), 24, BLUE) +
        L(x + 104, y + 25, n, TALK_SHORT_EN[i], 20, INK);
    });
    return s;
  })(), 440);

  var mapFig = pic((function () {
    var s = r(78, 10, 244, 64, '#eff6ff', BLUE, 12, 3.5) + L(200, 37, 'Tìm hiểu tự nhiên', 'Exploring nature', 22, BLUE);
    var heads = ['5 bước', '1 yếu tố', 'Đo 3 lần', 'Báo cáo'], headsEn = ['5 steps', '1 factor', '3 trials', 'report'];
    heads.forEach(function (n, i) {
      var cx = 53 + i * 98;
      s += ln(200, 76, cx, 98, '#94a3b8', 3) + r(cx - 46, 98, 92, 56, '#ffffff', '#94a3b8', 10) + L(cx, 121, n, headsEn[i], 18, INK);
    });
    s += ln(16, 168, 384, 168, '#cbd5e1', 2);
    for (var i = 0; i < 5; i++) {
      var bx = 48 + i * 76;
      s += box(bx - 30, 182, 60, 50, i + 1, i === 3);
      if (i < 4) s += ar(bx + 30, 207, bx + 46, 207, MUTED, 4);
    }
    s += ln(276, 232, 276, 254, NO, 3, '8 5') + ln(276, 254, 124, 254, NO, 3, '8 5') + ar(124, 254, 124, 236, NO, 3) +
      L(200, 280, 'Không khớp: về bước 2', 'No fit: back to step 2', 18, NO);
    s += ln(16, 316, 384, 316, '#cbd5e1', 2);
    s += pot(56, 430, true, true, true) + pot(146, 430, false, true, true) +
      '<rect x="30" y="324" width="52" height="44" rx="8" fill="none" stroke="' + NO + '" stroke-width="3" stroke-dasharray="8 5"/>' +
      L(101, 458, 'chỉ khác ánh sáng', 'light differs', 18, NO);
    s += bars(236, 430, [4.8, 5, 5.2], 36, 78, BLUE) + L(304, 458, 'TB 5,00 s', 'avg 5.00 s', 18, OK);
    s += ln(16, 494, 384, 494, '#cbd5e1', 2) + r(16, 508, 190, 60, '#0f172a', '#33455f', 10) + L(111, 533, '99,99 – 0,01 s', '99.99 – 0.01 s', 20, '#fbbf24') +
      L(300, 533, 'cổng A rồi B', 'gate A then B', 20, INK);
    return s;
  })(), 582);

  var keyPics = [
    pic(box(14, 40, 56, 60, 1, false) + box(90, 40, 56, 60, 2, true) + box(166, 40, 56, 60, 3, false) +
      box(242, 40, 56, 60, 4, true) + box(318, 40, 56, 60, 5, false) +
      ar(70, 70, 90, 70, MUTED, 4) + ar(146, 70, 166, 70, MUTED, 4) + ar(222, 70, 242, 70, MUTED, 4) + ar(298, 70, 318, 70, MUTED, 4) +
      ln(270, 100, 270, 122, NO, 3, '8 5') + ln(270, 122, 118, 122, NO, 3, '8 5') + ar(118, 122, 118, 104, NO, 3) +
      bot('Năm bước, có vòng quay lại', 'Five steps, one loop back'), CH),
    pic(pot(110, 112, true, true, true) + pot(285, 112, false, true, true) +
      '<rect x="238" y="12" width="94" height="88" rx="12" fill="none" stroke="' + NO + '" stroke-width="3" stroke-dasharray="9 6"/>' +
      bot('Một ô đỏ, còn lại giống nhau', 'One row red, the rest equal'), CH),
    /* average 5,00 of 4,80 / 5,00 / 5,20: bar heights are v / 5,2 × 80, so the line sits at 112 − 77 = 35 */
    pic(bars(46, 112, [4.8, 5, 5.2], 44, 80, BLUE) + ln(32, 112 - Math.round(5 / 5.2 * 80), 246, 112 - Math.round(5 / 5.2 * 80), OK, 3, '9 6') + L(320, 52, 'TB', 'avg', 26, OK) +
      bot('Trung bình là kết quả', 'The average is the result'), CH),
    pic(r(30, 44, 150, 70, '#ffffff', '#94a3b8', 10) + L(105, 78, 'ước 12 s', 'guess 12 s', 24, INK) +
      ar(186, 78, 224, 78, BLUE, 5) + r(232, 44, 140, 70, '#0f172a', '#33455f', 10) + L(302, 78, '99,99 s', '99.99 s', 26, '#fbbf24') +
      bot('Chọn thang đo vừa đủ lớn', 'Pick a range big enough'), CH),
    pic(sheet(36, 5, 5) + ar(196, 62, 236, 62, OK, 5) + r(246, 24, 136, 76, '#f0fdf4', OK, 10, 3) +
      L(314, 56, 'bốn ý', 'four points', 24, OK) +
      bot('Báo cáo rồi mới trình bày', 'Report first, then present'), CH)
  ];

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 8.1 "Contact Forces", CC BY-NC 4.0; words and pictures our own) */
  /* The hook's block 12 × 6 × 3 cm at 12 px per cm: lying flat it shows 12 × 3 from the side, on its side 12 × 6. The second block also carries a weight.
     No red rings or "two changes" label: spotting the second change is the question. */
  var MTH_PX_CM = 12;
  function weightAt(cx, base) {
    return '<path d="M' + (cx - 20) + ',' + base + ' L' + (cx - 14) + ',' + (base - 26) + ' L' + (cx + 14) + ',' + (base - 26) + ' L' + (cx + 20) + ',' + base + ' Z" fill="#475569" stroke="#1e293b" stroke-width="2.5"/>' +
      '<path d="M' + (cx - 7) + ',' + (base - 26) + ' q7,-14 14,0" fill="none" stroke="#1e293b" stroke-width="3"/>';
  }
  var picTwoFactors = pic(ln(14, 160, 386, 160, '#94a3b8', 4) +
    '<g class="mth-flat">' + woodBlock(24, 160 - 3 * MTH_PX_CM, 12 * MTH_PX_CM, 3 * MTH_PX_CM) + '</g>' + ar(168, 142, 200, 142, BLUE, 4) +
    '<g class="mth-side">' + woodBlock(206, 160 - 6 * MTH_PX_CM, 12 * MTH_PX_CM, 6 * MTH_PX_CM) + '</g>' + weightAt(278, 160 - 6 * MTH_PX_CM) + ar(350, 124, 380, 124, BLUE, 4) +
    L(140, 52, 'Quả cân', 'Weight', 20, INK) + ar(186, 46, 252, 64, MUTED, 3) +
    L(96, 188, 'khối 1: 12 × 6', 'block 1: 12 × 6', 20, INK) + L(286, 188, 'khối 2: 12 × 3', 'block 2: 12 × 3', 20, INK), 226);
  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, CC BY-NC 4.0, observation – prediction – evidence questions; words and pictures our own) */
  function cloth(x, wet) {
    var s = r(x, 34, 50, 50, wet ? '#60a5fa' : '#dbeafe', '#1d4ed8', 4, 2.5);
    if (wet) s += [x + 12, x + 26, x + 40].map(function (dx) { return '<path d="M' + dx + ',90 q-4,7 0,10 q4,-3 0,-10 Z" fill="#60a5fa"/>'; }).join('');
    return s;
  }
  var picObsLog = pic(ln(20, 34, 380, 34, '#94a3b8', 3) +
    '<circle cx="54" cy="58" r="22" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
    [0, 120, 240].map(function (a) { return '<ellipse cx="54" cy="47" rx="5" ry="11" fill="#94a3b8" transform="rotate(' + a + ' 54 58)"/>'; }).join('') +
    ln(54, 80, 54, 100, INK, 3) + ln(84, 50, 104, 50, MUTED, 2.5, '4 4') + ln(84, 64, 104, 64, MUTED, 2.5, '4 4') +
    cloth(112, false) + cloth(272, true) +
    r(16, 106, 368, 152, '#ffffff', '#94a3b8', 8) + ln(16, 206, 384, 206, '#cbd5e1', 2, '5 5') +
    L(28, 128, 'Quan sát:', 'Observation:', 20, BLUE, 'start') + L(188, 130, '?', '?', 26, NO) +
    L(200, 174, 'Gió làm khăn khô nhanh hơn.', 'Wind makes cloths dry faster.', 18, INK) + ln(56, 180, 344, 180, NO, 2.5) +
    L(28, 228, 'Kết luận: …', 'Conclusion: …', 18, MUTED, 'start'), 268);
  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.2 "Thermal Energy", CC BY-NC 4.0; words and pictures our own) */
  function cup(x, lid) {
    return '<path d="M' + x + ',112 L' + (x + 80) + ',112 L' + (x + 72) + ',182 L' + (x + 8) + ',182 Z" fill="#e0f2fe" stroke="#475569" stroke-width="3"/>' +
      r(x + 6, 124, 68, 6, '#7dd3fc', null, 2) + (lid ? r(x - 6, 102, 92, 10, '#64748b', '#334155', 4, 2) : '') +
      ln(x + 52, 74, x + 52, 168, '#b91c1c', 3) + '<circle cx="' + (x + 52) + '" cy="170" r="6" fill="#b91c1c"/>';
  }
  var picCupsLid = pic(ln(14, 184, 386, 184, '#94a3b8', 4) +
    '<circle cx="176" cy="40" r="18" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ln(176, 40, 176, 28, INK, 3) + ln(176, 40, 186, 44, INK, 3) +
    L(204, 42, '10 phút', '10 min', 20, INK, 'start') +
    cup(70, true) + L(38, 150, '52 °C', '52 °C', 20, NO) + L(110, 208, 'Cốc A', 'Cup A', 20, INK) +
    cup(250, false) + L(364, 150, '45 °C', '45 °C', 20, BLUE) + L(290, 208, 'Cốc B', 'Cup B', 20, INK), 246);
  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.2 "Thermal Energy", CC BY-NC 4.0; words and pictures our own) */
  /* Only the materials and a "?": drawing the fair set-up would give the answer away. */
  var picIceFoil = pic(ln(14, 160, 386, 160, '#94a3b8', 4) +
    r(70, 104, 56, 56, '#bfdbfe', '#3b82f6', 6, 3) + ln(80, 116, 96, 116, '#fff', 3) +
    '<path d="M236,150 L268,118 L344,126 L322,158 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>' + ln(262, 134, 312, 140, '#94a3b8', 2) + ln(256, 146, 300, 150, '#94a3b8', 2) +
    L(98, 192, 'Đá lạnh', 'Ice cube', 20, INK) + L(290, 192, 'Giấy bạc', 'Foil', 20, INK) +
    '<circle cx="190" cy="118" r="24" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>' + L(190, 128, '?', '?', 28, '#ea580c') +
    L(200, 34, 'Tan chậm hơn?', 'Melts slower?', 20, INK), 228);


  KL.registerLesson({
    id: 'p7-methods',
    version: 5,
    owner: 'Qoder-dot9',
    minutes: 35,
    summary: bi('Bé học cách một nhà khoa học tìm hiểu tự nhiên: năm bước, thí nghiệm chỉ đổi một yếu tố, đo nhiều lần rồi lấy trung bình.', 'A child learns how scientists explore nature: five steps, a fair test that changes one thing, and repeated measuring.'),
    terms: [
      { vi: 'phương pháp tìm hiểu tự nhiên', en: 'method of exploring nature', note: bi('Năm bước: đề xuất vấn đề, dự đoán, lập kế hoạch, thực hiện, viết báo cáo.', 'Five steps: problem, prediction, plan, carry out, report.') },
      { vi: 'dự đoán khoa học', en: 'scientific prediction', note: bi('Dự đoán dựa trên tri thức đã có, có thể sai và kiểm tra được.', 'A guess built on what you already know; it can be wrong and can be tested.') },
      { vi: 'thí nghiệm công bằng', en: 'fair test', note: bi('Chỉ yếu tố đang kiểm tra thay đổi, mọi yếu tố khác giữ nguyên.', 'Only the factor under test changes; everything else stays the same.') },
      { vi: 'kĩ năng tiến trình', en: 'process skills', note: bi('Năm kĩ năng theo SGK: quan sát, phân loại, liên kết, đo, dự báo.', 'Five skills in the book: observing, classifying, linking, measuring, forecasting.') },
      { vi: 'quan sát', en: 'observing' },
      { vi: 'phân loại', en: 'classifying' },
      { vi: 'liên kết', en: 'linking' },
      { vi: 'đo', en: 'measuring' },
      { vi: 'dự báo', en: 'forecasting' },
      { vi: 'giới hạn đo (GHĐ) và độ chia nhỏ nhất (ĐCNN)', en: 'measuring range and smallest division' },
      { vi: 'cổng quang điện', en: 'light gate', note: bi('Gồm bộ phận D1 phát và D2 thu tia hồng ngoại; như công tắc mở, đóng đồng hồ đo thời gian hiện số.', 'D1 sends and D2 receives an infra-red beam; it works as the on/off switch of the digital timer.') },
      { vi: 'đồng hồ đo thời gian hiện số', en: 'digital timer', note: bi('Như đồng hồ bấm giây nhưng do cổng quang điều khiển; hai thang 9,999 s – 0,001 s và 99,99 s – 0,01 s.', 'Like a stopwatch but run by light gates; two scales, 9.999 s – 0.001 s and 99.99 s – 0.01 s.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Dùng cổng quang điện, đồng hồ hiện số để đo thời gian', en: 'Using light gates and a digital timer' },
        url: 'https://www.youtube.com/watch?v=ciJJhtjtR34' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Quan sát, phân loại, đo, dự báo: kĩ năng học khoa học', en: 'Observing, sorting, measuring, predicting: science skills' },
        url: 'https://www.youtube.com/watch?v=redCc-Wxwyg' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Năm bước tìm hiểu tự nhiên', en: 'Five steps of scientific enquiry' },
        url: 'https://www.youtube.com/watch?v=kV4flS8LyrU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: bi('Kĩ năng tiến trình: quan sát, phân loại, đo', 'Process skills: observe, classify, measure'),
        url: 'https://www.youtube.com/results?search_query=science+process+skills+observing+classifying+measuring+predicting' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: bi('Cách dùng đồng hồ đo thời gian hiện số', 'Using a digital timing meter'),
        url: 'https://www.youtube.com/results?search_query=digital+timer+light+gate+physics+classroom+how+to+use' }
    ],
    steps: {
      hook: {
        scenario: bi('Hai khối gỗ giống hệt nhau, mỗi khối có cạnh 12 cm, 6 cm và 3 cm (như Hình 1.1 SGK). Khối thứ nhất nằm ngửa, mặt chạm bàn là 12 cm × 6 cm. Khối thứ hai đặt nghiêng cạnh, mặt chạm bàn chỉ 12 cm × 3 cm. Gắn lực kế vào từng khối rồi kéo cho chúng trượt đều trên cùng mặt bàn.',
          'Two identical wooden blocks, edges 12 cm, 6 cm and 3 cm (as in the book, Figure 1.1). One lies flat, touching the table over 12 cm × 6 cm. The other lies on its side, touching only 12 cm × 3 cm. Hook a force meter to each and pull them at a steady speed over the same table.'),
        figure: { svg: hookFig, alt: bi('Hai khối gỗ giống nhau trên mặt bàn: một nằm ngửa, mặt chạm 12 × 6 cm; một đặt nghiêng cạnh, mặt chạm 12 × 3 cm; mỗi khối gắn một lực kế.', 'Two identical blocks on a table: one flat, contact 12 × 6 cm; one on its side, contact 12 × 3 cm; each with a force meter.'),
          caption: bi('Cùng khối gỗ, cùng mặt bàn, chỉ đổi tư thế đặt.', 'Same blocks, same table, only the way they lie changes.') },
        prompt: bi('Con đoán số chỉ của hai lực kế khác nhau thế nào?', 'How do you think the two meter readings compare?'),
        options: [
          { text: bi('Kéo mặt nhỏ thì lực kế chỉ lớn hơn', 'The small face needs a bigger pull') },
          { text: bi('Hai lực kế chỉ gần như bằng nhau', 'The two readings are nearly equal') },
          { text: bi('Kéo mặt to thì lực kế chỉ lớn hơn', 'The big face needs a bigger pull') },
          { text: bi('Cả hai đều không số vì gỗ không trượt', 'Neither shows a number, the wood will not slide') }
        ],
        answer: 1,
        reveal: bi('Làm thật thì hai số chỉ gần như bằng nhau: độ lớn của lực ma sát trượt không phụ thuộc diện tích mặt tiếp xúc. Cảm giác "mặt nhỏ dễ trượt hơn" chỉ là kinh nghiệm hằng ngày, chưa phải kết quả đo. Nhà khoa học thoát khỏi cảm giác đó bằng cách nào? Bằng một kế hoạch kiểm tra.',
          'When it is really done, the two readings are nearly equal: sliding friction does not depend on the size of the contact area. The feeling that a smaller face slides easier is everyday experience, not a measurement. How do scientists escape that feeling? With a plan to test it.')
      },
      explore: {
        widget: 'p7-methods/lab',
        intro: bi('Bàn thử có ba chế độ. "Một yếu tố" cho con đặt hai chậu cây; "Đo nhiều lần" cho con bấm giờ xe chạy ba lần; "Cổng quang" cho con chọn thang đo rồi cho xe đi qua hai cổng. Con làm gì cũng được ghi lại, sai cứ bấm tiếp.',
          'The bench has three modes. One factor lets you set two pots; Measure 3 times lets you time the cart three times; Light gates lets you pick a scale and send the cart through the gates. Everything you try is recorded, so a wrong guess is fine.'),
        tasks: [
          { id: 'one-factor', auto: true, text: bi('Ở chế độ Một yếu tố, bấm "Kiểm tra: Ánh sáng", rồi đổi đúng một ô của nhóm B cho tới khi máy báo thí nghiệm công bằng.', 'In One factor mode pick Test: Light, then change exactly one row of group B until the bench says the test is fair.') },
          { id: 'two-changed', auto: true, text: bi('Vẫn chế độ đó, con đổi hai ô cùng lúc (Ánh sáng và Nước tưới). Đọc xem máy giải thích vì sao mất công bằng.', 'Same mode: change two rows at once (light and water). Read why the bench says the test is no longer fair.') },
          { id: 'three-trials', auto: true, text: bi('Sang chế độ Đo nhiều lần, bấm đủ ba lần đo. Đọc bảng số liệu và số trung bình ở dòng dưới.', 'Go to Measure 3 times and take three readings. Read the data table and the average line below it.') },
          { id: 'pick-range', auto: true, text: bi('Ở chế độ Cổng quang: chọn ước lượng 12 giây, bấm cho xe qua hai cổng với thang đang mở, rồi đổi sang thang 99,99 s và bấm lại.', 'In Light gates: pick the 12 second estimate, send the cart on the open scale, then switch to the 99.99 s scale and send it again.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: bi('Năm bước của một tìm hiểu', 'The five steps of an investigation'), items: [
            { svg: stepPic(0), alt: bi('Con mắt nhìn khối gỗ đặt trên mặt bàn, bên cạnh có dấu hỏi.', 'An eye looks at a wooden block on a table, with a question mark.'),
              text: bi('Con **quan sát** thấy điều lạ, rồi đề xuất vấn đề: "Ma sát có phụ thuộc diện tích chạm không?"', 'You **observe** something odd and propose the problem: "Does friction depend on contact area?"') },
            { svg: stepPic(1), alt: bi('Bóng đèn cạnh hai ô chữ: một ô hỏi mặt nhỏ ma sát lớn hơn, một ô hỏi bằng nhau.', 'A bulb beside two boxes: does a small face grip more, or are they equal?'),
              text: bi('Con **dự đoán** dựa trên điều đã biết. Dự đoán có thể sai, và đó là chuyện bình thường.', 'You **predict** from what you already know. The prediction may be wrong; that is normal.') },
            { svg: stepPic(2), alt: bi('Hai chậu cây đậu cạnh nhau, chậu gần cửa sổ có mặt trời, chậu kia bị khoanh đỏ.', 'Two bean pots side by side; the one by the window has a sun, the other is ringed in red.'),
              text: bi('Con **lập kế hoạch**: chọn một yếu tố thay đổi, mọi yếu tố khác giữ nguyên cho hai nhóm.', 'You **plan**: change one factor and keep every other factor the same for both groups.') },
            { svg: stepPic(3), alt: bi('Đồng hồ bấm chỉ 5,00 giây cạnh ba cột số liệu cao gần bằng nhau.', 'A stopwatch reads 5.00 s next to three bars of nearly equal height.'),
              text: bi('Con **thực hiện** kế hoạch và ghi kết quả. Nếu kết quả không phù hợp thì quay lại từ bước 2.', 'You **carry out** the plan and record results. If they do not fit, go back to step 2.') },
            { svg: stepPic(4), alt: bi('Tờ giấy báo cáo có năm dòng đánh số, mũi tên dẫn tới một hình người nói trước lớp.', 'A report sheet with five numbered lines; an arrow leads to someone talking to the class.'),
              text: bi('Con **viết báo cáo**, thảo luận về số liệu và trình bày khi thầy cô yêu cầu.', 'You **write the report**, discuss the data and present it when your teacher asks.') }
          ] },
          { type: 'figure', svg: loopFig(3), alt: bi('Dãy năm ô đánh số 1 đến 5 nối bằng mũi tên; mũi tên đứt đỏ từ ô 4 quay lại ô 2.', 'Five numbered boxes joined by arrows; a red dashed arrow returns from box 4 to box 2.'),
            caption: bi('Mũi tên đỏ là điểm quan trọng nhất: thí nghiệm không "hỏng" khi kết quả trái dự đoán.', 'The red arrow is the key point: a test is not "broken" when the result contradicts the prediction.') },
          { type: 'check', question: q('c-back', 'what-if', 'Hà đoán đất cát giữ nước nhiều hơn đất thịt. Đo ba lần, đất cát đều giữ ít hơn (giả sử). Dự đoán mới nào khớp số liệu và kiểm tra được?', 'Ha guessed sandy soil holds more water than loam. In three trials the sandy soil always held less (example). Which new prediction fits the data and can be tested?', [
            option('Đất thịt giữ nước nhiều hơn vì hạt nhỏ và sít nhau hơn', 'Loam holds more because its grains are smaller and closer', 'Khớp số liệu, lại kiểm tra được bằng cách so các loại đất có cỡ hạt khác nhau.', 'It fits the data and can be tested by comparing soils with different grain sizes.', true),
            option('Đất cát vẫn giữ nước nhiều hơn, chỉ là do cốc đo bị sai', 'Sandy soil still holds more; the measuring cup was wrong', 'Ba lần đo đều cho cùng một kết quả. Muốn nghi cốc đo thì phải kiểm tra cốc, không thể bỏ qua số liệu.', 'All three trials agree. To doubt the cup you must check it, not ignore the data.'),
            option('Đất nào giữ nước nhiều hơn là do may rủi mỗi hôm', 'Which soil holds more is down to luck on the day', 'Ba lần đo giống nhau cho thấy đây không phải may rủi. Câu này cũng không nói sẽ kiểm tra điều gì.', 'Three matching trials are not luck, and this gives nothing to test.')
          ], 'Khi số liệu trái dự đoán, con đưa ra dự đoán mới khớp số liệu rồi lập kế hoạch kiểm tra tiếp.', 'When data contradicts a prediction, make a new one that fits the data and plan another test.') },
          { type: 'callout', kind: 'myth', text: bi('**"Dự đoán sai nghĩa là thí nghiệm hỏng."** Ngược lại: thí nghiệm chỉ hỏng khi kế hoạch không kiểm tra được dự đoán. Kết quả trái dự đoán vẫn là thông tin thật.', '**"A wrong prediction means a failed experiment."** The opposite: an experiment fails only when the plan cannot test the prediction. A surprising result is still real information.') },
          { type: 'figure', svg: skillsFig, alt: bi('Năm ô đánh số 1 đến 5: quan sát (con mắt), phân loại (hai hộp), liên kết (hai vòng nối nhau), đo (thước), dự báo (mũi tên và dấu hỏi).', 'Five numbered boxes: observing (an eye), classifying (two bins), linking (two joined rings), measuring (a ruler), forecasting (an arrow and a question mark).'),
            caption: bi('Năm kĩ năng tiến trình theo SGK. Quan sát được chọn ở bước 2, dùng ở bước 4; dự báo giúp đưa ra dự đoán ở bước 2.', 'The five process skills in the book. Observing is chosen in step 2 and used in step 4; forecasting helps make the prediction in step 2.') },
          { type: 'figure', svg: LAB.planSvg({ light: 0, water: 0, soil: 0, plant: 0 }, { light: 1, water: 0, soil: 0, plant: 0 }),
            alt: bi('Bảng hai cột Nhóm A và Nhóm B với bốn hàng: ánh sáng, nước tưới, loại đất, cây giống. Chỉ hàng ánh sáng bị khoanh đỏ.', 'A two-column board, Group A and Group B, with four rows: light, water, soil, plant. Only the light row is ringed in red.'),
            caption: bi('Hai chậu chỉ khác nhau một ô: đó là thí nghiệm công bằng.', 'The pots differ in one row only: that is a fair test.') },
          { type: 'chain', title: bi('Bốn bước của việc đo', 'The four steps of measuring'), items: [
            { svg: measurePic(0), alt: bi('Ô chữ "ước 12 giây" nối mũi tên tới một đồng hồ ghi giới hạn 99,99 giây.', 'A box reading "guess 12 s" points to a meter marked with a 99.99 s range.'),
              text: bi('Bước 1: **ước lượng** độ lớn trước, nhờ đó chọn dụng cụ có giới hạn đo vừa đủ.', 'Step 1: **estimate** the size first, so you pick a tool whose range fits.') },
            { svg: measurePic(1), alt: bi('Ba cột số liệu 4,80; 5,00; 5,20 giây cạnh ô chữ "một bảng".', 'Three bars 4.80, 5.00, 5.20 s beside a box labelled "one table".'),
              text: bi('Bước 2: tiến hành phép đo, **ghi và xử lí số liệu** ngay khi làm.', 'Step 2: take the measurement and **record and process the data** as you go.') },
            { svg: measurePic(2), alt: bi('Hai ô dụng cụ: một ghi độ chia nhỏ nhất 0,01 giây, một ghi 0,001 giây tinh hơn.', 'Two tool boxes: one marked smallest division 0.01 s, the other a finer 0.001 s.'),
              text: bi('Bước 3: nhận xét **độ chính xác** phụ thuộc loại dụng cụ và cách con đo.', 'Step 3: judge how **exact** the value is, from the tool and the way you measured.') },
            { svg: measurePic(3), alt: bi('Ba cột đo cao khác nhau được khoanh đỏ, bên cạnh là ô chữ "vì sao?".', 'Three bars of different heights ringed in red, beside a box asking "why?".'),
              text: bi('Bước 4: **phân tích và thảo luận** vì sao các lần đo lệch nhau.', 'Step 4: **analyse and discuss** why the readings differ.') }
          ] },
          { type: 'figure', svg: LAB.watchSvg([4.80, 5.00, 5.20]),
            alt: bi('Đồng hồ bấm chỉ 5,20 giây và ba cột 4,80; 5,00; 5,20 giây với đường ngang xanh ghi trung bình 5,00 giây.', 'A stopwatch showing 5.20 s and three bars 4.80, 5.00, 5.20 s with a green average line at 5.00 s.'),
            caption: bi('Bấm giờ ba lần rồi lấy trung bình. Bảng 1.1 SGK làm y như vậy khi cân quyển sách ba lần.', 'Time it three times and average. Table 1.1 in the book does the same, weighing the book three times.') },
          { type: 'check', question: q('c-avg', 'explain', 'Bảng 1.1 cân quyển sách ba lần rồi tính trung bình. Việc đó giúp gì?', 'Table 1.1 weighs the book three times and takes the average. What does that achieve?', [
            option('Bớt ảnh hưởng của sai lệch ở từng lần đo', 'It reduces the effect of the error in each trial', 'Mỗi lần đo lệch một chút; trung bình cộng nằm giữa ba lần nên thường gần giá trị thật hơn.', 'Each trial is a little off; the mean sits between them, usually closer to the true value.', true),
            option('Làm cho ba lần đo ra đúng một số như nhau', 'It makes all three trials give the same number', 'Ba số đo vẫn lệch nhau như cũ. Trung bình chỉ gộp chúng lại thành một kết quả.', 'The three readings still differ. The average only combines them into one result.'),
            option('Chọn ra lần đo đúng nhất trong cả ba lần', 'It picks out the most correct of the three trials', 'Trung bình không chọn lần nào cả, nó dùng cả ba lần đo.', 'An average does not pick one trial; it uses all three.')
          ], 'Ba lần đo cho một dải hẹp; số trung bình là kết quả con ghi vào báo cáo.', 'Three trials give a narrow band; the average is the number you write in the report.') },
          { type: 'callout', kind: 'model', text: bi('Bàn thử **rút gọn**: câu hỏi chậu cây và các số đo là ví dụ ta đặt ra, không phải số liệu thật. Đồng hồ thật còn có MODE A, MODE B và cổng C cho nam châm điện.', 'This bench is **simplified**: the plant question and the numbers are our own example, not real data. A real meter also has MODE A, MODE B and socket C for an electromagnet.') },
          { type: 'figure', svg: LAB.gateSvg({ phase: 'end', shown: '2.840', over: false }),
            alt: bi('Đường ray có hai cổng quang A và B, xe đồ chơi đã qua cổng B, màn hình đồng hồ đã hiện thời gian đo được.', 'A track with light gates A and B, the toy cart past gate B, the meter screen now showing the measured time.'),
            caption: bi('Cổng D1 phát, D2 thu tia hồng ngoại; dây vừa cấp điện vừa gửi tín hiệu.', 'D1 sends and D2 receives the infra-red beam; one cable carries power and signal.') },
          { type: 'check', question: q('c-range', 'compute', 'Con ước lượng khối lượng một túi đường khoảng 450 g. Chọn chiếc cân điện tử nào để đo?', 'You estimate a bag of sugar has a mass of about 450 g. Which electronic balance should you choose?', [
            option('Cân có GHĐ 500 g và ĐCNN 1 g', 'Balance with 500 g range and 1 g division', 'Giới hạn đo 500 g lớn hơn 450 g nên cân đo gọn trong một lần, độ chia 1 g đủ chính xác.', 'Its 500 g limit is above 450 g so it measures in one go, and 1 g divisions are fine enough.', true),
            option('Cân có GHĐ 200 g và ĐCNN 0,1 g', 'Balance with 200 g range and 0.1 g division', 'Dù độ chia 0,1 g rất tinh nhưng 450 g vượt quá giới hạn đo 200 g nên cân báo quá tải.', 'Although 0.1 g is finer, 450 g exceeds the 200 g range so the balance overloads.'),
            option('Cân có GHĐ 100 kg và ĐCNN 100 g', 'Balance with 100 kg range and 100 g division', 'Cân này có ĐCNN tới 100 g nên đọc 450 g bị lệch lớn, không đủ chính xác.', 'A 100 g division is far too coarse for 450 g and gives a rough reading.')
          ], 'Chọn dụng cụ có giới hạn đo lớn hơn giá trị ước lượng một chút và có độ chia nhỏ nhất đủ tinh.', 'Choose a tool with a range slightly above the estimate and a suitably fine smallest division.') },
          { type: 'figure', svg: reportFig, alt: bi('Bảng mẫu báo cáo năm mục đánh số 1 đến 5, phía dưới là bốn ô nội dung phải nói khi trình bày.', 'A report form of five numbered parts, and below it four boxes for what a talk must cover.'),
            caption: bi('Viết đủ năm mục; khi trình bày cần tối thiểu bốn nội dung, ưu tiên bảng, tranh ảnh, video.', 'Five parts on paper; at least four contents when you speak, with tables, pictures or video.') },
          { type: 'callout', kind: 'warning', text: bi('Thí nghiệm thật (kéo khối gỗ, hoà tan chất trong ống nghiệm, nhảy dây đo nhịp tim) thì làm cùng bố mẹ hoặc thầy cô. Không nếm hoá chất, không dùng lửa ở nhà.', 'Real experiments (pulling the block, dissolving things in test tubes, skipping to time your pulse) are done with a parent or teacher. Never taste chemicals, never use flames at home.') }
        ]
      },
      summary: {
        figure: { svg: mapFig, alt: bi('Sơ đồ cả bài: trên cùng là Tìm hiểu tự nhiên với bốn nhánh năm bước, một yếu tố, đo nhiều lần, báo cáo; bên dưới là dãy năm ô có mũi tên quay lại bước 2, hai chậu cây chỉ khác ánh sáng, ba cột đo với trung bình và đồng hồ thang 99,99 giây.', 'Lesson map: Exploring nature with four branches; below it five boxes with a return arrow to step 2, two pots differing only in light, three bars with an average, and a meter on the 99.99 s scale.') },
        keyPoints: [
          { svg: keyPics[0], alt: bi('Năm ô đánh số nối nhau; mũi tên đỏ từ ô 4 quay lại ô 2.', 'Five numbered boxes in a row; a red arrow returns from box 4 to box 2.'),
            text: bi('Năm bước thành một vòng, sai thì quay lại bước 2.', 'Five steps form a loop; go back to step 2.') },
          { svg: keyPics[1], alt: bi('Hai chậu cây, hàng ánh sáng bị khoanh đỏ, các hàng khác giống nhau.', 'Two pots; the light row is ringed red, the rest match.'),
            text: bi('Thí nghiệm công bằng: chỉ một yếu tố thay đổi.', 'A fair test changes one factor only.') },
          { svg: keyPics[2], alt: bi('Ba cột số liệu gần bằng nhau với đường trung bình nằm giữa.', 'Three close bars with the average line between them.'),
            text: bi('Đo nhiều lần rồi lấy trung bình.', 'Measure several times, then average.') },
          { svg: keyPics[3], alt: bi('Đồng hồ ước lượng cạnh màn hình ghi thang 99,99 giây.', 'An estimate box beside a screen set to the 99.99 s scale.'),
            text: bi('Ước lượng trước khi chọn thang đo.', 'Estimate before choosing the scale.') },
          { svg: keyPics[4], alt: bi('Tờ báo cáo năm dòng đánh số, mũi tên dẫn tới ô chữ "bốn ý".', 'A report sheet with five numbered lines and an arrow to a box reading "four points".'),
            text: bi('Báo cáo năm mục, trình bày bốn ý.', 'Five report parts, four talking points.') }
        ],
        links: [
          { lesson: 'p7-friction', note: bi('Bài ma sát dùng đúng kế hoạch này: cùng khối gỗ, cùng mặt bàn, chỉ đổi mặt tiếp xúc, rồi đọc lực kế.', 'The friction lesson uses exactly this plan: same block, same table, only the contact face changes, then read the meter.') },
          { lesson: 'p7-speed', note: bi('Bài tốc độ đo thời gian bằng cổng quang rồi lấy quãng đường chia thời gian.', 'The speed lesson times the cart with light gates, then divides distance by time.') }
        ]
      },
      practice: {
        questions: [
          q('p-error', 'find-error', 'Hưng để một cây bên cửa sổ, một cây trong góc tối, tưới như nhau. Cây trong góc chết, Hưng kết luận ngay là do thiếu sáng. Kế hoạch chưa ổn ở đâu?',
            'Hung puts one plant by the window and one in a dark corner, watered equally. The corner plant dies, and Hung at once blames the lack of light. What is the flaw in the plan?', [
            option('Mỗi nhóm chỉ có một cây, có thể cây đó vốn đã bệnh', 'Only one plant per group; that plant may have been sick', 'Một cây có thể chết vì lí do riêng. Dùng nhiều cây mỗi nhóm thì kết luận chắc hơn.', 'One plant may die for its own reasons. Several plants per group make the conclusion safer.', true),
            option('Hai chậu phải đặt cạnh nhau thì mới được so sánh', 'The two pots must stand side by side to be compared', 'Đặt cạnh nhau thì hai chậu nhận ánh sáng như nhau, không còn gì để kiểm tra.', 'Side by side they would get the same light, leaving nothing to test.'),
            option('Chậu trong góc tối cần được tưới nước nhiều hơn để bù', 'The pot in the dark corner needs extra water to make up', 'Tưới khác nhau là đổi thêm yếu tố thứ hai, thí nghiệm sẽ mất công bằng.', 'Different watering changes a second factor, and the test stops being fair.')
          ], 'Chỉ đổi một yếu tố là chưa đủ. Cần lặp lại hoặc dùng nhiều cây để kết quả không phụ thuộc vào một cây.', 'Changing one factor is not enough. Repeat the test or use several plants so the result does not hang on one plant.'),
          Object.assign(q('p7-mth-whatif-two-factors', 'what-if', 'Hai khối gỗ giống nhau chỉ đổi mặt chạm bàn (12×6 cm và 12×3 cm). Nếu đặt thêm quả cân lên khối hai đồng thời xoay mặt, thí nghiệm còn công bằng không?',
            'In the opening test, two identical blocks differed only in contact face (12×6 cm vs 12×3 cm). If you also put a weight on block two while turning it, is the test still fair?', [
            option('Không công bằng: hai yếu tố cùng đổi nên không rõ do đâu', 'Not fair, because two factors change at once so the cause is unclear', 'Đúng. Vừa đổi diện tích mặt chạm vừa đổi độ nặng (thêm quả cân) thì nếu lực kế chỉ khác nhau, ta không biết là do yếu tố nào.', 'Right. Changing both contact area and weight at once makes it impossible to tell which factor caused any difference in the meter reading.', true),
            option('Vẫn công bằng, vì cả hai khối đều kéo trên cùng một mặt bàn', 'Still fair, because both blocks are pulled on the same table', 'Giữ nguyên mặt bàn là chưa đủ. Muốn kiểm tra riêng diện tích mặt chạm, mọi yếu tố khác kể cả khối lượng phải giữ y hệt nhau.', 'Keeping the same table is not enough. To test contact area alone, every other factor including mass must stay identical.'),
            option('Công bằng hơn, vì thêm quả cân giúp lực kế kéo rõ số hơn', 'Fairer, because adding a weight makes the force meter easier to read', 'Nếu muốn tăng độ nặng cho dễ đọc thì phải đặt quả cân giống hệt nhau lên cả hai khối, không được chỉ đặt lên một khối.', 'To make readings easier, you would have to place identical weights on both blocks, never on just one block.')
          ], 'Khi hai yếu tố (diện tích chạm và độ nặng) cùng thay đổi, thí nghiệm mất công bằng vì không tách riêng được ảnh hưởng của từng yếu tố.', 'When two factors (contact area and weight) change together, the test is unfair because their effects cannot be separated.'),
            { figure: { svg: picTwoFactors, alt: bi('Hai khối gỗ trên mặt bàn: khối trái nằm ngửa 12 nhân 6 cm, khối phải dựng nghiêng 12 nhân 3 cm và có đặt thêm quả cân trên lưng.', 'Two wooden blocks on a table: the left lies flat (12 by 6 cm), while the right sits on its side (12 by 3 cm) with an extra weight on top.') } }),
          q('p-whatif', 'what-if', 'Con muốn biết hai chiếc đũa dài khoảng 24 cm lệch nhau mấy milimét. Kế hoạch là đo bằng thước 30 cm có ĐCNN 1 cm. Làm đúng kế hoạch ấy thì sao?',
            'You want to know by how many millimetres two chopsticks, each about 24 cm long, differ. Your plan uses a 30 cm ruler marked every 1 cm. What happens if you follow it?', [
            option('Hai đũa có thể cùng ghi 24 cm, không biết lệch bao nhiêu', 'Both may be read as 24 cm, so the difference stays unknown', 'Thước chỉ có vạch từng xentimét nên không đọc được vài milimét. Kế hoạch cần đổi sang thước có ĐCNN 1 mm.', 'The ruler only has centimetre marks, so a few millimetres cannot be read. The plan needs a ruler marked every 1 mm.', true),
            option('Vẫn tìm ra độ lệch, vì thước dài 30 cm là đủ đo cả hai', 'You still find it, as a 30 cm ruler is long enough for both', 'GHĐ 30 cm chỉ cho biết thước đo được tới đâu. Muốn thấy vài milimét thì phải xem ĐCNN.', 'The 30 cm range only says how far the ruler reaches. To see a few millimetres, check the smallest division.'),
            option('Không đo được chiếc đũa nào, vì các vạch cách nhau 1 cm', 'Neither chopstick can be measured, as marks are 1 cm apart', 'Vẫn đo được, chỉ là số đo lấy tròn tới từng xentimét.', 'They can be measured, only to the nearest centimetre.')
          ], 'GHĐ cho biết đo được tới đâu, ĐCNN cho biết đọc tinh tới đâu. Khi lập kế hoạch phải xem cả hai.', 'The range says how far a tool can measure; the smallest division says how finely it reads. A plan must check both.'),
          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: bi('Xếp năm việc của thí nghiệm tìm hiểu "Nước nóng có làm viên sủi tan nhanh hơn nước nguội không?" theo đúng trình tự.', 'Put the five actions for testing "Does a fizzy tablet dissolve faster in hot water than cool water?" in order.'),
            items: [
              { text: bi('Thấy viên sủi tan nhanh trong nước ấm, đặt câu hỏi về ảnh hưởng của nhiệt độ', 'Notice tablets fizz faster in warm water and ask how temperature affects it') },
              { text: bi('Dự đoán rằng viên sủi sẽ tan hết nhanh hơn trong cốc nước nóng', 'Predict that the tablet will dissolve completely faster in hot water') },
              { text: bi('Lập kế hoạch dùng hai cốc nước bằng nhau, chỉ đổi nhiệt độ rồi bấm giờ', 'Plan two equal cups of water, changing only temperature, and time each') },
              { text: bi('Thả viên sủi giống nhau vào hai cốc, bấm giờ 3 lần và ghi bảng số liệu', 'Drop matching tablets in both cups, time 3 trials, and record the data') },
              { text: bi('Tính trung bình, viết báo cáo và thảo luận kết quả trước lớp', 'Average the times, write the report, and discuss results with the class') }
            ],
            wrongFeedback: bi('Phải đặt câu hỏi trước khi dự đoán, lập kế hoạch trước khi thả viên sủi, và viết báo cáo ở bước cuối.', 'Ask the question before predicting, plan before dropping tablets, and write the report last.'),
            explain: bi('Mọi thí nghiệm đi theo 5 bước: vấn đề → dự đoán → lập kế hoạch → thực hiện & ghi số liệu → báo cáo và thảo luận.', 'Every investigation follows five steps: problem, prediction, plan, carry out & record, then report and discuss.') },
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: bi('Mỗi việc sau là quan sát, đo, hay dự báo?', 'Is each action observing, measuring, or forecasting?'),
            buckets: [
              { id: 'observe', label: bi('Quan sát', 'Observing') },
              { id: 'measure', label: bi('Đo', 'Measuring') },
              { id: 'forecast', label: bi('Dự báo', 'Forecasting') }
            ],
            items: [
              { text: bi('Nhìn lá cây có đốm vàng bằng mắt thường', 'Noticing yellow spots on a leaf with your eyes'), bucket: 'observe',
                feedback: bi('Dùng giác quan để thu thông tin, không có số: đó là quan sát.', 'A sense gathers the information and no number appears: observing.') },
              { text: bi('Cân quyển sách trên cân điện tử được 312 g', 'Weighing the book on an electronic balance: 312 g'), bucket: 'measure',
                feedback: bi('Có dụng cụ và số liệu kèm đơn vị: đó là phép đo.', 'A tool and a number with a unit: that is measuring.') },
              { text: bi('Nói rằng cây trong xó tối sẽ vàng lá sau một tuần', 'Saying the dark-corner plant will yellow within a week'), bucket: 'forecast',
                feedback: bi('Đề xuất điều sẽ xảy ra dựa trên suy luận: đó là dự báo, và nó kiểm tra được.', 'Proposing what will happen from reasoning: predicting, and it can be tested.') },
              { text: bi('Sờ mặt khối gỗ thấy nhám', 'Feeling that the wooden block is rough'), bucket: 'observe',
                feedback: bi('Xúc giác thu thông tin về kết cấu bề mặt, không có số: đó là quan sát.', 'Touch gathers information about the surface, with no number: observing.') },
              { text: bi('Dùng kính hiển vi để xem tế bào biểu bì', 'Using a microscope to look at epidermis cells'), bucket: 'observe',
                feedback: bi('Kính hiển vi là công cụ mở rộng quan sát, vẫn là quan sát.', 'A microscope extends observation; it is still observing.') },
              { text: bi('Ước lượng bàn dài khoảng 1 m rồi chọn thước 1,5 m', 'Estimating the table is about 1 m long, then choosing a 1.5 m tape'), bucket: 'measure',
                feedback: bi('Ước lượng để chọn dụng cụ là bước 1 của việc đo.', 'Estimating in order to choose a tool is step 1 of measuring.') }
            ],
            explain: bi('Quan sát dùng giác quan, đo cho số liệu có đơn vị, dự báo nói điều sẽ xảy ra; SGK xếp việc ước lượng để chọn dụng cụ vào kĩ năng đo.', 'Observing uses the senses, measuring gives numbers with units, forecasting says what will happen; estimating to pick a tool belongs to measuring.') },
          Object.assign(q('p7-mth-err-obs-vs-concl', 'find-error', 'Phơi hai khăn ướt giống nhau (một trước quạt, một chỗ lặng gió). Sau 30 phút, Nhi ghi vào cột Quan sát: "Gió làm khăn khô nhanh hơn." Nhi sai ở đâu?',
            'Two identical wet cloths dry indoors (one by a fan, one in still air). After 30 minutes, Nhi writes in the Observation column: "Wind makes cloths dry faster." What is Nhi\'s mistake?', [
            option('Đó là kết luận; quan sát là khăn trước quạt ráo, khăn kia còn ẩm', 'That is a conclusion; the observation is the fan cloth dry, the other damp', 'Đúng. Quan sát chỉ ghi điều sờ, nhìn thấy trực tiếp ("khăn trước quạt sờ thấy ráo, khăn kia còn ẩm"); câu Nhi viết là kết luận rút ra từ đó.', 'Right. An observation records only what you directly feel or see ("the fan cloth feels dry, the other damp"); Nhi wrote a conclusion drawn from it.', true),
            option('Đó là dự đoán, nên phải ghi vào cột Dự đoán trước khi làm thí nghiệm', 'That is a prediction, so it belongs in the Prediction column before testing', 'Dự đoán nêu điều đoán sẽ xảy ra trước khi làm thí nghiệm. Ở đây Nhi viết sau 30 phút để tổng kết kết quả: đó là kết luận.', 'Predictions state what you expect before testing. Here Nhi wrote a takeaway after 30 minutes: that is a conclusion.'),
            option('Nhi ghi đúng, vì bạn đã nhìn thấy khăn trước quạt khô hơn', 'Nhi is right, because she saw for herself that the fan cloth was drier', 'Nhìn thấy khăn trước quạt ráo hơn là quan sát; còn câu "Gió làm khăn khô nhanh hơn" đã suy ra nguyên nhân nên thuộc cột Kết luận.', 'Seeing the fan cloth is drier is an observation; claiming "wind makes cloths dry faster" states a cause and belongs in the Conclusion column.')
          ], 'Quan sát ghi lại điều giác quan nhận trực tiếp (khăn ráo hay ẩm); kết luận là câu chốt nguyên nhân rút ra sau khi so sánh quan sát.', 'Observations record direct sensory facts (dry or damp); a conclusion states the cause inferred after comparing observations.'),
            { figure: { svg: picObsLog, alt: bi('Bảng ghi chép thí nghiệm phơi hai khăn ướt: cột Quan sát ghi câu "Gió làm khăn khô nhanh hơn" kèm dấu hỏi, cột Kết luận để trống.', 'Experiment log for two drying cloths: the Observation column has "Wind makes cloths dry faster" with a question mark, while Conclusion is blank.') } }),
          { id: 'p-avg', type: 'numeric', kind: 'compute',
            prompt: bi('Đội con chỉ chọn xe chạy hết bàn trung bình không quá 5 giây (giả sử). Xe A đo ba lần: 4,3 s; 5,3 s; 4,5 s. Trung bình là bao nhiêu giây?', 'Your team picks only carts averaging at most 5 s across the table (example). Cart A takes 4.3 s, 5.3 s and 4.5 s. What is its average time in seconds?'),
            answer: 4.7, tolerance: 0.01, unit: bi('s', 's'),
            commonErrors: [
              { value: 4.3, feedback: bi('4,3 s chỉ là lần nhanh nhất. Hãy dùng cả ba lần đo.', '4.3 s is only the fastest trial. Use all three.') },
              { value: 14.1, feedback: bi('Đó là tổng ba lần đo. Con còn phải chia cho 3.', 'That is the sum of the three trials. You still need to divide by 3.') },
              { value: 5.3, feedback: bi('5,3 s chỉ là lần chậm nhất. Lấy số này thì loại oan xe A.', '5.3 s is only the slowest trial. Using it would wrongly reject cart A.') }
            ],
            wrongFeedback: bi('Cộng ba số đo rồi chia cho 3. Đừng lấy một lần đo lẻ để quyết định.', 'Add the three readings and divide by 3. Do not decide from one single trial.'),
            explain: bi('(4,3 + 5,3 + 4,5) : 3 = 14,1 : 3 = 4,7 s, không quá 5 s nên xe A được chọn, dù có một lần chạy quá 5 s.', '(4.3 + 5.3 + 4.5) ÷ 3 = 14.1 ÷ 3 = 4.7 s, within 5 s, so cart A is picked even though one trial was over 5 s.') },
          q('p-myth', 'explain', 'Số liệu cho thấy dự đoán của Dung sai. Bạn định xoá dự đoán ấy khỏi báo cáo. Con khuyên bạn thế nào?', 'The data show Dung\'s prediction was wrong. Dung plans to delete it from the report. What is your advice?', [
            option('Giữ lại, vì người đọc cần biết đã kiểm tra điều gì', 'Keep it: readers need to know what was tested', 'Có dự đoán ban đầu thì người đọc mới hiểu vì sao Dung làm thí nghiệm ấy.', 'The first prediction tells readers why Dung ran that experiment.', true),
            option('Xoá đi, vì báo cáo chỉ nên ghi những điều đúng', 'Delete it: a report should hold only true things', 'Báo cáo kể lại đúng những gì đã làm, kể cả dự đoán sai.', 'A report tells what was really done, wrong predictions included.'),
            option('Sửa lại dự đoán cho khớp số liệu rồi hãy nộp báo cáo', 'Change it to match the data, then hand it in', 'Sửa dự đoán sau khi đo là kể sai việc đã làm. Dự đoán mới phải ghi riêng và kiểm tra tiếp.', 'Changing it afterwards misreports what happened. Write a new prediction separately and test it.')
          ], 'Dự đoán sai vẫn là kết quả thật, vì nó loại bớt một khả năng.', 'A wrong prediction is still a real result: it rules one possibility out.')
        ]
      },
      apply: {
        intro: bi('Bây giờ con dùng năm bước ở nhà. Mỗi việc dưới đây đều có thể làm bằng đồ trong bếp và điện thoại của bố mẹ.', 'Now use the five steps at home. Everything below works with kitchen things and a parent\'s phone.'),
        questions: [
          q('a-plan', 'real-world', 'Khi theo dõi chiều cao chậu rau muống mỗi ngày suốt một tuần, cách ghi số liệu nào giúp kết quả đáng tin nhất?',
            'When tracking the height of potted morning glory daily for a week, which recording method is most reliable?', [
            option('Đo 3 ngọn rau bằng cùng thước mm rồi ghi trung bình', 'Measure 3 stems with the same mm ruler and average', 'Dùng cùng một thước có ĐCNN nhỏ và tính trung bình nhiều ngọn giúp giảm sai lệch từng cây.', 'Using one fine ruler and averaging several stems reduces plant-to-plant scatter.', true),
            option('Đo 3 ngọn rau bằng gang tay rồi ghi trung bình mỗi ngày', 'Measure 3 stems with a hand span and average them daily', 'Gang tay không có vạch milimét, mà rau mỗi ngày chỉ cao thêm chút ít nên khó thấy thay đổi.', 'A hand span has no millimetre marks, and the stems grow only a little each day, so the change is hard to see.'),
            option('Đo ngọn đang cao nhất hôm đó bằng thước mm rồi ghi lại', 'Measure the day\'s tallest stem with the mm ruler and note it', 'Hôm sau ngọn cao nhất có thể là ngọn khác, nên các số không so được với nhau.', 'Tomorrow the tallest may be another stem, so the numbers cannot be compared.')
          ], 'Đo bằng cùng một dụng cụ phù hợp, lặp lại trên nhiều mẫu rồi lấy trung bình cho số liệu đáng tin.', 'Measure with one suitable tool across multiple samples and average for trustworthy data.'),
          Object.assign(q('p7-mth-apply-right-concl', 'real-world', 'Bảo rót nước ấm như nhau vào hai cốc giống nhau (A đậy nắp, B mở). Sau 10 phút: A 52 °C, B 45 °C (minh hoạ). Kết luận nào vừa đúng với số liệu?',
            'Bao pours equal warm water into two identical cups (A covered, B open). After 10 minutes: A is 52 °C, B is 45 °C (illustrative). Which conclusion best fits the data?', [
            option('Với cốc và nước này, đậy nắp giúp giữ nước ấm lâu hơn', 'With these cups and water, using a lid keeps the water warmer longer', 'Đúng. Kết luận này bám sát đúng điều kiện thí nghiệm của Bảo (hai cốc giống nhau, chỉ khác có nắp hay mở nắp) và khớp số liệu 52 °C > 45 °C.', 'Right. This conclusion matches Bao\'s exact test conditions (identical cups, differing only in the lid) and fits 52 °C > 45 °C.', true),
            option('Đậy nắp luôn giữ ấm lâu hơn cho mọi loại cốc và đồ uống', 'Using a lid always keeps heat longer for every kind of cup and drink', 'Kết luận này quá rộng. Bảo mới thử một loại cốc, một loại nắp, với nước ấm nên chưa đủ bằng chứng cho mọi trường hợp.', 'This conclusion is too broad. Bao tested only one cup type, one lid type, and warm water, so there is not enough evidence for every case.'),
            option('Cốc A nóng hơn vì lúc đầu Bảo rót nước nóng hơn vào cốc A', 'Cup A is warmer because Bao poured hotter water into cup A at the start', 'Đề nêu rõ hai cốc được rót nước ấm như nhau ngay từ đầu; yếu tố khác duy nhất là cốc A có nắp còn cốc B mở.', 'The setup states equal warm water was poured into both cups at the start; the only difference was the lid on cup A.')
          ], 'Kết luận khoa học cần bám sát bằng chứng đã đo (52 °C > 45 °C) và không mở rộng quá phạm vi thí nghiệm đã thử.', 'A sound conclusion sticks to the measured evidence (52 °C > 45 °C) without overgeneralizing beyond what was tested.'),
            { figure: { svg: picCupsLid, alt: bi('Hai cốc nước ấm sau 10 phút: cốc A đậy nắp có nhiệt kế chỉ 52 độ C, cốc B mở nắp có nhiệt kế chỉ 45 độ C.', 'Two cups of warm water after 10 minutes: covered cup A reads 52 °C on a thermometer, and open cup B reads 45 °C.') } }),
          Object.assign(q('p7-mth-apply-ice-fair', 'real-world', 'Thảo muốn kiểm tra xem bọc giấy bạc có làm viên đá lạnh tan chậm hơn không. Cách làm nào dưới đây là thí nghiệm công bằng?',
            'Thao wants to test whether wrapping an ice cube in foil makes it melt slower. Which setup below is a fair test?', [
            option('Hai viên đá cùng cỡ đặt cùng mặt bàn, chỉ bọc giấy bạc một viên', 'Two equal ice cubes on the same table, wrapping only one in foil', 'Đúng. Kích thước đá, chỗ đặt và nhiệt độ phòng đều giống nhau; chỉ khác mỗi lớp giấy bạc nên kết quả so sánh được.', 'Right. Cube size, location, and room temperature match; only the foil wrap differs, so the comparison is fair.', true),
            option('Bọc giấy bạc viên đá to trong tủ lạnh, viên đá nhỏ để ngoài bàn', 'A large foil-wrapped cube in the fridge, a small bare cube on the table', 'Đổi tới ba yếu tố (giấy bạc, kích thước đá và nhiệt độ chỗ đặt), nên không biết đá tan chậm là do giấy bạc hay do tủ lạnh.', 'Three factors differ (foil, size, and temperature), so you cannot tell whether foil or the fridge slowed the melting.'),
            option('Bọc giấy bạc một viên đặt ngoài nắng, viên không bọc đặt trong bóng râm', 'Wrap one cube in foil in the sun; put the bare one in the shade', 'Đặt một viên ngoài nắng và một viên trong bóng râm làm nhiệt độ khác hẳn nhau, không kiểm tra riêng được tác dụng của giấy bạc.', 'Putting one in the sun and one in the shade changes the temperature drastically, so foil\'s effect cannot be tested alone.')
          ], 'Muốn kiểm tra tác dụng của giấy bạc, chỉ đổi mỗi việc có bọc giấy bạc hay không; giữ nguyên cỡ viên đá và vị trí đặt.', 'To test the effect of foil, change only whether the cube is wrapped; keep the ice cube size and placement identical.'),
            { figure: { svg: picIceFoil, alt: bi('Một viên đá lạnh và một tờ giấy bạc trên mặt bàn, ở giữa có dấu hỏi: làm sao so sánh cho công bằng?', 'An ice cube and a sheet of foil on a table, with a question mark between them: how to compare fairly?') } }),
          { id: 'a-talk', type: 'order', kind: 'explain',
            prompt: bi('Xếp bốn phần trình bày trước lớp cho thí nghiệm "Đo nhịp tim trước và sau khi chạy tại chỗ 1 phút" theo đúng thứ tự.', 'Put the four class-talk parts for the experiment "Pulse before and after 1 minute of jogging in place" in order.'),
            items: [
              { text: bi('Nêu mục đích: kiểm tra chạy tại chỗ 1 phút có làm tăng nhịp tim không', 'State the aim: check whether 1 minute of jogging raises pulse rate') },
              { text: bi('Kể dụng cụ bấm giờ và các bước đo ba lần trước – sau khi chạy', 'Describe the timer and the steps for three trials before and after') },
              { text: bi('Chiếu bảng nhịp tim trung bình và thảo luận vì sao các lần hơi lệch', 'Show the average pulse table and discuss why trials slightly varied') },
              { text: bi('Kết luận: với nhóm thử nghiệm, chạy tại chỗ 1 phút làm nhịp tim tăng', 'Conclude: in our test group, 1 minute of jogging raised pulse rate') }
            ],
            wrongFeedback: bi('Người nghe cần biết mục đích và cách làm trước, rồi mới xem bảng kết quả và nghe kết luận cuối cùng.', 'Listeners need the aim and steps first, then the results table, and the conclusion last.'),
            explain: bi('Thứ tự trình bày báo cáo luôn là: mục đích → chuẩn bị và các bước → kết quả và thảo luận → kết luận.', 'A presentation always follows: aim → preparation and steps → results and discussion → conclusion.') },
          q('a-gate', 'connect', 'Sang bài Tốc độ, con sẽ lấy quãng đường chia cho thời gian đo bằng cổng quang. Vì sao phải ghi cả ĐCNN của đồng hồ vào báo cáo?',
            'In the Speed lesson you will divide distance by a light-gate time. Why write the meter\'s smallest division in the report?', [
            option('Để bạn đọc biết kết quả chính xác tới đâu', 'So readers know how exact the result is', 'Tốc độ tính từ thời gian; thời gian đọc tới 0,01 s thì tốc độ không thể tin tới 0,001.', 'Speed comes from that time; a time read to 0.01 s cannot make a speed trustworthy to 0.001.', true),
            option('Để bạn đọc biết chiếc xe chạy nhanh hay chậm', 'So readers know if the cart is fast or slow', 'Xe nhanh hay chậm do quãng đường và thời gian cho biết, không phải do ĐCNN.', 'Distance and time tell how fast the cart is; the smallest division does not.'),
            option('Để phép chia ra tốc độ tính được dễ hơn', 'So the division for speed gets easier to do', 'ĐCNN không đổi việc tính toán; nó cho biết kết quả đáng tin tới chữ số nào.', 'The calculation is the same either way; the smallest division tells how far to trust the answer.')
          ], 'ĐCNN cho biết chữ số cuối cùng đáng tin tới mức nào, nên nó đi theo mọi phép tính từ số đo.', 'The smallest division says how far the last digit is trustworthy, so it follows every calculation.')
        ],
        mission: bi('Chọn một câu hỏi ở nhà, ví dụ "Đi bộ hay nhảy dây khiến tim đập nhanh hơn?". Viết kế hoạch: yếu tố nào đổi, yếu tố nào giữ nguyên. Làm cùng bố mẹ, nhảy chậm trên nền phẳng, thấy mệt hay chóng mặt thì dừng. Nhờ người lớn bấm giúp đồng hồ điện thoại ba lần cho mỗi hoạt động, ngồi yên một phút giữa hai lần đo, rồi tính số trung bình. Ghi kết quả vào tờ giấy theo năm mục của báo cáo và trình bày cho cả nhà trong hai phút.',
          'Pick a question at home, for example "Does walking or skipping make the heart beat faster?" Write the plan: which factor changes, which stay fixed. Do it with a parent, skip gently on a flat floor, and stop if you feel tired or dizzy. Ask an adult to time three trials of each activity on a phone, resting one seated minute between trials, then average. Record it on paper in the five report parts and present it to the family in two minutes.')
      },
      review: {
        cards: [
          card('r-steps', 'Năm bước của phương pháp tìm hiểu tự nhiên là gì?', 'What are the five steps of exploring nature?',
            'Đề xuất vấn đề → đưa ra dự đoán → lập kế hoạch kiểm tra → thực hiện kế hoạch → viết báo cáo, thảo luận và trình bày.', 'Propose a problem, predict, plan a test, carry it out, then write the report, discuss and present it.'),
          card('r-loop', 'Nếu kết quả không phù hợp dự đoán thì làm gì?', 'If the result does not fit the prediction, what do you do?',
            'Quay lại từ bước 2: sửa dự đoán rồi lập kế hoạch mới. Thí nghiệm không hỏng.', 'Go back to step 2: revise the prediction and re-plan. The experiment is not a failure.'),
          card('r-fair', 'Thí nghiệm công bằng là gì?', 'What is a fair test?',
            'Chỉ yếu tố đang kiểm tra thay đổi, mọi yếu tố khác giữ nguyên giữa hai nhóm.', 'Only the factor under test changes; everything else stays the same between the two groups.'),
          card('r-observe', 'Quan sát khác nhìn thế nào?', 'How is observing different from just looking?',
            'Quan sát có mục đích, dùng một hay nhiều giác quan và có ghi lại; kính lúp, kính hiển vi mở rộng quan sát.', 'Observing is purposeful, uses one or more senses and is recorded; lenses and microscopes extend it.'),
          card('r-classify', 'Phân loại ở lớp 7 làm gì?', 'What does classifying mean at grade 7?',
            'Nhóm các đối tượng, khái niệm, sự kiện thành danh mục theo đặc điểm con chọn.', 'Grouping objects, concepts or events into lists by features you choose.'),
          card('r-link', 'Cho một ví dụ về liên kết.', 'Give an example of linking.',
            'Dùng số liệu quan sát và điều đã biết để tìm mối mới, ví dụ nối hơi nước, mưa và sông hồ thành vòng nước.', 'Using observations plus known facts to find a new link, e.g. vapour, rain and rivers as a water cycle.'),
          card('r-estimate', 'Bước đầu tiên của việc đo là gì?', 'What is the first step of measuring?',
            'Ước lượng để chọn dụng cụ đo phù hợp.', 'Estimate, then choose a suitable measuring tool.'),
          card('r-average', 'Vì sao đo nhiều lần rồi lấy trung bình?', 'Why measure several times and average?',
            'Mỗi lần đo lệch một chút; trung bình gần giá trị thật hơn một phép đo lẻ.', 'Each trial is slightly off; the average is nearer the true value than one lone reading.'),
          card('r-range', 'Đồng hồ hiện số có hai thang đo nào và chọn theo điều gì?', 'Which two scales does the digital meter have, and how do you choose?',
            '9,999 s – 0,001 s và 99,99 s – 0,01 s. Chọn thang có giới hạn đo lớn hơn thời gian cần đo.', '9.999 s – 0.001 s and 99.99 s – 0.01 s. Pick the range above the time you must measure.'),
          card('r-report', 'Báo cáo thực hành gồm mấy mục, những nào?', 'How many parts does a practical report have, and which?',
            'Năm mục: mục đích, chuẩn bị, các bước tiến hành, kết quả, trả lời câu hỏi.', 'Five: aim, preparation, steps, results, answers to the questions.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("p7-methods", {
 "figures": {
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"210\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><circle cx=\"48\" cy=\"46\" r=\"14\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><line x1=\"100\" y1=\"108\" x2=\"100\" y2=\"78\" stroke=\"#16a34a\" stroke-width=\"5\"/><ellipse cx=\"88\" cy=\"84\" rx=\"12\" ry=\"7\" fill=\"#22c55e\"/><ellipse cx=\"112\" cy=\"78\" rx=\"12\" ry=\"7\" fill=\"#22c55e\"/><rect x=\"78\" y=\"106\" width=\"44\" height=\"34\" rx=\"4\" fill=\"#d97706\"/><path d=\"M146,106 c7,8 7,14 0,17 c-7,-3 -7,-9 0,-17 Z\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><path d=\"M166,106 c7,8 7,14 0,17 c-7,-3 -7,-9 0,-17 Z\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#b45309\">Cửa sổ</text><text class=\"en\" x=\"100\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" fill=\"#b45309\">Window</text></g><rect x=\"216\" y=\"24\" width=\"168\" height=\"124\" rx=\"10\" fill=\"#334155\"/><line x1=\"300\" y1=\"108\" x2=\"300\" y2=\"78\" stroke=\"#16a34a\" stroke-width=\"5\"/><ellipse cx=\"288\" cy=\"84\" rx=\"12\" ry=\"7\" fill=\"#22c55e\"/><ellipse cx=\"312\" cy=\"78\" rx=\"12\" ry=\"7\" fill=\"#22c55e\"/><rect x=\"278\" y=\"106\" width=\"44\" height=\"34\" rx=\"4\" fill=\"#d97706\"/><path d=\"M346,106 c7,8 7,14 0,17 c-7,-3 -7,-9 0,-17 Z\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><path d=\"M366,106 c7,8 7,14 0,17 c-7,-3 -7,-9 0,-17 Z\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"244\" y=\"66\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#fdba74\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Góc tối</text><text class=\"en\" x=\"300\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Dark corner</text></g></svg>",
   "alt": {
    "vi": "Một cây bên cửa sổ có nắng và một cây trong góc tối, bên mỗi cây có hai giọt nước như nhau, kèm dấu hỏi.",
    "en": "One plant by a sunny window and one in a dark corner, each with the same two water drops, and a question mark."
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"24,31 315.6,33.5 315.6,38.5 24,41\" fill=\"#fbbf24\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><polygon points=\"76,63 364,65.5 364,70.5 76,73\" fill=\"#fbbf24\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><text x=\"362\" y=\"46\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"12\" y=\"112\" width=\"376\" height=\"50\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"20\" y1=\"112\" x2=\"20\" y2=\"132\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"32\" y1=\"112\" x2=\"32\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"44\" y1=\"112\" x2=\"44\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"56\" y1=\"112\" x2=\"56\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"68\" y1=\"112\" x2=\"68\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"80\" y1=\"112\" x2=\"80\" y2=\"127\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"92\" y1=\"112\" x2=\"92\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"104\" y1=\"112\" x2=\"104\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"116\" y1=\"112\" x2=\"116\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"128\" y1=\"112\" x2=\"128\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"140\" y1=\"112\" x2=\"140\" y2=\"132\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"152\" y1=\"112\" x2=\"152\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"164\" y1=\"112\" x2=\"164\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"176\" y1=\"112\" x2=\"176\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"188\" y1=\"112\" x2=\"188\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"200\" y1=\"112\" x2=\"200\" y2=\"127\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"212\" y1=\"112\" x2=\"212\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"224\" y1=\"112\" x2=\"224\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"236\" y1=\"112\" x2=\"236\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"248\" y1=\"112\" x2=\"248\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"260\" y1=\"112\" x2=\"260\" y2=\"132\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"272\" y1=\"112\" x2=\"272\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"284\" y1=\"112\" x2=\"284\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"296\" y1=\"112\" x2=\"296\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"308\" y1=\"112\" x2=\"308\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"320\" y1=\"112\" x2=\"320\" y2=\"127\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"332\" y1=\"112\" x2=\"332\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"344\" y1=\"112\" x2=\"344\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"356\" y1=\"112\" x2=\"356\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"368\" y1=\"112\" x2=\"368\" y2=\"122\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"380\" y1=\"112\" x2=\"380\" y2=\"132\" stroke=\"#92400e\" stroke-width=\"2\"/><text x=\"26\" y=\"153\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">0</text><text x=\"140\" y=\"153\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">10</text><text x=\"260\" y=\"153\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">20</text><text x=\"372\" y=\"153\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">30</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Thước 30 cm, ĐCNN 1 cm</text><text class=\"en\" x=\"200\" y=\"208\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">30 cm ruler, 1 cm marks</text></g></svg>",
   "alt": {
    "vi": "Hai chiếc đũa nằm so le phía trên một chiếc thước 30 cm chỉ có vạch từng xentimét, kèm dấu hỏi.",
    "en": "Two chopsticks lying unaligned above a 30 cm ruler with only centimetre marks, and a question mark."
   }
  },
  "p-order": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"74\" cy=\"64\" r=\"24\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"71\" cy=\"60\" r=\"10\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.5\"/><line x1=\"79\" y1=\"68\" x2=\"88\" y2=\"77\" stroke=\"#334155\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"54\" r=\"24\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"194\" y=\"38\" width=\"12\" height=\"30\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"191\" y1=\"38\" x2=\"209\" y2=\"38\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"326\" cy=\"64\" r=\"24\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"326\" cy=\"58\" r=\"10\" fill=\"#fef08a\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"321\" y=\"68\" width=\"10\" height=\"7\" rx=\"2\" fill=\"#64748b\"/><circle cx=\"136\" cy=\"138\" r=\"24\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"122\" y=\"126\" width=\"28\" height=\"22\" rx=\"3\" fill=\"#e2e8f0\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"127\" y1=\"134\" x2=\"145\" y2=\"134\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"127\" y1=\"141\" x2=\"140\" y2=\"141\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"264\" cy=\"138\" r=\"24\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"252\" y=\"124\" width=\"24\" height=\"28\" rx=\"3\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"257\" y1=\"132\" x2=\"271\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.8\"/><line x1=\"257\" y1=\"139\" x2=\"271\" y2=\"139\" stroke=\"#334155\" stroke-width=\"1.8\"/><line x1=\"257\" y1=\"146\" x2=\"266\" y2=\"146\" stroke=\"#334155\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Xếp đúng thứ tự 5 bước?</text><text class=\"en\" x=\"200\" y=\"210\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Put the 5 steps in order?</text></g></svg>",
   "alt": {
    "vi": "Năm biểu tượng rời nhau của thí nghiệm viên sủi không nối mũi tên thứ tự.",
    "en": "Five unlinked icons of the fizzy tablet experiment without order arrows."
   }
  },
  "p-sort": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"42\" width=\"114\" height=\"136\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"143\" y=\"42\" width=\"114\" height=\"136\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><rect x=\"272\" y=\"42\" width=\"114\" height=\"136\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"71\" y=\"80\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Quan sát</text><text class=\"en\" x=\"71\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Observe</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"80\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Đo</text><text class=\"en\" x=\"200\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Measure</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"329\" y=\"80\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Dự báo</text><text class=\"en\" x=\"329\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" fill=\"#92400e\">Forecast</text></g><text x=\"71\" y=\"152\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">?</text><text x=\"200\" y=\"152\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#16a34a\">?</text><text x=\"329\" y=\"152\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#d97706\">?</text></svg>",
   "alt": {
    "vi": "Ba khung trống cạnh nhau: Quan sát, Đo và Dự báo.",
    "en": "Three empty boxes side by side: Observe, Measure, and Forecast."
   }
  },
  "p-avg": {
   "svg": "<svg viewBox=\"0 0 400 228\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"228\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"52\" y=\"12\" width=\"296\" height=\"204\" rx=\"12\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"52\" y1=\"62\" x2=\"348\" y2=\"62\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"52\" y1=\"112\" x2=\"348\" y2=\"112\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"52\" y1=\"162\" x2=\"348\" y2=\"162\" stroke=\"#334155\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"32\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Lần 1: 4,3 s</text><text class=\"en\" x=\"200\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Trial 1: 4.3 s</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"82\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Lần 2: 5,3 s</text><text class=\"en\" x=\"200\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Trial 2: 5.3 s</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"132\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Lần 3: 4,5 s</text><text class=\"en\" x=\"200\" y=\"154\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Trial 3: 4.5 s</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Trung bình = ? s</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Average = ? s</text></g></svg>",
   "alt": {
    "vi": "Bảng ghi ba lần đo thời gian 4,3 s; 5,3 s; 4,5 s và dòng trung bình có dấu hỏi.",
    "en": "Table of three time trials, 4.3 s, 5.3 s and 4.5 s, with the average row marked ? s."
   }
  },
  "a-plan": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"120\" y=\"114\" width=\"84\" height=\"42\" rx=\"6\" fill=\"#d97706\"/><line x1=\"140\" y1=\"114\" x2=\"140\" y2=\"54\" stroke=\"#16a34a\" stroke-width=\"5\"/><line x1=\"162\" y1=\"114\" x2=\"162\" y2=\"42\" stroke=\"#16a34a\" stroke-width=\"5\"/><line x1=\"184\" y1=\"114\" x2=\"184\" y2=\"60\" stroke=\"#16a34a\" stroke-width=\"5\"/><rect x=\"234\" y=\"36\" width=\"22\" height=\"120\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"314\" y=\"102\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Đo chiều cao rau muống</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Measuring stem height</text></g></svg>",
   "alt": {
    "vi": "Chậu rau muống có ba ngọn cao thấp khác nhau đặt cạnh chiếc thước kẻ và dấu hỏi.",
    "en": "A pot of morning glory with three stems beside a ruler and a question mark."
   }
  },
  "a-gate": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"24\" y1=\"68\" x2=\"226\" y2=\"164\" stroke=\"#475569\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"78\" y=\"64\" width=\"12\" height=\"44\" rx=\"2\" fill=\"#2563eb\"/><rect x=\"164\" y=\"106\" width=\"12\" height=\"44\" rx=\"2\" fill=\"#2563eb\"/><rect x=\"256\" y=\"42\" width=\"120\" height=\"62\" rx=\"10\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"316\" y=\"67\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#4ade80\">0,000 s</text><text class=\"en\" x=\"316\" y=\"89\" text-anchor=\"middle\" font-size=\"18\" fill=\"#4ade80\">0.000 s</text></g><rect x=\"256\" y=\"122\" width=\"120\" height=\"76\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"316\" y=\"152\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">3 lần đo</text><text class=\"en\" x=\"316\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">3 trials</text></g></svg>",
   "alt": {
    "vi": "Máng nghiêng có hai cổng quang, một đồng hồ hiện số và ô ghi 3 lần đo.",
    "en": "An inclined track with two light gates, a digital timer and a card reading 3 trials."
   }
  }
 },
 "cards": {
  "r-steps": {
   "svg": "<svg viewBox=\"0 0 400 232\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"232\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"10\" y=\"18\" width=\"122\" height=\"76\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><rect x=\"140\" y=\"18\" width=\"122\" height=\"76\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"270\" y=\"18\" width=\"122\" height=\"76\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><rect x=\"42\" y=\"134\" width=\"148\" height=\"76\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><rect x=\"210\" y=\"134\" width=\"148\" height=\"76\" rx=\"10\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"2\"/><line x1=\"132\" y1=\"56\" x2=\"136\" y2=\"56\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"140,56 134,60 134,52\" fill=\"#334155\"/><line x1=\"262\" y1=\"56\" x2=\"266\" y2=\"56\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"270,56 264,60 264,52\" fill=\"#334155\"/><path d=\"M331,94 L331,114 L116,114 L116,128\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"116,134 112,127 120,127\" fill=\"#334155\"/><line x1=\"190\" y1=\"172\" x2=\"204\" y2=\"172\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"210,172 203,176 203,168\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"71\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">1. Vấn đề</text><text class=\"en\" x=\"71\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">1. Problem</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"201\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">2. Dự đoán</text><text class=\"en\" x=\"201\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">2. Predict</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"331\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">3. Kế hoạch</text><text class=\"en\" x=\"331\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" fill=\"#92400e\">3. Plan</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"116\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">4. Thực hiện</text><text class=\"en\" x=\"116\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">4. Carry out</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"284\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#5b21b6\">5. Báo cáo</text><text class=\"en\" x=\"284\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" fill=\"#5b21b6\">5. Report</text></g></svg>",
   "alt": {
    "vi": "Năm bước phương pháp tìm hiểu tự nhiên: vấn đề, dự đoán, kế hoạch, thực hiện, báo cáo.",
    "en": "Five scientific steps: problem, predict, plan, carry out, report."
   }
  },
  "r-fair": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"26\" width=\"146\" height=\"174\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><rect x=\"168\" y=\"26\" width=\"220\" height=\"174\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"85\" y=\"74\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Đổi 1 yếu tố</text><text class=\"en\" x=\"85\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Change 1</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"85\" y=\"142\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Ánh sáng</text><text class=\"en\" x=\"85\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Light only</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"278\" y=\"74\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Giữ giống nhau</text><text class=\"en\" x=\"278\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Keep the same</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"278\" y=\"142\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e3a8a\">Đất, nước, cây</text><text class=\"en\" x=\"278\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e3a8a\">Soil, water, plant</text></g></svg>",
   "alt": {
    "vi": "Thí nghiệm công bằng: chỉ đổi 1 yếu tố ánh sáng, giữ nguyên đất, nước và giống cây.",
    "en": "Fair test: change only light while keeping soil, water, and plant type identical."
   }
  },
  "r-average": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"32\" width=\"352\" height=\"72\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"62\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">(4,80 + 5,00 + 5,20) : 3 = 5,00 s</text><text class=\"en\" x=\"200\" y=\"84\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">(4.80 + 5.00 + 5.20) ÷ 3 = 5.00 s</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"152\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Lấy trung bình giảm sai số</text><text class=\"en\" x=\"200\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Average reduces error</text></g></svg>",
   "alt": {
    "vi": "Cộng 3 lần đo chia 3 bằng 5,00 s để giảm sai số phép đo.",
    "en": "Average of 3 readings divided by 3 equals 5.00 s to reduce measurement error."
   }
  },
  "r-report": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"12\" width=\"182\" height=\"60\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"103\" y=\"37\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">1. Mục đích</text><text class=\"en\" x=\"103\" y=\"59\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">1. Aim</text></g><rect x=\"206\" y=\"12\" width=\"182\" height=\"60\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"297\" y=\"37\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">2. Chuẩn bị</text><text class=\"en\" x=\"297\" y=\"59\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">2. Preparation</text></g><rect x=\"12\" y=\"82\" width=\"182\" height=\"60\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"103\" y=\"107\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">3. Các bước</text><text class=\"en\" x=\"103\" y=\"129\" text-anchor=\"middle\" font-size=\"18\" fill=\"#92400e\">3. Steps</text></g><rect x=\"206\" y=\"82\" width=\"182\" height=\"60\" rx=\"10\" fill=\"#f3e8ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"297\" y=\"107\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#6d28d9\">4. Kết quả</text><text class=\"en\" x=\"297\" y=\"129\" text-anchor=\"middle\" font-size=\"18\" fill=\"#6d28d9\">4. Results</text></g><rect x=\"70\" y=\"152\" width=\"260\" height=\"60\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"177\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">5. Trả lời câu hỏi</text><text class=\"en\" x=\"200\" y=\"199\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">5. Answers</text></g></svg>",
   "alt": {
    "vi": "Báo cáo thực hành gồm năm mục: mục đích, chuẩn bị, các bước tiến hành, kết quả, trả lời câu hỏi.",
    "en": "A practical report in five parts: aim, preparation, steps, results, answers to the questions."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Minh thả một chiếc lá khô từ 1,5 m đúng một lần, đo được 2,10 s rồi kết luận: mọi chiếc lá đều rơi mất 2,10 s. Có hai điểm nào chưa hợp lí?",
   "en": "Minh drops one dry leaf from 1.5 m just once, times 2.10 s, and concludes that every leaf takes 2.10 s to fall. What two things are not sound here?"
  },
  "points": [
   {
    "vi": "Minh mới đo một lần nên dễ lệch do gió hay tay bấm; cần đo nhiều lần rồi lấy trung bình.",
    "en": "Minh measured only once, so wind or hand timing can skew it; repeat trials and average."
   },
   {
    "vi": "Kết luận cho mọi chiếc lá là vượt quá số liệu vì lá khác cỡ, độ nặng rơi khác nhau.",
    "en": "Claiming this for every leaf goes beyond the data; leaves of other sizes or masses fall differently."
   }
  ],
  "model": {
   "vi": "Thứ nhất, Minh chỉ đo 1 lần nên kết quả dễ sai lệch do thao tác bấm giờ hoặc gió nhẹ; cần đo ít nhất 3 lần rồi tính trung bình. Thứ hai, Minh mới thử một chiếc lá khô mà kết luận cho mọi chiếc lá là vượt quá phạm vi số liệu đã đo.",
   "en": "First, Minh took only one reading, which can be thrown off by hand timing or air drafts; Minh should measure at least three times and average. Second, testing one dry leaf does not support a claim about every leaf."
  },
  "explain": {
   "vi": "Cần đo lặp lại nhiều lần để lấy trung bình, và kết luận chỉ được bám sát đúng đối tượng đã thí nghiệm.",
   "en": "Repeat measurements to average out scatter, and keep conclusions within what was actually tested."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"64\" y1=\"24\" x2=\"64\" y2=\"156\" stroke=\"#94a3b8\" stroke-width=\"3\" stroke-dasharray=\"5 5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"34\" y=\"86\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">1,5 m</text><text class=\"en\" x=\"34\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">1.5 m</text></g><ellipse cx=\"134\" cy=\"68\" rx=\"22\" ry=\"11\" fill=\"#d97706\" transform=\"rotate(-20 134 68)\"/><line x1=\"134\" y1=\"86\" x2=\"134\" y2=\"138\" stroke=\"#b45309\" stroke-width=\"3\"/><polygon points=\"134,146 128,134 140,134\" fill=\"#b45309\"/><rect x=\"206\" y=\"34\" width=\"176\" height=\"108\" rx=\"12\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"294\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\">1 lần: 2,10 s</text><text class=\"en\" x=\"294\" y=\"90\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0f172a\">1 trial: 2.10 s</text></g><text x=\"294\" y=\"128\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Kết luận cho mọi chiếc lá?</text><text class=\"en\" x=\"200\" y=\"204\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">True for every leaf?</text></g></svg>",
   "alt": {
    "vi": "Một chiếc lá khô rơi từ độ cao 1,5 m, bảng ghi 1 lần đo 2,10 s và dấu hỏi về kết luận cho mọi chiếc lá.",
    "en": "One dry leaf falling from 1.5 m, a card showing 1 trial of 2.10 s, and a question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p7-methods", [
 {
  "q": "p-error",
  "img": "two-pots-sunlight-and-water",
  "h": 225,
  "alt": {
   "vi": "Một chậu cây đậu non đặt cạnh bình tưới xanh trên bệ cửa sổ nắng, còn chậu cây đậu thứ hai đặt trong góc phòng râm mát.",
   "en": "One potted green bean plant beside a blue watering can on a sunny windowsill, and a second potted bean plant in a shaded room corner."
  }
 },
 {
  "q": "p-myth",
  "img": "friends-discussing-science-notebook",
  "h": 225,
  "alt": {
   "vi": "Hai bạn nữ ngồi ở bàn thí nghiệm cạnh chậu cây nhỏ, một bạn mỉm cười động viên bạn còn lại đang nhìn cuốn sổ mở.",
   "en": "Two Vietnamese middle school girls at a classroom science desk beside a potted plant, one smiling warmly to encourage the other looking at an open notebook."
  }
 },
 {
  "q": "a-plan",
  "img": "potted-water-spinach-can",
  "h": 225,
  "alt": {
   "vi": "Một chậu đất nung trồng rau muống non đặt cạnh chiếc bình tưới nhựa màu xanh trên bàn gỗ ngoài vườn nắng.",
   "en": "A terracotta pot of young green water spinach seedlings resting beside a small green watering can on a sunny wooden garden table."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
