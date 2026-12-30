/* p7-periscope - Làm kính tiềm vọng: đặt gương nghiêng bao nhiêu độ?
 * (Liên môn KHTN 7 Phản xạ ánh sáng x Toán 7 Góc, đường thẳng song song).
 * Original text, problems and exact-angle SVG figures (Luat 91); aligned with KHTN 7 KNTT & Toán 7 KNTT.
 * All mirror angles in student cardboard builds are assumed (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', TEAL = '#0f766e';
  var FILL = { green: '#dcfce7' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, vi, en, opts) {
    var fs = (opts && opts.size) || 21;
    var enFs = Math.max(18, fs - 3);
    var gap = Math.max(24, Math.ceil(fs * 1.15));
    var anchor = (opts && opts.anchor) || 'middle';
    var weight = (opts && opts.weight) || 800;
    var fill = (opts && opts.fill) || INK;
    return '<g class="bi-svg">' +
      '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '" class="vi">' + vi + '</text>' +
      '<text x="' + r1(x) + '" y="' + r1(y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="' + weight + '" fill="' + fill + '" class="en">' + en + '</text>' +
      '</g>';
  }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 21) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 21, weight: 800, fill: color || INK }); }
  function line(x1, y1, x2, y2, color, w, extra) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>';
  }
  function mPts(cx, cy, deg, halfL) {
    var rad = (deg * Math.PI) / 180;
    return { x1: r1(cx - halfL * Math.cos(rad)), y1: r1(cy - halfL * Math.sin(rad)), x2: r1(cx + halfL * Math.cos(rad)), y2: r1(cy + halfL * Math.sin(rad)) };
  }

  /* Arc of radius r around (cx, cy) from direction a to direction b (degrees, clockwise from "right" as on screen). */
  function arcAt(cx, cy, r, a, b, color) {
    var p = a * Math.PI / 180, q = b * Math.PI / 180;
    return '<path d="M' + r1(cx + r * Math.cos(p)) + ',' + r1(cy + r * Math.sin(p)) + ' A' + r + ',' + r + ' 0 0 1 ' + r1(cx + r * Math.cos(q)) + ',' + r1(cy + r * Math.sin(q)) + '" fill="none" stroke="' + (color || RED) + '" stroke-width="2.5"/>';
  }

  /* Hook figure (400 x 292): 30° mirror vs 45° mirror. No reflected ray drawn (Rule 51). */
  var figHook = (function () {
    var m30 = mPts(134, 126, 30, 26);
    var m45 = mPts(330, 126, 45, 26);
    return card(
      '<rect x="8" y="8" width="186" height="276" rx="12" fill="#fff" stroke="#fca5a5" stroke-width="2"/>' +
      B(101, 34, 'Gương trên 30°', 'Top mirror 30°', 21, RED) +
      '<path d="M24,106 L162,106 L162,216 M24,146 L102,146 L102,216" fill="none" stroke="#94a3b8" stroke-width="3"/>' +
      line(28, 126, 134, 126, '#eab308', 3.5, 'data-hook-in30="1"') +
      line(m30.x1, m30.y1, m30.x2, m30.y2, BLUE, 6, 'data-hook-m30="1"') +
      B(101, 246, 'Ống 1 (giả sử)', 'Test 1 (assumed)', 21, INK) +

      '<rect x="206" y="8" width="186" height="276" rx="12" fill="#fff" stroke="#86efac" stroke-width="2"/>' +
      B(299, 34, 'Gương trên 45°', 'Top mirror 45°', 21, GREEN) +
      '<path d="M220,106 L358,106 L358,216 M220,146 L298,146 L298,216" fill="none" stroke="#94a3b8" stroke-width="3"/>' +
      line(224, 126, 330, 126, '#eab308', 3.5, 'data-hook-in45="1"') +
      line(m45.x1, m45.y1, m45.x2, m45.y2, BLUE, 6, 'data-hook-m45="1"') +
      B(299, 246, 'Ống 2 (giả sử)', 'Test 2 (assumed)', 21, INK),
      292
    );
  })();

  /* Why picture 1 (400 x 286): Two-mirror periscope path (M1 = 45° down to M2 = 45° out horizontally) */
  var picMirror45 = (function () {
    var m1 = mPts(196, 102, 45, 32);
    var m2 = mPts(196, 196, 45, 32);
    return card(
      '<rect x="8" y="8" width="384" height="270" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
      B(200, 34, 'Đường tia 2 gương 45°', 'Two 45° mirrors ray path', 21, BLUE) +
      line(44, 102, 196, 102, '#eab308', 3.5, 'data-m45-in="1"') +
      line(196, 102, 196, 196, '#f59e0b', 3.5, 'data-m45-mid="1"') +
      line(196, 196, 356, 196, GREEN, 3.5, 'data-m45-out="1"') +
      line(m1.x1, m1.y1, m1.x2, m1.y2, BLUE, 6, 'data-m45-m1="1"') +
      line(m2.x1, m2.y1, m2.x2, m2.y2, TEAL, 6, 'data-m45-m2="1"') +
      F(292, 108, 'M1: 45°', BLUE, 21) +
      F(104, 202, 'M2: 45°', TEAL, 21) +
      B(200, 244, 'Phản xạ hai lần liên tiếp', 'Two consecutive reflections', 21, INK),
      286
    );
  })();

  /* Why picture 2 (400 x 292): Mirror tilt x° shifts exit ray by 2x° (M2 = 55° -> exit tilts 20°) */
  var picParallel = (function () {
    var cx = 196, cy = 180;
    var m2 = mPts(cx, cy, 55, 34);
    var rad20 = (20 * Math.PI) / 180;
    var ox = r1(cx + 136 * Math.cos(rad20));
    var oy = r1(cy + 136 * Math.sin(rad20));
    return card(
      '<rect x="8" y="8" width="384" height="276" rx="12" fill="#fff" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
      B(200, 34, 'Gương lệch x° → tia 2x°', 'Mirror off x° → exit 2x°', 21, ORANGE) +
      line(cx, 84, cx, cy, '#f59e0b', 3.5, 'data-par-in="1"') +
      line(cx, cy, 348, cy, '#94a3b8', 2, 'stroke-dasharray="5 4"') +
      line(cx, cy, ox, oy, RED, 3.5, 'data-par-out="1"') +
      line(m2.x1, m2.y1, m2.x2, m2.y2, TEAL, 6, 'data-par-m2="1"') +
      B(96, 148, 'M2 lệch x°', 'M2 off x°', 21, TEAL) +
      F(330, 198, '2x°', RED, 21) +
      B(200, 252, 'Song song: độ lệch = 0°', 'Parallel: 0° tilt', 21, INK),
      292
    );
  })();

  /* Connect figure for p7ps-p1 (400 x 272): M1 // M2 both at 49° -> reflected ray at 98° (82° interior Z-turn) */
  var picConnect = (function () {
    var c1x = 204, c1y = 102;
    var rad98 = (98 * Math.PI) / 180;
    var c2x = r1(c1x + 102 * Math.cos(rad98));
    var c2y = r1(c1y + 102 * Math.sin(rad98));
    var m1 = mPts(c1x, c1y, 49, 30);
    var m2 = mPts(c2x, c2y, 49, 30);
    return card(
      '<rect x="8" y="8" width="384" height="256" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
      B(200, 34, 'Phản xạ · Song song', 'Reflection · Parallel', 21, BLUE) +
      line(44, c1y, c1x, c1y, '#eab308', 3.5, 'data-conn-in="1"') +
      line(c1x, c1y, c2x, c2y, '#f59e0b', 3.5, 'data-conn-mid="1"') +
      line(c2x, c2y, 356, c2y, GREEN, 3.5, 'data-conn-out="1"') +
      line(m1.x1, m1.y1, m1.x2, m1.y2, BLUE, 6, 'data-conn-m1="1"') +
      line(m2.x1, m2.y1, m2.x2, m2.y2, TEAL, 6, 'data-conn-m2="1"') +
      arcAt(c1x, c1y, 26, 98, 180) + arcAt(c2x, c2y, 26, -82, 0) +
      F(156, 134, '?°', RED, 21) +
      F(232, 186, '?°', RED, 21) +
      F(304, 150, 'M1 // M2 (49°)', BLUE, 21),
      272
    );
  })();

  /* Small pictures without words, drawn in a 160 x 104 frame. Mirrors and rays are computed, never placed by eye. */
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  function ray(x1, y1, deg, len, color, key) {   // a ray with an arrowhead just past its middle
    var c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180), hx = x1 + c * len * 0.62, hy = y1 + s * len * 0.62;
    return line(x1, y1, x1 + c * len, y1 + s * len, color, 3, 'data-' + key + '="1"') +
      '<polygon points="' + r1(hx + 6 * c) + ',' + r1(hy + 6 * s) + ' ' + r1(hx - 5 * c - 5 * s) + ',' + r1(hy - 5 * s + 5 * c) + ' ' + r1(hx - 5 * c + 5 * s) + ',' + r1(hy - 5 * s - 5 * c) + '" fill="' + color + '"/>';
  }
  function mirror(x, y, deg, half, color, key) { var p = mPts(x, y, deg, half); return line(p.x1, p.y1, p.x2, p.y2, color, 5, 'data-' + key + '="1"'); }
  var tube = '<path d="M8 8 H96 V68 H152 M8 36 H64 V96 H152" fill="none" stroke="#94a3b8" stroke-width="2.5"/>';
  function twoMirrors(d1, d2, half) { return mirror(80, 22, d1, half, BLUE, 'mini-m1') + mirror(80, 82, d2, half, TEAL, 'mini-m2'); }
  var pathRays = ray(8, 22, 0, 72, '#ca8a04', 'mini-in') + ray(80, 22, 90, 60, '#d97706', 'mini-mid') + ray(80, 82, 0, 72, GREEN, 'mini-out');
  var miniPath = tube + pathRays + twoMirrors(45, 45, 14);
  var miniPar = pathRays + arcAt(80, 22, 15, 90, 180) + arcAt(80, 82, 15, -90, 0) + twoMirrors(45, 45, 20);
  var miniTurn = ray(8, 28, 0, 72, '#ca8a04', 'turn-in') + ray(80, 28, 90, 72, '#d97706', 'turn-out') +
    '<path d="M68 28 V40 H80" fill="none" stroke="' + RED + '" stroke-width="2.5"/>' + mirror(80, 28, 45, 26, BLUE, 'turn-m');
  var miniTilt = line(56, 50, 152, 50, '#94a3b8', 2, 'stroke-dasharray="5 4"') + mirror(56, 50, 45, 26, '#cbd5e1', 'tilt-ref') +
    ray(56, 2, 90, 48, '#d97706', 'tilt-in') + ray(56, 50, 20, 96, RED, 'tilt-out') + arcAt(56, 50, 74, 0, 20) + mirror(56, 50, 55, 26, TEAL, 'tilt-m');
  function noSun(x, y) {   // the Sun crossed out
    var s = '<circle cx="' + x + '" cy="' + y + '" r="10" fill="#facc15"/>', i, a;
    for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += line(x + 13 * Math.cos(a), y + 13 * Math.sin(a), x + 18 * Math.cos(a), y + 18 * Math.sin(a), '#eab308', 3); }
    return s + line(x - 15, y - 15, x + 15, y + 15, RED, 4) + line(x + 15, y - 15, x - 15, y + 15, RED, 4);
  }

  /* Apply figure (400 x 330): 3 assumed cardboard periscopes, mirrors at their true angles; no reflected ray is drawn (it is asked) */
  var figApply = (function () {
    function build(i, d1, d2, vi, en, color) {
      var x = 10 + i * 128, p = '<rect x="' + x + '" y="84" width="124" height="236" rx="10" fill="#fff" stroke="' + color + '" stroke-width="2"/>';
      return p + B(x + 62, 112, vi, en, 21, color) + F(x + 62, 172, 'M1: ' + d1 + '°', BLUE, 21) +
        at(x + 3, 188, 0.74, tube + ray(8, 22, 0, 72, '#ca8a04', 'build-in') + mirror(80, 22, d1, 16, BLUE, 'build' + (i + 1) + '-m1') + mirror(80, 82, d2, 16, TEAL, 'build' + (i + 1) + '-m2')) +
        F(x + 62, 294, 'M2: ' + d2 + '°', TEAL, 21);
    }
    return card(
      '<rect x="10" y="8" width="380" height="68" rx="10" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2"/>' +
      B(200, 36, '3 mẫu kính (giả sử)', '3 builds (assumed)', 21, GREEN) +
      build(0, 45, 45, 'Mẫu 1', 'Build 1', GREEN) + build(1, 35, 35, 'Mẫu 2', 'Build 2', ORANGE) + build(2, 45, 50, 'Mẫu 3', 'Build 3', RED),
      330);
  })();

  /* Summary concept map (400 x 548, Rule 91): four small pictures and the eye-safety line */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 548" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="548" fill="#f8fafc"/>';
    function cell(x, y, stroke, pic, vi, en) {
      return '<rect x="' + x + '" y="' + y + '" width="186" height="174" rx="14" fill="#fff" stroke="' + stroke + '" stroke-width="2.5"/>' +
        at(x + 13, y + 10, 1, pic) + B(x + 93, y + 138, vi, en, 21, stroke);
    }
    s += '<rect x="10" y="10" width="380" height="70" rx="14" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      B(200, 38, 'KÍNH TIỀM VỌNG', 'PERISCOPE', 21, '#1e3a8a');
    s += cell(10, 90, BLUE, miniPath, 'Phản xạ 2 lần', 'Reflects twice') + cell(204, 90, GREEN, miniTurn, 'Gương 45°', '45° mirror');
    s += cell(10, 274, TEAL, miniPar, 'Hai gương //', 'Parallel mirrors') + cell(204, 274, ORANGE, miniTilt, 'Lệch x° → 2x°', 'Off x° → 2x°');
    s += '<rect x="10" y="458" width="380" height="80" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>' +
      noSun(46, 498) + B(222, 490, 'Không nhìn vào Mặt Trời!', 'Never look at the Sun!', 21, RED);
    return s + '</svg>';
  })();

  /* Key point cards (400 x 236, the last one 296): one picture, one short line */
  function kpCard(st, pic, vi, en, h, extra) {
    return card('<rect x="6" y="6" width="388" height="' + (h - 12) + '" rx="12" fill="#fff" stroke="' + st + '" stroke-width="2.2"/>' +
      at(88, 20, 1.4, pic) + (extra || '') + B(200, 196, vi, en, 21, st), h);
  }
  var kp45 = kpCard(BLUE, miniTurn, 'Gương 45° bẻ tia 90°', '45° mirror turns light 90°', 236, F(250, 56, '45°', BLUE, 21) + F(166, 98, '90°', RED, 21));
  var kpPar = kpCard(TEAL, miniPar, 'Tia ló // tia tới', 'Exit ray // entering ray', 236, F(262, 58, 'M1', BLUE, 21) + F(146, 140, 'M2', TEAL, 21));
  var kpRay = kpCard(GREEN, miniPath, 'Phản xạ ở M1 rồi ở M2', 'Reflects at M1, then at M2', 236, F(252, 58, 'M1', BLUE, 21) + F(150, 140, 'M2', TEAL, 21));
  var kpTilt = kpCard(ORANGE, miniTilt, 'Gương lệch x° → tia lệch 2x°', 'Mirror off x° → ray off 2x°', 296,
    F(326, 116, '2x°', RED, 21) + noSun(56, 258) + B(222, 250, 'Không nhìn Mặt Trời!', 'Never look at the Sun!', 21, RED));

  KL.registerLesson({
    id: 'p7-periscope',
    version: 2,
    minutes: 25,
    summary: {
      vi: 'Vì sao kính tiềm vọng dùng hai gương phẳng nghiêng 45° và song song nhau để nhìn qua bức tường cao?',
      en: 'Why does a periscope use two parallel plane mirrors tilted at 45° to see over a tall wall?'
    },

    terms: [
      { vi: 'kính tiềm vọng', en: 'periscope', note: { vi: 'ống quang học dùng hai gương phẳng đặt song song ở hai đầu để quan sát qua vật cản', en: 'optical tube using two parallel plane mirrors at opposite ends to see over obstacles' } },
      { vi: 'độ lệch tia ló', en: 'exit ray tilt', note: { vi: 'góc lệch của tia sáng ra khỏi phương ngang; khi một gương lệch x° thì tia ló lệch 2x°', en: 'angle by which the exit ray deviates from horizontal; a mirror tilt of x° shifts the exit ray by 2x°' } },
      { vi: 'góc so le trong', en: 'alternate interior angles', note: { vi: 'hai góc nằm hai phía đường cắt giữa hai đường song song; khi bằng nhau thì hai đường thẳng song song', en: 'angles on opposite sides of a transversal; when equal, the two lines are parallel' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Kính tiềm vọng và phản xạ ánh sáng KHTN 7', en: 'Periscope and light reflection (Grade 7)' },
        url: 'https://www.youtube.com/watch?v=hcsHpURKdyg' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Khoa học kì thú: chế tạo kính tiềm vọng', en: 'Fun science: building a periscope' },
        url: 'https://www.youtube.com/watch?v=Psusa4eD14Q' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Làm kính tiềm vọng STEM từ vật liệu tái chế', en: 'DIY STEM periscope from recycled materials' },
        url: 'https://www.youtube.com/watch?v=1VJcYGzgx6M' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách hoạt động của kính tiềm vọng và gương 45 độ (tiếng Anh)', en: 'How does a periscope work reflection 45 degrees' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how does a periscope work reflection 45 degrees') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Góc so le trong và hai đường thẳng song song lớp 7 (tiếng Anh)', en: 'Alternate interior angles parallel lines grade 7' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('alternate interior angles parallel lines grade 7') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Nhóm An làm kính tiềm vọng bằng hộp sữa để nhìn qua bức tường. Khi dán gương trên nghiêng 30° (giả sử), nhìn vào ống dưới chỉ thấy tối om; đổi sang nghiêng 45° thì thấy rõ cảnh bên kia tường.',
          en: 'An’s team built a milk-carton periscope to look over a wall. With the top mirror at 30° (assumed), the eyepiece stayed dark; switching to 45° showed the scene clearly.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'So sánh hai ống thử kính tiềm vọng giả sử: ống 1 đặt gương trên 30 độ, ống 2 đặt gương trên 45 độ.', en: 'Comparing two assumed periscope tests: test 1 with a 30-degree top mirror, test 2 with a 45-degree top mirror.' }
        },
        prompt: { vi: 'Vì sao gương trên đặt 30° lại khiến người nhìn ở dưới không thấy ảnh?', en: 'Why did placing the top mirror at 30° leave the bottom eyepiece dark?' },
        options: [
          { text: { vi: 'Gương nghiêng 30° không thể phản xạ tia sáng tới', en: 'A 30° mirror cannot reflect incoming light rays' } },
          { text: { vi: 'Ánh sáng bị chặn ngay trước khi chạm tới gương trên', en: 'Light gets blocked before hitting the top mirror' } },
          { text: { vi: 'Tia phản xạ đi chéo và đập thẳng vào thành ống', en: 'The reflected ray tilts and hits the tube wall' } }
        ],
        answer: 2,
        reveal: {
          vi: '**Đúng rồi!** Với gương nghiêng 30°, tia phản xạ lệch 60° so với phương ngang nên **đập thẳng vào thành ống** thay vì đi xuống gương dưới. Chỉ khi gương nghiêng **45°**, tia sáng mới bẻ đúng **90°** thẳng xuống dọc thân ống.',
          en: '**Right!** At 30°, the reflected ray goes 60° below horizontal and **hits the tube wall** instead of the bottom mirror. Only at **45°** does it turn an exact **90°** straight down.'
        }
      },

      explore: {
        intro: {
          vi: 'Xoay gương trên M1 và gương dưới M2 (bấm vào gương hoặc nút ±5°) để đưa tia sáng đi thẳng dọc ống rồi ló ra ngang, sau đó làm hai nhiệm vụ.',
          en: 'Rotate top mirror M1 and bottom mirror M2 (click the mirrors or ±5° buttons) to send light straight down and out horizontally, then finish both tasks.'
        },
        widget: 'p7-periscope/periscope-lab',
        tasks: [
          { id: 'try-m1', auto: true, text: { vi: 'Thử xoay gương trên M1 để quan sát tia phản xạ đổi hướng.', en: 'Rotate top mirror M1 to see the reflected ray shift direction.' } },
          { id: 'try-align', auto: true, text: { vi: 'Xoay hai gương để tia sáng đi thẳng dọc ống và ló ra ngang.', en: 'Rotate both mirrors so light goes straight down and exits level.' } },
          { id: 'check-inc', auto: true, text: { vi: 'Hoàn thành Nhiệm vụ 1: xác định góc tới i khi M1 đặt 60°.', en: 'Finish Task 1: find the incidence angle i when M1 is at 60°.' } },
          { id: 'check-par', auto: true, text: { vi: 'Hoàn thành Nhiệm vụ 2: chọn cách đặt hai gương cho kính tiềm vọng.', en: 'Finish Task 2: choose how both mirrors must be placed.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Kính tiềm vọng kết hợp hai lần phản xạ liên tiếp với tính chất hai đường thẳng song song để đổi cao độ tia sáng mà giữ nguyên hướng nhìn.',
            en: 'A periscope combines two reflections with parallel-line geometry to shift a light beam’s height while keeping its viewing direction.'
          } },
          { type: 'chain', title: { vi: 'Đường tia qua hai gương và quy tắc lệch 2x°', en: 'Two-mirror path and the 2x° tilt rule' }, items: [
            { svg: picMirror45, alt: { vi: 'Tia sáng phản xạ lần lượt tại gương trên M1 nghiêng 45 độ rồi xuống gương dưới M2 nghiêng 45 độ.', en: 'Light reflects off top 45-degree mirror M1 down to bottom 45-degree mirror M2.' },
              text: { vi: 'Tia sáng phản xạ **hai lần liên tiếp** qua gương trên **M1** và gương dưới **M2**.', en: 'Light reflects **twice in a row** off top mirror **M1** and bottom mirror **M2**.' } },
            { svg: picParallel, alt: { vi: 'Khi gương dưới M2 đặt lệch x độ so với 45 độ, tia ló lệch khỏi phương ngang 2x độ.', en: 'When bottom mirror M2 tilts x degrees from 45 degrees, the exit ray tilts 2x degrees from horizontal.' },
              text: { vi: 'Nếu một gương lệch **x°**, tia ló lệch **2x°**; hai gương **song song** có độ lệch **0°**.', en: 'A mirror off by **x°** tilts the exit ray **2x°**; **parallel** mirrors give **0°** tilt.' } }
          ] },
          { type: 'check', question: { id: 'p7ps-c1', type: 'mcq',
            prompt: { vi: 'Tia sáng qua M1 đi thẳng xuống đúng tâm M2, nhưng tia ló lại chếch lên thay vì ngang. Gương nào đang đặt lệch góc?', en: 'Light from M1 drops straight onto M2’s centre, yet the exit ray tilts upward instead of level. Which mirror is off?' },
            options: [
              { text: { vi: 'Chỉ gương dưới M2 đặt lệch khỏi 45°', en: 'Only bottom mirror M2 is off from 45°' }, correct: true, feedback: { vi: 'Chính xác! Tia đi thẳng đứng xuống tâm M2 chứng tỏ M1 đã đúng 45°; chỉ M2 bị lệch nên tia ló mới chếch lên.', en: 'Right! A vertical beam hitting M2 centre proves M1 is at 45°; only M2 is tilted, causing the upward exit ray.' } },
              { text: { vi: 'Chỉ gương trên M1 đặt lệch khỏi 45°', en: 'Only top mirror M1 is off from 45°' }, feedback: { vi: 'Nếu M1 đặt lệch khỏi 45° thì tia đã đi chéo và không thể rơi thẳng đứng xuống đúng tâm M2.', en: 'If M1 were off 45°, the beam would slant instead of dropping straight onto the centre of M2.' } },
              { text: { vi: 'Cả hai gương đều đặt lệch khỏi 45°', en: 'Both mirrors are tilted off from 45°' }, feedback: { vi: 'M1 đã bẻ tia đúng 90° thẳng xuống nên M1 đúng góc chuẩn, chỉ cần chỉnh lại M2.', en: 'M1 already turns the beam 90° straight down, so M1 is right and only M2 needs adjustment.' } },
              { text: { vi: 'Không gương nào lệch, do ống quá dài', en: 'Neither mirror is off; the tube is long' }, feedback: { vi: 'Chiều dài ống không làm lệch góc tia sáng; tia chếch lên chắc chắn do gương dưới M2 lệch góc.', en: 'Tube length does not tilt light rays; an upward exit ray means bottom mirror M2 is off 45°.' } }
            ],
            explain: { vi: 'Tia giữa thẳng đứng chứng tỏ M1 đúng 45°, nên lỗi chỉ nằm ở gương dưới M2.', en: 'A vertical middle ray shows M1 is at 45°, so only bottom mirror M2 is misaligned.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**An toàn mắt:** **Tuyệt đối không bao giờ** dùng kính tiềm vọng nhìn trực tiếp vào Mặt Trời — ánh sáng mạnh phản xạ qua hai gương phẳng vẫn làm tổn thương mắt nghiêm trọng.',
            en: '**Eye safety:** **Never** use a periscope to look directly at the Sun — intense sunlight reflected by two plane mirrors can still cause serious eye damage.'
          } },
          { type: 'check', question: { id: 'p7ps-c2', type: 'mcq',
            prompt: { vi: 'Trong kính tiềm vọng, vì sao hai gương phẳng cần đặt song song với nhau?', en: 'In a periscope, why must the two plane mirrors be placed parallel?' },
            options: [
              { text: { vi: 'Để tia ra khỏi ống giữ đúng hướng tia vào', en: 'So the ray leaves in the direction it entered' }, correct: true, feedback: { vi: 'Đúng! Gương thứ hai bẻ tia ngược lại đúng bằng góc mà gương thứ nhất đã bẻ.', en: 'Right! The second mirror turns the ray back by exactly the angle the first one turned it.' } },
              { text: { vi: 'Để ảnh to đúng bằng vật khi nhìn qua ống', en: 'So the image is the same size as the object' }, feedback: { vi: 'Mỗi gương phẳng đã cho ảnh bằng vật, dù đặt thế nào.', en: 'Each flat mirror does that however it is placed.' } },
              { text: { vi: 'Để ánh sáng chỉ phản xạ một lần trong ống', en: 'So light reflects only once inside the tube' }, feedback: { vi: 'Tia gặp gương trên rồi gương dưới. Vậy có mấy lần phản xạ?', en: 'The ray meets the top mirror, then the bottom one. How many reflections is that?' } },
              { text: { vi: 'Để ảnh sáng gấp đôi nhờ có thêm một gương', en: 'So the extra mirror makes it twice as bright' }, feedback: { vi: 'Mỗi lần phản xạ lại mất đi một ít ánh sáng, nên thêm gương không làm ảnh sáng hơn.', en: 'A little light is lost at each reflection, so an extra mirror does not make the image brighter.' } }
            ],
            explain: { vi: 'Hai gương song song tạo hai góc so le trong bằng nhau, nên tia ló song song với tia tới ban đầu.', en: 'Parallel mirrors form equal alternate interior angles, so the exit ray is parallel to the incoming ray.' }} }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Bốn hình nhỏ: tia phản xạ hai lần trong ống, gương 45 độ, hai gương song song, gương lệch x độ; bên dưới là Mặt Trời bị gạch chéo.', en: 'Four small pictures: a ray reflecting twice in the tube, a 45-degree mirror, two parallel mirrors, a mirror off by x degrees; below them the Sun crossed out.' },
          caption: { vi: 'Tóm tắt đường truyền ánh sáng, hình học song song và an toàn mắt khi dùng kính tiềm vọng.', en: 'Summary of light path, parallel geometry, and eye safety for a periscope.' }
        },
        keyPoints: [
          { svg: kp45, alt: { vi: 'Gương 45 độ bẻ tia 90 độ đi thẳng xuống.', en: 'A 45-degree mirror turns light 90 degrees straight down.' },
            text: { vi: 'Gương 45° đưa tia nằm ngang đi thẳng xuống dọc ống.', en: 'A 45° mirror sends horizontal light straight down.' } },
          { svg: kpPar, alt: { vi: 'Hai gương song song giữ tia ló ngang.', en: 'Parallel mirrors keep the exit ray horizontal.' },
            text: { vi: 'Hai gương song song giữ tia ló song song tia vào.', en: 'Parallel mirrors keep the exit ray parallel to entry.' } },
          { svg: kpRay, alt: { vi: 'Tia sáng đi trong ống, phản xạ ở gương M1 rồi ở gương M2.', en: 'Light travels inside the tube, reflecting at mirror M1 and then at mirror M2.' },
            text: { vi: 'Tia sáng phản xạ liên tiếp qua gương trên và dưới.', en: 'Light reflects sequentially off top and bottom mirrors.' } },
          { svg: kpTilt, alt: { vi: 'Gương lệch x độ, tia ló lệch 2x độ khỏi đường ngang; Mặt Trời bị gạch chéo.', en: 'A mirror off by x degrees, the exit ray 2x degrees from level; the Sun crossed out.' },
            text: { vi: 'Gương lệch x° làm tia lệch 2x°; tuyệt đối không nhìn Mặt Trời.', en: 'A mirror off x° shifts the ray 2x°; never look at the Sun.' } }
        ],
        links: [
          { lesson: 'p7-reflection', note: { vi: 'Bài Phản xạ ánh sáng ôn lại định luật phản xạ trên gương phẳng.', en: 'Reflection of light reviews the law of reflection on plane mirrors.' } },
          { lesson: 'm7-parallel', note: { vi: 'Bài Đường thẳng song song ôn lại dấu hiệu nhận biết hai đường thẳng song song qua cặp góc so le trong.', en: 'Parallel lines reviews proving parallel lines using equal alternate interior angles.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'p7ps-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Hai gương song song cùng nghiêng 49 độ so với phương ngang; tia ngang tới gương trên, xuống gương dưới rồi ra ngang; hai góc giữa các tia ghi dấu hỏi.', en: 'Two parallel mirrors tilted 49 degrees from the horizontal; a level ray meets the top one, goes to the bottom one and leaves level; the two angles between the rays show question marks.' }
            },
            prompt: { vi: 'Hai gương song song cùng nghiêng 49° so với phương ngang (giả sử). Khi gương nghiêng 45°, góc giữa hai tia là 90°. Mỗi góc ?° trong hình bằng bao nhiêu?', en: 'Two parallel mirrors both tilt 49° from the horizontal (assumed). When the tilt is 45°, the angle between the rays is 90°. What is each ?° angle in the diagram?' },
            options: [
              { text: { vi: '82°', en: '82°' }, correct: true, feedback: { vi: 'Chuẩn! Gương tăng 4° nên góc trong giảm 2 × 4° = 8°, còn 90° − 8° = 82° ở cả hai gương song song.', en: 'Right! Increasing mirror tilt by 4° reduces the interior angle by 8°, giving 90° − 8° = 82° at both parallel mirrors.' } },
              { text: { vi: '86°', en: '86°' }, feedback: { vi: 'Con mới trừ độ tăng của gương. Gương xoay thì tia phản xạ đổi hướng nhiều hơn hay ít hơn gương?', en: 'You only took away the change in the mirror. Does the reflected ray turn more or less than the mirror?' } },
              { text: { vi: '94°', en: '94°' }, feedback: { vi: 'Góc trong giảm đi chứ không tăng lên so với 90° khi gương dốc hơn 45°.', en: 'The interior angle decreases below 90° when the mirror is steeper than 45°.' } },
              { text: { vi: '98°', en: '98°' }, feedback: { vi: 'Đó là góc kề bù ở phía ngoài. Góc ?° nằm giữa tia tới và tia phản xạ.', en: 'That is the supplementary angle outside. The ?° angle lies between the incoming and reflected rays.' } }
            ],
            explain: { vi: 'Mỗi góc ở vị trí so le trong bằng 90° − 2 × 4° = 82°, và vì hai góc bằng nhau nên tia ló song song tia vào.', en: 'Each alternate interior angle is 90° − 2 × 4° = 82°, keeping the exit ray parallel to the incoming ray.' } },

          { id: 'p7ps-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Trong một kính tiềm vọng (giả sử), gương trên M1 đặt 45° nhưng gương dưới M2 đặt 39°. Tia ló ra khỏi ống lệch khỏi phương ngang bao nhiêu độ?', en: 'In an assumed periscope, top mirror M1 is at 45° but bottom mirror M2 is at 39°. By how many degrees does the exit ray tilt from horizontal?' },
            answer: 12, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 6, feedback: { vi: 'Đó là độ lệch của mặt gương. Tia ló lệch nhiều hơn gương.', en: 'That is how far the mirror is off. The exit ray is off by more.' } }
            ],
            wrongFeedback: { vi: 'Gương M2 lệch bao nhiêu so với góc chuẩn? Tia ló lệch nhiều hơn gương.', en: 'How far is M2 from the correct angle? The exit ray is off by more than the mirror.' },
            explain: { vi: 'Độ lệch gương = 45° − 39° = 6°, nên tia ló lệch 2 × 6° = 12°.', en: 'Mirror offset = 45° − 39° = 6°, so the exit ray tilts 2 × 6° = 12°.' }},

          { id: 'p7ps-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Gương dưới M2 lệch 2° nên tia ló chếch lên 4°. Hà nói: “Tia lệch 4° thì xoay M2 ngược lại 4° là xong.” Làm theo Hà thì sao?', en: 'Bottom mirror M2 is off by 2°, so the exit ray tilts up 4°. Ha says: “The ray is off 4°, so turn M2 back 4°.” What happens then?' },
            options: [
              { text: { vi: 'Tia ló chếch xuống 4°', en: 'The ray tilts down 4°' }, correct: true, feedback: { vi: 'Đúng! Hà xoay quá tay, M2 lại lệch 2° về phía kia.', en: 'Right! Ha overshoots, so M2 is now 2° off the other way.' } },
              { text: { vi: 'Tia ló nằm ngang hẳn', en: 'The ray is exactly level' }, feedback: { vi: 'M2 chỉ lệch 2°. Xoay ngược 4° thì M2 dừng ở đâu?', en: 'M2 is only 2° off. Where does it end up after turning back 4°?' } },
              { text: { vi: 'Tia ló vẫn chếch lên 4°', en: 'The ray still tilts up 4°' }, feedback: { vi: 'M2 đã đổi góc thì tia ló phải đổi hướng theo.', en: 'M2 has turned, so the exit ray must change direction too.' } },
              { text: { vi: 'Tia ló chếch xuống 8°', en: 'The ray tilts down 8°' }, feedback: { vi: 'Tính độ lệch còn lại của M2 trước, rồi mới suy ra tia ló.', en: 'Find how far off M2 is now, then work out the exit ray.' } }
            ],
            explain: { vi: 'M2 lệch 2°, xoay ngược 4° thành lệch 2° về phía kia, nên tia ló chếch xuống 2 × 2° = 4°. Chỉ cần xoay 2°.', en: 'M2 was 2° off; turning back 4° leaves it 2° off the other way, so the ray tilts down 2 × 2° = 4°. Turning 2° was enough.' }},

          { id: 'p7ps-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tia phản xạ từ gương trên M1 bị lệch 36° so với phương thẳng đứng (giả sử). Cần xoay M1 bao nhiêu độ để tia đi thẳng xuống gương dưới?', en: 'The ray from top mirror M1 is 36° away from straight down (assumed). By how many degrees must M1 turn so the ray goes straight down to the lower mirror?' },
            answer: 18, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 36, feedback: { vi: 'Đó là độ lệch của tia. Gương xoay 1° thì tia đổi hướng mấy độ?', en: 'That is how far the ray is off. If the mirror turns 1°, how many degrees does the ray turn?' } }
            ],
            wrongFeedback: { vi: 'Gương xoay 1° thì tia đổi hướng mấy độ?', en: 'If the mirror turns 1°, how many degrees does the ray turn?' },
            explain: { vi: 'Vì gương xoay x° làm tia lệch 2x°, góc cần xoay gương M1 là 36° ÷ 2 = 18°.', en: 'Since a mirror tilt of x° shifts the ray by 2x°, rotate M1 by 36° ÷ 2 = 18°.' } },

          { id: 'p7ps-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu nối thân ống kính tiềm vọng dài gấp đôi nhưng vẫn giữ nguyên hai gương nghiêng 45° và song song nhau, tia ló sẽ thay đổi thế nào?', en: 'If you double the length of the periscope tube while keeping both mirrors at 45° and parallel, what happens to the exit ray?' },
            options: [
              { text: { vi: 'Tia ló vẫn nằm ngang và song song với tia vào', en: 'The exit ray stays level and parallel to entry' }, correct: true, feedback: { vi: 'Đúng! Ánh sáng truyền thẳng dọc thân ống nên chiều dài ống không làm đổi các góc 45° hay tính song song.', en: 'Right! Light travels straight down the tube, so tube length does not change the 45° angles or parallelism.' } },
              { text: { vi: 'Tia ló bị lệch xuống dưới một góc đúng 45°', en: 'The exit ray tilts downward by exactly 45°' }, feedback: { vi: 'Chiều dài ống không làm đổi góc tới trên gương dưới nên tia ló không bị lệch.', en: 'Tube length does not change the incidence angle on M2, so the ray does not tilt.' } },
              { text: { vi: 'Ánh sáng tự dừng lại trước khi chạm gương dưới', en: 'Light stops halfway before reaching mirror M2' }, feedback: { vi: 'Trong không khí trong suốt, ánh sáng vẫn truyền thẳng xuống tới gương dưới.', en: 'In clear air, light continues straight down to the bottom mirror.' } },
              { text: { vi: 'Phải xoay cả hai gương về 30° mới thấy ảnh', en: 'Both mirrors must tilt to 30° to show an image' }, feedback: { vi: 'Đổi sang 30° sẽ làm tia phản xạ đập vào thành ống; vẫn phải giữ 45°.', en: 'Switching to 30° sends the ray into the wall; 45° is still required.' } }
            ],
            explain: { vi: 'Vì ánh sáng truyền thẳng trong không khí, kéo dài ống không đổi góc 45° nên tia ló vẫn ngang và song song tia vào.', en: 'Because light travels straight in air, lengthening the tube preserves the 45° geometry and parallel exit ray.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát ba mẫu kính tiềm vọng bìa cứng (giả sử) trên hình rồi trả lời 3 câu hỏi.',
          en: 'Inspect the three assumed cardboard periscope builds above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Ba mẫu kính tiềm vọng giả sử: Mẫu 1 đặt 45 và 45 độ; Mẫu 2 đặt 35 và 35 độ; Mẫu 3 đặt 45 và 50 độ.', en: 'Three assumed periscope builds: Build 1 at 45/45°, Build 2 at 35/35°, Build 3 at 45/50°.' }
        },
        questions: [
          { id: 'p7ps-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Ở Mẫu 2, tia tới nằm ngang gặp gương trên M1 nghiêng 35° so với phương ngang. Tia phản xạ từ M1 hợp với phương ngang một góc bao nhiêu độ?', en: 'In Build 2, a horizontal ray hits top mirror M1 tilted 35° below horizontal. What angle does the reflected ray from M1 make with the horizontal?' },
            answer: 70, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 35, feedback: { vi: 'Vẽ pháp tuyến: tia tới và tia phản xạ nằm đối xứng hai bên pháp tuyến.', en: 'Draw the normal: the incoming and reflected rays are symmetric about it.' } }
            ],
            wrongFeedback: { vi: 'Vẽ pháp tuyến: tia tới và tia phản xạ nằm đối xứng hai bên pháp tuyến.', en: 'Draw the normal: the incoming and reflected rays are symmetric about it.' },
            explain: { vi: '2 × 35° = 70° (chưa đạt 90° nên tia đập vào thành ống thay vì đi thẳng xuống M2).', en: '2 × 35° = 70° (short of 90°, so the ray hits the tube wall instead of going straight down).' } },

          { id: 'p7ps-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Ở Mẫu 3 (45°/50°), An không sửa M2 mà xoay M1 thành 50° cho hai gương song song. Tia từ M1 xuống lệch phương thẳng đứng bao nhiêu độ?', en: 'In Build 3 (45°/50°), An leaves M2 alone and turns M1 to 50° so the mirrors are parallel. By how many degrees does the ray from M1 miss straight down?' },
            answer: 10, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 5, feedback: { vi: 'Đó là độ lệch của gương. Tia phản xạ lệch nhiều hơn gương.', en: 'That is how far the mirror is off. The reflected ray is off by more.' } }
            ],
            wrongFeedback: { vi: 'M1 bây giờ lệch bao nhiêu so với góc chuẩn? Tia lệch gấp mấy lần gương?', en: 'How far is M1 from the correct angle now? How many times more does the ray shift?' },
            explain: { vi: 'M1 lệch 50° − 45° = 5° nên tia lệch 2 × 5° = 10°. Song song thôi chưa đủ, cả hai gương phải ở 45°.', en: 'M1 is off by 50° − 45° = 5°, so the ray is off by 2 × 5° = 10°. Parallel is not enough: both mirrors must be at 45°.' }},

          { id: 'p7ps-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Mẫu 1 (45°/45°) dùng nhìn qua tường rất tốt. An muốn nhìn xuống gầm bàn mà không phải cúi. Dùng lại Mẫu 1 thế nào?', en: 'Build 1 (45°/45°) works well over a wall. An wants to look under a table without bending down. How can An reuse Build 1?' },
            options: [
              { text: { vi: 'Lật ngược ống, mắt đặt ở đầu trên', en: 'Flip the tube, eye at the top end' }, correct: true, feedback: { vi: 'Đúng! Tia từ gầm bàn gặp gương dưới trước, đi dọc ống rồi tới mắt.', en: 'Right! Light from under the table hits the lower mirror first, then goes up the tube to the eye.' } },
              { text: { vi: 'Giữ nguyên ống, mắt ở đầu dưới', en: 'Keep the tube, eye at the bottom end' }, feedback: { vi: 'Như vậy mắt vẫn phải ở dưới thấp. An muốn tránh điều đó.', en: 'Then the eye is still down low, which An wants to avoid.' } },
              { text: { vi: 'Xoay cả hai gương còn 30° rồi nhìn', en: 'Turn both mirrors to 30°, then look' }, feedback: { vi: 'Ở 30° tia có đi dọc thân ống được nữa không?', en: 'At 30°, can the ray still travel along the tube?' } },
              { text: { vi: 'Bỏ gương dưới, chỉ để gương trên', en: 'Remove the lower mirror, keep the top' }, feedback: { vi: 'Tia cần đổi hướng mấy lần để từ gầm bàn lên tới mắt?', en: 'How many times must the ray turn to get from under the table to the eye?' } }
            ],
            explain: { vi: 'Hai gương 45° song song dẫn tia dọc ống theo cả hai chiều. Lật ngược ống thì đầu thu ánh sáng nằm dưới, mắt nằm trên.', en: 'Two parallel 45° mirrors guide light along the tube either way. Flipped over, the tube takes in light at the bottom and the eye is at the top.' }}
        ],
        mission: {
          vi: 'Con có thể tận dụng vỏ hộp sữa dài và hai gương nhỏ (vạch khe 45° bằng thước đo góc) để làm kính tiềm vọng nhìn qua bàn học — nhớ tuyệt đối không bao giờ chĩa ống nhìn vào Mặt Trời nhé.',
          en: 'Try reusing a tall milk carton and two small mirrors (marking 45° slots with a protractor) to build a desktop periscope — and remember never to aim it at the Sun.'
        }
      },

      review: {
        cards: [
          { id: 'p7ps-r1', front: { vi: 'Trong kính tiềm vọng, ánh sáng phản xạ qua mấy chiếc gương phẳng?', en: 'How many plane mirrors does light reflect off inside a periscope?' },
            back: { vi: 'Hai gương phẳng (gương trên M1 và gương dưới M2) đặt song song nhau ở hai đầu ống.', en: 'Two plane mirrors (top M1 and bottom M2) placed parallel at opposite ends.' } },
          { id: 'p7ps-r2', front: { vi: 'Nếu gương M2 đặt lệch 2° so với 45° (giả sử), tia ló lệch khỏi phương ngang bao nhiêu độ?', en: 'If mirror M2 is tilted 2° off from 45° (assumed), how much does the exit ray tilt?' },
            back: { vi: '4° (gấp đôi độ lệch của gương: 2 × 2° = 4°).', en: '4° (twice the mirror offset: 2 × 2° = 4°).' } },
          { id: 'p7ps-r3', front: { vi: 'Vì sao hai gương trong kính tiềm vọng phải đặt song song nhau?', en: 'Why must the two mirrors inside a periscope be parallel?' },
            back: { vi: 'Để hai cặp góc so le trong bằng nhau, giữ cho tia ló song song với tia tới ban đầu.', en: 'So the alternate interior angles match, keeping the exit ray parallel to the incoming ray.' } },
          { id: 'p7ps-r4', front: { vi: 'Vì sao tuyệt đối không được dùng kính tiềm vọng nhìn vào Mặt Trời?', en: 'Why must you never use a periscope to look at the Sun?' },
            back: { vi: 'Ánh sáng Mặt Trời phản xạ qua hai gương phẳng vẫn cực mạnh, có thể gây tổn thương võng mạc nghiêm trọng.', en: 'Sunlight reflected by two plane mirrors remains intense enough to cause serious eye injury.' } },
          { id: 'p7ps-r5', front: { vi: 'Muốn tia đi thẳng dọc ống và ló ra ngang, hai gương M1 và M2 phải thoả điều kiện gì?', en: 'What condition on M1 and M2 sends light straight down and out horizontally?' },
            back: { vi: 'Cả hai gương đều nghiêng 45° so với phương ngang và đặt song song với nhau.', en: 'Both mirrors must be tilted at 45° to horizontal and placed parallel to each other.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
