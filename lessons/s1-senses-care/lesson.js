/* [Gemini] s1-senses-care · Giữ gìn mắt, tai, mũi, lưỡi và da (grade 1, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: biên soạn theo Chương trình GDPT 2018 (mạch Con người và sức khoẻ, TN&XH 1),
 * chưa đối chiếu tên bài, số bài và câu chữ cụ thể trong SGK Tự nhiên và Xã hội 1 (Kết nối tri thức với cuộc sống).
 * Toàn bộ lời song ngữ (VI–EN Anh–Anh) và hình vẽ SVG tự biên soạn mới 100%.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var W = KL.widgets['s1-senses-care/help'], childSvg = W.art.childSvg;
  var INK = '#1e293b', SKIN = '#fcd9b6', LINE = '#9a3412', GREY = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function g(x, y, s, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>'; }

  /* ---------- Drawing helpers ---------- */
  function eyeArt(x, y, s) {
    return g(x, y, s,
      '<path d="M-30,0 Q0,-22 30,0 Q0,22 -30,0 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<circle r="10" fill="#2563eb"/><circle r="5" fill="' + INK + '"/><circle cx="-3" cy="-3" r="2.2" fill="#ffffff"/>');
  }
  function earArt(x, y, s) {
    return g(x, y, s,
      '<path d="M-8,-26 C16,-32 28,-8 16,8 C8,18 6,26 -6,26 C-13,26 -15,19 -11,15" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M-2,-13 C10,-15 14,-3 5,5" fill="none" stroke="' + LINE + '" stroke-width="2.8" stroke-linecap="round"/>');
  }
  function noseArt(x, y, s) {
    return g(x, y, s,
      '<path d="M0,-26 C-4,-8 -14,5 -16,12 C-18,21 -7,23 0,19 C7,23 18,21 16,12 C14,5 4,-8 0,-26 Z" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<circle cx="-6" cy="15" r="2.6" fill="' + LINE + '"/><circle cx="6" cy="15" r="2.6" fill="' + LINE + '"/>');
  }
  function hand5(x, y, s) {
    return g(x, y, s,
      '<rect x="-22" y="-6" width="44" height="36" rx="11" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.8"/>' +
      [-15, -5, 5, 15].map(function (fx, i) {
        var len = [22, 28, 26, 19][i];
        return '<rect x="' + (fx - 4.5) + '" y="' + (-6 - len) + '" width="9" height="' + (len + 5) + '" rx="4.5" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.6"/>';
      }).join('') +
      '<rect x="-36" y="3" width="22" height="9" rx="4.5" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.6" transform="rotate(-28 -22 7)"/>');
  }
  function adultAndChild(cx, cy, s) {
    return g(cx, cy, s,
      /* Adult */
      '<rect x="-46" y="18" width="10" height="24" rx="4" fill="#334155"/><rect x="-32" y="18" width="10" height="24" rx="4" fill="#334155"/>' +
      '<rect x="-50" y="-12" width="34" height="34" rx="9" fill="#0f766e" stroke="#134e4a" stroke-width="2.2"/>' +
      '<circle cx="-33" cy="-32" r="16" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2.2"/>' +
      '<path d="M-49,-35 Q-45,-50 -33,-49 Q-21,-50 -17,-35 Q-25,-42 -33,-42 Q-41,-42 -49,-35 Z" fill="' + INK + '"/>' +
      '<circle cx="-38" cy="-33" r="2.2" fill="' + INK + '"/><circle cx="-28" cy="-33" r="2.2" fill="' + INK + '"/>' +
      '<path d="M-38,-25 Q-33,-21 -28,-25" fill="none" stroke="' + LINE + '" stroke-width="2" stroke-linecap="round"/>' +
      /* Child */
      '<rect x="14" y="24" width="8" height="18" rx="3" fill="#334155"/><rect x="26" y="24" width="8" height="18" rx="3" fill="#334155"/>' +
      '<rect x="10" y="0" width="28" height="26" rx="8" fill="#38bdf8" stroke="#1e3a8a" stroke-width="2"/>' +
      '<circle cx="24" cy="-16" r="13" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2"/>' +
      '<path d="M11,-18 Q14,-31 24,-30 Q34,-31 37,-18 Q30,-24 24,-24 Q18,-24 11,-18 Z" fill="' + INK + '"/>' +
      '<circle cx="20" cy="-17" r="2" fill="' + INK + '"/><circle cx="28" cy="-17" r="2" fill="' + INK + '"/>' +
      '<path d="M20,-10 Q24,-7 28,-10" fill="none" stroke="' + LINE + '" stroke-width="1.8" stroke-linecap="round"/>');
  }
  function soupBowl(x, y, s, hot) {
    var steam = hot
      ? '<path d="M-16,-18 q-6,-10 0,-20 M0,-20 q-6,-10 0,-20 M16,-18 q-6,-10 0,-20" fill="none" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>'
      : '';
    return g(x, y, s,
      '<path d="M-36,-6 H36 Q32,26 0,26 Q-32,26 -36,-6 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="3"/>' +
      '<ellipse cx="0" cy="-6" rx="34" ry="8" fill="#fef08a" stroke="#c2410c" stroke-width="2.5"/>' + steam);
  }
  function longShirt(x, y, s) {
    return g(x, y, s,
      '<path d="M-20,-26 L-44,12 L-30,20 L-18,-4 L-18,32 L18,32 L18,-4 L30,20 L44,12 L20,-26 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-10,-26 Q0,-16 10,-26" fill="none" stroke="#0369a1" stroke-width="3"/>');
  }
  function sunIcon(x, y, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + (x + Math.cos(a) * (r + 5)).toFixed(1) + '" y1="' + (y + Math.sin(a) * (r + 5)).toFixed(1) + '" x2="' + (x + Math.cos(a) * (r + 13)).toFixed(1) + '" y2="' + (y + Math.sin(a) * (r + 13)).toFixed(1) + '" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="2.5"/>';
  }
  function lampArt(x, y, s) {
    return g(x, y, s,
      '<rect x="-4" y="0" width="8" height="36" fill="#475569"/>' +
      '<rect x="-18" y="34" width="36" height="8" rx="4" fill="#334155"/>' +
      '<path d="M-24,0 L24,0 L14,-24 L-14,-24 Z" fill="#fde047" stroke="#a16207" stroke-width="2.5"/>');
  }
  function speakerArt(x, y, s, quiet) {
    var w = quiet
      ? '<path d="M24,-10 q8,10 0,20" fill="none" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>'
      : '<path d="M24,-14 q10,14 0,28 M38,-22 q12,22 0,44" fill="none" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/>';
    return g(x, y, s,
      '<rect x="-24" y="-30" width="40" height="60" rx="8" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>' +
      '<circle cx="-4" cy="-12" r="7" fill="#94a3b8"/><circle cx="-4" cy="12" r="12" fill="#64748b" stroke="#cbd5e1" stroke-width="2"/>' + w);
  }
  function tissueArt(x, y, s) {
    return g(x, y, s,
      '<path d="M-24,-16 Q-12,-24 0,-17 T24,-19 Q18,-4 24,14 Q12,22 0,15 T-24,17 Q-18,0 -24,-16 Z" fill="#ffffff" stroke="#64748b" stroke-width="2.8" stroke-linejoin="round"/><path d="M-10,-12 Q-4,0 -10,10 M8,-12 Q14,0 7,9" fill="none" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/>');
  }
  function stickArt(x, y, s) {
    return g(x, y, s,
      '<line x1="-26" y1="16" x2="26" y2="-16" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="-28" cy="17" r="7" fill="#ffffff" stroke="#64748b" stroke-width="2.2"/>' +
      '<circle cx="28" cy="-17" r="7" fill="#ffffff" stroke="#64748b" stroke-width="2.2"/>');
  }

  /* ---------- Lesson figures (400 x H) ---------- */
  var figHook = card(
    '<rect x="16" y="16" width="368" height="184" rx="14" fill="#e0f2fe"/>' +
    childSvg(156, 118, 1.0, { shirt: '#22c55e', uneasy: true }) +
    '<path d="M236,78 Q284,64 334,78 M248,104 Q292,90 340,104" fill="none" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>' +
    '<circle cx="222" cy="84" r="4" fill="#92400e"/><circle cx="238" cy="96" r="3.5" fill="#92400e"/><circle cx="256" cy="80" r="3" fill="#92400e"/>',
    216
  );

  var chainEye = card(
    '<rect x="16" y="16" width="368" height="184" rx="14" fill="#fefce8"/>' +
    childSvg(114, 112, 0.95, { shirt: '#38bdf8' }) + '<rect x="40" y="154" width="320" height="22" rx="6" fill="#d97706"/>' + lampArt(310, 106, 1.15) +
    '<rect x="172" y="136" width="70" height="18" rx="4" fill="#ffffff" stroke="#2563eb" stroke-width="2.5"/>',
    216
  );
  var chainEar = card(
    '<rect x="16" y="16" width="368" height="184" rx="14" fill="#f0fdf4"/>' +
    speakerArt(126, 110, 1.25, true) +
    earArt(284, 110, 1.3),
    216
  );
  var chainNose = card(
    '<rect x="16" y="16" width="368" height="184" rx="14" fill="#eff6ff"/>' +
    noseArt(136, 112, 1.35) +
    tissueArt(276, 116, 1.35),
    216
  );
  var chainTongueSkin = card(
    '<rect x="16" y="16" width="368" height="184" rx="14" fill="#fffbeb"/>' +
    soupBowl(118, 124, 1.25, true) +
    sunIcon(316, 62, 18) +
    childSvg(276, 128, 0.82, { shirt: '#ec4899', hat: true }),
    216
  );


  var figBead = card(
    '<rect x="16" y="16" width="368" height="184" rx="14" fill="#fefce8"/>' +
    earArt(138, 112, 1.45) +
    '<circle cx="272" cy="112" r="14" fill="#ec4899" stroke="#9d174d" stroke-width="3"/>' +
    '<circle cx="268" cy="108" r="3.5" fill="#ffffff" opacity="0.7"/>',
    216
  );

  var figSummary = (function () {
    var boxes = [
      { x: 14, y: 14, draw: eyeArt(66, 64, 0.8) + lampArt(138, 66, 0.72), vi: 'Đọc đủ sáng', en: 'Good light' },
      { x: 210, y: 14, draw: earArt(264, 64, 0.85) + speakerArt(338, 64, 0.72, true), vi: 'Nghe vừa tai', en: 'Soft sound' },
      { x: 14, y: 196, draw: soupBowl(68, 250, 0.8, true) + tissueArt(142, 248, 0.85), vi: 'Thổi nguội', en: 'Cool first' },
      { x: 210, y: 196, draw: adultAndChild(300, 252, 0.72), vi: 'Báo người lớn', en: 'Tell adult' }
    ];
    var s = '';
    boxes.forEach(function (b) {
      s += '<rect x="' + b.x + '" y="' + b.y + '" width="176" height="166" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>' + b.draw;
      s += T(b.x + 88, b.y + 118, b.vi, b.en, { size: 22, weight: 800, fill: INK });
    });
    return card(s, 376);
  })();

  var kp1 = card(eyeArt(126, 92, 1.3) + lampArt(284, 90, 1.1), 180);
  var kp2 = card(earArt(132, 92, 1.3) + speakerArt(276, 92, 1.15, true), 180);
  var kp3 = card(soupBowl(124, 102, 1.15, true) + childSvg(282, 104, 0.78, { shirt: '#ec4899', hat: true }), 180);
  var kp4 = card(adultAndChild(204, 98, 1.1), 180);

  var figGlasses = card(
    '<rect x="16" y="16" width="368" height="184" rx="14" fill="#f0f9ff"/>' +
    childSvg(164, 118, 1.05, { shirt: '#22c55e', glasses: true }) +
    '<rect x="242" y="92" width="84" height="58" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="3"/>' +
    '<line x1="258" y1="112" x2="310" y2="112" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="258" y1="128" x2="298" y2="128" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>',
    216
  );



  var figSunnyWalk = card(
    '<rect x="16" y="16" width="368" height="184" rx="14" fill="#e0f2fe"/>' +
    '<rect x="16" y="148" width="368" height="52" fill="#86efac"/>' +
    sunIcon(316, 60, 22) +
    childSvg(134, 118, 0.95, { shirt: '#60a5fa' }),
    216
  );



  /* ---------- Answer option pictures (160 x 120) ---------- */
  var optRub = pic(eyeArt(70, 56, 0.85) + hand5(104, 72, 0.68));
  var optAdult = pic(adultAndChild(84, 68, 0.88));
  var optStick = pic(stickArt(80, 60, 1.15));
  var optGlassesClear = pic(childSvg(80, 74, 0.72, { shirt: '#22c55e', glasses: true }));
  var optGlassesTired = pic(childSvg(80, 74, 0.72, { shirt: '#94a3b8', glasses: true, uneasy: true }));
  var optLongShirt = pic(longShirt(80, 62, 1.2));

  function zig(x, y) { return '<path d="M' + x + ',' + y + ' l12,-10 l-4,14 l14,-8" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'; }
  var figNose = card(
    '<rect x="16" y="16" width="368" height="184" rx="14" fill="#eff6ff"/>' +
    childSvg(134, 118, 1.0, { shirt: '#3b82f6' }) +
    '<rect x="220" y="140" width="140" height="12" rx="5" fill="#d97706"/><rect x="234" y="152" width="10" height="40" fill="#b45309"/><rect x="336" y="152" width="10" height="40" fill="#b45309"/>' +
    tissueArt(290, 122, 1.1), 216);
  var figSoupMild = card(
    '<rect x="16" y="16" width="368" height="184" rx="14" fill="#fffbeb"/><rect x="44" y="148" width="312" height="20" rx="6" fill="#d97706"/>' +
    soupBowl(200, 126, 1.55, false) + '<path d="M200,100 q-8,-14 0,-28" fill="none" stroke="#cbd5e1" stroke-width="4.5" stroke-linecap="round"/>', 216);
  var figBud = card(
    '<rect x="16" y="16" width="368" height="184" rx="14" fill="#f8fafc"/>' + earArt(138, 110, 1.5) + stickArt(274, 110, 1.4), 216);
  var figBoard = card(
    '<rect x="16" y="16" width="368" height="184" rx="14" fill="#fefce8"/><rect x="180" y="36" width="184" height="104" rx="8" fill="#166534" stroke="#92400e" stroke-width="6"/>' +
    [[-6, 0], [0, 5], [6, 0], [0, -5], [0, 0]].map(function (d) { return '<path transform="translate(' + d[0] + ' ' + d[1] + ')" d="M204,108 L220,66 L236,108 M210,94 H230 M256,66 V108 M256,66 Q280,68 256,86 Q286,90 256,108 M338,72 Q302,64 304,88 Q304,112 338,104" fill="none" stroke="#ffffff" stroke-opacity="0.3" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }).join('') +
    childSvg(92, 122, 0.95, { shirt: '#a855f7', uneasy: true }), 216);
  var figTired = card(
    '<rect x="16" y="16" width="368" height="184" rx="14" fill="#fefce8"/>' + childSvg(140, 104, 1.0, { shirt: '#22c55e', uneasy: true }) +
    '<rect x="40" y="146" width="320" height="22" rx="6" fill="#d97706"/><path d="M196,134 Q222,122 248,134 Q274,122 300,134 V148 Q274,138 248,148 Q222,138 196,148 Z" fill="#ffffff" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>' +
    lampArt(330, 104, 1), 216);
  var optBin = pic('<path d="M52,54 H108 L100,104 H60 Z" fill="#94a3b8" stroke="#334155" stroke-width="3.5" stroke-linejoin="round"/><path d="M70,64 L73,96 M90,64 L87,96" stroke="#334155" stroke-width="3"/>' + tissueArt(80, 32, 0.7));
  var optPocket = pic('<path d="M44,14 H116 L122,108 H86 L80,56 L74,108 H38 Z" fill="#60a5fa" stroke="#1e3a8a" stroke-width="3.5" stroke-linejoin="round"/>' + tissueArt(101, 38, 0.5) + '<path d="M90,42 H114 V62 Q102,70 90,62 Z" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/>');
  var optSpoon = pic('<line x1="92" y1="74" x2="142" y2="96" stroke="#64748b" stroke-width="7" stroke-linecap="round"/><ellipse cx="74" cy="68" rx="26" ry="14" fill="#cbd5e1" stroke="#475569" stroke-width="3"/><ellipse cx="74" cy="66" rx="13" ry="6" fill="#fde047"/><path d="M14,34 q12,-6 24,4 M12,48 q12,-6 24,4" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>');
  var optGulp = pic(childSvg(80, 76, 0.86, { shirt: '#f97316' }) + soupBowl(80, 74, 0.72, false));
  var optSoreEar = pic(earArt(66, 60, 1.2) + zig(104, 46) + zig(106, 78));
  var optDirtyBud = pic(stickArt(80, 60, 1.3) + '<circle cx="44" cy="82" r="9" fill="#a16207"/>');
  var optVest = pic('<path d="M56,18 Q58,44 44,52 V104 H116 V52 Q102,44 104,18 H92 Q90,42 80,42 Q70,42 68,18 Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="3" stroke-linejoin="round"/>');
  var optSquint = pic('<circle cx="80" cy="62" r="42" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/><path d="M38,56 Q46,16 80,18 Q114,16 122,56 Q102,36 80,36 Q58,36 38,56 Z" fill="' + INK + '"/>' +
    '<path d="M52,66 L74,68 M108,66 L86,68" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><path d="M50,54 L74,60 M110,54 L86,60" stroke="' + LINE + '" stroke-width="3.5" stroke-linecap="round"/><path d="M68,88 Q80,82 92,88" fill="none" stroke="' + LINE + '" stroke-width="3.5" stroke-linecap="round"/>');
  var optLookFar = pic('<rect x="22" y="12" width="116" height="96" rx="6" fill="#bae6fd" stroke="#92400e" stroke-width="5"/><path d="M25,84 Q60,66 92,82 Q118,70 135,80 V105 H25 Z" fill="#86efac"/><rect x="98" y="58" width="6" height="22" fill="#92400e"/><circle cx="101" cy="50" r="15" fill="#16a34a"/><path d="M80,12 V108 M22,60 H138" stroke="#92400e" stroke-width="4"/>');

  var lesson = {
    id: 's1-senses-care',
    version: 1,
    minutes: 15,
    summary: q('Biết cách giữ gìn mắt, tai, mũi, lưỡi, da và báo người lớn khi khó chịu.', 'Look after your eyes, ears, nose, tongue and skin, and tell a grown-up if something hurts.'),
    terms: [
      { vi: 'đủ ánh sáng', en: 'good light' },
      { vi: 'vừa phải', en: 'gentle volume' },
      { vi: 'thổi nguội', en: 'cool down' },
      { vi: 'che nắng', en: 'sun shade' }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Bảo vệ các giác quan Tự nhiên và Xã hội lớp 1', 'Protecting our senses Year 1 (Vietnamese)'),
        url: searchUrl('bảo vệ các giác quan tự nhiên xã hội lớp 1') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cách giữ gìn năm giác quan bằng tiếng Anh cho bé', 'How to take care of five senses for kids'),
        url: searchUrl('how to take care of your five senses for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Gió thổi làm hạt bụi nhỏ bay vào mắt Nam.', 'Wind blows a tiny speck of dust into Nam’s eye.'),
        figure: { svg: figHook, alt: q('Bạn nhỏ đứng ngoài sân gió thổi có mấy hạt bụi nhỏ bay tới.', 'A child standing in a breeze with tiny specks of dust blowing by.') },
        prompt: q('Bụi bay vào mắt, Nam nên làm gì?', 'Dust gets in his eye. What should Nam do?'),
        options: [
          { text: q('Dụi mắt mạnh', 'Rub eye hard'), svg: optRub, alt: q('Bàn tay đang dụi lên con mắt.', 'A hand rubbing an eye.') },
          { text: q('Gọi người lớn', 'Tell an adult'), svg: optAdult, alt: q('Bạn nhỏ đi tới gọi người lớn giúp đỡ.', 'A child going to ask a grown-up for help.') }
        ],
        answer: 1,
        reveal: q('Không dụi mắt kẻo bụi làm xước mắt. Chớp nhẹ và gọi người lớn giúp rửa nước sạch.', 'Do not rub, as dust can scratch. Blink gently and ask a grown-up to rinse with clean water.')
      },
      explore: {
        intro: q('Con giúp bạn nhỏ giữ gìn các giác quan qua bốn tình huống nhé.', 'Help the child look after the senses in four everyday scenes.'),
        widget: 's1-senses-care/help',
        tasks: [
          { id: 'help-one', text: q('Giúp bạn nhỏ xử lí đúng một tình huống.', 'Help the child with one scene.'), auto: true },
          { id: 'help-all', text: q('Giúp bạn nhỏ qua cả bốn tình huống.', 'Help the child through all four scenes.'), auto: true },
          { id: 'predict', text: q('Mở "Đoán trước", đoán rồi bấm Bước ra xa.', 'Open "Predict", guess and press Step back.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Giữ gìn năm giác quan hằng ngày', 'Looking after our five senses daily'), items: [
            { text: q('Đọc sách nơi đủ sáng, không sát mắt.', 'Read in good light, not too close.'), svg: chainEye, alt: q('Bạn nhỏ ngồi đọc sách trên bàn có đèn sáng và khoảng cách vừa phải.', 'A child reading at a well-lit desk with comfortable space.') },
            { text: q('Nghe vừa phải, không nhét gì vào tai.', 'Keep sound soft; put nothing in ears.'), svg: chainEar, alt: q('Chiếc loa phát tiếng dịu nhẹ bên cạnh cái tai.', 'A speaker playing gentle sound beside an ear.') },
            { text: q('Xì mũi nhẹ từng bên, không nhét gì.', 'Blow one side gently; put nothing in.'), svg: chainNose, alt: q('Cái mũi và chiếc khăn giấy mềm sạch.', 'A nose beside a clean soft tissue.') },
            { text: q('Thổi nguội đồ nóng, che nắng cho da.', 'Cool hot food and shade your skin.'), svg: chainTongueSkin, alt: q('Bát canh nóng đang bốc hơi và bạn nhỏ đội mũ che nắng.', 'A steaming soup bowl and a child wearing a sun hat.') }
          ] },
          { type: 'check', question: {
            id: 'w-tissue', type: 'mcq',
            prompt: q('Xì mũi xong, con để khăn giấy ở đâu?', 'You blew your nose. Where does the tissue go?'),
            figure: { svg: figNose, alt: q('Bạn nhỏ vừa xì mũi, tờ khăn giấy đã dùng nằm trên bàn.', 'A child who has just blown their nose, with the used tissue on a table.') },
            options: [
              { text: q('Bỏ thùng rác', 'In the bin'), svg: optBin, alt: q('Khăn giấy rơi vào thùng rác.', 'A tissue dropping into a bin.'), correct: true, feedback: q('Đúng rồi. Bỏ khăn vào thùng rồi rửa tay cho sạch.', 'Right. Put it in the bin, then wash your hands.') },
              { text: q('Cất túi quần', 'In a pocket'), svg: optPocket, alt: q('Khăn giấy nhét trong túi quần.', 'A tissue tucked in a trouser pocket.'), feedback: q('Khăn đang có nước mũi. Cất trong túi thì túi và tay có sạch không?', 'The tissue is wet. Would your pocket and hands stay clean?') }
            ],
            explain: q('Khăn giấy dùng một lần rồi bỏ. Rửa tay xong mới chạm vào mắt, mũi.', 'Use a tissue once, then bin it. Wash your hands before touching your eyes or nose.')
          } },
          { type: 'callout', kind: 'myth', text: q('Có bạn tưởng đeo tai nghe thì mở to cũng được. Thật ra nghe to lâu vẫn hại tai.', 'Some think loud headphones are fine. In fact, loud sound for a long time can harm ears.') },
          { type: 'check', question: {
            id: 'w-ear-stuck', type: 'mcq',
            prompt: q('Hạt nhỏ lọt vào tai, con làm gì?', 'A tiny bead is stuck in your ear. What now?'),
            figure: { svg: figBead, alt: q('Hình cái tai và một hạt cườm tròn nhỏ màu hồng bên cạnh.', 'An ear beside a small round pink bead.') },
            options: [
              { text: q('Tự moi nó ra', 'Pull it out'), svg: optStick, alt: q('Một que nhỏ định tự moi ra.', 'A small stick trying to poke it out.'), feedback: q('Tự dùng que moi có thể đẩy hạt vào sâu hơn. Con nên gọi ai giúp?', 'Poking with a stick can push the bead deeper. Who should help you?') },
              { text: q('Báo người lớn', 'Tell an adult'), svg: optAdult, alt: q('Bạn nhỏ đi báo ngay cho người lớn.', 'A child going straight to tell a grown-up.'), correct: true, feedback: q('Đúng rồi. Không tự moi đồ kẹt trong tai hay mũi mà báo ngay cho người lớn.', 'Right. Never poke things stuck in ears or noses; tell a grown-up straight away.') }
            ],
            explain: q('Không cho vật nhỏ vào tai, mũi; nếu lỡ bị kẹt thì báo ngay người lớn.', 'Never put small objects in ears or nose; if something gets stuck, tell a grown-up.')
          } }
        ]
      },
      summary: {
        links: [{ lesson: 's1-senses', note: { vi: 'Năm giác quan giúp con nhận biết mọi thứ, nên nhớ giữ gìn mỗi ngày.', en: 'Our five senses help us explore the world, so care for them daily.' } }],
        figure: { svg: figSummary, alt: q('Bốn ô tóm tắt: đủ sáng giữ mắt, tiếng vừa phải, thổi nguội và xì nhẹ, báo người lớn khi khó chịu.', 'Four summary boxes: good light and space, gentle volume, cool hot food and blow gently, tell a grown-up.') },
        keyPoints: [
          { text: q('Đọc sách nơi đủ sáng.', 'Read in good light.'), svg: kp1, alt: q('Con mắt và đèn bàn sáng.', 'An eye and a bright desk lamp.') },
          { text: q('Nghe tiếng vừa đủ thôi.', 'Keep sounds soft.'), svg: kp2, alt: q('Cái tai và loa mở nhỏ.', 'An ear and a quiet speaker.') },
          { text: q('Chờ nguội, nhớ che nắng.', 'Cool hot food, shade skin.'), svg: kp3, alt: q('Bát canh nóng và bạn nhỏ đội mũ.', 'Hot soup bowl and child in sun hat.') },
          { text: q('Khó chịu, báo người lớn.', 'Something hurts? Tell an adult.'), svg: kp4, alt: q('Bạn nhỏ nói với người lớn.', 'A child talking to a grown-up.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p-glasses', kind: 'find-error', type: 'mcq',
            prompt: q('Bo nói đeo kính làm mắt yếu đi. Con thấy đúng không?', 'Bo says glasses make eyes weaker. Do you agree?'),
            figure: { svg: figGlasses, alt: q('Bạn Minh đeo kính, bên cạnh là trang sách.', 'Minh wears glasses, with a page of a book beside them.') },
            options: [
              { text: q('Sai, giúp nhìn rõ', 'Not true, they help'), svg: optGlassesClear, alt: q('Bạn nhỏ đeo kính mỉm cười.', 'A smiling child in glasses.'), correct: true, feedback: q('Đúng rồi. Kính bác sĩ đo cho giúp bạn nhìn rõ, đỡ phải nheo mắt.', 'Right. Glasses fitted by an eye doctor help you see without squinting.') },
              { text: q('Đúng, làm yếu mắt', 'Yes, they harm eyes'), svg: optGlassesTired, alt: q('Bạn nhỏ đeo kính không vui.', 'An unhappy child in glasses.'), feedback: q('Bạn Minh đeo kính để làm gì? Chữ trên trang sách sẽ rõ hay mờ?', 'Why does Minh wear glasses? Do the words look clear or blurry?') }
            ],
            explain: q('Kính đúng số giúp nhìn rõ. Kính không làm mắt yếu đi.', 'The right glasses help you see clearly. They do not make eyes weaker.')
          },
          {
            id: 'p-soup-test', kind: 'what-if', type: 'mcq',
            prompt: q('Nếu canh chỉ còn ít hơi, con ăn thế nào?', 'If the soup has only a little steam, how do you eat it?'),
            figure: { svg: figSoupMild, alt: q('Bát canh trên bàn chỉ còn một làn hơi mỏng.', 'A bowl of soup on a table with one thin wisp of steam.') },
            options: [
              { text: q('Húp một ngụm to', 'Take a big sip'), svg: optGulp, alt: q('Bạn nhỏ bưng cả bát lên húp.', 'A child lifting the whole bowl to drink.'), feedback: q('Con nhìn kĩ miệng bát. Vẫn còn hơi bay lên thì canh đã nguội hẳn chưa?', 'Look above the bowl. If steam still rises, is the soup really cool?') },
              { text: q('Thổi rồi nếm ít', 'Blow, then sip'), svg: optSpoon, alt: q('Một thìa có chút canh đang được thổi.', 'A spoon with a little soup being blown on.'), correct: true, feedback: q('Đúng rồi. Ít hơi vẫn có thể nóng, nên thổi và nếm một chút trước.', 'Right. A little steam can still mean hot, so blow and taste a little first.') }
            ],
            explain: q('Còn hơi bay lên là còn nóng. Thổi, nếm một chút, vừa miệng rồi mới ăn.', 'Steam means it is still hot. Blow, taste a little, and eat when it feels right.')
          },
          {
            id: 'p-ear-why', kind: 'explain', type: 'mcq',
            prompt: q('Vì sao con không tự ngoáy tai bằng tăm bông?', 'Why should you not poke a cotton bud in your ear?'),
            figure: { svg: figBud, alt: q('Một cái tai và một chiếc tăm bông.', 'An ear and a cotton bud.') },
            options: [
              { text: q('Dễ đau tai', 'It can hurt'), svg: optSoreEar, alt: q('Cái tai bị đau có nét đỏ bên cạnh.', 'A sore ear with red marks beside it.'), correct: true, feedback: q('Đúng rồi. Bên trong tai rất mềm, que chọc vào dễ làm đau.', 'Right. The inside of an ear is soft, and a stick can hurt it.') },
              { text: q('Que bị bẩn', 'It is messy'), svg: optDirtyBud, alt: q('Tăm bông bị bẩn một đầu.', 'A cotton bud with one dirty end.'), feedback: q('Que bẩn thì bỏ đi được. Còn tai con thì sao?', 'You can throw a dirty bud away. What about your ear?') }
            ],
            explain: q('Bên trong tai mềm, dễ đau. Tai ngứa thì nhờ người lớn xem giúp.', 'The inside of the ear is soft and easily hurt. If it itches, ask a grown-up to look.')
          },
          {
            id: 'p-skin-sun', kind: 'connect', type: 'mcq',
            prompt: q('Ra sân nắng, áo nào che da nhiều hơn?', 'Out in the sun, which top covers more skin?'),
            figure: { svg: figSunnyWalk, alt: q('Sân cỏ nắng to, bạn nhỏ sắp ra chơi.', 'A sunny lawn with a child about to go out to play.') },
            options: [
              { text: q('Áo ba lỗ', 'Sleeveless top'), svg: optVest, alt: q('Chiếc áo không có tay.', 'A top with no sleeves.'), feedback: q('Mặc áo này thì vai và cánh tay có được che không?', 'Does this top cover your shoulders and arms?') },
              { text: q('Áo dài tay', 'Long sleeves'), svg: optLongShirt, alt: q('Chiếc áo dài tay màu xanh.', 'A blue long-sleeved top.'), correct: true, feedback: q('Đúng rồi. Tay áo dài che cả vai và cánh tay khỏi nắng.', 'Right. Long sleeves keep the sun off your shoulders and arms.') }
            ],
            explain: q('Da được che thì đỡ bị nắng rát. Con nhớ đội thêm mũ.', 'Covered skin is less likely to burn. Remember a hat too.')
          }
        ]
      },
      apply: {
        intro: q('Chọn việc làm đúng để bảo vệ giác quan mỗi ngày.', 'Pick safe habits to care for your senses every day.'),
        questions: [
          {
            id: 'a-blurry', kind: 'real-world', type: 'mcq',
            prompt: q('Lan nhìn chữ trên bảng thấy mờ. Lan nên làm gì?', 'The words on the board look blurry to Lan. What now?'),
            figure: { svg: figBoard, alt: q('Bạn Lan ngồi nhìn lên bảng, chữ trên bảng bị nhoè.', 'Lan looks at a board where the letters are blurred.') },
            options: [
              { text: q('Nói người lớn', 'Tell an adult'), svg: optAdult, alt: q('Bạn nhỏ nói với người lớn.', 'A child talking to a grown-up.'), correct: true, feedback: q('Đúng rồi. Nói sớm thì thầy cô, bố mẹ đưa Lan đi khám mắt được.', 'Right. Tell someone early, so Lan can have an eye check.') },
              { text: q('Cứ cố nheo mắt', 'Squint harder'), svg: optSquint, alt: q('Khuôn mặt đang nheo mắt.', 'A face squinting.'), feedback: q('Nheo mắt mãi thì mắt mỏi. Ai có thể giúp Lan?', 'Squinting makes eyes tired. Who could help Lan?') }
            ],
            explain: q('Nhìn mờ thì nói ngay, không cần đợi đến khi đau mắt.', 'If things look blurry, say so at once. Do not wait until your eyes hurt.')
          },
          {
            id: 'a-eye-rest', kind: 'real-world', type: 'mcq',
            prompt: q('Đọc sách lâu, mắt con bị mỏi. Con làm gì?', 'After reading a while, your eyes feel tired. What do you do?'),
            figure: { svg: figTired, alt: q('Bạn nhỏ ngồi đọc sách lâu bên đèn, trông mệt.', 'A child who has read for a while by a lamp, looking tired.') },
            options: [
              { text: q('Dụi mắt, đọc tiếp', 'Rub, then read on'), svg: optRub, alt: q('Bàn tay dụi lên mắt.', 'A hand rubbing an eye.'), feedback: q('Dụi mắt có làm mắt được nghỉ không?', 'Does rubbing give your eyes a rest?') },
              { text: q('Nhìn xa, nghỉ mắt', 'Look far and rest'), svg: optLookFar, alt: q('Cửa sổ nhìn ra đồi và cây ở xa.', 'A window looking out at hills and a tree.'), correct: true, feedback: q('Đúng rồi. Nhìn ra xa một lúc cho mắt nghỉ rồi đọc tiếp.', 'Right. Look far away for a bit to rest your eyes, then read on.') }
            ],
            explain: q('Mắt nhìn gần lâu sẽ mỏi. Con dừng lại, nhìn ra xa hoặc ra ngoài chơi.', 'Eyes get tired from looking close for long. Stop, look far away or go out to play.')
          }
        ],
        mission: q('Hôm nay con kiểm tra góc học tập ở nhà xem đèn đã đủ sáng và chỗ ngồi đã thoải mái chưa nhé.', 'Today, check your study corner at home to see if the light is bright and your seat feels comfortable.')
      },
      review: {
        cards: [
          { id: 'r1', front: q('Đọc sách thế nào cho mắt dễ chịu?', 'How should you read to care for eyes?'), back: q('Nơi đủ ánh sáng, không để sách sát mắt.', 'In good light, not too close to the book.'), figure: { svg: kp1, alt: q('Con mắt và đèn bàn sáng.', 'An eye and a bright desk lamp.') } },
          { id: 'r2', front: q('Bụi bay vào mắt thì làm gì?', 'What do you do if dust gets in an eye?'), back: q('Không dụi, chớp mắt và gọi người lớn rửa nước sạch.', 'Do not rub; blink and ask a grown-up to rinse.') },
          { id: 'r3', front: q('Giữ gìn đôi tai bằng cách nào?', 'How do you look after your ears?'), back: q('Nghe tiếng vừa phải, không cho vật nhỏ vào tai.', 'Keep sound soft; put nothing in your ears.'), figure: { svg: kp2, alt: q('Cái tai và loa mở nhỏ.', 'An ear and a quiet speaker.') } },
          { id: 'r4', front: q('Gặp đồ ăn đang bốc hơi nóng, con làm gì?', 'What do you do with steaming hot food?'), back: q('Chờ và thổi nguội trước khi ăn.', 'Wait and blow gently before eating.'), figure: { svg: kp3, alt: q('Bát canh nóng và bạn nhỏ đội mũ.', 'Hot soup bowl and child in sun hat.') } },
          { id: 'r5', front: q('Khi mắt hay tai khó chịu, con làm gì?', 'What do you do if your eyes or ears hurt?'), back: q('Nói ngay với người lớn để được giúp.', 'Tell a grown-up straight away.'), figure: { svg: kp4, alt: q('Bạn nhỏ nói với người lớn.', 'A child talking to a grown-up.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
