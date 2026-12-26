/* Lesson: b8-vision — Mắt điều tiết, cận thị, viễn thị, loạn thị và kính (KHTN 8, phần thị giác). */
/* Nguồn đã đối chiếu, đọc ngày 2026-12-26 (chỗ nào chỉ đọc trích đoạn tìm kiếm thì ghi rõ):
 * - Giác mạc lo khoảng hai phần ba, thể thuỷ tinh dày lên khi nhìn gần, mỏng đi khi nhìn xa: OpenStax College Physics 2e, 26.1,
 *   https://openstax.org/books/college-physics-2e/pages/26-1-physics-of-the-eye . Cơ co thì thể thuỷ tinh tròn lên: University of Michigan, Kellogg Eye Center,
 *   https://kellogg.umich.edu/theeyeshaveit/anatomy/section-eye.html (trích đoạn).
 * - Cận (cầu mắt dài), viễn (cầu mắt ngắn), loạn (giác mạc hoặc thể thuỷ tinh cong khác thường, mờ cả xa lẫn gần), lão thị (thể thuỷ tinh cứng đi):
 *   National Eye Institute, NIH (2025-09-04), https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/refractive-errors/types-refractive-errors .
 * - Nheo mắt là dấu hiệu hay gặp của cận thị, trẻ ra ngoài trời nhiều thì ít bị cận hơn: NEI (2024-12-04),
 *   https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/nearsightedness-myopia .
 * - Trẻ viễn thị nhẹ tự điều tiết để bù, nhìn gần lâu thì mỏi mắt: Worcestershire Acute Hospitals NHS Trust, https://www.worcsacute.nhs.uk/leaflets/hyperopia-long-sightedness-in-children/ (trích đoạn).
 * - Đeo kính không làm mắt trẻ kém đi; nhìn gần nhiều và ít ra ngoài là yếu tố nguy cơ; 90 phút ngoài trời ban ngày: WHO, Science in 5, tập 108 (2023-11-30),
 *   https://www.who.int/activities/raising-awareness-on-eye-care/science-in-5/episode--108---how-can-you-protect-your-child-s-vision .
 *   Ở Việt Nam, bác sĩ khuyên ít nhất 2 giờ: VietnamPlus, https://www.vietnamplus.vn/tre-tang-cuong-hoat-dong-ngoai-troi-de-phong-ngua-cac-benh-ve-tat-khuc-xa-post1115021.vnp (trích đoạn).
 * - Thí nghiệm ở 12 trường tại Quảng Châu, 2010–2013: He M. và cộng sự, JAMA 314 (2015) 1142–1148, https://pubmed.ncbi.nlm.nih.gov/26372583/ (trích đoạn):
 *   259 trên 853 bạn (30,4%) và 287 trên 726 bạn (39,5%) mới bị cận sau ba năm. Hình trong bài làm tròn thành 30 và 40 trên 100.
 * - Kính sai số hại mắt, phải khám trước khi cắt kính, trẻ nheo mắt hay ngồi sát tivi cần đi khám: Sức khỏe & Đời sống, báo của Bộ Y tế (2026-12-03),
 *   https://suckhoedoisong.vn/deo-kinh-sai-cach-thu-pham-tham-lang-khien-tre-tang-do-khuc-xa-chong-mat-169261203095443205.htm .
 * - Nhìn qua lỗ nhỏ, đồng tử nhỏ làm hình rõ hơn khi có tật khúc xạ: StatPearls, https://www.ncbi.nlm.nih.gov/books/NBK603732 (trích đoạn).
 * - Kính bơi: American Academy of Ophthalmology, https://www.aao.org/eye-health/ask-ophthalmologist-q/why-do-swim-goggles-correct-my-vision (trích đoạn).
 * - Mắt bị thương, hoá chất vào mắt: NHS (2026-03-12), https://www.nhs.uk/conditions/eye-injuries/ ; rửa ngay bằng nước sạch: Cẩm nang MSD bản tiếng Việt (trích đoạn).
 *   Loé sáng, chấm đen, bóng tối che mắt đột ngột: NHS (2023-06-20), https://www.nhs.uk/symptoms/floaters-and-flashes-in-the-eyes/ .
 * - Nắng làm hỏng màng lưới mà không đau: American Academy of Ophthalmology, https://www.aao.org/eye-health/tips-prevention/think-you-hurt-your-eyes-watching-eclipse (trích đoạn).
 * Hình trong bài vẽ để hiểu, không theo tỉ lệ thật. Số trong câu về vệt mờ là số giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', RAY = '#b45309';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }

  /* One eye seen from the side. xf = front of the eyeball, rx = half its length, xr = retina on the axis.
   * o.fx: where the rays meet; o.src: x of a near point (none = far away, parallel rays); o.glass: 'conc' or 'conv'.
   * The bend at the cornea is two thirds of the whole bend inside the eye. */
  var H2 = 22, NORMAL = 78, LONG = 92, SHORT = 64;
  function glass(kind, x, cy) {
    var a = kind === 'conc' ? 11 : 3, b = kind === 'conc' ? 11 : -10;
    return '<path class="glass" data-k="' + kind + '" d="M' + (x - a) + ',' + (cy - 44) + ' H' + (x + a) + ' Q' + (x + a - b * 1.5) + ',' + cy + ' ' + (x + a) + ',' + (cy + 44) + ' H' + (x - a) + ' Q' + (x - a + b * 1.5) + ',' + cy + ' ' + (x - a) + ',' + (cy - 44) + ' Z" fill="#bae6fd" stroke="' + BLUE + '" stroke-width="2.5"/>';
  }
  function eye(o) {
    var cy = o.cy, xf = o.xf, rx = o.rx || NORMAL, ry = 66, xr = xf + 2 * rx, xl = xf + 32, xc = xf - 6, d = xl - xc, L = o.fx - xl, xg = o.xg || xf - 60, x0 = o.x0 || 14, h2 = o.h2 || H2;
    var a2 = h2 / L, sig = o.glass === 'conc' ? 0.09 : o.glass === 'conv' ? -0.09 : 0, hc, s = '';
    if (o.src) hc = h2 * (1 + 2 * d / (3 * L)) / (1 + d / (3 * (xc - o.src))); else hc = h2 + d * (2 * a2 / 3 - sig / 3);
    s += '<ellipse class="ball" cx="' + (xf + rx) + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fff7ed" stroke="' + LINE + '" stroke-width="3"/>';
    s += '<path class="cornea" d="M' + (xf + 10) + ',' + (cy - 36) + ' Q' + (xf - 30) + ',' + cy + ' ' + (xf + 10) + ',' + (cy + 36) + '" fill="#e0f2fe" stroke="#0284c7" stroke-width="4"/>';
    s += path('M' + (xf + 22) + ',' + (cy - 44) + ' V' + (cy - 27) + ' M' + (xf + 22) + ',' + (cy + 44) + ' V' + (cy + 27), '#7c2d12', 6);
    s += '<ellipse class="lens" cx="' + xl + '" cy="' + cy + '" rx="' + (o.round ? 14 : 7) + '" ry="28" fill="#c7d2fe" stroke="#4338ca" stroke-width="2.5"/>' + (o.ghost ? '<ellipse cx="' + xl + '" cy="' + cy + '" rx="6" ry="31" fill="none" stroke="#4338ca" stroke-width="1.5" stroke-dasharray="4 3"/>' : '');
    var p = [];
    for (var i = -10; i <= 10; i++) { var t = i * 0.085; p.push(n1(xf + rx + (rx - 3) * Math.cos(t)) + ',' + n1(cy + (ry - 3) * Math.sin(t))); }
    s += '<polyline class="retina" points="' + p.join(' ') + '" fill="none" stroke="#ea580c" stroke-width="6"/>';
    if (o.glass) s += glass(o.glass, xg, cy);
    [-1, 1].forEach(function (k) {
      var hg = hc - sig * (xc - xg), end = Math.min(o.fx, xr), ye = h2 * (1 - (xr - xl) / L);
      var start = o.src ? 'M' + o.src + ',' + cy : 'M' + x0 + ',' + n1(cy + k * hg) + (o.glass ? ' L' + xg + ',' + n1(cy + k * hg) : '');
      s += '<path class="ray" d="' + start + ' L' + xc + ',' + n1(cy + k * hc) + ' L' + xl + ',' + n1(cy + k * h2) + ' L' + (o.fx < xr ? o.fx + ',' + cy + ' L' : '') + xr + ',' + n1(cy + k * ye) + '" fill="none" stroke="' + (o.ray || RAY) + '" stroke-width="3"' + (o.dash ? ' stroke-dasharray="8 4"' : '') + '/>';
      if (o.fx > end) s += path('M' + xr + ',' + n1(cy + k * ye) + ' L' + o.fx + ',' + cy, RAY, 2, ' stroke-dasharray="4 3"');
    });
    return s + '<circle class="focus" cx="' + o.fx + '" cy="' + cy + '" r="6" fill="' + (o.fx > xr ? '#ffffff' : RED) + '" stroke="' + RED + '" stroke-width="3"/>';
  }

  /* A letter E: sharp, or with a wide pale edge. */
  function letter(x, y, blur) {
    var d = 'M' + (x + 30) + ',' + y + ' H' + x + ' V' + (y + 44) + ' H' + (x + 30) + ' M' + x + ',' + (y + 22) + ' H' + (x + 26);
    return blur ? path(d, '#cbd5e1', 22) + path(d, '#94a3b8', 14) + path(d, '#64748b', 6) : path(d, INK, 8);
  }
  function kid(cx, cy, extra) {
    return '<path d="M' + (cx - 40) + ',' + (cy + 66) + ' Q' + (cx - 36) + ',' + (cy + 36) + ' ' + cx + ',' + (cy + 34) + ' Q' + (cx + 36) + ',' + (cy + 36) + ' ' + (cx + 40) + ',' + (cy + 66) + ' Z" fill="#93c5fd" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="' + cx + '" cy="' + (cy - 5) + '" r="35" fill="#1e293b"/><circle cx="' + cx + '" cy="' + cy + '" r="31" fill="#fed7aa" stroke="' + LINE + '" stroke-width="2.5"/>' + (extra || '');
  }
  var figHook = card('<rect x="16" y="16" width="196" height="118" rx="8" fill="#ffffff" stroke="#166534" stroke-width="6"/>' + letter(48, 52, true) + letter(100, 52, true) + letter(152, 52, true) +
    kid(306, 82, '<circle cx="318" cy="78" r="3.5" fill="' + INK + '"/><path d="M294,102 h16" stroke="' + INK + '" stroke-width="3"/><rect x="266" y="54" width="34" height="42" rx="3" fill="#fde68a" stroke="#92400e" stroke-width="3"/><circle cx="284" cy="77" r="4" fill="#ffffff" stroke="' + INK + '" stroke-width="2"/><path d="M262,146 Q246,116 268,98" fill="none" stroke="#fdba74" stroke-width="12" stroke-linecap="round"/>') +
    lab(114, 176, 'Nam thấy bảng', 'what Nam sees') + lab(306, 176, 'bìa có lỗ', 'pinhole card'), 212);

  var figRoute = card(eye({ xf: 126, cy: 86, fx: 282 }) + path('M116,112 V168 M158,122 V224 M286,116 V168', LINE, 2) + lab(92, 190, 'giác mạc', 'cornea', '#0369a1') + lab(172, 248, 'thể thuỷ tinh', 'lens', '#4338ca') + lab(296, 190, 'màng lưới', 'retina', '#c2410c'), 284);
  function book(x, cy) { return '<path d="M' + x + ',' + (cy - 34) + ' q-16,-8 -30,0 v68 q14,-8 30,0 z" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + path('M' + (x - 23) + ',' + (cy - 18) + ' h16 M' + (x - 23) + ',' + (cy - 6) + ' h16 M' + (x - 23) + ',' + (cy + 6) + ' h16', LINE, 2.5); }
  var figTune = card(eye({ xf: 176, cy: 86, fx: 332, src: 64, round: true, ghost: true }) + book(60, 86) + path('M208,122 V172', LINE, 2) + lab(64, 160, 'vật gần', 'near') + lab(214, 196, 'phồng tròn lên', 'gets rounder', '#4338ca'), 230);

  /* Rays that meet on the wall or in front of it: a dot or a smudge of light. */
  function beam(x0, cy, h, fx, wall) {
    var y = h * (wall - fx) / (fx - x0), s = '';
    [-1, 1].forEach(function (k) { s += path('M' + x0 + ',' + (cy + k * h) + ' L' + fx + ',' + cy + (wall > fx ? ' L' + wall + ',' + n1(cy + k * -y * -1) : ''), RAY, 3); });
    return s + path('M' + wall + ',' + (cy - 46) + ' V' + (cy + 46), '#ea580c', 6) + (y > 1 ? '<rect class="smear" x="' + (wall - 5) + '" y="' + n1(cy - y) + '" width="10" height="' + n1(2 * y) + '" fill="' + RED + '"/>' : '<circle cx="' + wall + '" cy="' + cy + '" r="6" fill="' + RED + '"/>');
  }
  var figSmear = card(beam(30, 66, 36, 220, 220) + letter(296, 44) + beam(30, 176, 36, 150, 220) + letter(296, 154, true) + S.arrow(236, 66, 274, 66) + S.arrow(236, 176, 270, 176) + lab(220, 254, 'màng lưới', 'retina', '#c2410c'), 290);
  function bar(x, cy, gap) { return path('M' + x + ',' + (cy - 48) + ' V' + (cy - gap) + ' M' + x + ',' + (cy + gap) + ' V' + (cy + 48), '#92400e', 9); }
  var figHole = card(path('M20,30 H70 M20,102 H70 M20,166 H70 M20,186 H70', RAY, 3) + beam(70, 66, 36, 170, 240) + bar(70, 66, 40) + letter(310, 44, true) + beam(70, 176, 10, 170, 240) + bar(70, 176, 13) + '<g transform="translate(310 154)">' + path('M30,0 H0 V44 H30 M0,22 H26', '#cbd5e1', 13) + path('M30,0 H0 V44 H30 M0,22 H26', '#475569', 7) + '</g>' + S.arrow(256, 66, 286, 66) + S.arrow(256, 176, 290, 176) + lab(92, 254, 'lỗ nhỏ', 'small hole', '#92400e') + lab(272, 254, 'vệt mờ nhỏ lại', 'smaller smudge', RED), 288);

  var figLong = card(eye({ xf: 126, cy: 86, rx: LONG, fx: 262 }) + path('M262,98 V176', RED, 2) + lab(248, 200, 'gặp nhau quá sớm', 'they meet too early', RED), 234);
  var figShort = card(eye({ xf: 176, cy: 86, rx: SHORT, fx: 352, src: 64 }) + book(60, 86) + path('M352,98 V176', RED, 2) + lab(276, 200, 'chưa kịp gặp nhau', 'not met yet', RED), 234);
  var figAstig = card('<ellipse cx="56" cy="44" rx="24" ry="24" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="3"/><ellipse class="rugby" cx="56" cy="128" rx="20" ry="34" fill="#fcd9b6" stroke="' + LINE + '" stroke-width="3"/>' + eye({ xf: 176, cy: 86, fx: 332, x0: 100, h2: 13, ray: '#6d28d9', dash: true }) + eye({ xf: 176, cy: 86, fx: 284, x0: 100 }).replace(/<ellipse class="ball"[^>]*>|<path class="cornea"[^>]*>|<ellipse class="lens"[^>]*>|<polyline[^>]*>/g, '') + path('M284,98 V176 M326,98 V176', RED, 2) + lab(300, 200, 'hai chỗ gặp', 'two focuses', RED) + lab(74, 200, 'cong lệch', 'uneven'), 234);
  var figGlasses = card(eye({ xf: 146, cy: 82, rx: LONG, fx: 330, glass: 'conc', xg: 72 }) + lab(150, 180, 'kính phân kì', 'diverging lens', BLUE) + eye({ xf: 146, cy: 290, rx: SHORT, fx: 274, glass: 'conv', xg: 72 }) + lab(150, 388, 'kính hội tụ', 'converging lens', BLUE), 422);

  function cell(x, y, art, vi, en) { return '<rect x="' + x + '" y="' + y + '" width="184" height="150" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><g transform="translate(' + (x + 6) + ' ' + (y + 8) + ') scale(0.6)">' + art + '</g>' + lab(x + 92, y + 124, vi, en); }
  var figSummary = card(cell(10, 10, eye({ xf: 70, cy: 70, fx: 226 }), 'nhìn rõ', 'clear') + cell(206, 10, eye({ xf: 70, cy: 70, rx: LONG, fx: 206 }), 'cận thị', 'short sight') +
    cell(10, 172, eye({ xf: 70, cy: 70, rx: SHORT, fx: 236 }), 'viễn thị', 'long sight') + cell(206, 172, eye({ xf: 80, cy: 70, rx: LONG, fx: 264, glass: 'conc', xg: 36, x0: 8 }), 'đeo kính', 'with glasses'), 334);

  /* p1: the same eye from the front, at noon and at dusk. */
  function front(cx, r) { return '<path d="M' + (cx - 76) + ',104 Q' + cx + ',36 ' + (cx + 76) + ',104 Q' + cx + ',172 ' + (cx - 76) + ',104 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/><circle cx="' + cx + '" cy="104" r="33" fill="#b45309" stroke="#78350f" stroke-width="2.5"/><circle class="pupil" cx="' + cx + '" cy="104" r="' + r + '" fill="#0f172a"/>'; }
  var figPupil = card(front(104, 9) + front(296, 23) + lab(104, 188, 'trưa nắng', 'sunny noon') + lab(296, 188, 'chập tối', 'dusk'), 222);
  /* p5: equal spokes as Quân sees them: upright ones sharp, level ones smudged. */
  var fan = '';
  for (var i = 0; i < 8; i++) {
    var a = i * 22.5 * Math.PI / 180, b = Math.round(12 * Math.abs(Math.cos(a))), dx = 98 * Math.cos(a), dy = 98 * Math.sin(a), dd = 'M' + n1(200 + 0.42 * dx) + ',' + n1(116 + 0.42 * dy) + ' L' + n1(200 + dx) + ',' + n1(116 + dy) + ' M' + n1(200 - 0.42 * dx) + ',' + n1(116 - 0.42 * dy) + ' L' + n1(200 - dx) + ',' + n1(116 - dy);
    fan += (b > 3 ? path(dd, '#cbd5e1', 4 + b) : '') + '<path class="spoke" data-a="' + i * 22.5 + '" d="' + dd + '" fill="none" stroke="' + (b > 10 ? '#94a3b8' : b > 5 ? '#64748b' : INK) + '" stroke-width="' + (4 + b / 3).toFixed(1) + '"/>';
  }
  var figFan = card(fan, 232);
  var figStrong = card(eye({ xf: 146, cy: 86, rx: 84, fx: 352, glass: 'conc', xg: 72 }) + lab(200, 190, 'kính quá mạnh', 'glasses too strong', BLUE), 224);
  function hundred(x, y, n) { var s = ''; for (var k = 0; k < 100; k++) s += '<circle class="' + (k < n ? 'near' : 'ok') + '" cx="' + (x + 16 * (k % 10)) + '" cy="' + (y + 16 * Math.floor(k / 10)) + '" r="6" fill="' + (k < n ? RED : '#ffffff') + '" stroke="' + (k < n ? RED : '#64748b') + '" stroke-width="2"/>'; return s; }
  var figTrial = card(hundred(28, 24, 30) + hundred(228, 24, 40) + lab(100, 208, 'nhóm A', 'group A') + lab(300, 208, 'nhóm B', 'group B') + '<circle cx="60" cy="244" r="6" fill="' + RED + '"/>' + lab(80, 252, 'bạn mới bị cận', 'newly short-sighted', RED, 'start'), 284);

  var altRoute = q('Mắt nhìn từ bên cạnh. Hai tia sáng gãy nhiều ở giác mạc, gãy thêm một ít ở thể thuỷ tinh, gặp nhau trên màng lưới.', 'An eye from the side. Two rays bend a lot at the cornea, a little more at the lens, and meet on the retina.');
  var altTune = q('Quyển sách ở gần, tia sáng tới mắt loe ra. Thể thuỷ tinh phồng tròn lên nên tia vẫn gặp nhau trên màng lưới.', 'A near book sends spreading rays to the eye. The lens has become rounder, so the rays still meet on the retina.');
  var altLong = q('Cầu mắt dài. Hai tia sáng gặp nhau ở trước màng lưới rồi lại tách ra.', 'A long eyeball. The two rays meet in front of the retina and then spread again.');
  var altShort = q('Cầu mắt ngắn nhìn sách ở gần. Tia sáng tới màng lưới mà chưa gặp nhau, nét đứt cho thấy chỗ gặp ở phía sau.', 'A short eyeball looks at a near book. The rays reach the retina before meeting; dashes show the meeting place behind it.');
  var altGlasses = q('Trên: kính phân kì làm tia loe ra, mắt dài có tia gặp nhau đúng màng lưới. Dưới: kính hội tụ gom tia, mắt ngắn có tia gặp nhau đúng màng lưới.', 'Top: a diverging lens spreads the rays, and in the long eye they meet on the retina. Bottom: a converging lens gathers them, and in the short eye they meet on the retina.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-vision',
    version: 1,
    minutes: 30,
    summary: q('Mắt tự chỉnh để nhìn rõ xa và gần ra sao, và kính giúp gì khi ảnh rơi sai chỗ?', 'How does the eye adjust to see far and near, and what do glasses do when the image falls in the wrong place?'),
    terms: [q('giác mạc', 'cornea'), q('thể thuỷ tinh', 'lens of the eye'), q('màng lưới', 'retina'), q('điểm hội tụ', 'focus, where rays meet'), q('điều tiết', 'accommodation'), q('cận thị', 'short sight'), q('viễn thị', 'long sight'), q('loạn thị', 'astigmatism')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoa Học Tự Nhiên - THCS', verified: '2026-12-26', title: q('Vật lý 9 - Chủ đề 27: MẮT', 'The eye, a physics lesson (Vietnamese)'), url: 'https://www.youtube.com/watch?v=TLy4qot8hAg' },
      { kind: 'video', lang: 'vi', source: 'Bệnh Viện Mắt Quốc Tế Việt - Nga', verified: '2026-12-26', title: q('Phân biệt cận thị và loạn thị?', 'Telling short sight from astigmatism (Vietnamese)'), url: 'https://www.youtube.com/watch?v=lXAQ-5m9ayc' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Kính giúp ta nhìn rõ bằng cách nào? (tiếng Anh)', 'How do glasses help us see?'), url: 'https://www.youtube.com/watch?v=ypF037wlYZg' }
    ],
    steps: {
      hook: {
        scenario: q('Nam bị cận mà để quên kính ở nhà. Ngồi cuối lớp, Nam thấy chữ trên bảng nhoè hết. Nam lấy miếng bìa có một lỗ nhỏ bằng đầu tăm, để sát mắt rồi nhìn lên bảng.', 'Nam is short-sighted and has left his glasses at home. From the back row, the writing on the board is all blurred. He takes a card with a tiny hole, holds it close to his eye and looks at the board.'),
        prompt: q('Con đoán xem, qua cái lỗ ấy Nam thấy chữ thế nào?', 'What do you think the writing looks like through the hole?'),
        figure: { svg: figHook, alt: q('Chữ trên bảng nhoè. Bạn Nam cầm miếng bìa có lỗ nhỏ trước một mắt.', 'Blurred letters on the board. Nam holds a card with a small hole in front of one eye.') },
        options: [
          { text: q('Nhoè hơn, vì bìa chặn gần hết ánh sáng', 'More blurred, as the card stops most of the light') },
          { text: q('Tối đi nhưng rõ nét hơn', 'Darker but sharper') },
          { text: q('Vẫn nhoè y như cũ, chỉ thấy ít chữ hơn', 'Just as blurred, only fewer letters') }
        ],
        answer: 1,
        reveal: q('Chữ tối đi nhưng rõ nét hơn hẳn. Miếng bìa chẳng có mắt kính nào, nó chỉ chặn bớt ánh sáng. Vậy chữ nhoè không phải vì thiếu sáng. Trong mắt Nam đang có chuyện gì?', 'The writing is darker but much sharper. The card has no lens at all; it only blocks some light. So the blur is not due to too little light. What is going on inside Nam’s eye?')
      },
      explore: {
        intro: q('Chỗ các tia sáng gặp nhau gọi là điểm hội tụ. Điểm ấy nằm đúng màng lưới, lớp trong cùng ở phía sau mắt, thì con nhìn rõ. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The place where light rays meet is called the focus. You see clearly when it falls right on the retina, the layer at the back of the eye. Pick a case, guess, then see the result. Only the first guess counts.'),
        widget: 'b8-vision/focus-lab',
        tasks: [
          { id: 'b8vs-t1', auto: true, text: q('Mở Mắt tự chỉnh. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The eye adjusts. Get 4 cases right on the first guess.') },
          { id: 'b8vs-t2', auto: true, text: q('Mở Đeo thử kính. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Try on glasses. Get 4 cases right on the first guess.') },
          { id: 'b8vs-t3', auto: false, text: q('Đưa ngón tay cách mắt một gang, nhìn ngón tay rồi nhìn bức tường xa. Con thấy cái nào nhoè đi thì đánh dấu.', 'Hold a finger a hand span from your eyes. Look at the finger, then at a far wall. Tick when you have noticed which one goes blurred.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Mắt đưa tia sáng về đúng chỗ', 'The eye brings rays to the right place'),
            items: [
              { svg: figRoute, alt: altRoute, text: q('Tia sáng từ không khí vào mắt gãy hướng nhiều nhất ở giác mạc. Thể thuỷ tinh bẻ thêm một ít.', 'Light coming from air into the eye bends most at the cornea. The lens bends it a little more.') },
              { svg: figTune, alt: altTune, text: q('Vật ở gần thì tia tới mắt loe hơn. Cơ trong mắt co, thể thuỷ tinh phồng tròn lên. Đó là điều tiết.', 'Rays from a near object spread more. An eye muscle tightens and the lens gets rounder. This is accommodation.') },
              { svg: figSmear, alt: q('Trên: tia gặp nhau đúng màng lưới, chữ E nét. Dưới: tia gặp nhau trước màng lưới, để lại vệt đỏ, chữ E nhoè.', 'Top: rays meet on the retina and the letter E is sharp. Bottom: they meet in front, leave a red smudge, and the E is blurred.'), text: q('Tia gặp nhau trên màng lưới thì được một chấm nét. Gặp nhau ở chỗ khác thì thành vệt mờ.', 'Rays that meet on the retina give a sharp dot. If they meet elsewhere, they leave a smudge.') },
              { svg: figHole, alt: q('Trên: chùm tia rộng để lại vệt mờ lớn. Dưới: lỗ nhỏ chỉ cho chùm tia hẹp qua, vệt mờ nhỏ, chữ E rõ hơn.', 'Top: a wide beam leaves a big smudge. Bottom: a small hole lets a narrow beam through, the smudge is small and the E is clearer.'), text: q('Lỗ trên miếng bìa của Nam chỉ cho chùm tia hẹp đi qua. Vệt mờ nhỏ lại nên chữ nét hơn.', 'The hole in Nam’s card lets only a narrow beam through. The smudge shrinks, so the writing looks sharper.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Không bao giờ nhìn Mặt Trời, kể cả qua lỗ nhỏ. Ánh nắng vẫn làm hỏng màng lưới mà con không thấy đau.', 'Never look at the Sun, not even through a small hole. Sunlight still damages the retina, and you feel no pain.') },
          { type: 'callout', kind: 'myth', text: q('Nhiều bạn nghĩ đọc truyện là cho mắt nghỉ. Thật ra nhìn gần thì cơ trong mắt phải co, nhìn xa cơ mới được thả lỏng.', 'Many people think reading comics rests the eyes. In fact the eye muscle tightens for near things and relaxes only for far ones.') },
          { type: 'check', question: mc('b8vs-c1', 'explain',
            q('Mở mắt dưới hồ bơi, con thấy gì cũng nhoè. Đeo kính bơi thì rõ, vì giữa kính và mắt có một lớp không khí. Lớp không khí ấy giúp gì?', 'With open eyes under water everything is blurred. With swimming goggles you see clearly, thanks to a layer of air between goggles and eye. How does that air help?'), [
              [q('Nó ngăn nước hồ nên mắt đỡ cay và đỡ mỏi', 'It keeps pool water out, so the eyes sting less'), q('Mắt đỡ cay thì dễ chịu hơn. Nhưng điều đó có đưa các tia về gặp nhau đúng chỗ không?', 'Less sting feels better. But does that bring the rays together in the right place?')],
              [q('Nó phóng to mọi vật nên chữ nhoè dễ đọc', 'It enlarges things, so blurred letters are easy to read'), q('Chữ nhoè mà phóng to thì vẫn là chữ nhoè.', 'A blurred letter made bigger is still blurred.')],
              [q('Nó giúp giác mạc bẻ được tia sáng mạnh trở lại', 'It lets the cornea bend light strongly again'), q('Ánh sáng lại đi từ không khí vào giác mạc như khi ở trên bờ.', 'Light again goes from air into the cornea, as on land.'), true],
              [q('Nó ép cầu mắt ngắn lại nên màng lưới tiến lên', 'It squeezes the eyeball shorter, moving the retina up'), q('Kính bơi chỉ tì vào quanh hốc mắt, không chạm vào cầu mắt.', 'Goggles press around the eye socket. They do not touch the eyeball.')]
            ], q('Giác mạc và nước bẻ ánh sáng gần như nhau. Dưới nước, tia sáng gần như đi thẳng qua giác mạc, còn thể thuỷ tinh thì không bù nổi.', 'Cornea and water bend light almost equally. Under water, light goes nearly straight through the cornea, and the lens cannot make up for that.')) },
          {
            type: 'chain',
            title: q('Khi tia sáng gặp nhau sai chỗ', 'When rays meet in the wrong place'),
            items: [
              { svg: figLong, alt: altLong, text: q('Cận thị thường do cầu mắt dài. Tia từ vật ở xa gặp nhau trước màng lưới nên nhìn xa bị mờ.', 'Short sight usually comes from a long eyeball. Rays from far things meet in front of the retina, so far things blur.') },
              { svg: figShort, alt: altShort, text: q('Viễn thị thường do cầu mắt ngắn, nhìn gần khó rõ. Bạn nhỏ viễn nhẹ tự điều tiết bù được nhưng mau mỏi.', 'Long sight usually comes from a short eyeball; near things blur. Children with mild long sight can adjust, but tire quickly.') },
              { svg: figAstig, alt: q('Một quả bóng tròn và một quả bóng bầu dục. Trong mắt loạn thị, hai cặp tia gặp nhau ở hai chỗ khác nhau.', 'A round ball and a rugby ball. In an eye with astigmatism, two pairs of rays meet in two different places.'), text: q('Loạn thị do giác mạc cong lệch như quả bóng bầu dục. Tia có hai điểm hội tụ, xa hay gần đều nhoè.', 'Astigmatism: the cornea is curved like a rugby ball. Two directions have two focuses, so far and near both blur.') },
              { svg: figGlasses, alt: altGlasses, text: q('Kính phân kì cho mắt cận đẩy điểm hội tụ ra sau. Kính hội tụ cho mắt viễn kéo điểm ấy ra trước.', 'Diverging glasses for short sight push the focus back. Converging glasses for long sight pull it forward.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đeo kính một thời gian có khỏi cận không? Không. Kính chỉ dời điểm hội tụ khi con đang đeo, cầu mắt vẫn dài như cũ.', 'Does wearing glasses cure short sight after a while? No. They move the focus only while you wear them; the eyeball stays as long as before.') },
          { type: 'callout', kind: 'real', text: q('Nhìn gần quá lâu và ít ra ngoài trời ban ngày thì dễ bị cận. Chuyên gia khuyên trẻ ra ngoài mỗi ngày từ 90 phút tới 2 giờ.', 'Long near work and little daylight make short sight more likely. Experts advise children to be outdoors 90 minutes to 2 hours a day.') },
          { type: 'callout', kind: 'warning', text: q('Bỗng nhiên mờ mắt, thấy loé sáng, mắt bị thương: đi cấp cứu ngay. Hoá chất vào mắt: rửa liên tục bằng nước sạch rồi đi cấp cứu.', 'Sudden blur, flashes of light or an eye injury: go to emergency care at once. Chemical in the eye: keep rinsing with clean water, then go.') },
          { type: 'check', question: mc('b8vs-c2', 'explain',
            q('Hoa bị cận và không đeo kính. Hoa đi dần từ cuối lớp lên sát bảng. Trong mắt Hoa, điểm hội tụ của các tia từ chữ trên bảng thay đổi thế nào?', 'Hoa is short-sighted and wears no glasses. She walks from the back of the class up to the board. In her eye, how does the focus of rays from the writing change?'), [
              [q('Lùi dần về phía màng lưới nên chữ rõ lên', 'It moves back to the retina, so the writing clears'), q('Bảng càng gần, tia tới mắt càng loe nên gặp nhau càng muộn.', 'The nearer the board, the more its rays spread, so they meet later.'), true],
              [q('Tiến dần về phía giác mạc nên chữ rõ lên', 'It moves up to the cornea, so the writing clears'), q('Con vẽ thử mắt cận xem. Điểm ấy tiến thêm ra trước thì vệt mờ to ra hay nhỏ đi?', 'Sketch a short-sighted eye. If the focus moves further forward, does the smudge grow or shrink?')],
              [q('Đứng yên, chữ dễ đọc chỉ vì trông to hơn', 'It stays put; the writing only looks bigger'), q('Chữ trông to hơn thật. Nhưng tia từ bảng gần có tới mắt giống tia từ bảng xa không?', 'The writing does look bigger. But do rays from a near board reach the eye like rays from a far one?')],
              [q('Nằm đúng màng lưới từ đầu, chỉ là bảng quá xa', 'It was on the retina all along; the board was too far'), q('Nếu vậy thì ngồi cuối lớp Hoa đã thấy chữ nét rồi.', 'Then the writing would already be sharp from the back row.')]
            ], q('Vì vậy bạn cận thị nhìn gần vẫn rõ. Lên ngồi bàn đầu thì đọc được bảng, nhưng mắt vẫn cận và vẫn cần đi đo.', 'That is why short-sighted people see near things well. The front row helps with the board, but the eye is still short-sighted and still needs a test.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn mắt: nhìn rõ, điểm hội tụ trên màng lưới; cận thị, ở trước; viễn thị, ở sau; mắt cận đeo kính, trở lại màng lưới.', 'Four eyes: clear sight, focus on the retina; short sight, in front; long sight, behind; short-sighted eye with glasses, back on the retina.') },
        keyPoints: [
          { svg: figRoute, alt: altRoute, text: q('Giác mạc bẻ tia nhiều nhất, thể thuỷ tinh chỉnh thêm.', 'The cornea bends light most; the lens fine-tunes it.') },
          { svg: figTune, alt: altTune, text: q('Nhìn gần, thể thuỷ tinh phồng tròn lên để điều tiết.', 'For near things, the lens gets rounder.') },
          { svg: figLong, alt: altLong, text: q('Cận thị: điểm hội tụ ở trước màng lưới, nhìn xa mờ.', 'Short sight: focus in front of the retina, far things blur.') },
          { svg: figShort, alt: altShort, text: q('Viễn thị: điểm hội tụ ở sau màng lưới, nhìn gần khó.', 'Long sight: focus behind the retina, near things are hard.') },
          { svg: figGlasses, alt: altGlasses, text: q('Kính dời điểm hội tụ về màng lưới, không chữa khỏi tật.', 'Glasses move the focus to the retina; they do not cure.') }
        ],
        links: [
          { lesson: 'b8-nerves-senses', note: q('Con đã biết màng lưới gửi tín hiệu lên não. Ở đây con biết thêm vì sao ảnh trên màng lưới có lúc nét, có lúc nhoè.', 'You know the retina sends signals to the brain. Here you learn why the image on it is sometimes sharp and sometimes blurred.') },
          { lesson: 'p9-lenses', note: q('Lên lớp 9 con sẽ học kĩ thấu kính hội tụ và phân kì, chính là hai loại mắt kính trong bài này.', 'In grade 9 you will study converging and diverging lenses, the two kinds of glasses in this lesson.') }
        ]
      },
      practice: {
        questions: [
          mc('b8vs-p1', 'connect',
            q('Chị Hà bị cận, không đeo kính. Trưa nắng, đồng tử của chị nhỏ lại như hình, và chị đọc biển hiệu ở xa dễ hơn lúc chập tối. Ngoài chuyện đủ sáng, vì sao đồng tử nhỏ lại giúp được chị?', 'Ha is short-sighted and wears no glasses. At sunny noon her pupils shrink, as shown, and she reads far signs more easily than at dusk. Apart from enough light, why does a smaller pupil help her?'), [
              [q('Nó kéo cầu mắt ngắn bớt nên màng lưới tiến lên', 'It pulls the eyeball shorter, moving the retina forward'), q('Đồng tử chỉ là một cái lỗ, không kéo được cầu mắt.', 'The pupil is only a hole. It cannot pull on the eyeball.')],
              [q('Nó ép thể thuỷ tinh phồng lên nên tia gặp nhau sớm', 'It presses the lens rounder, so rays meet earlier'), q('Ở mắt cận, tia vốn đã gặp nhau quá sớm. Sớm hơn nữa thì sao?', 'In a short-sighted eye rays already meet too early. What if they meet even earlier?')],
              [q('Nó cho nhiều ánh sáng vào mắt hơn lúc mở rộng', 'It lets in more light than a wide pupil does'), q('Lỗ nhỏ đi thì ánh sáng lọt qua nhiều hơn hay ít hơn?', 'When a hole gets smaller, does more or less light pass?')],
              [q('Nó chỉ để một chùm tia hẹp đi vào trong mắt', 'It lets only a narrow beam of light into the eye'), q('Chùm tia hẹp để lại vệt mờ nhỏ trên màng lưới.', 'A narrow beam leaves only a small smudge on the retina.'), true]
            ], q('Đồng tử là cái lỗ tròn đen giữa mắt. Khi nhỏ lại, nó làm việc giống miếng bìa đục lỗ của Nam. Nheo mắt cũng làm chùm tia hẹp đi như vậy.', 'The pupil is the round black hole in the middle of the eye. When it shrinks, it works like Nam’s card. Squinting narrows the beam in the same way.'),
            { svg: figPupil, alt: q('Mắt của chị Hà nhìn từ phía trước vào hai lúc, trưa nắng và chập tối. Vòng đen ở giữa có cỡ khác nhau.', 'Ha’s eye from the front at two times, sunny noon and dusk. The black circle in the middle differs in size.') }),
          {
            id: 'b8vs-p2', type: 'order', kind: 'explain',
            prompt: q('Khoa có mắt bình thường. Khoa đang ngắm ngọn cây ở xa thì cúi xuống đọc tin nhắn trên tay. Con xếp các việc xảy ra theo đúng thứ tự.', 'Khoa has normal eyes. He is looking at a far treetop, then looks down to read a message in his hand. Put the events in the right order.'),
            items: [
              { text: q('Thể thuỷ tinh đang dẹt, ngọn cây rõ nét', 'The lens is flat and the treetop is sharp') },
              { text: q('Tia từ điện thoại tới mắt, loe hơn tia từ ngọn cây', 'Rays from the phone arrive, spreading more than those from the tree') },
              { text: q('Tia tới màng lưới mà chưa gặp nhau, chữ còn nhoè', 'They reach the retina before meeting, so the text is blurred') },
              { text: q('Cơ trong mắt co lại, thể thuỷ tinh phồng lên', 'The eye muscle tightens and the lens gets rounder') },
              { text: q('Tia gặp nhau đúng màng lưới, chữ rõ nét', 'The rays meet on the retina and the text is sharp') }
            ],
            wrongFeedback: q('Con nghĩ xem mắt đang chỉnh cho vật nào lúc đầu, cái gì đổi trước khi mắt kịp chỉnh, và mắt chỉnh lại để làm gì.', 'Ask what the eye was set for at first, what changed before the eye could adjust, and what the adjusting is for.'),
            explain: q('Cả chuỗi này xảy ra rất nhanh nên con ít khi để ý. Con thử lại với ngón tay và bức tường ở xa thì sẽ nhận ra.', 'All this happens so fast that you rarely notice it. Try it again with your finger and a far wall.')
          },
          {
            id: 'b8vs-p3', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mắt cận của An có đồng tử rộng 4 mm. Ngọn đèn xa để lại trên màng lưới vệt mờ rộng 0,2 mm. Vệt mờ tỉ lệ với chùm tia. Nhìn qua lỗ rộng 1 mm sát mắt, vệt mờ rộng mấy mm?', 'Suppose An’s short-sighted eye has a pupil 4 mm wide. A far lamp leaves a smudge 0.2 mm wide on the retina. Its width is proportional to the beam. Through a 1 mm hole at the eye, how wide is the smudge, in mm?'),
            answer: 0.05, tolerance: 0.0001, unit: q('mm', 'mm'),
            wrongFeedback: q('Con so chùm tia lúc sau với lúc đầu: hẹp đi mấy lần? Vệt mờ cũng hẹp đi đúng bấy nhiêu lần.', 'Compare the new beam with the old one: how many times narrower? The smudge narrows by the same factor.'),
            explain: q('Chùm tia hẹp đi 4 : 1 = 4 lần, nên vệt mờ còn 0,2 : 4 = 0,05 mm. Nhưng ánh sáng vào mắt cũng ít đi nhiều, vì vậy không ai đục lỗ bìa để đeo thay kính.', 'The beam is 4 : 1 = 4 times narrower, so the smudge is 0.2 : 4 = 0.05 mm. Much less light gets in too, which is why nobody wears a card with a hole instead of glasses.')
          },
          mc('b8vs-p4', 'find-error',
            q('Vy hay cầm sách cách mắt 15 cm. Dũng nói: “Chắc chắn Vy bị cận.” Quan sát nào cho thấy Dũng kết luận quá vội?', 'Vy often holds her book 15 cm from her eyes. Dung says, “Vy is short-sighted for sure.” Which observation shows that Dung decided too fast?'), [
              [q('Đọc xong một chương truyện, Vy kêu hai mắt hơi mỏi', 'After one chapter, Vy says her eyes are a bit tired'), q('Đọc gần lâu thì mắt nào cũng mỏi. Điều này không giúp phân biệt.', 'Any eye tires after long near reading. This does not tell cases apart.')],
              [q('Ngồi cuối lớp, Vy đọc rõ dòng chữ nhỏ trên bảng', 'From the back row, Vy reads small writing on the board'), q('Mắt cận mà không đeo kính thì nhìn xa phải mờ.', 'A short-sighted eye without glasses would see far things blurred.'), true],
              [q('Bố và anh trai của Vy đều đeo kính cận từ nhỏ', 'Vy’s father and brother have worn glasses since childhood'), q('Nhà có người cận thì Vy dễ cận hơn. Điều này có làm lời Dũng yếu đi không?', 'With short sight in the family, Vy is more at risk. Does that weaken what Dung says?')],
              [q('Đưa sách ra xa thêm hai gang tay, Vy thấy chữ nhoè', 'With the book two hand spans further away, the text blurs'), q('Nhìn xa thì nhoè, vậy lời Dũng mạnh lên hay yếu đi?', 'Further away it blurs. Does that make Dung’s claim stronger or weaker?')]
            ], q('Cầm sách gần chỉ là manh mối. Có bạn cầm gần vì thói quen, vì chữ nhỏ hay thiếu sáng. Muốn biết chắc phải đi đo mắt. Dù mắt tốt, Vy cũng nên để sách xa hơn.', 'Holding a book close is only a clue. It may be habit, small print or poor light. An eye test is the way to be sure. Even with good eyes, Vy should hold the book further away.')),
          mc('b8vs-p5', 'explain',
            q('Các vạch trên tờ giấy được in đậm như nhau. Quân che một mắt rồi nhìn thì thấy như hình, đứng gần hay xa cũng vậy. Điều gì trong mắt Quân giải thích đúng nhất?', 'The lines on the paper are printed equally dark. With one eye covered, Quan sees what the picture shows, both near and far. What in Quan’s eye explains this best?'), [
              [q('Cầu mắt quá dài nên mọi tia đều gặp nhau sớm', 'The eyeball is too long, so all rays meet early'), q('Nếu vậy thì vạch ngang và vạch dọc phải nhoè như nhau.', 'Then level and upright lines would be equally blurred.')],
              [q('Cầu mắt quá ngắn nên mọi tia đều gặp nhau muộn', 'The eyeball is too short, so all rays meet late'), q('Con so vạch ngang với vạch dọc trong hình. Cầu mắt ngắn có phân biệt hướng không?', 'Compare level and upright lines in the picture. Does a short eyeball treat directions differently?')],
              [q('Giác mạc cong theo chiều dọc và chiều ngang khác nhau', 'The cornea curves differently up-down and left-right'), q('Mỗi hướng có một điểm hội tụ, nên có vạch rõ, có vạch nhoè.', 'Each direction has its own focus, so some lines are sharp and some blurred.'), true],
              [q('Thể thuỷ tinh cứng nên không phồng lên khi nhìn gần', 'The lens is stiff and cannot get rounder for near things'), q('Lúc đứng xa, thể thuỷ tinh đâu cần phồng mà Quân vẫn thấy nhoè.', 'From far away the lens need not get rounder, yet Quan still sees blur.')]
            ], q('Quân có dấu hiệu loạn thị và nên đi đo mắt. Kính cho mắt loạn thị bẻ tia theo mỗi hướng một khác, nên thợ phải lắp đúng chiều.', 'Quan shows signs of astigmatism and should have an eye test. Glasses for astigmatism bend light differently in each direction, so they must be fitted the right way round.'),
            { svg: figFan, alt: q('Các vạch toả ra từ một tâm. Vạch dọc đen nét, càng gần nằm ngang càng nhạt và nhoè.', 'Lines spread from one centre. Upright lines are sharp and black; the closer to level, the paler and more blurred.') }),
          mc('b8vs-p6', 'what-if',
            q('Minh cận nhẹ. Nếu Minh đeo kính cận quá mạnh thì khi nhìn xa, điểm hội tụ bị đẩy ra sau màng lưới như hình. Mắt Minh phải làm gì để vẫn thấy rõ?', 'Minh is slightly short-sighted. If his glasses are too strong, then for far things the focus is pushed behind the retina, as shown. What must his eye do to see clearly?'), [
              [q('Phồng thể thuỷ tinh lên cả khi nhìn xa', 'Keep the lens rounded even for far things'), q('Như vậy kéo được điểm hội tụ về, nhưng cơ trong mắt không lúc nào được nghỉ.', 'That pulls the focus back, but the eye muscle never gets a rest.'), true],
              [q('Để thể thuỷ tinh dẹt hết mức rồi thả lỏng', 'Let the lens go as flat as it can and relax'), q('Thể thuỷ tinh dẹt thì bẻ tia yếu đi. Điểm hội tụ sẽ đi về phía nào?', 'A flatter lens bends light less. Which way does the focus go then?')],
              [q('Mở rộng đồng tử để đón thêm ánh sáng', 'Open the pupil wider to take in more light'), q('Chùm tia rộng hơn thì vệt mờ to ra hay nhỏ lại?', 'With a wider beam, does the smudge grow or shrink?')],
              [q('Không cần làm gì, kính càng mạnh càng rõ', 'Nothing; the stronger the glasses, the clearer'), q('Con nhìn lại hình. Lúc này các tia đã gặp nhau trên màng lưới chưa?', 'Look at the picture again. Do the rays meet on the retina now?')]
            ], q('Vì thế đeo kính quá mạnh dễ mỏi mắt, nhức đầu mà người đeo vẫn tưởng là rõ. Con số ghi trên kính phải do người đo mắt tìm ra.', 'So glasses that are too strong tire the eyes and give headaches, while the wearer still thinks they see well. The number on the glasses must come from an eye test.'),
            { svg: figStrong, alt: q('Mắt đeo kính phân kì. Tia tới màng lưới mà chưa gặp nhau, chỗ gặp nằm phía sau.', 'An eye behind a diverging lens. The rays reach the retina before meeting; the meeting place is behind it.') })
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để hiểu mắt của người thân và chọn cách chăm sóc mắt có bằng chứng.', 'Use what you have learned to understand a relative’s eyes and choose eye care backed by evidence.'),
        mission: q('Nhờ người lớn đục một lỗ nhỏ bằng đầu tăm trên miếng bìa. Trong phòng sáng, con đứng xa tờ lịch, nhìn khi có bìa và khi không có. Chữ khác nhau thế nào? Chỉ nhìn tờ lịch, không nhìn Mặt Trời hay bóng đèn.', 'Ask an adult to make a hole as small as a toothpick tip in a card. In a bright room, stand far from a calendar and look with and without the card. How does the text change? Look only at the calendar, never at the Sun or a lamp.'),
        questions: [
          mc('b8vs-a1', 'real-world',
            q('Bà nội 65 tuổi, trước nay mắt tốt. Bây giờ bà nhìn xa vẫn rõ, nhưng phải đưa điện thoại ra xa mới đọc được tin nhắn. Trong mắt bà có gì thay đổi?', 'Grandma is 65 and has always had good eyes. She still sees far things clearly, but must hold her phone far away to read a message. What has changed in her eyes?'), [
              [q('Cầu mắt dài thêm nên tia gặp nhau quá sớm', 'The eyeball is longer, so rays meet too early'), q('Nếu vậy thì bà phải mờ khi nhìn xa hay nhìn gần?', 'In that case, would far or near things be blurred?')],
              [q('Giác mạc dẹt hẳn đi nên bẻ tia sáng rất yếu', 'The cornea is much flatter and bends light weakly'), q('Giác mạc lo phần lớn việc bẻ tia. Nó yếu hẳn đi thì bà có còn nhìn xa rõ không?', 'The cornea does most of the bending. If it became weak, would she still see far things clearly?')],
              [q('Màng lưới nhận ít ánh sáng hơn nên chữ bị tối', 'The retina takes in less light, so the text is dark'), q('Đưa điện thoại ra xa đâu làm chữ sáng thêm, vậy mà bà lại đọc được.', 'Moving the phone away does not make the text brighter, yet she can read it then.')],
              [q('Thể thuỷ tinh cứng hơn nên không phồng đủ nữa', 'The lens is stiffer and cannot get round enough'), q('Nhìn xa không cần phồng nên vẫn rõ, chỉ nhìn gần mới khó.', 'Far things need no rounding, so they stay clear. Only near things are hard.'), true]
            ], q('Đó là lão thị, lớn tuổi thì ai cũng gặp. Viễn thị thì khác, thường do cầu mắt ngắn và trẻ em cũng có thể bị. Bà nên đi đo mắt để có kính đọc sách vừa với mình.', 'This is presbyopia, and it comes to everyone with age. Long sight is different: it usually comes from a short eyeball, and children can have it too. Grandma should have an eye test to get reading glasses that suit her.')),
          mc('b8vs-a2', 'real-world',
            q('Trong một thí nghiệm ở Quảng Châu, nhóm A có thêm 40 phút ra sân mỗi ngày học, nhóm B thì không. Hình cho biết kết quả sau 3 năm, tính trên 100 bạn. Trường con nên làm gì?', 'In a trial in Guangzhou, group A had 40 extra minutes outdoors every school day; group B did not. The picture shows the result after 3 years, for 100 children each. What should your school do?'), [
              [q('Thêm giờ ra sân và thôi đo mắt, vì sẽ hết bạn cận', 'Add outdoor time and stop eye tests, as no one will be short-sighted'), q('Con đếm các chấm đỏ ở nhóm A. Có phải không còn chấm nào không?', 'Count the red dots in group A. Are there none left?')],
              [q('Thêm giờ ra sân và vẫn đo mắt đều cho cả trường', 'Add outdoor time and keep testing everyone’s eyes'), q('Nhóm A ít bạn cận hơn, nhưng vẫn có bạn cần kính.', 'Group A has fewer cases, but some children still need glasses.'), true],
              [q('Không thêm giờ ra sân, vì nhóm A vẫn có bạn cận', 'Add no outdoor time, as group A still has cases'), q('Một cách không chặn được hết thì có phải là vô ích không? Con so hai nhóm.', 'If something does not stop every case, is it useless? Compare the two groups.')],
              [q('Cho bạn nào đang cận bỏ kính rồi ra sân cả buổi', 'Have short-sighted pupils drop their glasses and stay outside'), q('Hình đếm những bạn mới bị cận. Nó có nói gì về việc bỏ kính không?', 'The picture counts new cases. Does it say anything about going without glasses?')]
            ], q('Cứ 100 bạn thì nhóm A có 30 bạn mới bị cận, nhóm B có 40. Đây là thí nghiệm thật với hơn 1 500 bạn vào lớp 1, số đo được là 30,4% và 39,5%.', 'In every 100 children, 30 in group A became short-sighted and 40 in group B. This was a real trial with over 1,500 children starting grade 1; the measured values were 30.4% and 39.5%.'),
            { svg: figTrial, alt: q('Mỗi nhóm có 100 chấm. Chấm đỏ là bạn mới bị cận: nhóm A có ba hàng, nhóm B có bốn hàng.', 'Each group has 100 dots. Red dots are new cases of short sight: three rows in group A, four rows in group B.') }),
          {
            id: 'b8vs-a3', type: 'open', kind: 'explain',
            prompt: q('Lan hay nheo mắt nhìn bảng. Chị họ cho Lan kính cận cũ, bảo đeo luôn khỏi cần đi khám. Bà lại dặn đừng đeo kính, đeo vào mắt càng yếu. Con giúp Lan trả lời cả hai người.', 'Lan squints at the board. Her cousin gives her old glasses and says she needs no eye test. Grandma says not to wear any, because glasses weaken the eyes. Help Lan answer them both.'),
            points: [
              q('Kính của chị đo cho mắt chị. Ở mắt Lan, điểm hội tụ có thể vẫn lệch khỏi màng lưới.', 'The cousin’s glasses fit the cousin. In Lan’s eye the focus may still miss the retina.'),
              q('Kính đúng số chỉ đổi hướng tia sáng ở ngoài mắt, không làm cầu mắt dài thêm.', 'The right glasses only turn light outside the eye. They do not lengthen the eyeball.'),
              q('Nheo mắt mới là manh mối, Lan cần đi đo mắt. Lời lẽ lễ phép, cảm ơn cả hai.', 'Squinting is only a clue, so Lan needs an eye test. Be polite and thank them both.')
            ],
            model: q('Em cảm ơn chị, nhưng kính này đo cho mắt chị. Mắt em khác, đeo vào điểm hội tụ có thể vẫn lệch, dễ nhức đầu. Bà ơi, kính đúng số chỉ đưa ảnh về đúng chỗ chứ không làm mắt yếu đi đâu ạ. Cháu hay nheo mắt nên cháu xin bố mẹ cho đi đo mắt trước, rồi mới làm kính.', 'Thank you, but these glasses were made for your eyes. Mine are different, so the focus could still be off and give me a headache. Grandma, the right glasses only put the image in the right place; they do not weaken eyes. I squint a lot, so I will ask my parents for an eye test first and get glasses after that.'),
            explain: q('Tổ chức Y tế Thế giới cũng nói đeo kính không làm mắt trẻ kém đi. Mắt trẻ còn thay đổi khi lớn, nên đã đeo kính rồi vẫn phải đi đo lại theo hẹn.', 'The World Health Organization also says glasses do not make children’s eyes worse. Eyes change as children grow, so those with glasses still need regular checks.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8vs-r1', front: q('Điều tiết là gì?', 'What is accommodation?'), back: q('Thể thuỷ tinh đổi độ phồng để điểm hội tụ nằm đúng màng lưới. Nhìn gần thì tròn lên, nhìn xa thì dẹt lại.', 'The lens changes its shape so that the focus falls on the retina: rounder for near things, flatter for far ones.') },
          { id: 'b8vs-r2', front: q('Ở mắt cận và mắt viễn, điểm hội tụ nằm ở đâu?', 'Where is the focus in short sight and in long sight?'), back: q('Cận thị: ở trước màng lưới khi nhìn xa. Viễn thị: ở sau màng lưới khi mắt không điều tiết.', 'Short sight: in front of the retina for far things. Long sight: behind the retina when the eye does not accommodate.') },
          { id: 'b8vs-r3', front: q('Vì sao nhìn qua lỗ nhỏ lại rõ hơn?', 'Why does a small hole make a blurred view sharper?'), back: q('Chùm tia vào mắt hẹp lại nên vệt mờ trên màng lưới nhỏ đi. Không bao giờ nhìn Mặt Trời, kể cả qua lỗ.', 'The beam is narrower, so the smudge on the retina is smaller. Never look at the Sun, even through a hole.') },
          { id: 'b8vs-r4', front: q('Kính làm được gì và không làm được gì?', 'What can glasses do, and what can they not do?'), back: q('Kính dời điểm hội tụ về màng lưới khi đang đeo. Kính không chữa khỏi tật, kính đúng số cũng không làm mắt kém đi.', 'They move the focus to the retina while worn. They do not cure the eye, and the right ones do not make it worse.') },
          { id: 'b8vs-r5', front: q('Khi nào phải đi cấp cứu về mắt ngay?', 'When does an eye problem need emergency care at once?'), back: q('Bỗng nhiên mờ hay mất thị lực, thấy loé sáng, mắt bị thương, hoá chất vào mắt (rửa liên tục bằng nước sạch).', 'Sudden blur or loss of sight, flashes of light, an eye injury, or a chemical in the eye (keep rinsing with clean water).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
