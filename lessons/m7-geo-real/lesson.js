/* [Claude] m7-geo-real · Vận dụng hình học vào bài toán thực tiễn (Toán 7, Kết nối tri thức).
 * Yêu cầu cần đạt: T7-HH-5 (giải bài toán có nội dung hình học, vận dụng giải quyết vấn đề thực tiễn liên quan đến hình học).
 * Tham chiếu SGK: CẦN KIỂM SGK (Chương IV Tam giác bằng nhau và Chương IX Quan hệ giữa các yếu tố trong một tam giác, phần bài tập
 *   vận dụng thực tiễn, Luyện tập chung hoặc Hoạt động thực hành trải nghiệm): chưa đối chiếu bài có đo bề rộng sông bằng tam giác bằng nhau.
 * Nội dung nháp do Gemini soạn ("Gemini sua tieng Viet/bai-thieu-cau-de/m7-geo-real.md", ngoài repo), Claude rà và dựng.
 * Ý tham khảo: IM 6–8 lớp 7 (đo gián tiếp, đường vuông góc ngắn nhất, ghép khung tam giác), chỉ lấy ý. Spec: docs/spec-lop7/m7-geo-real.md.
 * Hình tự vẽ, đúng tỉ lệ: tam giác cân dựng từ góc đáy bằng lượng giác; đoạn thẳng theo một tỉ lệ px/m cho mỗi hình. Cỡ chữ ≥ 18.
 */
