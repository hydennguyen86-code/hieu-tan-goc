/* [Qoder-dot10] Toán 7 KNTT tập một, Bài 16 "Tam giác cân. Đường trung trực của đoạn thẳng".
 * Trang in 80–83 (PDF 081–084) — phạm vi, số liệu và ghi chú OCR: docs/spec-lop7/m7-isosceles.md
 * Mọi tam giác vẽ từ SỐ ĐO (model của widget fold): cạnh bên + góc ở đỉnh dựng bằng lượng giác nên góc ghi trên
 * hình đúng bằng góc tạo bởi toạ độ; hai cạnh bên luôn bằng nhau thật. Không kẻ hình "na ná". Nội dung tự viết.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, m = KL.widgets['m7-isosceles/fold'].model;
  var INK = '#1e293b', TEAL = '#0d9488', ORANGE = '#c2410c', PURPLE = '#7c3aed', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8';

  function q(vi, en) { return { vi: vi, en: en }; }
  function pic(svg, vi, en) { return { svg: svg, alt: q(vi, en) }; }
  function tile(svg, aVi, aEn, vi, en) { return { svg: svg, alt: q(aVi, aEn), text: q(vi, en) }; }
  function option(vi, en, fbVi, fbEn, correct) { return { text: q(vi, en), feedback: q(fbVi, fbEn), correct: !!correct }; }
  function ask(id, kind, vi, en, options, exVi, exEn, figure) {
    var o = { id: id, type: 'mcq', kind: kind, prompt: q(vi, en), options: options, explain: q(exVi, exEn) };
    if (figure) o.figure = figure;
    return o;
  }
  function video(lang, vi, en, query) {
    return { kind: 'search', lang: lang, source: 'YouTube', title: q(vi, en),
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query) };
  }
  function lab(x, y, vi, en, size, color, anchor) {
    return S.t(x, y, vi, en || vi, { size: size || 22, fill: color || INK, weight: 800, anchor: anchor || 'middle' });
  }
  /** Thẻ hình: phần thân SVG + dòng chú giải cuối khung. Công thức (noteEn bỏ trống) chỉ một dòng ở y = H − 24;
   *  chú giải có chữ thì truyền noteEn: dòng Việt lên y = H − 44, dòng Anh (cỡ 18) nằm ngay dưới, vẫn trong khung. */
  function frame(inner, note, color, h, noteEn) {
    var H = h || 240, two = noteEn && noteEn !== note;
    return S.card(inner + (note ? lab(200, two ? H - 44 : H - 24, note, noteEn || note, 22, color || INK) : ''), H);
  }
  /** Tam giác cân ABC (AB = AC) trong khung, kèm nhãn yếu tố hoặc công thức. */
  function isoCard(apex, leg, o) {
    o = o || {};
    var two = o.noteEn && o.noteEn !== o.note, boxH = o.boxH || (two ? 260 : 240);   // chú giải hai dòng: khung cao thêm 20
    var body = m.sceneApex(apex, leg, { u: o.u || 26, by: o.by || 176, boxH: boxH, notePad: o.notePad || (two ? 104 : 84),
      showApex: o.apex !== false, showBase: o.base !== false, baseText: o.baseText, legs: o.legs, foldLine: o.foldLine,
      names: o.names, stroke: o.stroke, fill: o.fill, tickColor: o.tickColor, noFold: o.noFold, rightMark: o.rightMark });
    var p = body.pts, extra = '';
    if (o.tags) {
      // nhãn yếu tố: cạnh bên ở trái, góc ở đáy chỉ xuống góc B, cạnh đáy nằm dưới C
      // nhãn yếu tố: cạnh bên bên trái; góc ở đáy và cạnh đáy xếp bên phải, tránh hai số đo đáy
      // tam giác 30° hẹp: kéo nhãn lại gần cạnh AB và hạ "góc ở đáy" xuống ngang góc C, tách khỏi nhãn 30° ở đỉnh
      extra += lab(112, p.A.y + 36, 'cạnh bên', 'leg', 22, BLUE) +
        lab(335, p.C.y - 52, 'góc ở đáy', 'base angle', 22, TEAL) +
        lab(340, p.O.y + 14, 'cạnh đáy', 'base', 22, TEAL);
    }
    return frame(body.svg + extra, o.note, o.noteColor, boxH, o.noteEn);
  }

  /* ---------- các thẻ hình ---------- */
  /* Bản thiết kế nhà (SGK in 80): sàn ngang 4 cm, nhà cao 5 cm ở tỉ lệ 1:100. C đặt trên trung trực của AB (vuông góc tại
     trung điểm, ô vuông ở chân) và cao 5 cm, nên CA = CB. Bài không tính độ dài mái (cần Pythagore, lớp 8). */
  function roofCard(marks) {                       // marks = false: câu a-roof, không vạch, không chữ "CA = CB" (đó là đáp án)
    var u = 26, A = { x: 200 - 2 * u, y: 170 }, B = { x: 200 + 2 * u, y: 170 }, C = { x: 200, y: 170 - 5 * u };
    var s = '<polygon points="' + A.x + ',' + A.y + ' ' + B.x + ',' + B.y + ' ' + C.x + ',' + C.y + '" fill="#e0f2fe" fill-opacity=".55" stroke="' + BLUE + '" stroke-width="4"/>' +
      m.ln({ x: A.x - 18, y: A.y }, { x: B.x + 18, y: B.y }, '#94a3b8', 4) +
      (marks ? m.tick(C, A, 1, BLUE) + m.tick(C, B, 1, BLUE) : '') + m.ln(C, { x: C.x, y: A.y }, RED, 4, '9 6') +
      m.rightMark({ x: C.x, y: A.y }, B, C, 12, '#475569') +
      lab(100, 96, 'cao 5 cm', 'height 5 cm', 22) +
      lab(A.x - 18, A.y + 24, 'A', 'A', 22) + lab(B.x + 18, B.y + 24, 'B', 'B', 22) + lab(C.x, C.y - 14, 'C', 'C', 22) +
      (marks ? lab(326, 92, 'CA = CB', 'CA = CB', 22, TEAL) : '');
    return frame(s, 'ngang 4 cm · 1 : 100', INK, 280, 'width 4 cm · 1 : 100');
  }
  var figRoof = roofCard(true), figRoofAsk = roofCard(false);

  var figNames = isoCard(30, 5, { tags: true, note: 'AB = AC ⇒ cân tại A', noteEn: 'AB = AC ⇒ isosceles at A' });
  var figFold = isoCard(30, 5, { note: 'AD là nếp gấp chung', noteEn: 'AD is the shared fold' });
  /* Hình cho câu hỏi: cùng tam giác 40° nhưng hai góc đáy in "?" (không lộ đáp án 70°). */
  var figAsk = isoCard(40, 5, { baseText: '?', boxH: 220, notePad: 46 });
  /* Tam giác MNP chưa đánh dấu gì: câu p-parts để con tự gọi tên, không có vạch hay chữ "PM = PN" mách bài. */
  var figPlainMNP = isoCard(80, 5, { names: ['P', 'M', 'N'], stroke: GREEN, fill: '#dcfce7', apex: false, base: false, legs: false, foldLine: false, boxH: 220, notePad: 46 });

  /* △MNP có ∠M = ∠N = 50° ⇒ PM = PN ⇒ cân tại P (định lí đảo, SGK in 81 HĐ2). */
  var figConverse = isoCard(80, 5, { names: ['P', 'M', 'N'], stroke: GREEN, fill: '#dcfce7', tickColor: GREEN, note: '∠M = ∠N ⇒ PM = PN' });

  /* Tam giác đều: cạnh 4, dựng bằng sceneApex(60, 4) nên mọi góc đo lại ra đúng 60°. */
  var figEquilateral = isoCard(60, 4, { u: 28, note: '60° + 60° + 60° = 180°', noteColor: PURPLE });

  /* Tam giác vuông cân: góc đỉnh 90°, mỗi góc đáy 45° (BT 4.26, SGK in 84). */
  var figRightIso = isoCard(90, 3, { u: 34, rightMark: true, note: 'vuông cân: đáy 45°', noteEn: 'right isosceles: base 45°', noteColor: TEAL });

  var figBisect = frame(m.sceneBisector(4, { u: 34, by: 160, boxH: 260 }).svg +
    lab(320, 120, 'MA = MB', 'MA = MB', 22, GREEN), 'MO ⟂ AB tại O', RED, 260, 'MO ⟂ AB at O');

  /* Chiều ngược (SGK in 83, Ví dụ + Nhận xét): M và N đều cách đều A, B ⇒ cả hai nằm trên trung trực d.
     Toạ độ toán A(−3,0), B(3,0), M(0,3), N(0,−2): MA = MB = √18, NA = NB = √13. */
  var figConverseBisect = (function () {
    var u = 26, by = 112;
    function P(x, y) { return { x: 200 + x * u, y: by - y * u }; }
    var A = P(-3, 0), B = P(3, 0), M = P(0, 3), N = P(0, -2);
    var s = m.ln({ x: A.x - 10, y: A.y }, { x: B.x + 10, y: B.y }, INK, 4) +
      m.ln({ x: M.x, y: M.y - 22 }, { x: N.x, y: N.y + 18 }, RED, 4, '10 7') +
      m.ln(M, A, ORANGE, 4) + m.ln(M, B, ORANGE, 4) + m.tick(M, A, 1, ORANGE) + m.tick(M, B, 1, ORANGE) +
      m.ln(N, A, PURPLE, 4) + m.ln(N, B, PURPLE, 4) + m.tick(N, A, 2, PURPLE) + m.tick(N, B, 2, PURPLE) +
      lab(A.x - 30, A.y + 8, 'A', 'A', 22) + lab(B.x + 30, B.y + 8, 'B', 'B', 22) +
      lab(M.x + 22, M.y - 6, 'M', 'M', 22, ORANGE) + lab(N.x + 22, N.y + 18, 'N', 'N', 22, PURPLE) +
      lab(182, 24, 'd', 'd', 22, RED);
    return frame(s, 'MA = MB, NA = NB', GREEN, 240);
  })();

  /* Đường vuông góc với AB tại B: vuông góc thật nhưng không phải trung trực (MA ≠ MB). */
  var figNotBisect = (function () {
    var u = 26, A = { x: 56, y: 168 }, B = { x: 56 + 3 * u, y: 168 }, up = { x: B.x, y: B.y - 3 * u };
    var mid = { x: (A.x + B.x) / 2, y: A.y };
    var s = m.ln({ x: A.x - 14, y: A.y }, { x: B.x + 14, y: B.y }, INK, 4) +
      m.ln(B, up, RED, 4, '10 7') + m.ln(mid, { x: mid.x, y: mid.y - 3 * u }, TEAL, 4, '10 7') +
      m.ln(up, A, ORANGE, 4) + m.tick(up, A, 1, ORANGE) + m.tick(up, B, 2, ORANGE) +
      m.rightMark(B, A, up, 14, '#475569') +
      lab(A.x - 18, A.y + 24, 'A', 'A', 22) + lab(B.x + 16, B.y + 24, 'B', 'B', 22) +
      lab(up.x + 20, up.y - 12, 'M', 'M', 22, ORANGE) +
      lab(268, 74, 'vuông góc tại B', 'perpendicular at B', 22, RED) +
      lab(268, 130, 'không qua trung điểm', 'misses midpoint', 22, RED);
    return frame(s, 'MA ≠ MB', ORANGE, 240);
  })();

  var figCompass = frame(m.sceneCompass(4, { u: 30, by: 140, boxH: 320, notePad: 60 }).svg,
    'r > AB/2 thì hai cung cắt nhau', PURPLE, 320, 'r > AB/2: the arcs cross');

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics 9–12 Geometry, v3, CC BY 4.0; words and pictures our own) ---------- */
  /* why figure: compass construction, AB = 180 px, R = 110 px: M, N = (200, 118 ∓ √(110² − 90²)) = (200, 54.8), (200, 181.2); P(200, 42) on MN. */
  var figCompassPA = (function () {
    var A = { x: 110, y: 118 }, B = { x: 290, y: 118 }, I = { x: 200, y: 118 }, hh = Math.sqrt(110 * 110 - 90 * 90);
    var M = { x: 200, y: 118 - hh }, N = { x: 200, y: 118 + hh }, P = { x: 200, y: 42 };
    var s = m.arc(A, 110, -39, 39, PURPLE, 3, '8 6') + m.arc(B, 110, 141, 219, TEAL, 3, '8 6') +
      m.ln({ x: 200, y: 22 }, { x: 200, y: 200 }, RED, 4) +
      '<line class="seg-ab" x1="110" y1="118" x2="290" y2="118" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      m.rightMark(I, B, { x: 200, y: 60 }, 12, '#475569') + m.tick(A, I, 1, INK) + m.tick(I, B, 1, INK) +
      m.ln(P, A, ORANGE, 3.5) + m.ln(P, B, ORANGE, 3.5) + m.tick(P, A, 2, ORANGE) + m.tick(P, B, 2, ORANGE) +
      '<circle class="pt-m" cx="200" cy="' + M.y.toFixed(1) + '" r="5" fill="' + INK + '"/><circle class="pt-n" cx="200" cy="' + N.y.toFixed(1) + '" r="5" fill="' + INK + '"/>' +
      '<circle class="pt-p" cx="200" cy="42" r="6" fill="' + ORANGE + '"/>' +
      lab(96, 124, 'A', 'A', 20, INK, 'end') + lab(304, 124, 'B', 'B', 20, INK, 'start') + lab(188, 140, 'I', 'I', 20, INK, 'end') +
      lab(214, 64, 'M', 'M', 20, INK, 'start') + lab(214, 192, 'N', 'N', 20, INK, 'start') + lab(184, 38, 'P', 'P', 20, ORANGE, 'end') +
      lab(388, 34, 'PA = PB', 'PA = PB', 18, ORANGE, 'end');
    return S.card(s, 220);
  })();
  /* check: line d through midpoint I at 68° to AB; M on d, 110 px above-right of I: MA ≈ 190.8 px, MB ≈ 128.9 px */
  var figTilted = (function () {
    var A = { x: 80, y: 168 }, B = { x: 320, y: 168 }, I = { x: 200, y: 168 }, t = 68 * Math.PI / 180;
    var M = { x: 200 + 110 * Math.cos(t), y: 168 - 110 * Math.sin(t) };
    var d0 = { x: 200 - 32.4 * Math.cos(t), y: 168 + 32.4 * Math.sin(t) }, d1 = { x: 200 + 139 * Math.cos(t), y: 168 - 139 * Math.sin(t) };
    var s = '<line class="seg-ab" x1="80" y1="168" x2="320" y2="168" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<line class="line-d" x1="' + d0.x.toFixed(1) + '" y1="' + d0.y.toFixed(1) + '" x2="' + d1.x.toFixed(1) + '" y2="' + d1.y.toFixed(1) + '" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>' +
      m.tick(A, I, 1, INK) + m.tick(I, B, 1, INK) + m.arc(I, 30, 0, 68, BLUE, 3) +
      m.ln(M, A, ORANGE, 3, '8 6') + m.ln(M, B, ORANGE, 3, '8 6') +
      '<circle class="pt-m" cx="' + M.x.toFixed(1) + '" cy="' + M.y.toFixed(1) + '" r="6" fill="' + ORANGE + '"/>' + '<circle cx="200" cy="168" r="5" fill="' + INK + '"/>' +
      lab(66, 174, 'A', 'A', 20, INK, 'end') + lab(334, 174, 'B', 'B', 20, INK, 'start') + lab(196, 194, 'I', 'I', 20, INK, 'end') +
      lab(M.x + 14, M.y + 10, 'M', 'M', 20, ORANGE, 'start') + lab(d1.x - 12, d1.y + 8, 'd', 'd', 20, RED, 'end') + lab(252, 160, '68°', '68°', 18, BLUE, 'start');
    return S.card(s, 220);
  })();

  /* Câu p-apex mượn khung hình H.4.62 (SGK in 81) nhưng đổi số: DE = DF = 4 cm, ∠E = 70° ⇒ ∠D = 40°.
     Dựng bằng sceneApex(40, 4) nên góc đo lại từ toạ độ đúng 70°, khớp chữ. */
  var figPractice = (function () {
    var body = m.sceneApex(40, 4, { u: 28, by: 176, showApex: false, showBase: false, foldLine: false, names: ['D', 'E', 'F'] });
    var p = body.pts;
    var s = body.svg +
      lab((p.A.x + p.B.x) / 2 - 26, (p.A.y + p.B.y) / 2, '4', '4', 22) +
      lab((p.A.x + p.C.x) / 2 + 26, (p.A.y + p.C.y) / 2, '4', '4', 22) +
      lab(p.B.x - 36, p.B.y - 6, '70°', '70°', 22, TEAL) +                 // tam giác hẹp: số đo đặt ngoài góc, không đè cạnh
      lab(p.A.x + 24, p.A.y + 8, '?', '?', 24, PURPLE) + lab(p.C.x + 24, p.C.y - 6, '?', '?', 24, PURPLE);
    return frame(s, 'DE = DF = 4', INK);
  })();

  /* Hai tam giác có đáy BC dài bằng nhau (3 cm, vẽ riêng hai bên), cùng chiều cao 4 cm: trái cân tại A, phải lệch (A\'B ≠ A\'C). */
  var figDrill = (function () {
    var u = 26, y = 170;
    var L = { A: { x: 116, y: y - 4 * u }, B: { x: 116 - 1.5 * u, y: y }, C: { x: 116 + 1.5 * u, y: y } };
    var R = { A: { x: 288 + 0.5 * u, y: y - 4 * u }, B: { x: 288 - 1.5 * u, y: y }, C: { x: 288 + 1.5 * u, y: y } };
    function tri(t, name, stroke, fill) {
      return '<polygon points="' + t.A.x + ',' + t.A.y + ' ' + t.B.x + ',' + t.B.y + ' ' + t.C.x + ',' + t.C.y +
        '" fill="' + fill + '" fill-opacity=".6" stroke="' + stroke + '" stroke-width="4"/>' +
        lab(t.A.x, t.A.y - 16, name[0], name[0], 22, stroke) +
        lab(t.B.x - 16, t.B.y + 24, name[1], name[1], 22, stroke) + lab(t.C.x + 16, t.C.y + 24, name[2], name[2], 22, stroke);
    }
    var s = tri(L, ['A', 'B', 'C'], GREEN, '#dcfce7') + m.tick(L.A, L.B, 1, GREEN) + m.tick(L.A, L.C, 1, GREEN) +
      tri(R, ['A\'', 'B', 'C'], ORANGE, '#fff7ed');
    return frame(s, 'AB = AC, còn A\'B ≠ A\'C', GREEN, 280, 'AB = AC, but A\'B ≠ A\'C');
  })();

  /* Sơ đồ tổng kết: bốn ô, mỗi ô một tam giác cân nhỏ dựng từ góc đỉnh thật. */
  var figMap = (function () {
    var cells = [
      { apex: 30, cx: 100, cy: 152, note: 'AB = AC' },
      { apex: 100, cx: 300, cy: 152, note: '∠B = ∠C' },
      { apex: 60, cx: 100, cy: 280, note: '60° ⇒ đều', en: '60°: equilateral' },
      { apex: 90, cx: 300, cy: 280, note: '90° ⇒ vuông cân', en: '90°: right isosceles' }
    ], s = lab(200, 32, 'Tam giác cân ABC, AB = AC', 'Isosceles triangle ABC, AB = AC', 22);
    cells.forEach(function (c) {
      var b = m.sceneApex(c.apex, 3, { u: 12, origin: { x: c.cx, y: c.cy }, showApex: false, showBase: false, noFold: true, noNames: true });
      s += b.svg + lab(c.cx, c.cy + 30, c.note, c.en || c.note, 22);
    });
    s += '<path d="M200,52V66M100,66H300M100,66V80M300,66V80M100,200V190M100,190H300M300,190V200" fill="none" stroke="#94a3b8" stroke-width="3"/>';
    return S.card(s, 344);
  })();

  KL.registerLesson({
    id: 'm7-isosceles', version: 6, minutes: 30, owner: 'Qoder-dot10',
    summary: q('Tam giác cân gấp đôi theo một nếp duy nhất. Vì sao hai góc đáy luôn bằng nhau, và nếp gấp ấy đặc biệt thế nào?',
      'An isosceles triangle folds once, perfectly. Why are the base angles equal, and what is special about that fold line?'),
    terms: [
      q('tam giác cân', 'isosceles triangle', q('tam giác có hai cạnh bằng nhau', 'a triangle with two equal sides')),
      q('cạnh bên', 'leg of an isosceles triangle', q('một trong hai cạnh bằng nhau', 'one of the two equal sides')),
      q('cạnh đáy', 'base', q('cạnh còn lại của tam giác cân', 'the remaining side')),
      q('góc ở đỉnh', 'apex angle', q('góc xen giữa hai cạnh bên', 'the angle between the legs')),
      q('góc ở đáy', 'base angle', q('góc kề với cạnh đáy', 'an angle next to the base')),
      q('tam giác đều', 'equilateral triangle', q('tam giác có ba cạnh bằng nhau', 'a triangle with three equal sides')),
      q('tam giác vuông cân', 'right isosceles triangle', q('vuông và có hai cạnh góc vuông bằng nhau', 'right-angled with two equal legs')),
      q('đường trung trực của đoạn thẳng', 'perpendicular bisector of a segment', q('đường vuông góc với đoạn thẳng tại trung điểm', 'the line through the midpoint, square to the segment')),
      q('trục đối xứng', 'axis of symmetry'),
      q('cách đều hai mút', 'equally far from both endpoints')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tam giác cân: hai góc ở đáy bằng nhau', en: 'Isosceles triangle: equal base angles' },
        url: 'https://www.youtube.com/watch?v=TSeeH_2SDls' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhận biết và vẽ tam giác cân, tam giác đều', en: 'Recognising and drawing isosceles and equilateral triangles' },
        url: 'https://www.youtube.com/watch?v=16U6cdN-5K8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Điểm trên đường trung trực cách đều hai đầu', en: 'A point on the perpendicular bisector is equally far from both ends' },
        url: 'https://www.youtube.com/watch?v=IMhVtKdJBQ8' },
      video('vi', 'Tam giác cân và đường trung trực của đoạn thẳng', 'Isosceles triangles and perpendicular bisectors (Vietnamese)', 'toán 7 bài 16 tam giác cân đường trung trực của đoạn thẳng kết nối tri thức'),
      video('en', 'Isosceles triangles: base angles and the vertex angle', 'Isosceles triangles: base angles and the vertex angle', 'isosceles triangle base angles theorem proof'),
      video('en', 'Constructing a perpendicular bisector with compass and straightedge', 'Constructing a perpendicular bisector with compass and straightedge', 'perpendicular bisector construction compass straightedge')
    ],
    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Kiến trúc sư vẽ bản thiết kế ngôi nhà theo tỉ lệ 1 : 100. Mặt sàn ngang 4 cm, tường cao 5 cm, hai mái nghiêng như nhau.', 'An architect draws a house plan at a 1 : 100 scale. The floor is 4 cm wide, the wall 5 cm high, and the two roof slopes are equally steep.'),
        figure: pic(figRoof, 'Tam giác CAB với CA và CB mang vạch bằng nhau, nét đứt đỏ từ C vuông góc xuống trung điểm AB, ghi ngang 4 cm và cao 5 cm.', 'Triangle CAB with matching marks on CA and CB, a red dashed line from C meeting AB at a right angle at its midpoint, labelled width 4 cm and height 5 cm.'),
        prompt: q('Làm thế nào đặt đúng đỉnh C mà không cần đo độ dài hai mái?', 'How can you place C exactly without measuring either roof slope?'),
        options: [
          { text: q('Quay hai cung bằng nhau, bán kính tuỳ ý, từ hai góc tường; giao điểm là C.', 'Swing two equal arcs of any radius from the two corners; where they meet is C.') },
          { text: q('Kẻ trung trực của nền (vuông góc tại trung điểm), đo lên 5 cm.', 'Draw the perpendicular bisector of the floor, then measure 5 cm up it.') }
        ],
        answer: 1,
        reveal: q('Hai mái nghiêng như nhau nên CA = CB: C cách đều hai góc tường, tức C nằm trên **đường trung trực** của nền (vuông góc với nền tại trung điểm). Đo lên đúng 5 cm trên đường ấy là được C. Hai cung bán kính tuỳ ý cũng gặp nhau trên đường đó, nhưng chưa chắc ở độ cao 5 cm.', 'Equal slopes mean CA = CB: C is equally far from both corners, so it lies on the **perpendicular bisector** of the floor (perpendicular to it at the midpoint). Measure exactly 5 cm up that line and you have C. Two arcs of any radius also meet on that line, but not necessarily 5 cm up.')
      },
      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con kéo thanh góc ở đỉnh. Máy dựng tam giác cân đúng theo số đo và ghi sẵn hai góc đáy. Hãy đoán hai góc ấy đổi thế nào trước khi bấm.', 'Drag the apex-angle slider. The app builds the triangle from those exact numbers and prints both base angles. Predict how they change before clicking.'),
        widget: 'm7-isosceles/fold',
        tasks: [
          { id: 'fold', auto: true, text: q('Đặt góc ở đỉnh ba số đo khác nhau (khác 30°), đọc hai góc đáy mỗi lần.', 'Set the apex angle to three different values (not 30°) and read both base angles each time.') },
          { id: 'off', auto: true, text: q('Bật chip Đường trung trực, bấm Đổi chiều cao M để hạ M thấp xuống, đọc MA và MB.', 'Switch to the Perpendicular bisector chip, press Change the height of M to lower M, and read MA and MB.') },
          { id: 'cut', auto: true, text: q('Bật chip Vẽ bằng compa, bấm Đổi bán kính cung tới khi hai cung không cắt nhau; so bán kính với nửa AB.', 'Switch to the Compass chip and press Change the radius until the arcs no longer meet; compare the radius with half of AB.') }
        ]
      },
      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: q('Gấp đôi một tam giác cân', 'Folding an isosceles triangle'), items: [
            tile(figNames, 'Tam giác ABC có AB và AC mỗi cạnh một vạch, BC là đáy, góc A tô tím, góc B và C tô xanh.', 'Triangle ABC with one mark on AB and AC, base BC, a purple angle at A and teal angles at B and C.', 'Tam giác cân là tam giác có hai cạnh bằng nhau; ở đây cân tại A.', 'An isosceles triangle has two equal sides; here it is isosceles at A.'),
            tile(figFold, 'Nét đứt đỏ từ A xuống trung điểm D của BC, hai góc đáy tô xanh bằng nhau.', 'A red dashed line from A to the midpoint D of BC, both base angles shaded alike.', 'Gọi D là trung điểm BC thì △ABD = △ACD (c.c.c), nên góc B ép khít góc C.', 'With D the midpoint of BC, △ABD = △ACD by SSS, so angle B lands exactly on angle C.'),
            tile(figConverse, 'Tam giác MNP xanh lá có góc M và N tô xanh cùng 50°, hai cạnh PM và PN đánh vạch.', 'A green triangle MNP with equal 50° angles at M and N and marked sides PM, PN.', 'Ngược lại: hai góc bằng nhau thì hai cạnh đối diện bằng nhau, suy ra cân.', 'The reverse holds too: equal angles face equal sides, so the triangle is isosceles.')
          ] },
          { type: 'callout', kind: 'myth', text: q('**Góc ở đỉnh bằng góc ở đáy.** Hai góc đáy luôn bằng nhau, còn góc đỉnh thì không. Ở tam giác 30°; 75°; 75°, góc đáy là 75° nhưng góc đỉnh chỉ 30°.', '**The apex angle equals a base angle.** The two base angles match each other, never the apex. In a 30°; 75°; 75° triangle the base angles are 75° while the apex is only 30°.') },
          { type: 'chain', title: q('Hai mốc góc đặc biệt', 'Two special apex angles'), items: [
            tile(figEquilateral, 'Tam giác đều cạnh 4, cả ba góc tô tím và ghi 60°.', 'An equilateral triangle of side 4 with all three angles shaded and labelled 60°.', 'Góc đỉnh 60° thì hai góc đáy cũng 60°: tam giác đều.', 'A 60° apex forces both base angles to 60° as well: the triangle is equilateral.'),
            tile(figRightIso, 'Tam giác vuông cân tại A, ô vuông ở đỉnh, hai góc đáy ghi 45°.', 'A right isosceles triangle at A, square mark on top, base angles labelled 45°.', 'Góc đỉnh 90° thì mỗi góc đáy 45°: đó là tam giác vuông cân.', 'A 90° apex leaves 45° for each base angle: a right isosceles triangle.')
          ] },
          { type: 'check', question: ask('w-base', 'compute', '△ABC cân tại A có góc ở đỉnh 40°. Mỗi góc ở đáy bằng bao nhiêu?', 'Triangle ABC is isosceles at A with a 40° apex angle. What is each base angle?', [
            option('40°', '40°', 'Con chép góc đỉnh xuống. Chỉ tam giác đều mới có ba góc bằng nhau.', 'You copied the apex angle down. Only an equilateral triangle has three equal angles.'),
            option('70°', '70°', 'Tổng ba góc 180°, trừ 40° còn 140°, chia đôi cho hai góc đáy.', 'Angles total 180°; remove 40° and split the rest, 140°, between the base angles.', true),
            option('140°', '140°', '140° là tổng của hai góc đáy, con chưa chia đôi.', '140° is the SUM of both base angles, not one of them.')
          ], 'Hai góc đáy bằng nhau nên phần còn lại sau góc đỉnh được chia đôi.', 'Equal base angles share whatever the apex leaves.',
            pic(figAsk, 'Tam giác ABC cân tại A, góc đỉnh ghi 40°, hai góc đáy ghi dấu hỏi.', 'Triangle ABC isosceles at A, apex labelled 40°, both base angles marked with a question mark.')) },
          { type: 'chain', title: q('Đường trung trực của đoạn thẳng', 'The perpendicular bisector of a segment'), items: [
            tile(figBisect, 'Đoạn AB nằm ngang, nét đứt đỏ d đi qua trung điểm O có ô vuông, M trên d nối về A và B bằng hai vạch.', 'Segment AB with the red dashed line d through midpoint O carrying a square mark, and M on d joined to both ends with matching ticks.', 'd vuông góc AB tại trung điểm O; mọi điểm trên d cách đều A và B.', 'd is perpendicular to AB at its midpoint O; every point on d is equally far from A and B.'),
            tile(figNotBisect, 'Đường đỏ vuông góc AB tại B, đường xanh lục đi qua trung điểm; đoạn MA một vạch dài hơn MB hai vạch.', 'A red line perpendicular to AB at B, a green line through the midpoint; the single-mark MA is longer than the double-mark MB.', 'Vuông góc thôi chưa đủ: phải vuông góc tại trung điểm mới là trung trực.', 'Perpendicular alone is not enough: it must be perpendicular at the midpoint.'),
            tile(figConverseBisect, 'Đoạn AB, đường đỏ d; điểm M phía trên có MA, MB cùng một vạch, điểm N phía dưới có NA, NB cùng hai vạch, cả hai nằm trên d.', 'Segment AB and the red line d; M above with MA, MB both single-marked, N below with NA, NB both double-marked, both on d.', 'Ngược lại, điểm cách đều A và B thì nằm trên trung trực. Trung trực là tập hợp mọi điểm cách đều hai mút.', 'Conversely, a point equally far from A and B lies on the bisector. The bisector is the set of all such points.')
          ] },
          { type: 'figure', svg: figCompassPA,
            alt: q('Đoạn AB với hai cung compa cùng bán kính cắt nhau tại M và N tạo đường trung trực vuông góc tại trung điểm I; điểm P trên đường đó có PA = PB.', 'Segment AB with two equal-radius compass arcs intersecting at M and N to form the perpendicular bisector through midpoint I, with point P showing PA = PB.'),
            caption: q('Vẽ hai cung cùng bán kính tâm A, B cắt nhau tại M, N; mọi điểm P trên MN đều có PA = PB.', 'Draw two equal-radius arcs from A and B meeting at M and N; every point P on MN satisfies PA = PB.') },
          { type: 'check', question: ask('m7-iso-chk-midpoint-only', 'explain', 'Đường thẳng d đi qua trung điểm I của đoạn AB nhưng tạo với AB góc 68°. Lấy điểm M trên d, ở phía trên AB, MA và MB có bằng nhau không?', 'Line d passes through the midpoint I of segment AB at a 68° angle. For a point M on d above AB, does MA equal MB?', [
            option('Không bằng nhau, vì d không vuông góc với AB', 'Not equal, because d is not perpendicular to AB', 'Đúng. Đường trung trực phải vừa đi qua trung điểm vừa vuông góc với AB. Điểm M không nằm trên đường trung trực nên MA ≠ MB.', 'Right. A perpendicular bisector must pass through the midpoint and be perpendicular to AB. Since M is not on it, MA ≠ MB.', true),
            option('Bằng nhau, vì d đã chia đôi đoạn AB tại trung điểm I', 'Equal, because d splits AB in half at midpoint I', 'Chỉ đi qua trung điểm I chưa đủ. Khi đường d bị nghiêng, điểm M bị kéo lại gần một đầu mút hơn đầu kia nên MA ≠ MB.', 'Passing through midpoint I alone is not enough. Tilting line d pulls M closer to one endpoint than the other, so MA ≠ MB.'),
            option('Bằng nhau nếu M ở rất xa I', 'Equal if M is very far from I', 'Dù M ở gần hay rất xa I trên đường d, M vẫn không nằm trên đường trung trực của AB nên MA ≠ MB.', 'Whether M is near or very far from I along d, M still does not lie on AB\'s perpendicular bisector, so MA ≠ MB.')
          ], 'Chỉ những điểm nằm trên đường trung trực (vừa qua trung điểm I vừa vuông góc với AB) mới cách đều A và B.', 'Only points on the perpendicular bisector (both through midpoint I and perpendicular to AB) are equidistant from A and B.',
            pic(figTilted, 'Đoạn AB có trung điểm I, đường thẳng d qua I nghiêng 68° chứa điểm M ở phía trên AB nối tới A và B.', 'Segment AB with midpoint I, line d through I tilted at 68°, and point M on d above AB joined to A and B.')) },
          { type: 'callout', kind: 'myth', text: q('**Tam giác nào cũng gấp được như thế.** Ở tam giác thường, đường qua trung điểm cạnh đáy không vuông góc, nên điểm trên đó không cách đều hai mút. Chỉ tam giác cân mới có nếp gấp này.', '**Every triangle folds like that.** In a scalene triangle the midpoint line is not square to the base, so its points are not equally far from the ends. Only an isosceles triangle has this fold.') }
        ]
      },
      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: pic(figMap, 'Bốn ô: tam giác cân đánh hai vạch cạnh bên, tam giác bè với hai góc đáy, tam giác đều 60°, tam giác vuông cân.', 'Four cells: a marked isosceles triangle, a wide one with equal base angles, a 60° equilateral, a right isosceles.'),
        keyPoints: [
          tile(figNames, 'Nhãn cạnh bên, cạnh đáy, góc ở đáy.', 'Labels for leg, base and base angle.', 'AB = AC thì cân tại A.', 'AB = AC means isosceles at A.'),
          tile(figFold, 'Nếp gấp AD chia tam giác thành hai nửa.', 'The fold AD splits the triangle in half.', 'Cân tại A ⇒ góc B = góc C.', 'Isosceles at A gives equal base angles.'),
          tile(figConverse, 'Góc M và N cùng 50°, hai cạnh bên vạch.', 'Angles M and N both 50°, legs marked.', 'Góc đáy bằng nhau ⇒ tam giác cân.', 'Equal base angles force an isosceles triangle.'),
          tile(figEquilateral, 'Tam giác đều với ba góc 60°.', 'An equilateral triangle, three 60° angles.', 'Cân có một góc 60° thì đều.', 'One 60° angle turns it equilateral.'),
          tile(figBisect, 'd qua trung điểm O, vuông góc AB.', 'Line d through midpoint O, square to AB.', 'M trên trung trực ⇔ MA = MB.', 'M lies on it exactly when MA = MB.'),
          tile(figCompass, 'Hai cung tròn tâm A, tâm B gặp nhau.', 'Two equal arcs from A and B meeting.', 'Hai cung cùng bán kính cho MN.', 'Equal arcs give the line MN.')
        ],
        links: [
          { lesson: 'm7-congruent-triangles', note: q('Tính chất tam giác cân dùng c.c.c (△ABD = △ACD); tính chất trung trực dùng c.g.c (△OMA = △OMB).', 'The isosceles property uses SSS (△ABD = △ACD); the bisector property uses SAS (△OMA = △OMB).') },
          { lesson: 'm7-angles', note: q('Tổng ba góc 180° chia phần còn lại cho hai góc đáy; góc bẹt 180° chứng minh MO vuông góc AB.', 'The 180° angle sum splits the rest between base angles; the straight angle proves MO square to AB.') },
          { lesson: 'm7-right-triangle-congruence', note: q('Bài trước gặp tam giác vuông bất kì; hôm nay góc đỉnh 90° cho đúng tam giác vuông cân hai góc nhọn 45°.', 'The previous lesson dealt with right triangles in general; here a 90° apex gives the special right isosceles triangle with two 45° angles.') },
          { lesson: 'm7-triangle-sides', note: q('Bài quan hệ cạnh – góc sẽ giải thích vì sao cạnh huyền dài nhất; hôm nay chỉ cần tổng ba góc.', 'The later sides-and-angles lesson explains the longest side; today the angle sum is enough.') }
        ]
      },
      /* 5 ---------------------------------------------------------------- */
      practice: { questions: [
        ask('p-parts', 'explain', '△MNP cân tại P. Phát biểu nào nói đúng tên các yếu tố?', 'Triangle MNP is isosceles at P. Which statement names the parts correctly?', [
          option('MN là cạnh đáy, PM và PN là hai cạnh bên.', 'MN is the base; PM and PN are the legs.', 'Cân tại P nghĩa là hai cạnh đi ra từ P bằng nhau, cạnh còn lại là MN.', 'Isosceles at P means the two sides leaving P are equal, so the odd one out is MN.', true),
          option('MP là cạnh đáy, PN và NM là hai cạnh bên.', 'MP is the base; PN and NM are the legs.', 'Cạnh đáy là cạnh đối diện, không chạm vào đỉnh cân P. Con kiểm tra lại tên ba cạnh nhé.', 'The base is the side opposite apex P, not touching it. Check the names of the three sides again.'),
          option('Ba cạnh đều gọi là cạnh bên vì tam giác cân có hai cạnh bằng nhau.', 'All three sides are called legs since two sides are equal.', 'Tên gọi phân biệt cặp cạnh bằng nhau với cạnh còn lại.', 'The names separate the equal pair from the remaining side.')
        ], 'Đỉnh cân là nơi hai cạnh bằng nhau gặp nhau; cạnh đáy và góc ở đỉnh đặt tên theo đỉnh ấy.', 'The apex is where the equal legs meet; base and apex angle are named from it.',
          pic(figPlainMNP, 'Tam giác MNP, đỉnh P ở trên, M và N ở dưới, chưa có dấu hay số đo nào.', 'Triangle MNP with P on top and M, N at the bottom, no marks or measures.')),
        ask('p-myth', 'find-error', 'Hà viết: "△ABC cân tại A nên ba góc của nó bằng nhau." Bạn ấy sai chỗ nào?', 'Ha wrote: "Triangle ABC is isosceles at A, so all three of its angles are equal." Where is she wrong?', [
          option('Sai ở cụm "cân tại A", phải nói cân tại B.', 'The phrase "isosceles at A" is wrong; it should say at B.', 'Nếu AB = AC thì đỉnh cân đúng là A.', 'If AB = AC then A really is the apex.'),
          option('Chỉ hai góc ở đáy bằng nhau; góc đỉnh bằng nữa khi tam giác đều.', 'Only the two base angles match; the apex matches too in an equilateral triangle.', 'Với góc đỉnh 30°, hai góc đáy là 75° chứ không phải 30°.', 'With a 30° apex the base angles are 75°, not 30°.', true),
          option('Tam giác cân luôn có ba góc bằng nhau, nên bạn Hà viết hoàn toàn đúng.', 'An isosceles triangle always has three equal angles, so Ha wrote that correctly.', 'Điều đó cần thêm giả thiết ba cạnh bằng nhau.', 'That needs the stronger condition of three equal sides.')
        ], 'Hai góc đáy bằng nhau là điều chắc chắn; góc đỉnh phụ thuộc độ mở của hai cạnh bên.', 'Equal base angles come free; the apex depends on how wide the legs open.'),
        ask('p-apex', 'compute', '△DEF cân tại D có góc ở đáy E bằng 70°. Góc ở đỉnh D bằng bao nhiêu?', 'Triangle DEF is isosceles at D with base angle E = 70°. What is the apex angle D?', [
          option('40°', '40°', 'Hai góc đáy cộng 140°, góc đỉnh là 180° − 140°.', 'The base angles total 140°, leaving 180° − 140° for the apex.', true),
          option('70°', '70°', 'Góc đỉnh chỉ bằng góc đáy khi mỗi góc 60°.', 'The apex matches a base angle only when every angle is 60°.'),
          option('110°', '110°', '110° đến từ 180° − 70°, tức bỏ sót góc đáy thứ hai.', '110° comes from 180° − 70°, forgetting the second base angle.')
        ], 'Góc đáy F cũng 70° vì tam giác cân, nên góc đỉnh còn 40°.', 'Angle F is 70° as well, so 40° remains for D.',
          pic(figPractice, 'Tam giác DEF có DE và DF mỗi cạnh một vạch ghi 4, góc E ghi 70°, góc D và F để hỏi.', 'Triangle DEF with DE = DF = 4 marked, angle E labelled 70°, and D and F left open.')),
        ask('p-base', 'what-if', 'Giữ nguyên hai cạnh bên 5 cm, mở góc ở đỉnh to thêm. Hai góc ở đáy thay đổi thế nào?', 'Keeping both legs at 5 cm, you open the apex wider. What happens to the two base angles?', [
          option('Cả hai nhỏ lại nhưng vẫn bằng nhau.', 'Both shrink together and stay equal.', 'Tổng ba góc cố định 180°, góc đỉnh lớn lên thì phần cho hai đáy nhỏ đi.', 'The angle sum stays 180°, so a bigger apex leaves less for the base pair.', true),
          option('Cả hai lớn lên vì tam giác rộng ra.', 'They grow since the triangle widens.', 'Đáy dài ra thật, nhưng hai góc đáy lại nhỏ đi khi đỉnh mở rộng.', 'The base does lengthen, but the base angles narrow as the apex opens.'),
          option('Một góc tăng thêm, một góc giảm đi.', 'One grows while the other shrinks.', 'Hai cạnh bên vẫn bằng nhau nên nếp gấp còn nguyên, hai góc đáy vẫn khít nhau.', 'Equal legs keep the fold intact, so the base angles stay matched.')
        ], 'Góc đáy = (180° − góc đỉnh) : 2, nên góc đỉnh tăng thì góc đáy giảm đều ở cả hai phía.', 'A base angle is (180° − apex) ÷ 2, so raising the apex lowers both halves together.',
          pic(figFold, 'Tam giác ABC cân tại A với góc đỉnh 30° và hai góc đáy 75°.', 'Triangle ABC isosceles at A, apex 30°, each base angle 75°.')),
        { id: 'p-eq', type: 'mcq', kind: 'predict',
          prompt: q('△ABC cân tại A và có một góc bằng 60°. Kết luận nào chắc chắn đúng?', 'Triangle ABC is isosceles at A and one angle is 60°. Which conclusion is certain?'),
          options: [
            option('△ABC là tam giác đều (ba góc cùng 60°).', 'Triangle ABC is equilateral (all three 60°).', '60° ở đáy thì đáy kia 60°, đỉnh 60°; 60° ở đỉnh thì hai đáy cũng 60°.', 'A 60° base angle gives another 60° base and a 60° apex; a 60° apex also leaves two 60° base angles.', true),
            option('△ABC là tam giác vuông cân tại A.', 'ABC is a right isosceles triangle at A.', 'Vuông cân cần góc đỉnh 90°, không phải 60°.', 'A right isosceles triangle needs a 90° apex.'),
            option('Chưa kết luận được vì chưa biết 60° là góc nào.', 'Nothing is decided until we know which angle is 60°.', 'Cả hai trường hợp đều dẫn về ba góc 60°.', 'Either case still lands on three 60° angles.')
          ],
          explain: q('Tam giác cân có một góc 60° luôn đều, dù 60° là góc đỉnh hay góc đáy.', 'An isosceles triangle with one 60° angle is equilateral wherever that angle sits.') },
        { id: 'p-multi', type: 'multi', kind: 'explain',
          prompt: q('△ABC cân tại A có góc đỉnh 40°. Chọn **tất cả** khẳng định đúng.', 'Triangle ABC is isosceles at A with a 40° apex. Choose **all** true statements.'),
          options: [
            option('Góc B và góc C cùng bằng 70°.', 'Angles B and C are both 70°.', '180° − 40° = 140°, chia đôi cho hai góc đáy.', '180° − 40° = 140°, shared equally by the base angles.', true),
            option('Nếu D là trung điểm BC thì AD vuông góc BC.', 'If D is the midpoint of BC then AD is square to BC.', '△ABD = △ACD nên góc ADB = ADC, mà hai góc ấy kề bù.', 'Congruent halves give equal angles ADB and ADC, and those two form a straight angle.', true),
            option('Tam giác ABC cũng là tam giác đều.', 'Triangle ABC is also equilateral.', 'Đều cần ba góc 60°, ở đây có góc 40°.', 'Equilateral needs three 60° angles; this one has a 40°.'),
            option('Góc A là góc ngoài tại đỉnh của tam giác.', 'Angle A is an exterior angle at the apex.', 'Góc tạo bởi hai cạnh của tam giác là góc trong.', 'An angle built from two sides of the triangle is interior.')
          ],
          explain: q('Biết góc đỉnh của tam giác cân suy ra cả hai góc đáy và cả nếp gấp AD.', 'One apex angle gives both base angles and the fold line AD.'),
          figure: pic(figAsk, 'Tam giác ABC cân tại A, góc đỉnh 40°, hai góc đáy ghi dấu hỏi, nét đứt AD.', 'Triangle ABC isosceles at A, a 40° apex, both base angles marked with a question mark, dashed line AD.') },
        Object.assign(ask('p-connect', 'connect', 'Vì sao góc ở đáy của tam giác cân **luôn nhọn**, còn góc ở đỉnh thì có thể tù?', 'Why is a base angle of an isosceles triangle **always acute**, while the apex can be obtuse?', [
          option('Vì hai góc đáy bằng nhau và cộng lại chưa tới 180°.', 'The two base angles are equal and together stay below 180°.', 'Mỗi góc đáy bằng nửa của một tổng nhỏ hơn 180°, nên luôn dưới 90°.', 'Each base angle is half of a sum under 180°, so it stays below 90°.', true),
          option('Vì cạnh đáy của tam giác cân bao giờ cũng ngắn hơn cạnh bên.', 'Because the base of an isosceles triangle is always shorter than a leg.', 'Cạnh đáy có thể dài hơn cạnh bên, ví dụ đáy 6 cm với cạnh bên 4 cm.', 'The base can beat a leg, say base 6 with legs 4.'),
          option('Vì mọi tam giác cân đều có một góc vuông.', 'Because every isosceles triangle has a right angle.', 'Chỉ tam giác vuông cân mới có góc 90° ở đỉnh.', 'Only the right isosceles triangle has a 90° angle.')
        ], 'Hai góc đáy bằng nhau và nhỏ hơn 90°; góc đỉnh có thể nhọn, vuông hoặc tù.', 'Two equal base angles stay under 90°; the apex may be acute, right or obtuse.'), { kind: 'connect', figure: { svg: "<svg viewBox=\"0 0 400 504\" role=\"img\" aria-label=\"Sơ đồ nối tổng ba góc tam giác 180° với góc ở đáy của tam giác cân\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"247\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Tổng ba góc =</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"76\" font-size=\"22\">180°</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"99\" font-size=\"18\">Earlier: Angle sum = 180°</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"133\" font-size=\"24\">2 · (góc đáy) + góc đỉnh =</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"163\" font-size=\"24\">180°</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"188\" font-size=\"19\">2 · (base angle) + apex angle = 180°</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"220\" font-size=\"22\">Hai góc ở đáy bằng nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"243\" font-size=\"18\">Base angles are equal</text></g><path d=\"M200,267 L200,295 M193,286 L200,295 L207,286\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"301\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"335\" font-size=\"22\">Suy ra góc ở đáy</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"358\" font-size=\"18\">Therefore base angle</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"392\" font-size=\"24\">2 · góc đáy &lt; 180° ⇒ &lt; 90°</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"417\" font-size=\"19\">2 · base angle &lt; 180° ⇒ &lt; 90°</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"449\" font-size=\"22\">Góc ở đáy luôn là góc nhọn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"472\" font-size=\"18\">Base angles are always acute</text></g></svg>", alt: {"vi":"Vì tổng hai góc ở đáy bằng nhau luôn nhỏ hơn 180°, mỗi góc ở đáy phải nhỏ hơn 90° (luôn nhọn).","en":"Since two equal base angles sum to less than 180°, each base angle must be less than 90° (acute)."} } })
      ] },
      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Mái nhà, nẹp giá sách, miếng bánh cắt đôi: chỗ nào có hai cạnh bằng nhau là chỗ đó gấp được làm hai nửa khớp nhau.', 'Roofs, shelf braces, a cake cut in half: wherever two sides match, the shape folds into two matching pieces.'),
        figure: pic(figDrill, 'Hai tam giác có đáy BC dài bằng nhau và cùng chiều cao: tam giác trái đỉnh A nằm chính giữa, tam giác phải đỉnh A\' lệch sang phải.', 'Two triangles with bases BC of the same length and the same height: the left apex A sits above the middle, the right apex A\' leans off to one side.'),
        questions: [
          ask('a-fold', 'real-world', 'Hai tam giác trong hình có đáy BC dài bằng nhau và chiều cao bằng nhau. Vì sao chỉ tam giác ABC mới gấp khít theo đường cao hạ từ đỉnh?', 'The two triangles have bases BC of the same length and the same height. Why does only ABC fold exactly along the height from its apex?', [
            option('Vì đỉnh A nằm ngay trên trung trực của BC, nên AB = AC.', 'Apex A sits on the perpendicular bisector of BC, so AB = AC.', 'Đúng vị trí ấy cho hai cạnh bên bằng nhau và nếp gấp vuông góc.', 'That position gives equal legs and a square fold line.', true),
            option('Vì tam giác ABC có chu vi nhỏ hơn.', 'Because ABC has the smaller perimeter.', 'Chu vi nhỏ hay to không quyết định việc gấp khít.', 'Perimeter size says nothing about folding.'),
            option('Vì đường cao hạ từ đỉnh nào cũng là trục đối xứng của tam giác.', 'Because the height from any vertex is an axis of symmetry of the triangle.', 'Đường cao hạ từ đỉnh lệch của tam giác phải không chia đôi đáy.', 'The height from the off-centre apex does not split the base.')
          ], 'A nằm trên trung trực BC nên đường cao từ A chính là trung trực đó: chân là trung điểm và AB = AC.', 'A lies on the perpendicular bisector of BC, so the height from A is that bisector: its foot is the midpoint and AB = AC.'),
          ask('a-missing', 'what-if', 'Một bạn nói: "Cứ vẽ đường thẳng đi qua trung điểm của BC thì đó là trục đối xứng của tam giác." Nếu đỉnh A\' lệch sang phải thì sao?', 'A classmate says: "Any line through the midpoint of BC is an axis of symmetry." What if apex A\' leans right?', [
            option('Vẫn là trục đối xứng vì trung điểm chia đôi đáy.', 'It is still an axis, since the midpoint splits the base.', 'Qua trung điểm mới là một điều kiện; trục còn phải vuông góc với BC và đi qua đỉnh.', 'Passing through the midpoint is only one condition; the axis must also be perpendicular to BC and pass through the apex.'),
            option('Không, vì A\' không nằm trên đường trung trực BC.', 'No, A\' does not lie on the perpendicular bisector of BC.', 'Đường nối A\' với trung điểm không vuông góc BC, còn trung trực BC lại không qua A\'. Gấp theo đường nào hai nửa cũng lệch.', 'The line from A\' to the midpoint is not perpendicular to BC, and the bisector of BC misses A\'. Either fold leaves the halves offset.', true),
            option('Không phải trục đối xứng vì tam giác phải nhỏ hơn.', 'It is not an axis because the right triangle is smaller.', 'Hai tam giác có đáy và chiều cao như nhau; vấn đề nằm ở vị trí đỉnh A\', không ở kích thước.', 'Both have the same base length and height; the problem is where A\' sits, not the size.')
          ], 'Không: trục phải là trung trực của BC và đi qua đỉnh; A\' không nằm trên trung trực BC.', 'No: the axis must be the perpendicular bisector of BC and pass through the apex; A\' is not on that bisector.'),
          ask('a-cake', 'find-error', 'Mẹ cắt miếng bánh hình tam giác cân bằng hai theo nếp gấp. Lan bảo: "Nếp gấp ấy đi từ góc ở đáy tới cạnh đối diện." Đúng không?', 'Mum cuts an isosceles cake in half along the fold. Lan says: "That fold runs from a base angle to the opposite side." Right?', [
            option('Đúng, vì nếp gấp nào cũng xuất phát từ một góc.', 'Right, since every fold starts at a corner.', 'Nếp gấp của tam giác cân đi từ góc ở đỉnh, không phải góc ở đáy.', 'The fold of an isosceles triangle starts at the apex angle, not a base angle.'),
            option('Sai: nếp gấp đi từ đỉnh cân tới trung điểm đáy.', 'Wrong: the fold joins the apex to the base midpoint.', 'Đó là đoạn AD trong hình, đồng thời là một phần trung trực của BC.', 'That is the segment AD in the picture, part of the bisector of BC.', true),
            option('Sai: tam giác cân không cắt đôi bằng nhau được.', 'Wrong: an isosceles triangle cannot be halved evenly.', 'Chính vì cân nên hai nửa ABD và ACD mới bằng nhau.', 'Being isosceles is exactly why ABD and ACD match.')
          ], 'Nếp gấp là đoạn từ đỉnh cân xuống trung điểm đáy, nên hai mảnh bằng nhau từng cạnh một.', 'The fold runs from the apex to the base midpoint, so the pieces match side by side.'),
          ask('a-roof', 'explain', 'Trên bản vẽ 1 : 100, nền AB ngang 4 cm; đỉnh C đặt trên trung trực của AB, cao 5 cm. Hai mái CA và CB có dài bằng nhau không?', 'On the 1 : 100 plan the floor AB is 4 cm wide; the peak C sits on the perpendicular bisector of AB, 5 cm up. Are the rafters CA and CB equal?', [
            option('Bằng nhau, vì C nằm trên trung trực của AB.', 'Yes, because C lies on the perpendicular bisector of AB.', 'Điểm trên trung trực cách đều hai mút, nên CA = CB mà không cần đo.', 'A point on the bisector is equally far from both ends, so CA = CB with no measuring.', true),
            option('Bằng nhau, và mỗi mái dài đúng 5 cm.', 'Yes, and each rafter is exactly 5 cm long.', 'Hai mái bằng nhau là đúng, nhưng 5 cm là chiều cao đo thẳng đứng từ C xuống nền, không phải độ dài mái.', 'They are equal, but 5 cm is the height measured straight down from C, not the length of a rafter.'),
            option('Chưa biết được, phải lấy thước đo từng mái rồi so.', 'We cannot tell yet; each rafter must be measured with a ruler.', 'Không cần đo: C nằm trên trung trực nên cách đều A và B.', 'No ruler needed: C is on the bisector, so it is equally far from A and B.')
          ], 'C nằm trên trung trực của nền nên cách đều hai mút A, B: CA = CB, mái tự cân.', 'C is on the perpendicular bisector of the floor, so it is equally far from A and B: CA = CB and the roof balances.',
            pic(figRoofAsk, 'Mái nhà CAB: nét đứt đỏ từ C vuông góc xuống trung điểm nền AB, ghi cao 5 cm và ngang 4 cm.', 'The roof CAB: a red dashed line from C meets the floor AB at a right angle at its midpoint, labelled height 5 cm and width 4 cm.'))
        ],
        mission: q('Cắt một dải giấy, đánh dấu hai đầu A và B, gấp sao cho A trùng B rồi kẻ theo nếp gấp. Đo xem nếp gấp có cắt AB tại trung điểm và tạo góc vuông không.', 'Cut a paper strip, mark the ends A and B, fold so that A lands on B, then draw along the crease. Check whether the crease crosses AB at its middle and makes a right angle.')
      },
      /* 7 ---------------------------------------------------------------- */
      review: { cards: [
        { id: 'parts', front: q('Trong △ABC cân tại A, cạnh nào là cạnh đáy, góc nào là góc ở đỉnh?', 'In isosceles triangle ABC at A, which side is the base and which angle is the apex angle?'), back: q('Cạnh đáy là BC, góc ở đỉnh là góc A; AB và AC là hai cạnh bên.', 'The base is BC, the apex angle is A; AB and AC are the legs.'), figure: pic(figNames, 'Tam giác ABC cân tại A với các nhãn cạnh bên, cạnh đáy.', 'Triangle ABC isosceles at A with leg and base labels.') },
        { id: 'property', front: q('Vì sao hai góc ở đáy của tam giác cân bằng nhau?', 'Why are the two base angles of an isosceles triangle equal?'), back: q('Gọi D là trung điểm BC thì △ABD = △ACD (c.c.c), nên góc B = góc C.', 'With D the midpoint of BC, △ABD = △ACD by SSS, so angle B = angle C.'), figure: pic(figFold, 'Nếp gấp AD và hai góc đáy tô màu giống nhau.', 'Fold line AD with the two base angles shaded alike.') },
        { id: 'converse', front: q('Muốn kết luận một tam giác cân từ góc, cần biết gì?', 'What angle fact is enough to prove a triangle isosceles?'), back: q('Hai góc bằng nhau thì hai cạnh đối diện chúng bằng nhau, tức tam giác cân.', 'Equal angles face equal sides, so the triangle is isosceles.'), figure: pic(figConverse, 'Tam giác MNP có hai góc 50° và hai cạnh bên đánh vạch.', 'Triangle MNP with two 50° angles and marked legs.') },
        { id: 'equilateral', front: q('Tam giác cân có một góc 60° thì trở thành tam giác gì?', 'What does an isosceles triangle with one 60° angle become?'), back: q('Tam giác đều: ba cạnh bằng nhau và ba góc cùng 60°.', 'An equilateral triangle: three equal sides and three 60° angles.'), figure: pic(figEquilateral, 'Tam giác đều cạnh 4 với ba góc 60°.', 'An equilateral triangle of side 4 with three 60° angles.') },
        { id: 'right-iso', front: q('Tam giác vuông cân có các góc bằng bao nhiêu?', 'What are the angles of a right isosceles triangle?'), back: q('Một góc 90° ở đỉnh và hai góc nhọn 45°; hai cạnh bên là hai cạnh góc vuông.', 'A 90° apex and two 45° acute angles; the equal legs are the sides around the right angle.'), figure: pic(figRightIso, 'Tam giác vuông cân tại A, ô vuông ở đỉnh, hai góc đáy 45°.', 'Right isosceles triangle at A with a square mark and two 45° base angles.') },
        { id: 'bisector', front: q('Đường trung trực của đoạn thẳng AB là đường như thế nào?', 'What exactly is the perpendicular bisector of segment AB?'), back: q('Đường thẳng vuông góc với AB tại trung điểm của nó; nó cũng là trục đối xứng của AB.', 'The line square to AB at its midpoint; it is also the axis of symmetry of AB.'), figure: pic(figBisect, 'Đường d qua trung điểm O, vuông góc AB, điểm M trên d.', 'Line d through midpoint O, square to AB, with M on d.') },
        { id: 'not-bisector', front: q('Một đường vuông góc với AB nhưng không đi qua trung điểm có phải trung trực không?', 'Is a line square to AB but missing its midpoint a perpendicular bisector?'), back: q('Không. Khi ấy điểm trên đường đó không cách đều A và B, ví dụ MA lớn hơn MB.', 'No. Then its points are not equally far from A and B, for instance MA exceeds MB.'), figure: pic(figNotBisect, 'Đường đỏ vuông góc AB tại B, đoạn MA dài hơn MB.', 'Red line square to AB at B, with MA longer than MB.') },
        { id: 'compass', front: q('Vì sao hai cung tròn cùng bán kính vẽ từ A và B cho đúng đường trung trực?', 'Why do two equal arcs from A and B give exactly the perpendicular bisector?'), back: q('Hai giao điểm M, N đều cách đều A và B, nên MN vuông góc AB tại trung điểm. Bán kính phải lớn hơn nửa AB.', 'Both crossings M and N are equally far from A and B, so MN is square to AB at its midpoint. The radius must exceed half of AB.'), figure: pic(figCompass, 'Hai cung tròn tâm A và tâm B gặp nhau tại M, nối MN nét đứt.', 'Two equal arcs centred at A and B meeting at M, with dashed MN.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-isosceles", {
 "figures": {
  "a-cake": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff7ed\"/><polygon points=\"72,182 184,36 296,182\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"3\"/><line x1=\"123.2\" y1=\"105.3\" x2=\"132.8\" y2=\"112.7\" stroke=\"#dc2626\" stroke-width=\"2\"/><line x1=\"235.2\" y1=\"112.7\" x2=\"244.8\" y2=\"105.3\" stroke=\"#dc2626\" stroke-width=\"2\"/><line x1=\"72\" y1=\"182\" x2=\"242\" y2=\"112\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-dasharray=\"6,4\"/><text x=\"184\" y=\"28\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">A</text><text x=\"56\" y=\"194\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"312\" y=\"194\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">C</text><g class=\"bi-svg\"><text class=\"vi\" x=\"316\" y=\"76\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Nếp cắt Lan</text><text class=\"en\" x=\"316\" y=\"95\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">Lan cut</text></g></svg>",
   "alt": {
    "vi": "Miếng bánh tam giác cân ABC tại A có đường cắt nét đứt đi từ B sang cạnh AC.",
    "en": "Isosceles cake slice ABC with equal sides AB, AC and a dashed cut from B to AC."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-iso-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi tam giác vào đúng loại (nối tổng ba góc tam giác với tính chất tam giác cân và đều).",
     "en": "Sort each triangle into the right type using angle sums and isosceles properties."
    },
    "explain": {
     "vi": "Tìm góc thứ ba bằng 180° trừ hai góc đã biết giúp nhận ra ngay tam giác có hai góc bằng nhau (cân) hay ba góc 60° (đều).",
     "en": "Finding the third angle from 180° quickly reveals two equal angles (isosceles) or three 60° angles (equilateral)."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Tam giác cân không đều",
       "en": "Isosceles (not equilateral)"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Tam giác đều",
       "en": "Equilateral"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Tam giác thường",
       "en": "Scalene"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Có hai góc 50° và 80°",
       "en": "Has angles 50° and 80°"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"34,114 100,24 166,114\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"66\" y=\"104\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">50°</text><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">80°</text></svg>",
      "alt": {
       "vi": "Tam giác ghi hai góc 50 độ và 80 độ.",
       "en": "Triangle labelled with two angles 50 degrees and 80 degrees."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Góc thứ ba là 180° − 50° − 80° = 50°, có hai góc 50° bằng nhau nên cân.",
       "en": "The third angle is 50°, giving two equal angles, so it is isosceles."
      }
     },
     {
      "text": {
       "vi": "Tam giác cân có góc 60°",
       "en": "Isosceles triangle with one 60° angle"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"40,116 100,22 160,116\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"64.9\" y1=\"65.8\" x2=\"75.1\" y2=\"72.2\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"124.9\" y1=\"72.2\" x2=\"135.1\" y2=\"65.8\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">60°</text></svg>",
      "alt": {
       "vi": "Tam giác cân đánh dấu hai cạnh bằng nhau và một góc 60 độ.",
       "en": "Isosceles triangle with two equal side ticks and one 60 degree angle."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Tam giác cân có bất kì góc nào 60° thì cả ba góc đều là 60°, thành tam giác đều.",
       "en": "Any isosceles triangle with a 60° angle has all three angles 60°, making it equilateral."
      }
     },
     {
      "text": {
       "vi": "Có hai góc 40° và 65°",
       "en": "Has angles 40° and 65°"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"28,112 131.5,25.2 172,112\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"72\" y=\"102\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">40°</text><text x=\"138\" y=\"102\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">65°</text></svg>",
      "alt": {
       "vi": "Tam giác ghi hai góc 40 độ và 65 độ.",
       "en": "Triangle labelled with two angles 40 degrees and 65 degrees."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Góc thứ ba là 75°, ba góc 40°, 65°, 75° khác nhau nên là tam giác thường.",
       "en": "The third angle is 75°; all three angles differ, so it is scalene."
      }
     },
     {
      "text": {
       "vi": "Ba cạnh đều dài 6 cm",
       "en": "All three sides equal 6 cm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"46,112 100,22 154,112\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"50\" y=\"66\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">6</text><text x=\"150\" y=\"66\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">6</text><text x=\"100\" y=\"132\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">6 cm</text></svg>",
      "alt": {
       "vi": "Tam giác có cả ba cạnh đều dài 6 cm.",
       "en": "Triangle with all three sides labelled 6 cm."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Ba cạnh bằng nhau là tam giác đều, có cả ba góc bằng 60°.",
       "en": "Three equal sides define an equilateral triangle with three 60° angles."
      }
     }
    ]
   }
  },
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-fold-order",
    "type": "order",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp các bước gấp tờ bìa tam giác cân ABC (cân tại A) để tìm đúng trục đối xứng của nó.",
     "en": "Order the steps to fold an isosceles triangle cutout ABC (AB = AC) to find its axis of symmetry."
    },
    "explain": {
     "vi": "Trục đối xứng của tam giác cân đi qua đỉnh cân và vuông góc với cạnh đáy tại trung điểm của nó.",
     "en": "An isosceles triangle's axis of symmetry passes through the apex and is the perpendicular bisector of the base."
    },
    "items": [
     {
      "text": {
       "vi": "Tìm đỉnh cân A trước",
       "en": "Find apex A with two equal sides"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"42,116 100,30 158,116\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"66\" y1=\"69.6\" x2=\"76\" y2=\"76.4\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"124\" y1=\"76.4\" x2=\"134\" y2=\"69.6\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"100\" cy=\"30\" r=\"14\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"124\" y=\"34\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"28\" y=\"122\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">B</text><text x=\"172\" y=\"122\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">C</text></svg>",
      "alt": {
       "vi": "Miếng bìa ΔABC đánh dấu AB bằng AC và khoanh tròn đỉnh cân A.",
       "en": "Cardboard ΔABC with AB equal AC and apex A circled."
      }
     },
     {
      "text": {
       "vi": "Gấp sao cho B trùng C",
       "en": "Fold so vertex B meets vertex C"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"42,112 100,24 158,112\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M52,102 Q100,64 146,102\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\"/><polygon points=\"150,106 138,104 146,94\" fill=\"#475569\"/><text x=\"28\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"172\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">C</text></svg>",
      "alt": {
       "vi": "Mũi tên cong gập đỉnh B chồng khít lên đỉnh C.",
       "en": "Curved arrow folding vertex B onto vertex C."
      }
     },
     {
      "text": {
       "vi": "Miết nếp gấp qua đỉnh A",
       "en": "Crease neatly through apex A"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"42,114 100,24 158,114\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"100\" y1=\"24\" x2=\"100\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"3\" stroke-dasharray=\"6,4\"/><text x=\"100\" y=\"18\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">A</text></svg>",
      "alt": {
       "vi": "Đường nếp gấp thẳng đứng từ đỉnh A xuống cạnh đáy BC.",
       "en": "Vertical crease line straight down from apex A to base BC."
      }
     },
     {
      "text": {
       "vi": "Mở ra: trung trực đáy BC",
       "en": "Unfold: crease is perpendicular bisector of BC"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"42,114 100,24 158,114\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"100\" y1=\"24\" x2=\"100\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M110,114 L110,104 L100,104\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"71\" y1=\"108\" x2=\"71\" y2=\"120\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"129\" y1=\"108\" x2=\"129\" y2=\"120\" stroke=\"#64748b\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Nếp gấp có kí hiệu vuông góc và hai đoạn đáy bằng nhau.",
       "en": "Crease line with right-angle box and equal base half ticks."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Trước hết phải chọn đúng đỉnh cân A nơi hai cạnh bằng nhau gặp nhau.",
     "en": "First locate apex A where the two equal sides meet."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Nam nói: \"Tam giác cân có một góc 50° thì hai góc còn lại chắc chắn là 50° và 80°.\" Nam nói đúng hay sai? Con giải thích bằng cách chỉ ra hai trường hợp.",
   "en": "Nam says: \"If an isosceles triangle has a 50° angle, the other two must be 50° and 80°.\" Is Nam right? Explain with both cases."
  },
  "points": [
   {
    "vi": "Góc 50° có thể là góc ở đáy hoặc là góc ở đỉnh của tam giác cân",
    "en": "The 50° angle can be either a base angle or the apex angle"
   },
   {
    "vi": "Nếu 50° ở đáy thì hai góc kia là 50° và 80°; nếu 50° ở đỉnh thì hai góc đáy là 65° và 65°",
    "en": "If 50° is at the base, others are 50° and 80°; if at the apex, base angles are 65° and 65°"
   },
   {
    "vi": "Nam sai vì bỏ sót trường hợp góc 50° nằm ở đỉnh cân",
    "en": "Nam is wrong because he missed the case where 50° is the apex angle"
   }
  ],
  "model": {
   "vi": "Nam sai vì chưa rõ 50° là góc ở đáy hay ở đỉnh. Nếu 50° là góc đáy thì góc kia là 50° và 80°. Nếu 50° là góc đỉnh thì hai góc đáy đều bằng (180° − 50°) : 2 = 65°.",
   "en": "Nam is wrong because 50° could be at the base or apex. At the base, the other angles are 50° and 80°. At the apex, each base angle is (180° - 50°) : 2 = 65°."
  },
  "explain": {
   "vi": "Với góc nhọn trong tam giác cân, luôn xét đủ hai trường hợp: góc đó nằm ở đáy hoặc nằm ở đỉnh cân.",
   "en": "For an acute angle in an isosceles triangle, always check both cases: base angle or apex angle."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><polygon points=\"116,184 200,36 284,184\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"152\" y1=\"106\" x2=\"164\" y2=\"112\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"236\" y1=\"112\" x2=\"248\" y2=\"106\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"88\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#475569\">?</text><text x=\"156\" y=\"170\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#dc2626\">50°</text><text x=\"244\" y=\"170\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#475569\">?</text></svg>",
   "alt": {
    "vi": "Một tam giác cân đánh dấu hai cạnh bằng nhau, một góc 50 độ và hai góc chấm hỏi.",
    "en": "One isosceles triangle with equal-side ticks, one 50 degree angle, and question marks on the other two."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
