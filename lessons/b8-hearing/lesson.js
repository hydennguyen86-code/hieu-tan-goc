/* Lesson: b8-hearing — Đường đi của âm thanh qua ba phần của tai, tìm chỗ hỏng khi nghe kém, bảo vệ tai (KHTN 8, phần thính giác). */
/* Nguồn đã đối chiếu, đọc ngày 2026-12-26 (chỗ nào chỉ đọc trích đoạn tìm kiếm thì ghi rõ):
 * - Sáu chặng nghe, xương con làm rung động mạnh lên, đoạn rộng gần cửa ốc tai nhận âm cao: NIDCD, NIH (2022-03-16), https://www.nidcd.nih.gov/health/how-do-we-hear .
 * - Xương con là đòn bẩy, lực dồn vào chỗ nhỏ nên áp suất trong ốc tai lớn hơn nhiều: OpenStax College Physics 2e, 17.6,
 *   https://openstax.org/books/college-physics-2e/pages/17-6-hearing . Các nguồn cho tỉ số diện tích khác nhau (khoảng 14 tới 20 lần), nên bài chỉ dùng số giả sử.
 * - Bịt tai thì tiếng nhai, tiếng nói của mình nghe to hơn: ÉTS Montréal (2023-04-03), https://etsmtl.ca/en/news/when-earplugs-become-annoying-occlusion-effect .
 * - Giọng ghi âm thiếu phần truyền qua xương: T. E. Hullar, Scientific American (2009-01-13), https://www.scientificamerican.com/article/why-does-my-voice-sound-different/ .
 * - Âm thoa đặt lên xương và đặt trước tai: Cleveland Clinic (2025-10-31), https://my.clevelandclinic.org/health/diagnostics/rinne-test .
 * - Xoay đầu để phân biệt trước và sau: Frontiers in Neuroscience 2014, https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2014.00210/full (trích đoạn).
 * - Dưới nước âm nhanh gấp khoảng 4 lần, tới hai tai sát nhau nên khó đoán hướng: Acoustics Today, Spring 2022, tr. 27,
 *   https://acousticstoday.org/issues/2022AT/Spring2022/files/basic-html/page27.html .
 * - Vòi tai của trẻ nhỏ hơn và nằm ngang hơn, cảm làm vòi tai sưng và giữ dịch lại: NIDCD (2022-03-16), https://www.nidcd.nih.gov/health/ear-infections-children .
 *   Nghe kém vì dịch tai giữa sau nhiễm trùng đường hô hấp: Cẩm nang MSD bản tiếng Việt (2024-01), mục Viêm tai giữa thanh dịch, https://www.msdmanuals.com/vi/ .
 * - Tế bào lông của người hỏng rồi không mọc lại: NIDCD (2025-04-16), https://www.nidcd.nih.gov/health/noise-induced-hearing-loss .
 * - Tăm bông đẩy ráy vào sâu: NHS (2024-01-05), https://www.nhs.uk/conditions/earwax-build-up/ . Không cho vật gì vào ống tai, ráy tai bảo vệ tai:
 *   bác sĩ Bệnh viện Tai Mũi Họng TP.HCM, báo Tuổi Trẻ (2024-11-18), https://tuoitre.vn/canh-bao-chan-thuong-tai-do-lay-ray-tai-20241118095956329.htm .
 * - Nghe kém đột ngột, đau hay chảy dịch thì khám gấp: NHS (2025-05-30), https://www.nhs.uk/conditions/hearing-loss/ ; NHS (2025-01-16), https://www.nhs.uk/conditions/ear-infections/ .
 * - 40 giờ ở 80 dB, 4 giờ ở 90 dB mỗi tuần, âm lượng dưới 60%, cho tai nghỉ: WHO (2026-03-06), https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening .
 *   Chế độ cho trẻ em 75 dB trong 40 giờ: chuẩn WHO-ITU (2019), https://www.who.int/publications/i/item/9789241515276 .
 * - Ốc tai điện tử gửi tín hiệu thẳng tới dây thần kinh, không trả lại thính giác như thường: NIDCD (2024-06-13), https://www.nidcd.nih.gov/health/cochlear-implants .
 * - Ngôn ngữ kí hiệu là ngôn ngữ đầy đủ, mỗi nước một khác: NIDCD (2021-10-29), https://www.nidcd.nih.gov/health/american-sign-language .
 * - Ba ống vòng báo đầu đang xoay: NIDCD (2018-03-06), https://www.nidcd.nih.gov/health/balance-disorders .
 * Hình trong bài vẽ để hiểu, không theo tỉ lệ thật. Số trong câu về áp suất là số giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', BONE = '#92400e', WAVE = '#0369a1';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }

  /* Sound waves going right: k curved lines, the last one the palest. */
  function waves(x, cy, h, k, color) { var s = ''; for (var i = 0; i < k; i++) s += path('M' + (x + i * 13) + ',' + (cy - h) + ' Q' + (x + 9 + i * 13) + ',' + cy + ' ' + (x + i * 13) + ',' + (cy + h), color || WAVE, 3.5); return s; }
  /* Snail shell of the cochlea, 2.5 turns, centre (cx, cy). */
  function snail(cx, cy, r, dead) {
    var p = [];
    for (var i = 0; i <= 100; i++) { var a = Math.PI + i / 100 * 5 * Math.PI, rr = r * (1 - 0.86 * i / 100); p.push(n1(cx + rr * Math.cos(a)) + ',' + n1(cy + rr * Math.sin(a))); }
    return ['#0e7490', dead ? '#cbd5e1' : '#a5f3fc'].map(function (c, k) { return '<polyline class="snail" points="' + p.join(' ') + '" fill="none" stroke="' + c + '" stroke-width="' + (k ? 9 : 14) + '" stroke-linejoin="round"/>'; }).join('');
  }
  function spikes(x, y) { return path('M' + x + ',' + y + ' l8,0 l4,-12 l6,20 l4,-8 l8,0', '#a16207', 3.5); }
  /* The ear cut open. o.wax: plug in the canal; o.fluid: fluid in the middle ear; o.shut: Eustachian tube swollen shut. The middle line is y = 100. */
  function ear(o) {
    o = o || {};
    var s = '<path d="M76,34 C34,10 8,52 14,98 C18,138 40,170 62,170 C80,170 84,150 78,132 L78,66 Z" fill="#fed7aa" stroke="' + LINE + '" stroke-width="3"/>' + path('M66,54 C40,42 28,70 32,98 C36,126 48,142 60,144', '#c2410c', 3);
    s += path('M228,140 Q236,176 280,186', '#c2410c', o.shut ? 20 : 16) + path('M228,140 Q236,176 280,186', o.shut ? '#fdba74' : '#fff7ed', o.shut ? 14 : 9);
    s += '<rect class="canal" x="74" y="82" width="110" height="36" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>';
    s += '<rect class="middle" x="186" y="58" width="78" height="86" rx="16" fill="' + (o.fluid ? '#bae6fd' : '#fef9c3') + '" stroke="' + LINE + '" stroke-width="3"/>';
    s += path('M184,76 Q194,100 184,124', RED, 6);
    s += path('M190,102 L204,78 M216,80 L226,100 M226,100 L238,90 H250 M226,100 L238,110 H250 M250,88 V112', BONE, 5) + '<circle cx="206" cy="76" r="8" fill="#fde68a" stroke="' + BONE + '" stroke-width="3"/><circle cx="218" cy="77" r="7" fill="#fde68a" stroke="' + BONE + '" stroke-width="3"/>';
    s += snail(312, 100, 44, o.dead) + path('M263,86 V114', BLUE, 7) + path('M334,140 Q352,158 392,150', '#eab308', 9);
    if (o.wax) s += '<ellipse class="wax" cx="146" cy="100" rx="24" ry="17" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>';
    return s;
  }
  /* A tuning fork; its handle ends at (x, y) and points down. */
  function fork(x, y, k) { k = k || 1; return path('M' + x + ',' + y + ' v' + -26 * k + ' M' + (x - 9 * k) + ',' + (y - 66 * k) + ' v' + 28 * k + ' q0,' + 12 * k + ' ' + 9 * k + ',' + 12 * k + ' q' + 9 * k + ',0 ' + 9 * k + ',' + -12 * k + ' v' + -28 * k, '#475569', 6); }

  function kid(cx, cy, extra) {
    return '<path d="M' + (cx - 78) + ',' + (cy + 112) + ' Q' + (cx - 60) + ',' + (cy + 66) + ' ' + cx + ',' + (cy + 62) + ' Q' + (cx + 60) + ',' + (cy + 66) + ' ' + (cx + 78) + ',' + (cy + 112) + ' Z" fill="#93c5fd" stroke="' + LINE + '" stroke-width="3"/><circle cx="' + cx + '" cy="' + (cy - 7) + '" r="59" fill="#1e293b"/><circle cx="' + cx + '" cy="' + cy + '" r="53" fill="#fed7aa" stroke="' + LINE + '" stroke-width="3"/>' + (extra || '');
  }
  function hand(x, y, m) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="11" ry="17" fill="#fdba74" stroke="' + LINE + '" stroke-width="3"/>' + path('M' + (x + m * 42) + ',' + (y + 84) + ' Q' + (x + m * 50) + ',' + (y + 34) + ' ' + (x + m * 6) + ',' + (y + 2), LINE, 17) + path('M' + (x + m * 42) + ',' + (y + 84) + ' Q' + (x + m * 50) + ',' + (y + 34) + ' ' + (x + m * 6) + ',' + (y + 2), '#fed7aa', 12); }
  var figHook = card('<g transform="translate(-14 0)">' + kid(200, 78, '<circle cx="181" cy="70" r="4" fill="' + INK + '"/><circle cx="219" cy="70" r="4" fill="' + INK + '"/><path d="M184,97 h32" stroke="' + INK + '" stroke-width="4"/><path d="M186,98 q4,7 9,1 q5,8 10,0 q5,7 9,-1 q12,24 -14,27 q-26,-3 -14,-27 Z" fill="#fde68a" stroke="' + BONE + '" stroke-width="3"/><circle cx="194" cy="113" r="2" fill="' + BONE + '"/><circle cx="205" cy="115" r="2" fill="' + BONE + '"/>') + hand(145, 78, -1) + hand(255, 78, 1) +
    path('M174,104 l-11,4 M176,116 l-9,8 M226,104 l11,4 M224,116 l9,8', BONE, 3) + '</g>' + lab(64, 40, 'rào rạo', 'crunch', BONE) + lab(320, 34, 'ấn nắp tai', 'flap pressed'), 204);

  var figOuter = card(ear() + waves(92, 100, 11, 5) + path('M118,122 V194 M184,128 V194', LINE, 2) + lab(92, 218, 'ống tai', 'ear canal', WAVE) + lab(206, 218, 'màng nhĩ', 'eardrum', RED), 252);

  /* The two membranes face on: heights 124 and 30, so the areas are 17 to 1. */
  var figBones = card([-40, -14, 14, 40].map(function (d) { return S.arrow(30, 92 + d, 72, 92 + d, WAVE); }).join('') + '<ellipse class="drum" cx="98" cy="92" rx="20" ry="62" fill="#fecaca" stroke="' + RED + '" stroke-width="4"/>' +
    path('M102,96 L156,52 M176,54 L206,92 M206,92 L236,78 H262 M206,92 L236,106 H262 M264,76 V108', BONE, 9) + '<circle cx="158" cy="50" r="13" fill="#fde68a" stroke="' + BONE + '" stroke-width="4"/><circle cx="182" cy="52" r="11" fill="#fde68a" stroke="' + BONE + '" stroke-width="4"/>' +
    '<ellipse class="oval" cx="288" cy="92" rx="4.8" ry="15" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="4"/>' + path('M306,92 H352 M338,78 L354,92 L338,106', BLUE, 9) + path('M98,158 V172 M288,114 V172', LINE, 2) + lab(98, 196, 'màng nhĩ', 'eardrum', RED) + lab(284, 196, 'cửa sổ bầu dục', 'oval window', BLUE), 230);

  /* The cochlea rolled out straight. Tufts from..to (0 to 23) are flattened. */
  function roll(y, from, to) {
    var s = '<path d="M36,' + (y - 40) + ' L372,' + (y - 16) + ' Q384,' + y + ' 372,' + (y + 16) + ' L36,' + (y + 40) + ' Z" fill="#cffafe" stroke="#0e7490" stroke-width="3"/>' + path('M36,' + (y - 18) + ' V' + (y + 18), BLUE, 9);
    for (var i = 0; i < 24; i++) {
      var x = 58 + i * 13, b = y + 34 - i * 0.95, bad = i >= from && i <= to;
      s += '<path class="' + (bad ? 'flat' : 'tuft') + '" data-i="' + i + '" d="' + (bad ? 'M' + x + ',' + n1(b) + ' l8,-3 M' + x + ',' + n1(b) + ' l9,1' : 'M' + (x - 3) + ',' + n1(b) + ' l-2,-13 M' + x + ',' + n1(b) + ' v-15 M' + (x + 3) + ',' + n1(b) + ' l2,-13') + '" fill="none" stroke="' + (bad ? '#94a3b8' : '#7c3aed') + '" stroke-width="2.5"/>';
    }
    return s;
  }
  var figRoll = card(roll(66, 99, 99) + path('M52,52 q8,-14 16,0 q8,14 16,0 q8,-14 16,0 q8,14 16,0', WAVE, 3.5) + path('M244,56 q22,-12 44,0 q22,12 44,0', WAVE, 3.5) + path('M84,112 V130 M316,100 V130', LINE, 2) + lab(84, 154, 'âm cao', 'high sounds') + lab(310, 154, 'âm thấp', 'low sounds'), 188);
  var figRollBad = card(roll(66, 0, 8) + path('M36,92 V128', LINE, 2) + lab(108, 152, 'cửa sổ bầu dục', 'oval window', BLUE) + lab(322, 152, 'cuối ống', 'far end'), 186);

  function brain(x, y) { return '<path d="M' + (x - 44) + ',' + (y + 14) + ' C' + (x - 60) + ',' + (y - 16) + ' ' + (x - 30) + ',' + (y - 48) + ' ' + x + ',' + (y - 40) + ' C' + (x + 36) + ',' + (y - 50) + ' ' + (x + 60) + ',' + (y - 14) + ' ' + (x + 44) + ',' + (y + 14) + ' C' + (x + 30) + ',' + (y + 34) + ' ' + (x - 28) + ',' + (y + 34) + ' ' + (x - 44) + ',' + (y + 14) + ' Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="3"/>' + path('M' + (x - 26) + ',' + (y - 14) + ' q14,-14 24,2 q12,14 26,-4 M' + (x - 22) + ',' + (y + 12) + ' q14,-12 24,0 q12,12 24,-2', '#9d174d', 3); }
  function mini(x, y, m) { return '<g transform="translate(' + x + ' ' + y + ') scale(0.6)">' + snail(0, 0, 44) + '</g>' + path('M' + (x + m * 30) + ',' + y + ' H' + (200 - m * 52), '#eab308', 8); }
  var figBrain = card(mini(56, 74, 1) + mini(344, 74, -1) + brain(200, 74) + '<g transform="translate(94 52)">' + spikes(0, 0) + '</g><g transform="translate(274 52)">' + spikes(0, 0) + '</g>' + lab(62, 140, 'ốc tai', 'cochlea', '#0e7490') + lab(200, 140, 'não', 'brain', '#9d174d') + lab(338, 140, 'ốc tai', 'cochlea', '#0e7490'), 174);

  var figWax = card(ear({ wax: true }) + waves(84, 100, 11, 2) + path('M146,120 V194', LINE, 2) + lab(146, 218, 'nút ráy tai', 'wax plug', BONE), 252);
  var figCold = card(ear({ fluid: true, shut: true }) + path('M194,144 V166 L160,194 M284,196 V220', LINE, 2) + lab(128, 218, 'dịch đọng', 'fluid', WAVE) + lab(294, 244, 'vòi tai bị bít', 'tube shut', '#c2410c'), 278);
  function row(y, bad) {
    var s = '<rect x="24" y="' + y + '" width="190" height="26" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>';
    for (var i = 0; i < 6; i++) { var x = 44 + i * 30; s += bad && i % 3 ? path(i % 3 === 1 ? 'M' + x + ',' + (y - 2) + ' q10,-4 14,-2' : 'M' + (x - 5) + ',' + (y - 3) + ' h9', '#94a3b8', 4) : path('M' + (x - 6) + ',' + (y - 2) + ' l-3,-24 M' + x + ',' + (y - 2) + ' v-28 M' + (x + 6) + ',' + (y - 2) + ' l3,-24', '#7c3aed', 4); }
    return s;
  }
  var figHair = card(row(50) + row(140, true) + lab(308, 58, 'còn tốt', 'healthy', '#6d28d9') + lab(308, 148, 'đã hỏng', 'damaged', '#475569'), 186);

  var figTwoWays = card('<g transform="translate(0 74)">' + ear() + '</g><rect class="skull" x="96" y="76" width="210" height="30" rx="8" fill="#fef3c7" stroke="' + BONE + '" stroke-width="3"/>' + fork(150, 76) +
    path('M166,91 H284 Q312,92 312,116 M302,108 L312,122 L322,108', BONE, 5, ' stroke-dasharray="11 7"') + waves(92, 174, 11, 6) + lab(262, 34, 'qua xương', 'through bone', BONE) + path('M118,194 V268', LINE, 2) + lab(118, 292, 'qua không khí', 'through air', WAVE), 326);

  var figSummary = card('<rect x="8" y="8" width="172" height="184" rx="10" fill="#fff7ed"/><rect x="184" y="8" width="80" height="184" rx="10" fill="#fef9c3"/><rect x="266" y="8" width="126" height="184" rx="10" fill="#ecfeff"/>' + ear() + waves(92, 100, 11, 5) + spikes(352, 178) +
    lab(78, 220, 'tai ngoài', 'outer', '#9a3412') + lab(204, 220, 'tai giữa', 'middle', BONE) + lab(328, 220, 'tai trong', 'inner', '#0e7490'), 254);

  /* p5: middle ear (left), tube, throat (right). a: slope in degrees, len: length, w: width of the tube. */
  function tube(x, y, a, len, w) {
    var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), x1 = x + 24 * c, y1 = y + 24 * s, x2 = x1 + len * c, y2 = y1 + len * s, d = 'M' + n1(x1) + ',' + n1(y1) + ' L' + n1(x2) + ',' + n1(y2);
    return '<path class="tube" data-w="' + w + '" d="' + d + '" fill="none" stroke="#c2410c" stroke-width="' + (w + 7) + '"/>' + path(d, '#fff7ed', w) +
      '<circle cx="' + x + '" cy="' + y + '" r="27" fill="#fef9c3" stroke="' + LINE + '" stroke-width="3"/><path d="M' + (x - 24) + ',' + (y + 8) + ' A26,26 0 0 0 ' + (x + 24) + ',' + (y + 8) + ' Z" fill="#38bdf8"/>' +
      '<rect x="' + n1(x2) + '" y="' + n1(y2 - 22) + '" width="24" height="52" rx="8" fill="#fecaca" stroke="' + LINE + '" stroke-width="3"/>';
  }
  var figTubes = card(tube(50, 70, 8, 58, 7) + tube(236, 46, 42, 100, 11) + lab(92, 192, 'em bé 3 tuổi', 'age 3') + lab(300, 192, 'người lớn', 'adult'), 226);

  var altOuter = q('Tai cắt dọc. Vành tai bên trái, sóng âm đi trong ống tai tới màng nhĩ, rồi tới ba xương con và ốc tai.', 'The ear cut open. Sound waves pass from the ear flap along the ear canal to the eardrum, then come three small bones and the cochlea.');
  var altBones = q('Màng nhĩ rộng nối với cửa sổ bầu dục nhỏ xíu qua ba xương con. Mũi tên ở cửa sổ đậm hơn hẳn.', 'A wide eardrum is joined to a tiny oval window by three small bones. The arrow at the window is much bolder.');
  var altRoll = q('Ốc tai duỗi thẳng như một ống thuôn. Các túm lông xếp dọc ống. Âm cao rung đoạn đầu, âm thấp rung đoạn cuối.', 'The cochlea rolled out as a narrowing tube, lined with tufts of hairs. High sounds shake the near part, low sounds the far part.');
  var altCold = q('Vòi tai sưng, bị bít. Dịch màu xanh đọng trong tai giữa, quanh ba xương con.', 'The Eustachian tube is swollen shut. Blue fluid fills the middle ear around the three bones.');
  var altHair = q('Hàng trên có sáu túm lông đứng thẳng. Hàng dưới chỉ còn hai túm đứng, bốn túm đã xẹp.', 'The top row has six upright tufts. In the bottom row only two still stand and four are flat.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-hearing',
    version: 1,
    minutes: 30,
    summary: q('Một rung động nhỏ trong không khí đi qua tai thế nào để thành tiếng con nghe thấy, và làm sao giữ cho tai khoẻ?', 'How does a tiny vibration in the air pass through the ear and become a sound you hear, and how do you keep your ears healthy?'),
    terms: [q('màng nhĩ', 'eardrum'), q('xương con', 'ossicles, the three small ear bones'), q('cửa sổ bầu dục', 'oval window'), q('ốc tai', 'cochlea'), q('tế bào lông', 'hair cells'), q('vòi tai', 'Eustachian tube'), q('ráy tai', 'earwax'), q('ốc tai điện tử', 'cochlear implant')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Donald KTV', verified: '2026-12-26', title: q('Vì sao Tai nghe được âm thanh?', 'Why can ears hear sound? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=j0q-GY8GvXw' },
      { kind: 'video', lang: 'en', source: 'National Institutes of Health (NIH)', verified: '2026-12-26', title: q('Âm thanh đi tới não thế nào? (tiếng Anh)', 'Journey of Sound to the Brain'), url: 'https://www.youtube.com/watch?v=eQEaiZ2j9oc' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Khoa học về thính giác (tiếng Anh)', 'The science of hearing'), url: 'https://www.youtube.com/watch?v=LkGOGzpbrCk' }
    ],
    steps: {
      hook: {
        scenario: q('Trang đang nhai bánh đa giòn rụm. Tiếng tivi ồn quá, Trang lấy hai ngón tay ấn nắp tai, tức mẩu thịt nhỏ trước lỗ tai, để bịt kín hai tai. Tiếng tivi nhỏ hẳn đi.', 'Trang is chewing a crispy rice cracker. The TV is too loud, so with two fingers she presses the flaps, the small bumps in front of the ear holes, to close both ears. The TV gets much quieter.'),
        prompt: q('Con đoán xem, còn tiếng nhai rào rạo của chính Trang thì thế nào?', 'What do you think happens to the crunching of her own cracker?'),
        figure: { svg: figHook, alt: q('Bạn Trang vừa nhai bánh đa vừa lấy hai ngón tay ấn nắp tai cho kín.', 'Trang chews a rice cracker while two fingers press her ear flaps shut.') },
        options: [
          { text: q('Cũng nhỏ hẳn đi như tiếng tivi', 'It gets much quieter too, like the TV') },
          { text: q('Không đổi, vì miệng vẫn nhai như cũ', 'No change, since she chews the same way') },
          { text: q('Nghe to hơn lúc chưa bịt tai', 'It sounds louder than with open ears') }
        ],
        answer: 2,
        reveal: q('Tiếng nhai to hơn hẳn. Rung động từ răng chạy qua xương đầu tới tai, không cần đi vòng ra ngoài. Bịt tai lại thì rung động ấy hết đường thoát ra. Vậy tai nhận rung động ở chỗ nào, và làm gì với nó?', 'The crunching gets much louder. The vibration travels from the teeth through the bones of the head to the ear, without going outside. With the ears closed, it cannot leak out. So where does the ear pick up vibrations, and what does it do with them?')
      },
      explore: {
        intro: q('Tai có ba phần. Tai ngoài gồm vành tai và ống tai, tới màng nhĩ là hết. Tai giữa có ba xương con. Tai trong có ốc tai. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The ear has three parts. The outer ear is the flap and the canal, up to the eardrum. The middle ear holds three small bones. The inner ear holds the cochlea. Pick a case, guess, then see the result. Only the first guess counts.'),
        widget: 'b8-hearing/ear-lab',
        tasks: [
          { id: 'b8hr-t1', auto: true, text: q('Mở Nghẽn ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is it stuck. Get 4 cases right on the first guess.') },
          { id: 'b8hr-t2', auto: true, text: q('Mở Tai nào nghe trước. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which ear hears first. Get 4 cases right on the first guess.') },
          { id: 'b8hr-t3', auto: false, text: q('Nhắm mắt, nhờ người nhà búng tay nhẹ ở nhiều phía. Con chỉ tay về phía tiếng búng. Xong thì đánh dấu.', 'Close your eyes and ask someone to snap their fingers softly on different sides. Point to the sound. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Rung động đổi dạng ba lần', 'The vibration changes form three times'),
            items: [
              { svg: figOuter, alt: altOuter, text: q('Vành tai hứng âm, ống tai dẫn vào trong. Không khí rung làm màng nhĩ rung theo.', 'The ear flap gathers sound and the canal leads it in. The shaking air makes the eardrum shake too.') },
              { svg: figBones, alt: altBones, text: q('Ba xương con dồn lực từ màng nhĩ rộng vào cửa sổ bầu dục nhỏ xíu. Áp suất lớn mới lay được dịch.', 'Three small bones focus the push of the wide eardrum on the tiny oval window. High pressure is needed to move the fluid inside.') },
              { svg: figRoll, alt: altRoll, text: q('Dịch trong ốc tai gợn sóng, làm các túm lông nghiêng đi. Âm cao rung mạnh đoạn đầu, âm thấp rung mạnh đoạn cuối.', 'Fluid in the cochlea ripples and tilts the tufts of hairs. High sounds shake the near part most, low sounds the far part.') },
              { svg: figBrain, alt: q('Hai ốc tai hai bên gửi xung thần kinh vào não ở giữa.', 'Two cochleas, one on each side, send nerve signals to the brain in the middle.'), text: q('Tế bào lông nghiêng thì sinh ra xung thần kinh. Não so tín hiệu hai tai rồi mới biết tiếng gì, từ đâu.', 'Tilted hair cells start nerve signals. The brain compares both ears, then knows what the sound is and where it comes from.') }
            ]
          },
          { type: 'check', question: mc('b8hr-c1', 'explain',
            q('Con bịt mắt chơi tìm chuông. Chuông ở ngay trước mặt hay ngay sau lưng thì tiếng đều tới hai tai cùng lúc. Con làm gì để biết chuông ở phía nào?', 'You play find-the-bell with your eyes covered. From straight ahead or straight behind, the sound reaches both ears together. What can you do to tell which side it is on?'), [
              [q('Bịt một tai rồi nghe bằng tai kia', 'Cover one ear and use the other'), q('Chỉ còn một tai thì não lấy gì để so?', 'With one ear left, what can the brain compare?')],
              [q('Xoay đầu sang một bên rồi nghe', 'Turn your head to one side and listen'), q('Một tai lại gần chuông hơn tai kia, nên não có cái để so.', 'One ear is now nearer the bell, so the brain has something to compare.'), true],
              [q('Đứng yên cho tai quen với tiếng chuông', 'Stand still until your ears get used to it'), q('Đứng yên bao lâu thì tiếng vẫn tới hai tai cùng lúc.', 'However long you stand still, the sound still arrives together.')],
              [q('Nhờ bạn rung chuông thật mạnh', 'Ask your friend to ring it hard'), q('Chuông to hơn thì có tới tai nào sớm hơn không?', 'Does a louder bell reach one ear any sooner?')]
            ], q('Con xoay đầu sang trái. Tai phải nghe trước thì chuông ở phía trước, tai trái nghe trước thì chuông ở phía sau. Con có thể thử lại trong trò Tai nào nghe trước.', 'Turn your head to the left. If the right ear hears it first, the bell was in front; if the left ear does, it was behind. You can test this in the game Which ear hears first.')) },
          { type: 'callout', kind: 'myth', text: q('Nhiều bạn nghĩ tai chỉ để nghe. Cạnh ốc tai còn có ba ống vòng chứa dịch, báo cho não biết đầu con đang xoay.', 'Many people think ears are only for hearing. Next to the cochlea, three looped tubes of fluid tell the brain that your head is turning.') },
          {
            type: 'chain',
            title: q('Khi nghe kém', 'When hearing gets weaker'),
            items: [
              { svg: figWax, alt: q('Một nút ráy tai màu nâu bịt kín ống tai, sóng âm dừng lại trước nút.', 'A brown plug of wax fills the ear canal and the sound waves stop in front of it.'), text: q('Có khi đường vào bị nghẽn, như ráy tai đóng thành nút. Rung động tới ốc tai yếu hẳn đi.', 'Sometimes the way in is blocked, for example by a plug of earwax. The vibration reaching the cochlea is much weaker.') },
              { svg: figCold, alt: altCold, text: q('Vòi tai nối tai giữa với họng. Khi bị cảm, vòi tai sưng và bít lại. Dịch đọng lại, ba xương khó rung.', 'The Eustachian tube links the middle ear to the throat. A cold can swell it shut. Fluid collects and the bones can hardly move.') },
              { svg: figHair, alt: altHair, text: q('Cũng có khi đường vào vẫn thông mà tế bào lông đã hỏng, thường vì tiếng quá to. Ở người, chúng không mọc lại.', 'Or the way in is clear but hair cells are damaged, often by very loud sound. In humans they do not grow back.') },
              { svg: figTwoWays, alt: q('Âm thoa đặt lên xương sọ. Mũi tên nét đứt đi qua xương thẳng tới ốc tai. Sóng âm khác đi qua ống tai.', 'A tuning fork stands on the skull. A dashed arrow runs through bone straight to the cochlea. Other sound waves take the ear canal.'), text: q('Bác sĩ thử cả hai đường. Đường qua xương tới thẳng ốc tai. Tai khoẻ thì nghe qua không khí rõ hơn.', 'Doctors test both ways. The way through bone goes straight to the cochlea. A healthy ear hears better through air.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Không cho vật gì vào ống tai. Đau tai, tai chảy dịch hay bỗng nhiên nghe kém thì báo người lớn và đi khám ngay.', 'Put nothing into the ear canal. For ear pain, fluid from the ear or sudden hearing loss, tell an adult and see a doctor at once.') },
          { type: 'callout', kind: 'real', text: q('Đeo tai nghe thì để dưới 60% âm lượng tối đa và hay cho tai nghỉ. Nghe xong thấy ù tai nghĩa là đã quá to.', 'With earphones, stay below 60% of full volume and rest your ears often. Ringing ears afterwards mean it was too loud.') },
          { type: 'callout', kind: 'myth', text: q('Người điếc không nói chuyện được? Không đúng. Ngôn ngữ kí hiệu là ngôn ngữ đầy đủ, có ngữ pháp riêng, mỗi nước một khác.', 'Deaf people cannot have a conversation? Not true. Sign languages are full languages with their own grammar, and countries have different ones.') },
          { type: 'check', question: mc('b8hr-c2', 'explain',
            q('Lan nghe kém một tai. Đặt âm thoa lên xương sau tai ấy, Lan nghe rõ. Đưa tới trước lỗ tai thì nghe nhỏ hẳn. Nhiều khả năng hỏng ở đâu?', 'Lan hears poorly with one ear. A tuning fork on the bone behind it sounds clear. In front of the ear hole it is much fainter. Where is the trouble most likely?'), [
              [q('Ở ốc tai, vì tế bào lông đã xẹp gần hết', 'In the cochlea, as most hair cells are flat'), q('Rung động qua xương cũng phải nhờ ốc tai. Ốc tai hỏng thì Lan có nghe rõ như vậy không?', 'Vibration through bone also needs the cochlea. If that were damaged, would Lan hear so clearly?')],
              [q('Ở dây thần kinh, vì xung thần kinh không lên tới não', 'In the nerve, as its signals do not reach the brain'), q('Lúc cán đặt trên xương, xung có lên tới não không?', 'With the fork on the bone, do signals reach the brain?')],
              [q('Ở não, vì não không nhận ra tiếng âm thoa', 'In the brain, as it cannot recognise the fork'), q('Vẫn tiếng âm thoa ấy, có lúc Lan nghe rõ. Vậy não có nhận ra không?', 'It is the same fork, and Lan does hear it clearly at one point. So does the brain recognise it?')],
              [q('Ở tai ngoài hoặc tai giữa, trước khi tới ốc tai', 'In the outer or middle ear, before the cochlea'), q('Đường qua xương bỏ qua hai phần này và vẫn nghe tốt.', 'The way through bone skips these two parts and still works well.'), true]
            ], q('Đây chỉ là một manh mối. Bác sĩ còn soi tai và đo thính lực rồi mới kết luận. Nghẽn ở tai ngoài hay tai giữa thì nhiều trường hợp chữa được.', 'This is only a clue. The doctor also looks into the ear and tests hearing before deciding. Trouble in the outer or middle ear can often be treated.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tai chia ba vùng: tai ngoài có vành tai và ống tai, tai giữa có ba xương con, tai trong có ốc tai nối với dây thần kinh.', 'The ear in three zones: outer with flap and canal, middle with three small bones, inner with the cochlea joined to the nerve.') },
        keyPoints: [
          { svg: figOuter, alt: altOuter, text: q('Tai ngoài hứng âm và làm màng nhĩ rung.', 'The outer ear gathers sound and shakes the eardrum.') },
          { svg: figBones, alt: altBones, text: q('Ba xương con dồn lực vào cửa sổ bầu dục nhỏ xíu.', 'Three small bones focus the push on the tiny oval window.') },
          { svg: figRoll, alt: altRoll, text: q('Tế bào lông trong ốc tai đổi rung động thành xung thần kinh.', 'Hair cells in the cochlea turn vibration into nerve signals.') },
          { svg: figCold, alt: altCold, text: q('Nghe kém có thể do đường vào bị nghẽn.', 'Poor hearing may come from a blocked way in.') },
          { svg: figHair, alt: altHair, text: q('Cũng có thể do tế bào lông hỏng, không mọc lại được.', 'It may also come from lost hair cells, which never regrow.') }
        ],
        links: [
          { lesson: 'b8-nerves-senses', note: q('Con đã biết các chặng từ tai lên não. Ở đây con biết vì sao cần từng chặng, và cách tìm chặng bị hỏng.', 'You know the stages from ear to brain. Here you learn why each one is needed and how to find the one that fails.') },
          { lesson: 'p7-sound', note: q('Âm cao hay thấp là do tần số. Trong ốc tai, mỗi tần số rung mạnh nhất ở một đoạn.', 'Pitch depends on frequency. In the cochlea, each frequency shakes one part the most.') },
          { lesson: 'p8-fluid-pressure', note: q('Vòi tai trong bài này cũng là ống cân bằng áp suất khi con đi cáp treo hay máy bay.', 'The Eustachian tube here is also the one that balances pressure on a cable car or a plane.') }
        ]
      },
      practice: {
        questions: [
          mc('b8hr-p1', 'connect',
            q('Hình là ốc tai của bác Tư được duỗi thẳng. Những túm lông xẹp màu xám là tế bào lông đã hỏng. Bác Tư khó nghe tiếng nào nhất?', 'The picture shows Mr Tu’s cochlea rolled out straight. The flat grey tufts are damaged hair cells. Which sound is hardest for him to hear?'), [
              [q('Tiếng dế kêu ri ri ngoài vườn', 'Crickets chirping in the garden'), q('Tiếng dế rất cao, rung mạnh nhất đúng ở đoạn hỏng.', 'Chirping is very high and shakes exactly the damaged part most.'), true],
              [q('Tiếng trống cái ở sân trường', 'The big drum in the school yard'), q('Tiếng trống cái cao hay thấp? Con dò xem nó rung mạnh đoạn nào.', 'Is a big drum high or low? Trace which part it shakes most.')],
              [q('Tiếng xe tải chạy ì ầm', 'A lorry rumbling along the road'), q('Con xem các túm lông ở đoạn dành cho tiếng ì ầm còn đứng không.', 'Check whether the tufts in the part for rumbling sounds still stand.')],
              [q('Tiếng sấm rền vọng lại từ phía xa', 'Thunder rolling far away over the hills'), q('Tiếng sấm xa nghe trầm. Đoạn dành cho âm trầm có bị hỏng không?', 'Far thunder sounds deep. Is the part for deep sounds damaged?')]
            ], q('Tiếng ồn lớn lâu ngày và tuổi già thường làm mất phần âm cao trước. Nhiều phụ âm như s, x cũng cao, nên người ấy nghe thấy tiếng nói mà không rõ chữ.', 'Long loud noise and old age usually take the high sounds first. Consonants like s are also high, so the person hears speech but not the words clearly.'),
            { svg: figRollBad, alt: q('Ốc tai duỗi thẳng thành ống thuôn. Chín túm lông gần cửa sổ bầu dục màu xám và xẹp, các túm còn lại đứng thẳng.', 'The cochlea rolled out as a narrowing tube. Nine tufts near the oval window are grey and flat; the rest stand upright.') }),
          mc('b8hr-p2', 'explain',
            q('Nga nghe lại giọng mình trong máy ghi âm, thấy mỏng và lạ quá. Các bạn trong lớp lại bảo giống hệt giọng Nga mọi ngày. Vì sao?', 'Nga plays back a recording of her voice. To her it sounds thin and strange, yet her classmates say it is exactly her usual voice. Why?'), [
              [q('Máy ghi âm làm giọng nào cũng cao lên một chút', 'The recorder makes every voice a little higher'), q('Nếu vậy thì các bạn cũng phải thấy giọng trong máy khác giọng thật.', 'Then her classmates would also notice a difference.')],
              [q('Tai của Nga nghe kém hơn tai của các bạn', 'Nga’s ears are weaker than her classmates’ ears'), q('Tai kém thì tiếng gì cũng khó nghe, đâu chỉ riêng giọng mình.', 'Weak ears would make every sound harder to hear, not just her own voice.')],
              [q('Trong máy chỉ có phần âm truyền qua không khí', 'The recording holds only the sound carried by air'), q('Lúc đang nói, Nga còn nghe thêm phần truyền qua xương đầu, trầm hơn.', 'While speaking, Nga also hears a deeper part that comes through the bones of her head.'), true],
              [q('Não của Nga không quen nghe tiếng từ loa', 'Nga’s brain is not used to sound from a speaker'), q('Vậy sao giọng của bạn bè qua loa Nga lại không thấy lạ?', 'Then why do her friends’ voices from a speaker not seem strange?')]
            ], q('Các bạn chỉ nghe giọng Nga qua không khí, giống như máy. Chỉ có Nga nghe được cả hai đường cùng lúc, như Trang nghe tiếng nhai của mình.', 'Classmates hear Nga only through the air, just as the recorder does. Only Nga hears both ways at once, as Trang hears her own crunching.')),
          {
            id: 'b8hr-p3', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử màng nhĩ rộng 60 mm², cửa sổ bầu dục rộng 3 mm². Ba xương con còn là đòn bẩy, làm lực mạnh lên 1,3 lần. Áp suất ở cửa sổ bầu dục gấp mấy lần áp suất ở màng nhĩ?', 'Suppose the eardrum is 60 mm² and the oval window 3 mm². The three bones also act as a lever and make the force 1.3 times stronger. How many times higher is the pressure at the window than at the eardrum?'),
            answer: 26, tolerance: 0.01, unit: q('lần', 'times'),
            wrongFeedback: q('Con tính hai bước. Diện tích nhỏ đi mấy lần thì áp suất tăng bấy nhiêu lần. Sau đó mới tính tới lực mạnh lên.', 'Work in two steps. The pressure rises as many times as the area shrinks. Then bring in the stronger force.'),
            explain: q('Diện tích nhỏ đi 60 : 3 = 20 lần nên áp suất gấp 20 lần. Lực lại mạnh lên 1,3 lần, nên 20 · 1,3 = 26 lần. Không có ba xương này, phần lớn âm từ không khí sẽ dội ngược lại khi gặp dịch.', 'The area is 60 : 3 = 20 times smaller, so the pressure is 20 times higher. The force is also 1.3 times stronger, so 20 · 1.3 = 26 times. Without these bones, most sound from the air would bounce back off the fluid.')
          },
          mc('b8hr-p4', 'find-error',
            q('Minh ngoáy tai bằng tăm bông. Thấy đầu tăm dính ráy, Minh nói: “Ngoáy thế này là tai sạch rồi.” Minh bỏ sót điều gì?', 'Minh cleans his ear with a cotton bud. Seeing wax on the tip, he says, “That makes my ear clean.” What has Minh missed?'), [
              [q('Tăm bông khô, phải nhúng nước mới lấy được hết ráy', 'The bud was dry; wet it to get all the wax out'), q('Khô hay ướt thì vẫn là đưa một vật vào ống tai.', 'Dry or wet, it is still an object going into the ear canal.')],
              [q('Ráy tai là chất bẩn, phải lấy sạch mỗi ngày', 'Earwax is dirt and must be removed daily'), q('Ráy tai giữ bụi lại và che chở cho da trong ống tai. Vậy nó có phải chất bẩn không?', 'Earwax traps dust and protects the skin of the canal. Is it really dirt?')],
              [q('Ngoáy một bên thì tai bên kia sẽ nhiều ráy hơn', 'Cleaning one ear makes more wax in the other'), q('Hai ống tai không thông với nhau.', 'The two ear canals are not connected.')],
              [q('Phần ráy còn lại có thể đã bị ấn sâu vào trong', 'The rest of the wax may have been pushed deeper'), q('Đầu tăm chỉ quệt ra một ít, phần nằm trước nó thì bị đẩy đi.', 'The tip wipes off a little, but pushes along whatever lies in front of it.'), true]
            ], q('Ráy bị ấn mãi có thể đóng thành nút, tăm bông còn có thể làm rách màng nhĩ. Con chỉ cần lau vành tai bằng khăn. Tai bị bít thì để bác sĩ lấy ráy.', 'Wax pushed in again and again can form a plug, and a bud can even tear the eardrum. Just wipe the outside of the ear with a towel. If the ear is blocked, let a doctor remove the wax.')),
          mc('b8hr-p5', 'explain',
            q('Khi bị cảm, em bé dễ đọng dịch trong tai giữa hơn người lớn. Hình vẽ tai giữa, vòi tai và họng của hai người. Điều gì trong hình giải thích chuyện ấy?', 'With a cold, a small child gets fluid in the middle ear more easily than an adult. The picture shows the middle ear, the Eustachian tube and the throat of both. What in it explains this?'), [
              [q('Vòi tai em bé rộng hơn nên nước mũi dễ tràn lên', 'The child’s tube is wider, so mucus gets in easily'), q('Con so bề rộng của hai ống trong hình.', 'Compare how wide the two tubes are in the picture.')],
              [q('Vòi tai em bé gần như nằm ngang nên dịch khó chảy đi', 'The child’s tube is almost level, so fluid drains poorly'), q('Dịch chảy xuôi theo ống dốc dễ hơn nhiều.', 'Fluid runs down a sloping tube much more easily.'), true],
              [q('Vòi tai em bé dài hơn nên dịch phải đi lâu hơn', 'The child’s tube is longer, so fluid takes more time'), q('Con đo thử hai ống xem ống nào dài hơn.', 'Measure the two tubes. Which one is longer?')],
              [q('Tai giữa của em bé chưa có đường thông xuống họng', 'The child’s middle ear has no way to the throat yet'), q('Con dò ngón tay từ tai giữa của em bé xem có tới họng không.', 'Trace a finger from the child’s middle ear. Does it reach the throat?')]
            ], q('Vòi tai của em bé còn hẹp nên cũng dễ bị bít hơn. Lớn lên, ống dài ra và dốc hơn, nên trẻ lớn ít bị viêm tai giữa hơn.', 'A small child’s tube is also narrow, so it gets blocked more easily. With growth it becomes longer and steeper, so older children get fewer middle ear infections.'),
            { svg: figTubes, alt: q('Hai hình, mỗi hình có tai giữa chứa ít dịch, một ống dẫn và họng. Hai ống khác nhau về độ dốc, chiều dài và bề rộng.', 'Two pictures, each with a middle ear holding some fluid, a tube and the throat. The tubes differ in slope, length and width.') }),
          mc('b8hr-p6', 'what-if',
            q('Cô Hân muốn nghe được tiếng nói. Nếu ốc tai của cô gần như không còn tế bào lông, nhưng dây thần kinh nghe vẫn tốt, thì thiết bị nào có thể giúp cô?', 'Ms Han would like to hear speech. If her cochleas have almost no hair cells left but her hearing nerves still work well, which device could help her?'), [
              [q('Máy trợ thính làm mọi âm thanh to lên thật nhiều', 'A hearing aid that makes every sound much louder'), q('Âm to hơn thì dịch gợn mạnh hơn. Nhưng còn gì ở đó để nhận gợn sóng?', 'Louder sound makes bigger ripples. But what is left there to pick them up?')],
              [q('Máy rung áp vào xương sau tai, bỏ qua màng nhĩ', 'A vibrating device on the bone, skipping the eardrum'), q('Đường qua xương dẫn tới phần nào của tai? Phần đó của cô Hân còn làm việc không?', 'Which part of the ear does the way through bone lead to? Does that part still work for her?')],
              [q('Máy đổi âm thành tín hiệu điện, đưa tới dây thần kinh', 'A device that turns sound into electric signals for the nerve'), q('Máy làm thay việc của tế bào lông.', 'The device does the job of the hair cells.'), true],
              [q('Nút tai giảm tiếng ồn để tế bào lông có dịp mọc lại', 'Earplugs that cut noise so the hair cells can regrow'), q('Con nhớ lại xem tế bào lông của người đã hỏng thì ra sao.', 'Recall what happens to damaged human hair cells.')]
            ], q('Máy đó gọi là ốc tai điện tử. Âm nghe qua máy không giống nghe thường và phải tập một thời gian. Nhiều người điếc chọn ngôn ngữ kí hiệu và không cần máy. Đó là lựa chọn của mỗi người.', 'It is called a cochlear implant. Sound through it is not like usual hearing and takes practice. Many deaf people choose sign language and need no device. It is a personal choice.'))
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để hiểu tai làm việc trong những chỗ lạ và chọn cách giữ tai an toàn.', 'Use what you have learned to understand ears in unusual places and to choose safe ways to look after them.'),
        mission: q('Con ngậm miệng ngân nga “ừm” khe khẽ, rồi lấy ngón tay sạch ấn nắp tai lại. Tiếng ngân đổi thế nào? Chỉ ấn nắp tai, không đưa ngón tay hay vật gì vào ống tai.', 'Hum softly with your mouth closed, then press your ear flaps with clean fingers. How does the hum change? Only press the flaps; put no finger or object into the ear canal.'),
        questions: [
          mc('b8hr-a1', 'real-world',
            q('Trên bờ, nghe bạn gọi là con biết ngay bạn đứng bên nào. Lặn dưới hồ bơi, con nghe tiếng gõ mà không biết từ bên nào. Âm trong nước nhanh gấp khoảng 4 lần trong không khí. Vì sao khó đoán?', 'On land you know at once which side a friend calls from. Under water in the pool, you hear knocking but cannot tell the side. Sound is about 4 times faster in water than in air. Why is it hard?'), [
              [q('Tiếng tới hai tai sát nhau quá nên não khó so', 'It reaches both ears too close together to compare'), q('Âm chạy càng nhanh thì tai gần càng ít lợi thế so với tai xa.', 'The faster the sound, the smaller the lead of the nearer ear.'), true],
              [q('Tiếng gõ trong nước yếu quá nên tai nghe không ra', 'Knocking is too weak in water for ears to notice'), q('Con vẫn nghe thấy tiếng gõ, chỉ không biết nó từ đâu.', 'You do hear the knocking. You just cannot tell where it is from.')],
              [q('Nước tràn qua màng nhĩ, vào làm đầy ốc tai', 'Water passes the eardrum and fills the cochlea'), q('Màng nhĩ lành thì nước dừng lại ở ống tai. Ốc tai vốn đã đầy dịch rồi.', 'A healthy eardrum stops water in the canal. And the cochlea is always full of fluid.')],
              [q('Tiếng chạy nhanh quá nên nghe cao hơn hẳn trên bờ', 'It travels so fast that it sounds much higher than on land'), q('Độ cao do tần số quyết định. Âm chạy nhanh hơn có làm vật rung nhanh hơn không?', 'Pitch depends on frequency. Does faster travel make the source shake faster?')]
            ], q('Ở trên bờ, tai xa chỉ nghe muộn hơn chưa tới một phần nghìn giây mà não vẫn nhận ra. Dưới nước, khoảng cách ấy còn ngắn đi khoảng 4 lần. Vì vậy lúc bơi lặn con phải dùng mắt quan sát xung quanh.', 'On land the far ear hears less than a thousandth of a second later, and the brain still notices. Under water that gap is about 4 times shorter. So when you swim under water, use your eyes to look around.')),
          {
            id: 'b8hr-a2', type: 'numeric', kind: 'real-world',
            prompt: q('Theo WHO, mỗi tuần người lớn nghe an toàn tối đa 40 giờ ở 80 dB, hoặc 4 giờ ở 90 dB. Tuần này anh Nam đã nghe 3 giờ ở 90 dB. Anh còn nghe được tối đa mấy giờ ở 80 dB?', 'WHO says adults can safely listen for up to 40 hours a week at 80 dB, or 4 hours at 90 dB. This week Nam has already listened for 3 hours at 90 dB. How many hours at 80 dB are left at most?'),
            answer: 10, tolerance: 0.01, unit: q('giờ', 'hours'),
            wrongFeedback: q('Con tính xem anh Nam đã dùng hết mấy phần của mức cho phép cả tuần. Phần còn lại mới đem dùng ở 80 dB.', 'Work out what part of the weekly limit Nam has used. Only the rest can be spent at 80 dB.'),
            explain: q('Anh đã dùng 3 : 4 = 0,75 mức của cả tuần, còn 0,25. Vậy còn 0,25 · 40 = 10 giờ. Đây là mức tối đa, nghe ít hơn càng tốt. Với trẻ em, WHO đặt mức thấp hơn là 75 dB trong 40 giờ.', 'He has used 3 : 4 = 0.75 of the week’s limit, so 0.25 is left. That is 0.25 · 40 = 10 hours. This is a maximum; less is better. For children WHO sets a lower limit, 75 dB for 40 hours.')
          },
          {
            id: 'b8hr-a3', type: 'open', kind: 'explain',
            prompt: q('Vy vừa hết cảm. Sáng nay một tai của Vy bỗng nghe kém hẳn. Tùng bảo lấy móc tai ngoáy cho thông. Bà bảo cứ đợi vài hôm là khỏi. Con giúp Vy trả lời cả hai người.', 'Vy has just had a cold. This morning one ear suddenly hears much less. Tung tells her to clear it with an ear pick. Grandma says to wait a few days. Help Vy answer them both.'),
            points: [
              q('Chỗ hỏng có thể nằm sau màng nhĩ. Móc tai không tới được, còn dễ làm rách màng nhĩ.', 'The trouble may lie behind the eardrum. An ear pick cannot reach it and may tear the eardrum.'),
              q('Nghe kém đột ngột phải khám ngay. Bác sĩ soi và đo mới biết hỏng ở phần nào.', 'Sudden hearing loss needs a doctor at once. Only an examination shows which part is affected.'),
              q('Vy nhờ bố mẹ đưa đi khám. Lời lẽ lễ phép, cảm ơn cả hai.', 'Vy asks her parents to take her to a doctor. She is polite and thanks them both.')
            ],
            model: q('Cảm ơn Tùng, nhưng tớ không ngoáy đâu. Tớ vừa bị cảm, có khi dịch đọng sau màng nhĩ, móc tai không tới được mà dễ làm rách màng nhĩ. Bà ơi, cháu bỗng dưng nghe kém nên phải đi khám ngay ạ. Có thể chỉ là chuyện nhỏ, nhưng có bệnh phải chữa sớm. Cháu nhờ bố mẹ đưa đi hôm nay ạ.', 'Thank you, Tung, but I will not use an ear pick. I have just had a cold, so there may be fluid behind the eardrum. The pick cannot reach that and could tear the eardrum. Grandma, my hearing dropped suddenly, so I need a doctor now. It may be nothing serious, but some causes must be treated early. I will ask my parents to take me today.'),
            explain: q('Nghe kém nhẹ sau cảm nhiều khi tự hết. Nhưng con không tự biết được là do dịch, do ráy hay do tai trong, nên bỗng nhiên nghe kém thì luôn phải đi khám ngay.', 'Mild hearing trouble after a cold often clears by itself. But you cannot tell whether it is fluid, wax or the inner ear, so sudden hearing loss always means seeing a doctor at once.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8hr-r1', front: q('Ba phần của tai làm việc gì?', 'What do the three parts of the ear do?'), back: q('Tai ngoài hứng âm, làm màng nhĩ rung. Tai giữa có ba xương con làm áp suất mạnh lên. Tai trong có ốc tai đổi rung động thành xung thần kinh.', 'The outer ear gathers sound and shakes the eardrum. The middle ear’s three bones raise the pressure. The inner ear’s cochlea turns vibration into nerve signals.') },
          { id: 'b8hr-r2', front: q('Nhờ đâu con biết tiếng từ bên nào tới?', 'How do you know which side a sound comes from?'), back: q('Tiếng tới tai gần sớm hơn và to hơn một chút. Não so hai tai. Tiếng ở ngay trước hay ngay sau thì xoay đầu.', 'It reaches the nearer ear a little earlier and louder. The brain compares the ears. If it is straight ahead or behind, turn your head.') },
          { id: 'b8hr-r3', front: q('Nghe qua xương rõ, qua không khí kém thì hỏng ở đâu?', 'Clear through bone, weak through air: where is the trouble?'), back: q('Nhiều khả năng ở tai ngoài hoặc tai giữa, vì đường qua xương bỏ qua hai phần này. Bác sĩ phải khám mới chắc.', 'Most likely in the outer or middle ear, since the way through bone skips them. A doctor must check to be sure.') },
          { id: 'b8hr-r4', front: q('Vì sao phải tránh tiếng quá to?', 'Why avoid very loud sound?'), back: q('Tiếng to làm hỏng tế bào lông, ở người chúng không mọc lại. Để dưới 60% âm lượng tối đa và hay cho tai nghỉ.', 'It damages hair cells, and in humans they do not grow back. Stay below 60% of full volume and rest your ears often.') },
          { id: 'b8hr-r5', front: q('Khi nào phải đi khám tai ngay?', 'When do ears need a doctor at once?'), back: q('Đau tai, tai chảy dịch, bỗng nhiên nghe kém. Báo người lớn, không cho vật gì vào ống tai.', 'Ear pain, fluid from the ear or sudden hearing loss. Tell an adult and put nothing into the ear canal.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