(function (root) {
  'use strict';

  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626', MUTED = '#64748b', WATER = '#bfdbfe';
  var L = { size: 20, weight: 800, fill: INK };

  function b(vi, en) { return { vi: vi, en: en }; }
  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: b(vi, en), feedback: b(fbVi, fbEn) };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, vi, en, options, whyVi, whyEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: b(vi, en), options: options, explain: b(whyVi, whyEn) };
    if (figure) x.figure = figure;
    return x;
  }
  function card(id, vi, en, backVi, backEn) { return { id: id, front: b(vi, en), back: b(backVi, backEn) }; }
  function f1(x) { return Math.round(x * 10) / 10; }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function line(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>'; }
  function dot(x, y, c) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="4.5" fill="' + (c || INK) + '"/>'; }
  function lab(x, y, s, o2) { return T(f1(x), f1(y), s, s, o2 || L); }
  /** right-angle mark at (x,y) with legs going along (ux,uy) and (vx,vy) (unit vectors) */
  function sq(x, y, ux, uy, vx, vy) { var s = 12; return '<path d="M' + f1(x + ux * s) + ',' + f1(y + uy * s) + ' L' + f1(x + ux * s + vx * s) + ',' + f1(y + uy * s + vy * s) + ' L' + f1(x + vx * s) + ',' + f1(y + vy * s) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>'; }
  /** n small ticks across segment (x1,y1)-(x2,y2) at its middle (equal-length marks) */
  function ticks(x1, y1, x2, y2, n) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy), ux = dx / len, uy = dy / len, s = '';
    for (var i = 0; i < n; i++) { var off = (i - (n - 1) / 2) * 6, cx = mx + ux * off, cy = my + uy * off; s += line(cx - uy * 8, cy + ux * 8, cx + uy * 8, cy - ux * 8, RED, 2.5); }
    return s;
  }

  /* ---------- đo bề rộng sông: B, C, D trên bờ; A bên kia sông; E dưới D; A, C, E thẳng hàng. Tỉ lệ 3 px/m (AB = 35 m, BC = DC = 20 m). ---------- */
  function river(o2) {
    o2 = o2 || {};
    var n = o2.names || ['A', 'B', 'C', 'D', 'E'], k = 3, bank = 128, xB = 100, xC = xB + 20 * k, xD = xC + 20 * k, yA = bank - 35 * k, yE = bank + 35 * k, s = '';
    s += '<rect x="0" y="' + (yA + 8) + '" width="400" height="' + (bank - yA - 16) + '" fill="' + WATER + '"/>';
    s += line(20, bank, 380, bank, MUTED, 2) + line(xB, yA, xB, bank, BLUE, 4) + line(xB, bank, xD, bank, INK, 3);
    s += line(xB, yA, xE(), yE, MUTED, 2.5, true) + line(xD, bank, xD, yE, o2.deColor || ORANGE, 4);
    function xE() { return xD; }
    s += sq(xB, bank, 1, 0, 0, -1) + sq(xD, bank, -1, 0, 0, 1);
    if (o2.equal !== false) s += ticks(xB, bank, xC, bank, 1) + ticks(xC, bank, xD, bank, 1);
    s += dot(xB, yA) + dot(xB, bank) + dot(xC, bank) + dot(xD, bank) + dot(xD, yE);
    s += lab(xB - 18, yA + 6, n[0]) + lab(xB - 22, bank + 22, n[1]) + lab(xC - 4, bank + 24, n[2]) + lab(xD + 18, bank - 8, n[3]) + lab(xD + 18, yE + 6, n[4]);
    if (o2.ab) s += T(xB - 16, yA + 60, o2.ab, o2.ab, { size: 20, weight: 800, fill: BLUE, anchor: 'end' });
    if (o2.bc) s += lab((xB + xC) / 2 - 10, bank + 26, o2.bc);
    if (o2.dc) s += lab((xC + xD) / 2, bank - 10, o2.dc);
    if (o2.de) s += T(xD + 14, bank + 66, o2.de, o2.de, { size: 20, weight: 800, fill: ORANGE, anchor: 'start' });
    if (o2.angle) s += '<path d="M' + f1(xC - 16 * 0.496) + ',' + f1(bank - 16 * 0.868) + ' A16,16 0 0,0 ' + (xC - 16) + ',' + bank + '" fill="none" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<path d="M' + f1(xC + 16 * 0.496) + ',' + f1(bank + 16 * 0.868) + ' A16,16 0 0,0 ' + (xC + 16) + ',' + bank + '" fill="none" stroke="' + GREEN + '" stroke-width="3"/>';
    return pic(s, yE + 22);
  }
  /* ---------- hồ: AC và BD cắt nhau tại O, OA = OC, OB = OD ---------- */
  function pond(o2) {
    o2 = o2 || {};
    var A = [100, 40], B = [300, 40], O = [200, 120], C = [300, 200], D = [100, 200], s = '';
    s += '<ellipse cx="200" cy="40" rx="70" ry="26" fill="' + WATER + '"/>';
    s += line(A[0], A[1], B[0], B[1], BLUE, 3, true) + line(A[0], A[1], C[0], C[1]) + line(B[0], B[1], D[0], D[1]) + line(D[0], D[1], C[0], C[1], ORANGE, 4);
    s += ticks(A[0], A[1], O[0], O[1], 1) + ticks(O[0], O[1], C[0], C[1], 1) + ticks(B[0], B[1], O[0], O[1], 2) + ticks(O[0], O[1], D[0], D[1], 2);
    [A, B, O, C, D].forEach(function (p) { s += dot(p[0], p[1]); });
    s += lab(82, 46, 'A') + lab(318, 46, 'B') + lab(200, 150, 'O') + lab(318, 208, 'C') + lab(82, 208, 'D');
    s += lab(200, 92, o2.ab || 'AB = ?', { size: 20, weight: 800, fill: BLUE }) + lab(200, 226, o2.cd || 'CD', { size: 20, weight: 800, fill: ORANGE });
    return pic(s, 240);
  }
  /* ---------- tam giác cân ABC đỉnh A: đáy BC dài 240 px, góc đáy beta (độ) ---------- */
  function iso(beta, o2) {
    o2 = o2 || {};
    var xB = 80, xC = 320, y = 200, h = 120 * Math.tan(beta * Math.PI / 180), A = [200, y - h], s = '';
    var top = Math.max(0, 40 - A[1]);
    s += '<g transform="translate(0 ' + f1(top) + ')">';
    s += '<path d="M' + xB + ',' + y + ' L' + f1(A[0]) + ',' + f1(A[1]) + ' L' + xC + ',' + y + ' Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    s += ticks(xB, y, A[0], A[1], 1) + ticks(A[0], A[1], xC, y, 1);
    s += lab(A[0], A[1] - 12, 'A') + lab(xB - 16, y + 18, 'B') + lab(xC + 16, y + 18, 'C');
    if (o2.a) s += lab(A[0], A[1] + 36, o2.a, { size: 20, weight: 800, fill: BLUE });
    if (o2.b) s += T(xB + 34, y - 10, o2.b, o2.b, { size: 20, weight: 800, fill: ORANGE, anchor: 'start' });
    if (o2.c) s += T(xC - 34, y - 10, o2.c, o2.c, { size: 20, weight: 800, fill: ORANGE, anchor: 'end' });
    s += '</g>';
    return pic(s, 230 + top);
  }
  /* ---------- đường vuông góc và đường xiên: d ngang, AH ⊥ d. hm: H→M theo m; tỉ lệ k px/m ---------- */
  function perp(o2) {
    var k = o2.k, yd = 180, xH = o2.xH || 140, yA = yd - o2.ah * k, s = '';
    s += line(20, yd, 390, yd, INK, 3) + lab(382, yd - 10, o2.d || 'd');
    s += line(xH, yA, xH, yd, GREEN, 4) + sq(xH, yd, 1, 0, 0, -1);
    (o2.slants || []).forEach(function (m) {
      var xM = xH + m.hm * k;
      s += line(xH, yA, xM, yd, m.color || ORANGE, 4, m.dash) + dot(xM, yd) + lab(xM, yd + 26, m.name);
      if (m.label) s += T(f1((xH + xM) / 2 + (m.hm > 0 ? 18 : -18)), f1((yA + yd) / 2 - 6), m.label, m.label, { size: 20, weight: 800, fill: m.color || ORANGE, anchor: m.hm > 0 ? 'start' : 'end' });
    });
    s += dot(xH, yA) + dot(xH, yd) + lab(xH, yA - 12, o2.a || 'A') + lab(xH - 18, yd + 26, 'H');
    if (o2.ahLabel) s += T(xH - 10, f1((yA + yd) / 2 + 6), o2.ahLabel, o2.ahLabel, { size: 20, weight: 800, fill: GREEN, anchor: 'end' });
    return pic(s, 220);
  }
  /* ---------- ba thanh: đáy c, hai thanh a (trái) và b (phải) nghiêng 12°, không chạm nhau ---------- */
  function bars(a, b2, c, label) {
    var k = 4, x0 = 50, y = 170, t = 12 * Math.PI / 180, s = '';
    s += line(x0, y, x0 + c * k, y, INK, 7) + line(x0, y, x0 + a * k * Math.cos(t), y - a * k * Math.sin(t), BLUE, 7) +
      line(x0 + c * k, y, x0 + c * k - b2 * k * Math.cos(t), y - b2 * k * Math.sin(t), ORANGE, 7);
    s += lab(x0 + c * k / 2, y + 28, c + ' cm') + lab(x0 + 60, y - 40, a + ' cm', { size: 20, weight: 800, fill: BLUE }) + lab(x0 + c * k - 90, y - 52, b2 + ' cm', { size: 20, weight: 800, fill: ORANGE });
    s += lab(200, 40, label, { size: 22, weight: 800, fill: RED });
    return pic(s, 220);
  }

  /* ---------- hình của bài ---------- */
  var figHook = river({ ab: 'AB = ?', bc: '20 m', dc: '20 m', de: '35 m' });
  var figCase = river({ angle: true });
  var figPond = pond({ cd: 'CD' });
  var figPondQ = pond({ cd: 'CD = 42 m' });
  var figRoofEx = iso(52, { a: '76°', b: '52°', c: '52°' });
  var figRoof35 = iso(35, { a: '?', b: '35°' });
  var figRoof120 = iso(30, { a: '120°', b: '?' });
  var figRoof50 = iso(50, { b: '50°', c: '?' });
  var figPerp = perp({ k: 140 / 12, ah: 12, ahLabel: '12 m', slants: [{ hm: 9, name: 'M', label: '15 m' }] });
  var figPerpN = perp({ k: 140 / 12, ah: 12, ahLabel: '12 m', slants: [{ hm: 9, name: 'M', label: '15 m' }, { hm: 4.5, name: 'N', color: BLUE, dash: true }] });
  var figPipe = perp({ k: 140 / 18, ah: 18, a: 'M', d: 'd', xH: 200, ahLabel: '18 m', slants: [{ hm: -16, name: 'P', dash: true }, { hm: 20, name: 'Q', dash: true }] });
  var figBars = bars(30, 40, 75, '30 + 40 < 75');
  var figMap = (function () {   // 2 × 2 ô, mỗi ô một hình thu nhỏ
    function strip(svg) { return svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/<rect width="400"[^>]*\/>/, ''); }
    function cell(x, y, title, inner, ink, sc) {
      return '<rect x="' + x + '" y="' + y + '" width="184" height="196" rx="16" fill="#fff" stroke="' + ink + '" stroke-width="3"/>' +
        T(x + 92, y + 28, title.vi, title.en, { size: 18, weight: 800, fill: ink }) + '<g transform="translate(' + (x + 8) + ' ' + (y + 64) + ') scale(' + sc + ')">' + inner + '</g>';
    }
    var s = '<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="500" fill="#f8fafc"/>';
    s += '<rect x="40" y="12" width="320" height="64" rx="32" fill="#e0e7ff" stroke="' + BLUE + '" stroke-width="3"/>' + T(200, 40, 'Hình học trong thực tiễn', 'Real-world geometry', { size: 22, weight: 800, fill: BLUE });
    s += cell(10, 92, b('Đo gián tiếp', 'Indirect measure'), strip(river({})), BLUE, 0.32);
    s += cell(206, 92, b('Mái nhà cân', 'Isosceles roof'), '<g transform="translate(0 -30)">' + strip(iso(35, {})) + '</g>', ORANGE, 0.42);
    s += cell(10, 298, b('Đường ngắn nhất', 'Shortest path'), '<g transform="translate(0 -20)">' + strip(perp({ k: 140 / 12, ah: 12, slants: [{ hm: 9, name: 'M' }] })) + '</g>', GREEN, 0.42);
    s += cell(206, 298, b('Ghép khung', 'Building frames'), '<g transform="translate(0 -20)">' + strip(bars(30, 40, 75, 'a + b > c')) + '</g>', RED, 0.42);
    return s + '</svg>';
  })();

  /* ---------- Added 11/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 7 unit 7 "Angles, Triangles, and Prisms", CC BY 4.0; words and pictures our own) ---------- */
  /* apply, after a-pond: 5 px/m. A = (130, 55) on a sandbar, B = (130, 175) and C = (250, 175) on the bank, AB ⊥ bank,
   * BC = 120 px = 24 m, ∠ACB = 45° (AB = BC = 120 px). AB carries no equal-length mark: the answer is not shown. */
  var figSandbar = (function () {
    var A = [130, 55], B = [130, 175], C = [250, 175], r = 34, s = '';
    s += '<rect x="0" y="22" width="400" height="140" fill="' + WATER + '"/>';
    s += '<ellipse cx="' + A[0] + '" cy="' + A[1] + '" rx="46" ry="18" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>';
    s += line(20, 175, 380, 175, MUTED, 2);
    s += line(A[0], A[1], C[0], C[1], MUTED, 2) + '<line class="ab" x1="130" y1="55" x2="130" y2="175" stroke="' + BLUE + '" stroke-width="4" stroke-dasharray="7 6"/>' +
      '<line class="bc" x1="130" y1="175" x2="250" y2="175" stroke="' + ORANGE + '" stroke-width="5"/>';
    s += sq(B[0], B[1], 1, 0, 0, -1);
    s += '<path class="angle-c" d="M' + (C[0] - r) + ',' + C[1] + ' A' + r + ',' + r + ' 0 0,1 ' + f1(C[0] - r * Math.SQRT1_2) + ',' + f1(C[1] - r * Math.SQRT1_2) + '" fill="none" stroke="' + GREEN + '" stroke-width="3"/>';
    [A, B, C].forEach(function (p) { s += dot(p[0], p[1]); });
    s += lab(70, 62, 'A') + lab(112, 200, 'B') + lab(266, 200, 'C');
    s += T(118, 124, 'AB = ?', 'AB = ?', { size: 20, weight: 800, fill: BLUE, anchor: 'end' });
    s += lab(190, 200, '24 m', { size: 20, weight: 800, fill: ORANGE });
    s += T(210, 166, '45°', '45°', { size: 20, weight: 800, fill: GREEN, anchor: 'end' });
    return pic(s, 220);
  })();

  function fig(svg, vi, en) { return { svg: svg, alt: b(vi, en) }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm7-geo-real',
    version: 3,
    minutes: 25,
    summary: b('Dùng tam giác bằng nhau, tam giác cân, đường vuông góc và bất đẳng thức tam giác để đo sông, làm mái nhà, đào rãnh và ghép khung.',
      'Use congruent and isosceles triangles, perpendiculars and the triangle inequality to measure a river, build a roof, dig a trench and make a frame.'),
    terms: [
      Object.assign(b('đo gián tiếp', 'indirect measurement'), { note: b('tìm độ dài không đo trực tiếp được thông qua tam giác bằng nhau', 'finding an unreachable distance by using congruent triangles') }),
      Object.assign(b('đường vuông góc', 'perpendicular segment'), { note: b('đoạn thẳng kẻ từ một điểm vuông góc với đường thẳng, luôn ngắn nhất', 'the segment at 90° from a point to a line, always the shortest') }),
      Object.assign(b('đường xiên', 'oblique (slanted) segment'), { note: b('đoạn nối từ một điểm đến đường thẳng nhưng không vuông góc, luôn dài hơn đường vuông góc', 'any non-perpendicular segment from a point to a line, always longer than the perpendicular') }),
      Object.assign(b('bất đẳng thức tam giác', 'triangle inequality'), { note: b('trong mọi tam giác, tổng độ dài hai cạnh luôn lớn hơn cạnh còn lại', 'in any triangle, the sum of any two sides is greater than the third side') }),
      Object.assign(b('tam giác cân', 'isosceles triangle'), { note: b('tam giác có hai cạnh bằng nhau và hai góc ở đáy bằng nhau', 'a triangle with two equal sides and two equal base angles') })
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Quế Trinh Bùi', verified: '2026-12-16',
        title: { vi: 'Thực hành ngoài trời: dựng tam giác bằng nhau đo khoảng cách', en: 'Outdoors: building congruent triangles to measure a distance' },
        url: 'https://www.youtube.com/watch?v=Z4--lPF4NZE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cạnh – góc – cạnh: cơ sở để đo qua chướng ngại', en: 'Side–angle–side: the idea behind measuring across obstacles' },
        url: 'https://www.youtube.com/watch?v=SK8EmFBK2n4' },
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-16',
        title: { vi: 'Đường vuông góc ngắn nhất: nối ống, đào rãnh', en: 'The perpendicular is shortest: laying pipes, digging ditches' },
        url: 'https://www.youtube.com/watch?v=DvlI97YYWKM' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: b('Đo gián tiếp bằng tam giác bằng nhau (tiếng Anh)', 'Indirect measurement with congruent triangles'),
        url: search('indirect measurement congruent triangles river width') }
    ],
    steps: {
      hook: {
        scenario: b('Lớp em muốn biết con sông rộng bao nhiêu mà không lội qua sông. Các bạn cắm cọc trên bờ như hình.',
          'The class wants to know how wide a river is without crossing it. They put stakes on the bank as shown.'),
        figure: fig(figHook, 'Sông nằm ngang. A ở bờ bên kia, B, C, D trên bờ này, AB vuông góc bờ. BC = DC = 20 m. E dưới D, ED vuông góc bờ, DE = 35 m. A, C, E thẳng hàng. AB chưa biết.',
          'A river runs across. A is on the far bank; B, C, D are on this bank, AB is perpendicular to the bank. BC = DC = 20 m. E is below D, ED is perpendicular to the bank, DE = 35 m. A, C, E lie on one line. AB is unknown.'),
        prompt: b('Nhìn hình đo bề rộng sông AB (A, C, E thẳng hàng; BC = DC = 20 m; DE = 35 m). Bề rộng sông AB bằng bao nhiêu?',
          'To measure river width AB without crossing, you build right triangles ΔABC and ΔEDC with ∠B = ∠D = 90°, BC = DC = 20 m, and A, C, E collinear. If DE = 35 m, how wide is AB?'),
        options: [{ text: b('20 m', '20 m') }, { text: b('35 m', '35 m') }, { text: b('55 m', '55 m') },
          { text: b('Không đo được vì chưa qua bờ bên kia', 'Impossible without crossing the river') }],
        answer: 1,
        reveal: b('Ta có ∠B = ∠D = 90°, BC = DC và ∠ACB = ∠ECD (đối đỉnh), nên ΔABC = ΔEDC (g–c–g). Suy ra AB = DE = 35 m.\nKhông cộng 20 với 35, và cũng không cần lội qua sông: tam giác bằng nhau cho ta đo trên bờ.',
          'With ∠B = ∠D = 90°, BC = DC, and vertical angles ∠ACB = ∠ECD, ΔABC = ΔEDC (ASA), so AB = DE = 35 m.\nDo not add 20 and 35, and no need to cross: congruent triangles let us measure on dry land.')
      },
      explore: {
        widget: 'm7-geo-real/field-lab',
        intro: b('Ba phòng nhỏ: đo bề rộng sông, đào rãnh ngắn nhất và ghép khung gỗ. Mỗi phòng em kéo một thanh trượt rồi xem hình đổi theo.',
          'Three small rooms: river width, shortest trench and wooden frame. In each room drag a slider and watch the picture change.'),
        tasks: [
          { id: 'river', auto: true, text: b('Chỉnh cọc D trên bờ sao cho DC = BC để đo bề rộng sông AB.', 'Place stake D so DC = BC to measure river width AB.') },
          { id: 'shortest', auto: true, text: b('Kéo điểm M trên đường thẳng d để tìm vị trí làm dây AM ngắn nhất.', 'Drag point M along line d to make segment AM as short as possible.') },
          { id: 'frame', auto: true, text: b('Chọn độ dài thanh gỗ thứ ba để ghép được khung tam giác với hai thanh 40 cm và 60 cm.', 'Pick a third wooden bar to form a triangle with 40 cm and 60 cm bars.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: b('Đo và dựng bằng tam giác', 'Measuring and building with triangles'), items: [
            { svg: figPond, alt: b('Hồ nước chắn giữa A và B. AC và BD cắt nhau tại O, OA = OC, OB = OD. Hai tam giác OAB và OCD bằng nhau.', 'A pond lies between A and B. AC and BD cross at O, OA = OC, OB = OD. Triangles OAB and OCD are congruent.'),
              text: b('Khi không đi tới hai đầu đoạn thẳng, ta dựng tam giác bằng nhau trên đất liền để đo gián tiếp.', 'When a segment is unreachable, we build a congruent triangle on land to measure it indirectly.') },
            { svg: figRoofEx, alt: b('Tam giác cân ABC đỉnh A, AB = AC, góc A 76°, góc B và góc C mỗi góc 52°.', 'Isosceles triangle ABC with apex A, AB = AC, angle A 76°, angles B and C 52° each.'),
              text: b('Mái nhà tam giác cân có hai cạnh bên và hai góc ở đáy bằng nhau, tổng ba góc là 180°.', 'In an isosceles roof truss, equal sides give equal base angles, and all three angles sum to 180°.') }
          ] },
          { type: 'check', question: q('c-roof', 'compute', 'Mái nhà hình tam giác cân ABC tại đỉnh A có góc ở đỉnh ∠A = 100°. Mỗi góc ở đáy bằng bao nhiêu độ?',
            'An isosceles roof triangle ABC with apex A has ∠A = 100°. How large is each base angle?', [
              o('80°', '80°', '80° là tổng cả hai góc ở đáy. Vì hai góc đáy bằng nhau nên con hãy chia đôi 80° nhé.', '80° is the sum of both base angles. Since they are equal, halve 80°.'),
              o('40°', '40°', 'Đúng. (180° − 100°) : 2 = 40°.', 'Right. (180° − 100°) ÷ 2 = 40°.', true),
              o('50°', '50°', 'Con cần lấy 180° trừ góc ở đỉnh trước rồi mới chia đôi cho hai góc đáy nhé.', 'Subtract the apex angle from 180° first, then divide by 2 for the two base angles.')
            ], 'Tổng hai góc đáy là 180° − 100° = 80°. Vì ∠B = ∠C nên mỗi góc bằng 80° : 2 = 40°.', 'The base angles sum to 180° − 100° = 80°, so each equals 80° ÷ 2 = 40°.') },
          { type: 'chain', title: b('Ngắn nhất và khép kín', 'Shortest and closed'), items: [
            { svg: figPerp, alt: b('Đường thẳng d, điểm A ở trên. AH vuông góc d dài 12 m (xanh lá), đường xiên AM dài 15 m (cam).', 'Line d with A above. AH perpendicular to d is 12 m (green), oblique AM is 15 m (orange).'),
              text: b('Từ một điểm ngoài đường thẳng, đường vuông góc ngắn hơn mọi đường xiên, nên tiết kiệm dây ống nhất.', 'From a point off a line, the perpendicular is shorter than any slanted segment, saving cable or pipe.') },
            { svg: figBars, alt: b('Thanh đáy 75 cm, hai thanh 30 cm và 40 cm nghiêng lên từ hai đầu nhưng không chạm nhau. Ghi 30 + 40 < 75.', 'A 75 cm base bar; 30 cm and 40 cm bars rise from each end but do not meet. Label 30 + 40 < 75.'),
              text: b('Ba thanh gỗ ghép thành tam giác khi tổng hai thanh ngắn lớn hơn thanh dài nhất.', 'Three wooden bars form a triangle only when the two shorter bars sum to more than the longest.') }
          ] },
          { type: 'callout', kind: 'myth', text: b('**“Hai thanh 30 cm và 40 cm ghép với thanh 70 cm tạo thành một tam giác dẹt.”** Tổng bằng đúng thanh thứ ba thì ba thanh chỉ nằm thẳng hàng, không tạo tam giác.',
            '**“Bars of 30 cm and 40 cm sum to 70 cm, so with a 70 cm bar they make a flat triangle.”** When the sum equals the third bar, they lie in a straight line and do not form a triangle.') },
          { type: 'check', question: q('c-bars', 'explain', 'Ba thanh gỗ dài 30 cm, 40 cm và 75 cm có ghép được thành một khung tam giác không?',
            'Can three wooden bars of lengths 30 cm, 40 cm and 75 cm form a triangular frame?', [
              o('Được, vì ba thanh gỗ nào cũng ghép được', 'Yes, any three bars form a triangle', 'Ba độ dài phải thoả mãn tổng hai cạnh bất kì lớn hơn cạnh còn lại.', 'Three lengths must satisfy the triangle inequality: any two must sum to more than the third.'),
              o('Không, vì 30 + 40 = 70 nhỏ hơn 75', 'No, because 30 + 40 = 70 is less than 75', 'Đúng. Hai thanh ngắn không chạm tới nhau.', 'Right. The two short bars cannot meet.', true),
              o('Không, vì ba thanh không dài bằng nhau', 'No, because the bars are not equal', 'Tam giác không cần ba cạnh bằng nhau, chỉ cần tổng hai cạnh ngắn lớn hơn cạnh dài nhất.', 'Sides do not need to be equal; the two shorter sides just need to sum to more than the longest.')
            ], 'Vì 30 + 40 = 70 < 75 nên hai thanh ngắn không chạm tới nhau để khép kín tam giác.', 'Since 30 + 40 = 70 < 75, the two shorter bars cannot meet to close a triangle.') }
        ]
      },
      summary: {
        figure: { svg: figMap,
          alt: b('Sơ đồ "Hình học trong thực tiễn", 4 ô: đo gián tiếp bằng tam giác bằng nhau qua sông; mái nhà tam giác cân; đường vuông góc ngắn hơn đường xiên; ghép khung khi a + b > c.',
            'Map "Real-world geometry", 4 boxes: indirect measure with congruent triangles across a river; isosceles roof; perpendicular shorter than oblique; a frame closes when a + b > c.'),
          caption: b('Bốn cách dùng tam giác ngoài đời.', 'Four ways to use triangles in real life.') },
        keyPoints: [
          { svg: figHook, alt: b('Hai tam giác ABC và EDC bằng nhau hai bên điểm C.', 'Triangles ABC and EDC are congruent on either side of C.'), text: b('Dựng tam giác bằng nhau để đo khoảng cách không đi tới được.', 'Build congruent triangles to measure unreachable distances.') },
          { svg: figRoofEx, alt: b('Tam giác cân, hai góc đáy 52°.', 'An isosceles triangle with two 52° base angles.'), text: b('Tam giác cân có hai góc đáy bằng nhau, tổng ba góc là 180°.', 'Isosceles triangles have equal base angles and angle sum 180°.') },
          { svg: figPerp, alt: b('AH = 12 m ngắn hơn AM = 15 m.', 'AH = 12 m is shorter than AM = 15 m.'), text: b('Đường vuông góc luôn ngắn hơn mọi đường xiên cùng đỉnh.', 'The perpendicular is always shorter than any slanted line.') },
          { svg: figBars, alt: b('30 + 40 < 75 nên không khép được.', '30 + 40 < 75, so the frame cannot close.'), text: b('Ba thanh tạo tam giác khi tổng hai thanh ngắn lớn hơn thanh dài.', 'Three bars make a triangle when the two shorter exceed the longest.') }
        ],
        links: [
          { lesson: 'm7-congruent-triangles', note: b('Các trường hợp bằng nhau g–c–g, c–g–c cho phép đo gián tiếp.', 'The ASA and SAS cases make indirect measurement work.') },
          { lesson: 'm7-isosceles', note: b('Hai góc đáy bằng nhau giúp tính góc mái nhà.', 'Equal base angles give the roof angles.') },
          { lesson: 'm7-triangle-sides', note: b('Đường vuông góc, đường xiên và bất đẳng thức tam giác dùng cho rãnh và khung.', 'Perpendiculars, obliques and the triangle inequality are used for trenches and frames.') }
        ]
      },
      practice: {
        questions: [
          q('p-case', 'explain', 'Nhìn hình đo sông AB (∠B = ∠D = 90°, BC = DC, ∠ACB = ∠ECD đối đỉnh). Hai tam giác bằng nhau theo trường hợp nào?',
            'To measure river width AB, you build ΔABC and ΔEDC with ∠B = ∠D = 90°, BC = DC, and vertical angles ∠ACB = ∠ECD. Which congruence case applies?', [
              o('Cạnh – cạnh – cạnh (c–c–c)', 'Side – Side – Side (SSS)', 'Ta mới biết một cặp cạnh BC = DC và hai cặp góc bằng nhau, chưa đo được AB và AC.', 'We only know one pair of sides (BC = DC) and two pairs of angles, not all three sides.'),
              o('Góc – cạnh – góc (g–c–g)', 'Angle – Side – Angle (ASA)', 'Đúng. Cạnh BC = DC xen giữa hai cặp góc bằng nhau.', 'Right. BC = DC lies between two pairs of equal angles.', true),
              o('Cạnh – góc – cạnh (c–g–c)', 'Side – Angle – Side (SAS)', 'Ta có hai cặp góc kề với cặp cạnh bằng nhau BC = DC, không phải một góc xen giữa hai cạnh.', 'We have two pairs of angles adjacent to the equal side BC = DC, not one angle between two sides.'),
              o('Cạnh huyền – cạnh góc vuông', 'Hypotenuse – Leg (HL)', 'Ta chưa đo được cạnh huyền AC qua sông, mà dùng góc nhọn tại C và cạnh góc vuông BC = DC.', 'We have not measured hypotenuse AC across the river; we use angle C and leg BC = DC.')
            ], 'Cạnh BC = DC nằm xen giữa hai cặp góc bằng nhau (∠B = ∠D và ∠ACB = ∠ECD), nên bằng nhau theo g–c–g.', 'Equal sides BC = DC lie between two pairs of equal angles (∠B = ∠D and ∠ACB = ∠ECD), giving ASA.',
            fig(figCase, 'Hai tam giác vuông ABC (vuông tại B) và EDC (vuông tại D) chung đỉnh C, BC = DC, hai góc đối đỉnh tại C được đánh dấu.', 'Right triangles ABC (right angle at B) and EDC (right angle at D) share vertex C, BC = DC, the vertical angles at C are marked.')),
          q('p-carpenter', 'find-error', 'Thợ mộc có ba thanh nẹp 45 cm, 55 cm, 100 cm và nói: "45 + 55 = 100 nên ghép vừa khít một khung tam giác." Thợ mộc sai ở đâu?',
            'A carpenter has bars of 45 cm, 55 cm and 100 cm and says "45 + 55 = 100, so they fit tightly into a triangle." What is wrong?', [
              o('Tổng hai cạnh phải lớn hơn hẳn cạnh thứ ba', 'Two sides must sum to more than the third', 'Đúng. Bằng nhau thì ba thanh nằm thẳng hàng.', 'Right. Equal sums only make a straight line.', true),
              o('Thợ mộc cộng sai, 45 + 55 phải bằng 110', 'The carpenter added wrongly; 45 + 55 is 110', '45 + 55 = 100 là đúng. Sai ở chỗ điều kiện tam giác đòi hỏi tổng lớn hơn hẳn 100.', '45 + 55 = 100 is right. The error is that a triangle requires a sum strictly greater than 100.'),
              o('Thợ mộc nói đúng, ghép được tam giác nhọn', 'The carpenter is right; it forms an acute triangle', 'Khi 45 + 55 = 100, hai thanh ngắn nằm bẹp lên thanh dài thành một đường thẳng.', 'When 45 + 55 = 100, the two shorter bars lie flat along the longest bar.'),
              o('Cần ba thanh dài bằng nhau mới ghép được', 'All three bars must be equal', 'Không cần bằng nhau, chỉ cần thanh thứ ba ngắn hơn 100 cm (ví dụ 90 cm) là ghép được.', 'Equal bars are not needed; any third bar under 100 cm (e.g. 90 cm) works.')
            ], 'Theo bất đẳng thức tam giác, tổng hai cạnh phải lớn hơn hẳn cạnh thứ ba. Khi 45 + 55 = 100, ba điểm thẳng hàng.', 'By the triangle inequality, two sides must sum to strictly more than the third; 45 + 55 = 100 collapses into a line.'),
          q('p-closer', 'what-if', 'Từ A đến đường thẳng d, đường vuông góc AH = 12 m, đường xiên AM = 15 m. Nếu N nằm trên d gần H hơn M, AN thế nào?',
            'From gate A to straight road d, perpendicular AH = 12 m and slanted path AM = 15 m. If N on d is closer to H than M is, what about AN?', [
              o('Dài hơn cả 15 m', 'Longer than 15 m', 'Càng gần chân đường vuông góc H thì đường xiên càng ngắn đi, nên AN < AM = 15 m.', 'Closer to the foot H means a shorter slanted segment, so AN < 15 m.'),
              o('Ngắn hơn cả 12 m', 'Shorter than 12 m', 'AH = 12 m là đoạn ngắn nhất từ A đến d. Mọi đường xiên đều lớn hơn 12 m.', 'AH = 12 m is the shortest possible segment. Every slanted segment exceeds 12 m.'),
              o('Giữa 12 m và 15 m', 'Between 12 m and 15 m', 'Đúng. AH < AN < AM.', 'Right. AH < AN < AM.', true),
              o('Bằng đúng AH = 12 m', 'Exactly equal to 12 m', 'Chỉ khi N trùng với H thì AN mới bằng 12 m. Vì N khác H nên AN > 12 m.', 'Only when N coincides with H is AN = 12 m. Since N ≠ H, AN > 12 m.')
            ], 'Đường xiên AN có chân gần H hơn M nên ngắn hơn AM (15 m), nhưng vẫn dài hơn đường vuông góc AH (12 m).', 'Since N is closer to H than M is, AN < 15 m, while still longer than perpendicular AH = 12 m.',
            fig(figPerpN, 'Đường thẳng d, A ở trên, AH vuông góc d dài 12 m, đường xiên AM dài 15 m, điểm N nằm giữa H và M, nối AN nét đứt.', 'Line d, A above, AH perpendicular to d is 12 m, oblique AM is 15 m, N lies between H and M, AN dashed.')),
          q('p-apex', 'compute', 'Khung kèo mái nhà hình tam giác cân tại đỉnh A có góc ở đáy ∠B = 35°. Góc ở đỉnh ∠A bằng bao nhiêu độ?',
            'An isosceles roof truss with apex A has base angle ∠B = 35°. What is the apex angle ∠A?', [
              o('145°', '145°', 'Tam giác cân có hai góc đáy cùng bằng 35°, nên con phải trừ cả hai góc đáy khỏi 180°.', 'An isosceles triangle has two equal base angles of 35°, so subtract both from 180°.'),
              o('110°', '110°', 'Đúng. 180° − 35° − 35° = 110°.', 'Right. 180° − 35° − 35° = 110°.', true),
              o('70°', '70°', '70° mới là tổng ∠B + ∠C. Con lấy 180° trừ đi tổng hai góc đáy để tìm góc ở đỉnh ∠A.', '70° is only the sum ∠B + ∠C. Subtract that sum from 180° to find the apex angle ∠A.'),
              o('35°', '35°', 'Chỉ có hai góc ở đáy bằng nhau (35°). Con tính góc ở đỉnh từ tổng ba góc 180° nhé.', 'Only the two base angles are 35°. Find the apex angle from the 180° triangle sum.')
            ], 'Vì tam giác cân tại A nên ∠C = ∠B = 35°. Vậy ∠A = 180° − 35° − 35° = 110°.', 'Since ∠C = ∠B = 35°, we get ∠A = 180° − 70° = 110°.',
            fig(figRoof35, 'Tam giác cân ABC đỉnh A, AB = AC, góc B ghi 35°, góc A ghi dấu hỏi.', 'Isosceles triangle ABC with apex A, AB = AC, angle B marked 35°, angle A marked with a question mark.')),
          q('p-wrong-stake', 'what-if', 'Nhìn hình đo sông AB (∠B = ∠D = 90°, ∠ACB = ∠ECD). Nếu cắm cọc sai làm DC = 20 m, BC = 18 m thì DE có bằng AB không?',
            'When measuring river width AB using ΔABC and ΔEDC (∠B = ∠D = 90°, ∠ACB = ∠ECD), if DC = 20 m while BC = 18 m, does DE still equal AB?', [
              o('Có, vì hai tam giác vẫn có ba góc bằng nhau', 'Yes, because all three angles still match', 'Có ba góc bằng nhau nhưng cạnh BC ≠ DC thì hai tam giác chỉ cùng hình dạng, không bằng nhau.', 'Equal angles alone do not make triangles congruent when BC ≠ DC.'),
              o('Không, vì BC khác DC nên không bằng nhau', 'No, since BC ≠ DC they are not congruent', 'Đúng. Phải có BC = DC.', 'Right. We need BC = DC.', true),
              o('Có, chỉ cần cộng thêm 2 m vào độ dài DE', 'Yes, just add 2 m to the length of DE', 'Khi DC dài hơn BC, cạnh DE bị phóng to theo tỉ lệ chứ không cộng thêm đúng 2 m.', 'Changing DC scales DE proportionally rather than adding a fixed 2 m.')
            ], 'Muốn ΔABC = ΔEDC để suy ra AB = DE, bắt buộc phải đo chính xác BC = DC.', 'For ΔABC = ΔEDC so that AB = DE, we must set BC = DC accurately.'),
          q('p-third-bar', 'compute', 'Em có hai thanh gỗ dài 40 cm và 70 cm. Thanh thứ ba dài bao nhiêu dưới đây thì ghép được thành khung tam giác?',
            'You have two wooden bars of 40 cm and 70 cm. Which third length below can complete a triangle?', [
              o('25 cm', '25 cm', '40 + 25 = 65 nhỏ hơn 70 nên hai thanh ngắn không chạm tới nhau.', '40 + 25 = 65 < 70, so the two shorter bars cannot reach each other.'),
              o('30 cm', '30 cm', '40 + 30 = 70 chỉ xếp thành đường thẳng, cần lớn hơn hẳn 30 cm.', '40 + 30 = 70 collapses into a straight line; the bar must exceed 30 cm.'),
              o('50 cm', '50 cm', 'Đúng. 30 < 50 < 110.', 'Right. 30 < 50 < 110.', true),
              o('110 cm', '110 cm', '40 + 70 = 110 không lớn hơn hẳn 110 nên không khép thành tam giác.', '40 + 70 = 110 is not strictly greater than 110.')
            ], 'Độ dài thanh thứ ba phải lớn hơn hiệu hai thanh đã cho (hơn 30 cm) và nhỏ hơn tổng hai thanh (110 cm), nên chọn 50 cm.', 'The third bar must exceed the difference of 70 cm and 40 cm (more than 30 cm) and stay under 110 cm, so 50 cm works.'),
          q('p-connect', 'connect', 'Bài tam giác cân cho biết hai góc ở đáy bằng nhau. Kèo mái ABC có AB = AC và ∠B = 50°. Góc C bằng bao nhiêu?',
            'The isosceles-triangle lesson says the base angles are equal. Roof truss ABC has AB = AC and ∠B = 50°. What is ∠C?', [
              o('50°', '50°', 'Đúng. AB = AC nên ∠C = ∠B = 50°.', 'Right. AB = AC, so ∠C = ∠B = 50°.', true),
              o('80°', '80°', '80° là góc ở đỉnh A (180° − 50° − 50°), không phải góc C.', '80° is the apex angle A (180° − 50° − 50°), not angle C.'),
              o('130°', '130°', '180° − 50° = 130° là tổng hai góc còn lại, chưa chia cho góc nào.', '180° − 50° = 130° is the other two angles together.')
            ], 'Tam giác cân tại A có hai góc ở đáy bằng nhau: ∠C = ∠B = 50°.', 'An isosceles triangle with apex A has equal base angles: ∠C = ∠B = 50°.',
            fig(figRoof50, 'Tam giác cân ABC, AB = AC, góc B ghi 50°, góc C ghi dấu hỏi.', 'Isosceles triangle ABC, AB = AC, angle B marked 50°, angle C marked with a question mark.'))
        ]
      },
      apply: {
        intro: b('Ba việc thật: nối ống nước, làm mái hiên và đo khoảng cách qua hồ.', 'Three real jobs: laying a water pipe, building an awning and measuring across a pond.'),
        questions: [
          q('a-pipe', 'real-world', 'Nhà Minh (điểm M) cách đường ống thẳng d đoạn vuông góc MH = 18 m. Để tốn ít ống nhất, nên đào rãnh từ M theo hướng nào?',
            "Minh's house (M) is a perpendicular distance MH = 18 m from straight water main d. Which direction uses the least pipe?", [
              o('Vuông góc với đường ống d tại H, dài 18 m', 'Perpendicular to pipe d at H, length 18 m', 'Đúng. Đường vuông góc ngắn nhất.', 'Right. The perpendicular is shortest.', true),
              o('Chéo sang phải để nối sớm hơn', 'Slanted to the right to connect sooner', 'Mọi đường xiên từ M đến d đều dài hơn đường vuông góc MH = 18 m.', 'Every slanted path from M to d is longer than the perpendicular MH = 18 m.'),
              o('Chéo sang trái vì hướng nào cũng như nhau', 'Slanted to the left, as all paths are equal', 'Chỉ có đường vuông góc MH là ngắn nhất, càng lệch xa H càng tốn thêm ống.', 'Only the perpendicular MH is shortest; moving away from H uses more pipe.')
            ], 'Đường vuông góc MH = 18 m luôn ngắn hơn mọi đường xiên nối từ M đến đường ống d.', 'The perpendicular MH = 18 m is shorter than any slanted pipe to line d.',
            fig(figPipe, 'Đường ống d nằm ngang, nhà M ở trên. MH vuông góc d dài 18 m; hai đường xiên nét đứt MP và MQ hai bên.', 'Water main d runs across, house M above. MH is perpendicular to d, 18 m; two dashed obliques MP and MQ on either side.')),
          q('a-awning', 'real-world', 'Mái hiên hình tam giác cân tại đỉnh A có góc ở đỉnh ∠A = 120°. Góc nghiêng giữa mỗi mái với thanh ngang BC bằng bao nhiêu độ?',
            'An isosceles awning truss with apex A has ∠A = 120°. What angle does each roof slope make with horizontal bar BC?', [
              o('60°', '60°', '180° − 120° = 60° là tổng cả hai góc đáy. Con chia đôi 60° để tìm mỗi góc đáy nhé.', '180° − 120° = 60° is the sum of both base angles. Halve 60° to find each base angle.'),
              o('30°', '30°', 'Đúng. (180° − 120°) : 2 = 30°.', 'Right. (180° − 120°) ÷ 2 = 30°.', true),
              o('45°', '45°', 'Nếu mỗi góc đáy là 45° thì tổng ba góc là 120° + 45° + 45° = 210°, sai.', '45° base angles would make the sum 120° + 45° + 45° = 210°, which is impossible.'),
              o('120°', '120°', 'Ba góc 120° cộng lại tới 360°, vượt xa 180°.', 'Three 120° angles sum to 360°, far above 180°.')
            ], 'Tổng hai góc đáy là 180° − 120° = 60°, nên mỗi góc đáy bằng 60° : 2 = 30°.', 'The two equal base angles sum to 180° − 120° = 60°, so each is 30°.',
            fig(figRoof120, 'Tam giác cân ABC, AB = AC, góc A ghi 120°, góc B ghi dấu hỏi.', 'Isosceles triangle ABC, AB = AC, angle A marked 120°, angle B marked with a question mark.')),
          q('a-pond', 'real-world', 'Nhìn hình đo A, B qua hồ (OA = OC, OB = OD; A, O, C và B, O, D thẳng hàng). Biết CD = 42 m, tính AB.',
            'To measure distance AB across a pond, students pick O and set OA = OC and OB = OD (A, O, C collinear; B, O, D collinear). If CD = 42 m, what is AB?', [
              o('21 m', '21 m', 'Hai tam giác ΔOAB và ΔOCD bằng nhau theo c–g–c nên hai cạnh tương ứng bằng nhau, không chia đôi.', 'Triangles OAB and OCD are congruent by SAS, so corresponding sides are equal, not halved.'),
              o('84 m', '84 m', 'Hai cạnh tương ứng của hai tam giác bằng nhau thì có độ dài bằng nhau, không nhân đôi.', 'Corresponding sides of congruent triangles have equal lengths, not doubled.'),
              o('42 m', '42 m', 'Đúng. ΔOAB = ΔOCD nên AB = CD.', 'Right. ΔOAB ≅ ΔOCD, so AB = CD.', true),
              o('Không tính được vì thiếu độ dài OA', 'Cannot tell without OA', 'Chỉ cần OA = OC, OB = OD và góc đối đỉnh là đủ suy ra ΔOAB = ΔOCD (c–g–c) để tìm AB rồi.', 'OA = OC, OB = OD and vertically opposite angles are enough for ΔOAB = ΔOCD (SAS) to find AB.')
            ], 'Vì OA = OC, ∠AOB = ∠COD (đối đỉnh), OB = OD nên ΔOAB = ΔOCD (c–g–c), suy ra AB = CD = 42 m.', 'By SAS (OA = OC, vertical angles at O, OB = OD), ΔOAB = ΔOCD, so AB = CD = 42 m.',
            fig(figPondQ, 'Hồ nước giữa A và B. AC và BD cắt nhau tại O, OA = OC, OB = OD. CD = 42 m, AB chưa biết.', 'A pond between A and B. AC and BD cross at O, OA = OC, OB = OD. CD = 42 m, AB unknown.')),
          /* Added 11/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 7 unit 7, CC BY 4.0; words and pictures our own) */
          q('m7-gr-apply-angle45', 'real-world', 'Đo AB từ bờ thẳng tới cọc A trên cồn cát (AB vuông góc bờ): từ B đi dọc bờ tới C sao cho ∠ACB = 45°, đo được BC = 24 m. Tính AB.',
            'To find AB from a straight bank to stake A on a sandbar (AB perpendicular to bank), walk from B to C until ∠ACB = 45°, then measure BC = 24 m. Find AB.', [
              o('24 m', '24 m', 'Đúng! Vì ∠B = 90° và ∠C = 45° nên ∠A = 45° = ∠C. Tam giác ABC cân tại B nên AB = BC = 24 m.', 'Right! With ∠B = 90° and ∠C = 45°, ∠A = 45° = ∠C. Triangle ABC is isosceles at B, so AB = BC = 24 m.', true),
              o('12 m, vì 45° là nửa góc vuông', '12 m, because 45° is half of 90°', 'Góc chia đôi không làm cạnh chia đôi. Con tính góc A để xem ΔABC thuộc dạng tam giác đặc biệt nào nhé.', 'Halving the angle does not halve the side. Find angle A to see what special triangle ABC is.'),
              o('Không tính được nếu không ra cồn cát đo', 'Cannot be found without going to the sandbar', 'Ta tính được ∠A = 45° = ∠C nên ΔABC cân tại B; biết BC trên bờ là suy ra ngay AB.', 'We find ∠A = 45° = ∠C so ΔABC is isosceles at B; knowing BC on shore gives AB straight away.')
            ], 'Trong tam giác ABC vuông tại B, ta có ∠A = 180° − 90° − 45° = 45° = ∠C. Vậy ΔABC cân tại B, suy ra AB = BC = 24 m.', 'In right triangle ABC at B, ∠A = 180° − 90° − 45° = 45° = ∠C. Thus ΔABC is isosceles at B, so AB = BC = 24 m.',
            fig(figSandbar, 'Tam giác vuông ABC tại B với B, C nằm trên bờ, A trên cồn cát, BC = 24 m, góc ACB bằng 45°, AB ghi dấu hỏi.', 'Right triangle ABC at B with B and C on the bank, A on a sandbar, BC = 24 m, angle ACB = 45°, and AB marked with a question mark.'))
        ]
      },
      review: {
        cards: [
          card('r-river', 'Cách đo bề rộng con sông mà không cần sang bờ bên kia là gì?', "How can you measure a river's width without crossing it?", 'Dựng một tam giác trên bờ bằng với tam giác bắc qua sông, rồi đo cạnh tương ứng.', 'Build a congruent triangle on land and measure its corresponding side.'),
          card('r-base', 'Trong tam giác cân biết góc ở đỉnh, tính mỗi góc ở đáy thế nào?', 'In an isosceles triangle, how do you find a base angle from the apex angle?', 'Lấy 180° trừ góc ở đỉnh rồi chia 2.', 'Subtract the apex angle from 180° and divide by 2.'),
          card('r-perp', 'Đường nào ngắn nhất từ một điểm đến một đường thẳng?', 'What is the shortest path from a point to a straight line?', 'Đoạn vuông góc kẻ từ điểm đó đến đường thẳng.', 'The perpendicular segment from the point to the line.'),
          card('r-oblique', 'Hai đường xiên cùng đỉnh, đường nào có chân gần chân đường vuông góc hơn thì sao?', 'Between two slanted segments from one point, which is shorter?', 'Đường xiên có chân gần chân đường vuông góc hơn thì ngắn hơn.', 'The one whose foot is closer to the foot of the perpendicular.'),
          card('r-frame', 'Điều kiện để ba thanh gỗ ghép thành một khung tam giác là gì?', 'When can three wooden bars form a triangle?', 'Tổng độ dài hai thanh ngắn hơn phải lớn hơn hẳn thanh dài nhất.', 'The sum of the two shorter bars must be strictly greater than the longest.'),
          card('r-flat', 'Nếu tổng hai thanh ngắn bằng đúng thanh dài nhất thì chuyện gì xảy ra?', 'What happens if two shorter bars sum to the exact length of the longest?', 'Ba thanh xếp nằm bẹp thẳng hàng, không tạo thành tam giác.', 'They collapse into a straight line and do not make a triangle.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-geo-real", {
 "figures": {
  "p-carpenter": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"34\" y=\"42\" width=\"99\" height=\"22\" rx=\"5\" fill=\"#b45309\"/><text x=\"83.5\" y=\"59\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">45 cm</text><rect x=\"176\" y=\"42\" width=\"121\" height=\"22\" rx=\"5\" fill=\"#d97706\"/><text x=\"236.5\" y=\"59\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">55 cm</text><rect x=\"34\" y=\"106\" width=\"220\" height=\"22\" rx=\"5\" fill=\"#92400e\"/><text x=\"144\" y=\"123\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">100 cm</text><polygon points=\"316,134 344,82 372,134\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\"/><text x=\"344\" y=\"124\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Ghép tam giác được không?</text><text class=\"en\" x=\"200\" y=\"193\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Can they form a triangle?</text></g></svg>",
   "alt": {
    "vi": "Ba thanh nẹp gỗ 45 cm, 55 cm và 100 cm đặt rời kèm dấu chấm hỏi.",
    "en": "Three wooden strips of 45 cm, 55 cm, and 100 cm placed apart with a question mark."
   }
  }
 },
 "cards": {
  "r-river": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0f9ff\"/><rect x=\"16\" y=\"20\" width=\"368\" height=\"72\" rx=\"8\" fill=\"#bae6fd\"/><line x1=\"16\" y1=\"92\" x2=\"384\" y2=\"92\" stroke=\"#0284c7\" stroke-width=\"3\"/><line x1=\"90\" y1=\"36\" x2=\"90\" y2=\"92\" stroke=\"#dc2626\" stroke-width=\"3\"/><line x1=\"90\" y1=\"36\" x2=\"250\" y2=\"148\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><line x1=\"250\" y1=\"92\" x2=\"250\" y2=\"148\" stroke=\"#059669\" stroke-width=\"3.5\"/><path d=\"M100,92 L100,82 L90,82\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/><path d=\"M240,92 L240,102 L250,102\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"74\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">A</text><text x=\"74\" y=\"112\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"170\" y=\"112\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">C</text><text x=\"266\" y=\"86\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">D</text><text x=\"266\" y=\"156\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">E</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Đo ED trên bờ = AB</text><text class=\"en\" x=\"200\" y=\"201\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Measure ED = AB</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ đo bề rộng sông AB bằng hai tam giác vuông đối đỉnh ABC và EDC.",
    "en": "Diagram measuring river width AB using congruent right triangles ABC and EDC."
   }
  },
  "r-base": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0fdf4\"/><polygon points=\"46,184 126,38 206,184\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"80.7\" y1=\"108.1\" x2=\"91.3\" y2=\"113.9\" stroke=\"#059669\" stroke-width=\"2\"/><line x1=\"160.7\" y1=\"113.9\" x2=\"171.3\" y2=\"108.1\" stroke=\"#059669\" stroke-width=\"2\"/><path d=\"M46,184 L70,184 A24,24 0 0 0 57.6,163 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M206,184 L194.4,163 A24,24 0 0 0 182,184 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"126\" y=\"30\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"126\" y=\"84\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">α</text><text x=\"304\" y=\"102\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">(180° − α) : 2</text><g class=\"bi-svg\"><text class=\"vi\" x=\"304\" y=\"140\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Mỗi góc đáy</text><text class=\"en\" x=\"304\" y=\"159\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Each base angle</text></g></svg>",
   "alt": {
    "vi": "Tam giác cân đỉnh A ghi góc đỉnh α và công thức tính hai góc đáy bằng nhau.",
    "en": "Isosceles triangle with apex angle alpha and formula for equal base angles."
   }
  },
  "r-perp": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><line x1=\"20\" y1=\"168\" x2=\"252\" y2=\"168\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"120\" y1=\"42\" x2=\"120\" y2=\"168\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><line x1=\"120\" y1=\"42\" x2=\"44\" y2=\"168\" stroke=\"#ea580c\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/><line x1=\"120\" y1=\"42\" x2=\"218\" y2=\"168\" stroke=\"#ea580c\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/><path d=\"M132,168 L132,156 L120,156\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"120\" y=\"32\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"120\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">H</text><text x=\"44\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">M</text><text x=\"218\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">N</text><g class=\"bi-svg\"><text class=\"vi\" x=\"314\" y=\"66\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">AH ngắn nhất</text><text class=\"en\" x=\"314\" y=\"85\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">AH shortest</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"314\" y=\"132\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Đường xiên</text><text class=\"en\" x=\"314\" y=\"151\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">Oblique</text></g></svg>",
   "alt": {
    "vi": "Đường thẳng d ngang, điểm A phía trên, đường vuông góc AH và hai đường xiên AM, AN.",
    "en": "Horizontal line d with point A above, perpendicular AH, and oblique segments AM and AN."
   }
  },
  "r-frame": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff7ed\"/><polygon points=\"44,174 128,48 228,174\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"3\"/><text x=\"72\" y=\"108\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">a</text><text x=\"194\" y=\"108\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">b</text><text x=\"136\" y=\"198\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">c</text><text x=\"312\" y=\"98\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#059669\">a + b &gt; c</text><g class=\"bi-svg\"><text class=\"vi\" x=\"312\" y=\"136\" text-anchor=\"middle\" font-size=\"18\" fill=\"#059669\">Lớn hơn cạnh dài</text><text class=\"en\" x=\"312\" y=\"155\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Exceeds longest</text></g></svg>",
   "alt": {
    "vi": "Khung tam giác ba cạnh a, b, c kèm bất đẳng thức a + b > c màu xanh.",
    "en": "Triangle frame with sides a, b, c and green inequality a + b > c."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-bar-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi bộ ba thanh gỗ của xưởng mộc vào nhóm ghép được khung tam giác hay không (nối bất đẳng thức tam giác với nghề mộc).",
     "en": "Sort each trio of wood bars by whether they can form a triangle frame."
    },
    "explain": {
     "vi": "Muốn ghép khung tam giác, tổng hai thanh ngắn phải lớn hơn hẳn thanh dài nhất; bằng thì nằm bẹp, nhỏ hơn thì hở.",
     "en": "A triangle frame needs the two shorter bars to sum strictly above the longest; equal lies flat, smaller leaves a gap."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Ghép được tam giác",
       "en": "Forms a triangle"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Nằm bẹp thẳng hàng",
       "en": "Lies flat"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Thiếu, không chạm nhau",
       "en": "Too short to meet"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "40 cm, 50 cm, 70 cm",
       "en": "40 cm, 50 cm, 70 cm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"24\" width=\"62\" height=\"18\" rx=\"4\" fill=\"#475569\"/><text x=\"158\" y=\"39\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">40 cm</text><rect x=\"18\" y=\"60\" width=\"76\" height=\"18\" rx=\"4\" fill=\"#475569\"/><text x=\"158\" y=\"75\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">50 cm</text><rect x=\"18\" y=\"96\" width=\"104\" height=\"18\" rx=\"4\" fill=\"#475569\"/><text x=\"158\" y=\"111\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">70 cm</text></svg>",
      "alt": {
       "vi": "Ba thanh gỗ ghi 40, 50 và 70 cm.",
       "en": "Three wooden bars labelled 40, 50, and 70 cm."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Vì 40 + 50 = 90 > 70 nên ba thanh này ghép thành tam giác được.",
       "en": "Since 40 + 50 = 90 > 70, these three bars form a triangle."
      }
     },
     {
      "text": {
       "vi": "30 cm, 40 cm, 70 cm",
       "en": "30 cm, 40 cm, 70 cm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"24\" width=\"48\" height=\"18\" rx=\"4\" fill=\"#475569\"/><text x=\"158\" y=\"39\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">30 cm</text><rect x=\"18\" y=\"60\" width=\"62\" height=\"18\" rx=\"4\" fill=\"#475569\"/><text x=\"158\" y=\"75\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">40 cm</text><rect x=\"18\" y=\"96\" width=\"104\" height=\"18\" rx=\"4\" fill=\"#475569\"/><text x=\"158\" y=\"111\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">70 cm</text></svg>",
      "alt": {
       "vi": "Ba thanh gỗ ghi 30, 40 và 70 cm.",
       "en": "Three wooden bars labelled 30, 40, and 70 cm."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Vì 30 + 40 = 70 nên hai thanh ngắn nằm bẹp đúng lên thanh dài.",
       "en": "Since 30 + 40 = 70, the two shorter bars lie flat on the longest one."
      }
     },
     {
      "text": {
       "vi": "20 cm, 35 cm, 60 cm",
       "en": "20 cm, 35 cm, 60 cm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"24\" width=\"36\" height=\"18\" rx=\"4\" fill=\"#475569\"/><text x=\"158\" y=\"39\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">20 cm</text><rect x=\"18\" y=\"60\" width=\"62\" height=\"18\" rx=\"4\" fill=\"#475569\"/><text x=\"158\" y=\"75\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">35 cm</text><rect x=\"18\" y=\"96\" width=\"104\" height=\"18\" rx=\"4\" fill=\"#475569\"/><text x=\"158\" y=\"111\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">60 cm</text></svg>",
      "alt": {
       "vi": "Ba thanh gỗ ghi 20, 35 và 60 cm.",
       "en": "Three wooden bars labelled 20, 35, and 60 cm."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Vì 20 + 35 = 55 < 60 nên hai đầu thanh ngắn không vươn tới nhau.",
       "en": "Since 20 + 35 = 55 < 60, the shorter bars cannot even touch."
      }
     },
     {
      "text": {
       "vi": "50 cm, 50 cm, 80 cm",
       "en": "50 cm, 50 cm, 80 cm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"24\" width=\"68\" height=\"18\" rx=\"4\" fill=\"#475569\"/><text x=\"158\" y=\"39\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">50 cm</text><rect x=\"18\" y=\"60\" width=\"68\" height=\"18\" rx=\"4\" fill=\"#475569\"/><text x=\"158\" y=\"75\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">50 cm</text><rect x=\"18\" y=\"96\" width=\"104\" height=\"18\" rx=\"4\" fill=\"#475569\"/><text x=\"158\" y=\"111\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">80 cm</text></svg>",
      "alt": {
       "vi": "Ba thanh gỗ ghi 50, 50 và 80 cm.",
       "en": "Three wooden bars labelled 50, 50, and 80 cm."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Vì 50 + 50 = 100 > 80 nên ghép được một khung tam giác cân.",
       "en": "Since 50 + 50 = 100 > 80, they form an isosceles triangle frame."
      }
     }
    ]
   }
  },
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-river-order",
    "type": "order",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp đúng thứ tự các bước đo gián tiếp bề rộng con sông AB mà không cần bơi qua sông.",
     "en": "Order the steps to measure river width AB indirectly without crossing the river."
    },
    "explain": {
     "vi": "Tạo ΔABC = ΔEDC theo g.c.g giúp biến đoạn AB bắc qua sông thành đoạn DE đo được ngay trên bờ.",
     "en": "Building ΔABC = ΔEDC by ASA turns the across-river segment AB into segment DE on dry land."
    },
    "items": [
     {
      "text": {
       "vi": "Chọn B vuông bờ từ A",
       "en": "Pick B on this bank across from A"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"18\" width=\"172\" height=\"58\" rx=\"6\" fill=\"#bae6fd\"/><line x1=\"14\" y1=\"76\" x2=\"186\" y2=\"76\" stroke=\"#0284c7\" stroke-width=\"3\"/><line x1=\"90\" y1=\"28\" x2=\"90\" y2=\"76\" stroke=\"#64748b\" stroke-width=\"3\"/><path d=\"M100,76 L100,66 L90,66\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"74\" y=\"38\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"90\" y=\"102\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">B</text></svg>",
      "alt": {
       "vi": "Con sông có điểm A bên kia và điểm B bên này vuông góc bờ.",
       "en": "River with point A across and point B perpendicular on this bank."
      }
     },
     {
      "text": {
       "vi": "Lấy C là trung điểm BD",
       "en": "Place C and set D with CB = CD"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"24\" y1=\"74\" x2=\"176\" y2=\"74\" stroke=\"#0284c7\" stroke-width=\"3\"/><line x1=\"62\" y1=\"68\" x2=\"62\" y2=\"80\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"138\" y1=\"68\" x2=\"138\" y2=\"80\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"74\" r=\"4\" fill=\"#1e293b\"/><circle cx=\"100\" cy=\"74\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"176\" cy=\"74\" r=\"4\" fill=\"#1e293b\"/><text x=\"24\" y=\"104\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"100\" y=\"104\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">C</text><text x=\"176\" y=\"104\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">D</text></svg>",
      "alt": {
       "vi": "Đoạn BD dọc bờ sông với trung điểm C đánh dấu bằng nhau.",
       "en": "Segment BD along the riverbank with midpoint C marked equally."
      }
     },
     {
      "text": {
       "vi": "Dựng DE vuông bờ, thẳng A-C",
       "en": "Walk perpendicular from D to E aligned with A, C"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"20\" y1=\"60\" x2=\"180\" y2=\"60\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><line x1=\"48\" y1=\"24\" x2=\"152\" y2=\"112\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/><line x1=\"152\" y1=\"60\" x2=\"152\" y2=\"112\" stroke=\"#64748b\" stroke-width=\"3\"/><path d=\"M143,60 L143,69 L152,69\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"40\" y=\"32\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">A</text><text x=\"100\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">C</text><text x=\"166\" y=\"56\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">D</text><text x=\"166\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">E</text></svg>",
      "alt": {
       "vi": "Tia DE vuông góc bờ sông cắt đường thẳng AC tại điểm E.",
       "en": "Ray DE perpendicular to the bank meeting line AC at point E."
      }
     },
     {
      "text": {
       "vi": "Đo DE trên bờ ra AB",
       "en": "Measure DE on land to get AB"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"30\" y1=\"54\" x2=\"170\" y2=\"54\" stroke=\"#64748b\" stroke-width=\"5\"/><line x1=\"30\" y1=\"44\" x2=\"30\" y2=\"64\" stroke=\"#64748b\" stroke-width=\"3\"/><line x1=\"170\" y1=\"44\" x2=\"170\" y2=\"64\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"100\" y=\"102\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">DE = AB</text></svg>",
      "alt": {
       "vi": "Thước dây đo đoạn DE trên bờ ghi DE bằng AB.",
       "en": "Measuring tape along segment DE on land labelled DE = AB."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Đầu tiên cần chọn điểm B sao cho AB vuông góc với bờ sông.",
     "en": "First choose B so AB is perpendicular to the riverbank."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Nhà An nằm cách con đường thẳng 20 m. Bố muốn kéo đường ống nước từ con đường thẳng vào nhà sao cho tốn ít ống nhất. Con khuyên bố đặt ống theo hướng nào? Vì sao?",
   "en": "An's house is 20 m from a straight road. Dad wants to lay a water pipe from the road using the least pipe possible. Which direction should he choose, and why?"
  },
  "points": [
   {
    "vi": "Đặt đường ống vuông góc từ con đường thẳng vào thẳng nhà An",
    "en": "Lay the pipe perpendicular from the straight road to An's house"
   },
   {
    "vi": "Từ một điểm đến đường thẳng, đường vuông góc luôn ngắn hơn mọi đường xiên",
    "en": "From a point to a line, the perpendicular segment is shorter than any oblique one"
   },
   {
    "vi": "Cách này tốn đúng 20 m ống, ít nhất và tiết kiệm chi phí nhất",
    "en": "This uses exactly 20 m of pipe, the shortest and cheapest path"
   }
  ],
  "model": {
   "vi": "Con khuyên bố đặt ống vuông góc từ con đường vào nhà An. Vì trong các đoạn thẳng nối từ một điểm đến đường thẳng, đường vuông góc luôn ngắn nhất, nên chỉ tốn đúng 20 m ống.",
   "en": "I advise laying the pipe perpendicular to the road. Among all segments from a point to a line, the perpendicular is always the shortest, using just 20 m of pipe."
  },
  "explain": {
   "vi": "Đường vuông góc là khoảng cách ngắn nhất từ một điểm đến một đường thẳng, giúp tiết kiệm vật liệu và quãng đường.",
   "en": "The perpendicular is the shortest distance from a point to a line, saving both material and distance."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0fdf4\"/><rect x=\"176\" y=\"42\" width=\"48\" height=\"34\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><polygon points=\"168,42 200,18 232,42\" fill=\"#ea580c\"/><line x1=\"24\" y1=\"164\" x2=\"376\" y2=\"164\" stroke=\"#475569\" stroke-width=\"6\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"44\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#b45309\">Nhà A</text><text class=\"en\" x=\"300\" y=\"63\" text-anchor=\"middle\" font-size=\"14\" fill=\"#b45309\">House A</text></g><text x=\"200\" y=\"126\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#2563eb\">20 m</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">Con đường</text><text class=\"en\" x=\"200\" y=\"211\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">Straight road</text></g></svg>",
   "alt": {
    "vi": "Ngôi nhà A cách con đường thẳng 20 m, chưa vẽ đường ống nước.",
    "en": "House A located 20 m from a straight road with no water pipe drawn yet."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
