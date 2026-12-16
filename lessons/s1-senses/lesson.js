/* [Opus] s1-senses · Năm giác quan (grade 1, Tự nhiên và Xã hội). Sample lesson for grades 1–2 (docs/LOP1-LOP2.md).
 * Topic from the TN&XH 1 programme (GDPT 2018), "Con người và sức khoẻ": the senses. CHỜ ĐỐI CHIẾU SGK: lesson name,
 * lesson number and the exact wording of the book (e.g. "các giác quan", "cơ quan cảm giác") have not been checked
 * against the Kết nối tri thức book yet.
 * Ideas (not text) from CK-12 1st Grade for Utah SEEd (CC BY-NC 3.0): 1.3.1 Sound Vibrations (PDF p.106: vibrating
 * things make sound) and 1.3.2 Effects of Light (PDF p.115: things are seen only when light shines on them).
 * Written for a 6-year-old who cannot read yet: every screen is read aloud, every answer is one of two pictures.
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', SKIN = '#fcd9b6', LINE = '#9a3412', RED = '#dc2626', GREEN = '#15803d';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  /** "no / not" mark. In answer pictures it is grey, never red: red would look like "this answer is wrong". */
  function cross(x, y, r, color) { return '<path d="M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r) + '" stroke="' + (color || RED) + '" stroke-width="7" stroke-linecap="round"/>'; }
  var GREY = '#475569';

  /* ---------- drawing kit (strings): every part centred on (x, y), s = scale ---------- */
  function g(x, y, s, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>'; }
  var EYE = '<path d="M-34,0 Q0,-26 34,0 Q0,26 -34,0 Z" fill="#fff" stroke="' + INK + '" stroke-width="4"/><circle r="12" fill="#2563eb"/><circle r="6" fill="' + INK + '"/><circle cx="-4" cy="-4" r="2.5" fill="#fff"/>';
  var EAR = '<path d="M-10,-30 C18,-36 30,-10 18,8 C10,20 8,30 -6,30 C-14,30 -16,22 -12,18" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="4" stroke-linecap="round"/><path d="M-2,-16 C12,-18 16,-4 6,6" fill="none" stroke="' + LINE + '" stroke-width="3" stroke-linecap="round"/>';
  var NOSE = '<path d="M0,-30 C-4,-10 -16,6 -18,14 C-20,24 -8,26 0,22 C8,26 20,24 18,14 C16,6 4,-10 0,-30 Z" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="4" stroke-linejoin="round"/><circle cx="-7" cy="18" r="3" fill="' + LINE + '"/><circle cx="7" cy="18" r="3" fill="' + LINE + '"/>';
  var MOUTH = '<path d="M-30,-6 Q0,-14 30,-6 Q24,26 0,28 Q-24,26 -30,-6 Z" fill="#7f1d1d" stroke="' + LINE + '" stroke-width="4"/><path d="M-16,8 Q0,-2 16,8 Q14,24 0,24 Q-14,24 -16,8 Z" fill="#f472b6"/>';
  var HAND = '<rect x="-24" y="-8" width="48" height="40" rx="12" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/>' +
    [-17, -6, 5, 16].map(function (fx, i) { var len = [26, 32, 30, 22][i]; return '<rect x="' + (fx - 5) + '" y="' + (-8 - len) + '" width="10" height="' + (len + 6) + '" rx="5" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/>'; }).join('') +
    '<rect x="-40" y="2" width="24" height="10" rx="5" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3" transform="rotate(-30 -24 7)"/>';
  function eye(x, y, s) { return g(x, y, s, EYE); }
  function ear(x, y, s) { return g(x, y, s, EAR); }
  function nose(x, y, s) { return g(x, y, s, NOSE); }
  function mouth(x, y, s) { return g(x, y, s, MOUTH); }
  function hand(x, y, s) { return g(x, y, s, HAND); }
  function flower(x, y, s) {
    var p = '';
    for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3; p += '<circle cx="' + (Math.cos(a) * 14).toFixed(1) + '" cy="' + (Math.sin(a) * 14).toFixed(1) + '" r="10" fill="#f472b6"/>'; }
    return g(x, y, s, '<line x1="0" y1="10" x2="0" y2="46" stroke="' + GREEN + '" stroke-width="5"/>' + p + '<circle r="9" fill="#facc15"/>');
  }
  function bell(x, y, s) {
    return g(x, y, s, '<path d="M-26,18 Q-26,-26 0,-28 Q26,-26 26,18 L32,26 L-32,26 Z" fill="#facc15" stroke="#a16207" stroke-width="4" stroke-linejoin="round"/><circle cx="0" cy="32" r="7" fill="#a16207"/><circle cx="0" cy="-32" r="5" fill="#a16207"/>');
  }
  function waves(x, y, n, dir) {
    var s = '';
    for (var k = 0; k < n; k++) s += '<path d="M' + (x + dir * k * 14) + ',' + (y - 16 - k * 6) + ' q' + (dir * 10) + ',' + (16 + k * 6) + ' 0,' + (32 + k * 12) + '" stroke="#64748b" stroke-width="4" fill="none" stroke-linecap="round"/>';
    return s;
  }
  function bread(x, y, s) { return g(x, y, s, '<path d="M-36,16 L-36,-6 Q-36,-26 0,-26 Q36,-26 36,-6 L36,16 Z" fill="#f59e0b" stroke="#92400e" stroke-width="4"/><path d="M-20,-12 q6,-8 12,0 M4,-12 q6,-8 12,0" stroke="#92400e" stroke-width="3" fill="none"/>'); }
  function smell(x, y) { return '<path d="M' + x + ',' + y + ' q-8,-10 0,-20 q8,-10 0,-20 M' + (x + 16) + ',' + y + ' q-8,-10 0,-20 q8,-10 0,-20" stroke="#94a3b8" stroke-width="4" fill="none" stroke-linecap="round"/>'; }
  function candy(x, y, s) { return g(x, y, s, '<circle r="16" fill="#ec4899" stroke="#9d174d" stroke-width="3"/><path d="M-16,0 L-30,-10 L-30,10 Z M16,0 L30,-10 L30,10 Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="3" stroke-linejoin="round"/>'); }
  function ice(x, y, s) { return g(x, y, s, '<rect x="-22" y="-22" width="44" height="44" rx="8" fill="#bae6fd" stroke="#0369a1" stroke-width="4"/><path d="M-12,-10 L0,-14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'); }
  function ball(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/><path d="M' + (x - r) + ',' + y + ' Q' + x + ',' + (y - r * 0.6) + ' ' + (x + r) + ',' + y + '" stroke="#fff" stroke-width="4" fill="none"/>'; }
  function lamp(x, y) { return '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + (y - 14) + '" stroke="#475569" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="16" fill="#fde047" stroke="#a16207" stroke-width="3"/>'; }
  function rays(x, y) { var s = ''; [-50, -30, -10].forEach(function (d) { var a = d * Math.PI / 180; s += '<line x1="' + (x + Math.cos(a) * 24).toFixed(1) + '" y1="' + (y - Math.sin(a) * 24).toFixed(1) + '" x2="' + (x + Math.cos(a) * 60).toFixed(1) + '" y2="' + (y - Math.sin(a) * 60).toFixed(1) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>'; }); return s; }
  function drum(x, y, s, shaking) {
    var inner = '<path d="M-54,0 L-54,52 Q0,74 54,52 L54,0" fill="#dc2626" stroke="#7f1d1d" stroke-width="4"/><ellipse cx="0" cy="0" rx="54" ry="15" fill="#fef3c7" stroke="#7f1d1d" stroke-width="4"/>';
    [-24, -8, 8, 24].forEach(function (gx, i) { inner += '<ellipse cx="' + gx + '" cy="' + (shaking ? (i % 2 ? -26 : -34) : -3) + '" rx="5" ry="3" fill="#fff" stroke="#64748b" stroke-width="1.5"/>'; });
    if (shaking) inner += '<path d="M66,-18 q8,18 0,36 M80,-24 q10,24 0,48" stroke="#64748b" stroke-width="4" fill="none" stroke-linecap="round"/>';
    return g(x, y, s, inner);
  }
  function sun(x, y, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += '<line x1="' + (x + Math.cos(a) * (r + 6)).toFixed(1) + '" y1="' + (y + Math.sin(a) * (r + 6)).toFixed(1) + '" x2="' + (x + Math.cos(a) * (r + 16)).toFixed(1) + '" y2="' + (y + Math.sin(a) * (r + 16)).toFixed(1) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>'; } return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>'; }
  function face(x, y, s) {
    return g(x, y, s, '<circle r="56" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="4"/><path d="M-56,-10 Q-50,-64 0,-62 Q50,-64 56,-10 Q40,-40 0,-40 Q-40,-40 -56,-10 Z" fill="#1e293b"/>' +
      '<circle cx="-20" cy="-6" r="7" fill="' + INK + '"/><circle cx="20" cy="-6" r="7" fill="' + INK + '"/><path d="M-4,4 Q0,16 6,12" stroke="' + LINE + '" stroke-width="3" fill="none"/>' +
      '<path d="M-18,26 Q0,40 18,26" stroke="' + LINE + '" stroke-width="4" fill="#f472b6"/><ellipse cx="-58" cy="0" rx="8" ry="14" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/><ellipse cx="58" cy="0" rx="8" ry="14" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/>');
  }
  function darkBox(inner) { return '<rect x="0" y="0" width="160" height="120" rx="14" fill="#0b1120"/>' + (inner || ''); }

  /* ---------- figures ---------- */
  var figHook = card('<rect x="20" y="20" width="360" height="180" rx="14" fill="#0b1120"/><path d="M40,200 L40,60 L110,60 L110,200" fill="#1e293b" stroke="#334155" stroke-width="3"/>' +
    T(250, 120, '?', '?', { size: 64, weight: 800, fill: '#fde68a' }), 220);

  var chainEye = card(eye(110, 110, 1.7) + arrow(190, 110, 250, 110, '#64748b', 5) + flower(310, 96, 1.3), 220);
  var chainEar = card(ear(100, 110, 1.6) + waves(160, 110, 3, 1) + bell(300, 100, 1.4) + waves(250, 110, 2, -1), 220);
  var chainNose = card(nose(100, 116, 1.6) + bread(290, 140, 1.4) + smell(270, 100) + smell(300, 96), 220);
  var chainTongue = card(mouth(110, 110, 1.6) + candy(290, 110, 1.6), 220);
  var chainSkin = card(hand(110, 130, 1.6) + ice(290, 120, 1.6), 220);

  var chainLight = card(lamp(70, 50) + arrow(88, 64, 168, 122, '#f59e0b', 5) + ball(200, 140, 30) + arrow(240, 130, 285, 115, '#64748b', 5) + eye(330, 110, 1.1), 220);
  var chainDark = card('<rect x="20" y="20" width="360" height="180" rx="14" fill="#0b1120"/>' + eye(330, 110, 1.1) + T(160, 128, '?', '?', { size: 56, weight: 800, fill: '#fde68a' }), 220);
  var chainHit = card(drum(200, 112, 1.4, true) + '<path d="M70,40 L140,96" stroke="#92400e" stroke-width="8" stroke-linecap="round"/><circle cx="140" cy="96" r="9" fill="#92400e"/>', 220);
  var chainStill = card(drum(150, 100, 1.4, false) + ear(320, 110, 1.3) + cross(320, 110, 30), 220);

  var figSummary = (function () {
    var spots = [[80, 60, eye(80, 60, 0.9), 'nhìn', 'see'], [320, 60, ear(320, 60, 1.0), 'nghe', 'hear'], [60, 200, nose(60, 200, 0.95), 'ngửi', 'smell'],
      [200, 290, mouth(200, 290, 0.9), 'nếm', 'taste'], [340, 200, hand(340, 210, 0.95), 'chạm', 'touch']];
    var s = '';
    spots.forEach(function (p) { s += '<line x1="200" y1="160" x2="' + p[0] + '" y2="' + p[1] + '" stroke="#cbd5e1" stroke-width="4"/>'; });
    s += face(200, 160, 0.9);
    spots.forEach(function (p, i) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="40" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' + p[2];
      var ly = i === 3 ? p[1] + 66 : p[1] + 70;
      s += T(p[0], ly, p[3], p[4], { size: 26, weight: 800, fill: INK });
    });
    return card(s, 400);
  })();

  var kpEye = card(lamp(80, 50) + rays(80, 50) + eye(260, 110, 1.6), 180);
  var kpEar = card(drum(110, 90, 1.2, true) + ear(300, 90, 1.4), 180);
  var kpNose = card(nose(120, 96, 1.4) + flower(290, 70, 1.2) + smell(220, 110), 180);
  var kpTongue = card(mouth(120, 90, 1.4) + candy(290, 90, 1.4), 180);
  var kpSkin = card(hand(120, 110, 1.4) + ice(290, 90, 1.4), 180);

  var figBell = card(bell(200, 100, 1.8) + waves(270, 100, 3, 1) + waves(130, 100, 3, -1), 220);
  var figNoseBlocked = card(nose(130, 110, 1.6) + '<rect x="92" y="138" width="78" height="14" rx="7" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/>' + bread(300, 140, 1.3) + smell(285, 100), 220);
  var figCovered = card(drum(110, 100, 1.3, true) + ear(280, 110, 1.4) + hand(318, 126, 1.1), 220);
  var figIceCup = card('<path d="M150,60 L250,60 L238,190 L162,190 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="4" stroke-linejoin="round"/>' + ice(185, 120, 0.8) + ice(215, 150, 0.8), 220);
  var figBreadSmell = card(bread(200, 150, 1.8) + smell(180, 96) + smell(220, 90), 220);
  var figCandyFloor = card('<rect x="20" y="170" width="360" height="30" fill="#d6a77a"/>' + candy(200, 150, 1.4), 220);
  var figSunny = card(sun(320, 60, 30) + '<circle cx="120" cy="120" r="30" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="4"/><path d="M84,104 Q120,70 156,104 Z" fill="#2563eb"/><rect x="92" y="148" width="56" height="52" rx="12" fill="#22c55e"/>', 220);

  var lesson = {
    id: 's1-senses',
    version: 3,
    minutes: 15,
    summary: q('Trong phòng tối om, mắt con có thấy gì không? Con thử xem nhé.', 'In a pitch-dark room, can your eyes see anything? Let us try.'),
    terms: [
      { vi: 'giác quan', en: 'sense' },
      { vi: 'nhìn', en: 'see' },
      { vi: 'nghe', en: 'hear' },
      { vi: 'ngửi', en: 'smell' },
      { vi: 'nếm', en: 'taste' },
      { vi: 'chạm', en: 'touch' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: '10 Phút Học Bài TV', verified: '2026-12-16',
        title: { vi: 'Cách giữ an toàn và bảo vệ năm giác quan', en: 'How to keep all five senses safe and healthy' },
        url: 'https://www.youtube.com/watch?v=QCNs3pg13kU' },
      { kind: 'video', lang: 'vi', source: '10 Phút Học Bài TV', verified: '2026-12-16',
        title: { vi: 'Nhận biết mắt, tai, mũi, lưỡi, da và chức năng', en: 'Meet eyes, ears, nose, tongue, skin and jobs' },
        url: 'https://www.youtube.com/watch?v=6b-0rhzesj4' },
      { kind: 'video', lang: 'vi', source: 'Hoạt Hình Khám Phá Khoa Học Cùng Dr.Binocs', verified: '2026-12-16',
        title: { vi: 'Hoạt hình khám phá năm giác quan trên cơ thể', en: 'Animated tour of how the five senses work' },
        url: 'https://www.youtube.com/watch?v=v8qCXm9Om2Y' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Năm giác quan bằng tiếng Anh', 'The five senses for kids'), url: searchUrl('five senses for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Bin vào nhà kho tối om để tìm quả bóng.', 'Bin goes into a pitch-dark shed to find a ball.'),
        figure: { svg: figHook, alt: q('Nhà kho tối om, cửa đóng kín, không thấy gì.', 'A pitch-dark shed, the door shut, nothing to see.') },
        prompt: q('Tối om như vậy, Bin có thấy quả bóng không?', 'In the pitch dark, can Bin see the ball?'),
        options: [
          { text: q('Không thấy', 'No'), svg: pic(darkBox(eye(80, 60, 1) + cross(80, 60, 30, '#94a3b8'))), alt: q('Hộp tối om, con mắt bị gạch chéo.', 'A dark box and a crossed-out eye.') },
          { text: q('Vẫn thấy', 'Yes'), svg: pic(darkBox(ball(80, 66, 30))), alt: q('Hộp tối, vẫn có quả bóng đỏ.', 'A dark box with a red ball in it.') }
        ],
        answer: 0,
        reveal: q('Không thấy. Phải có ánh sáng chiếu vào, mắt mới nhìn thấy đồ vật.', 'No. Light must shine on things for our eyes to see them.')
      },
      explore: {
        intro: q('Con tắt đèn, rồi dùng đèn pin tìm quả bóng.', 'Turn the light off, then find the ball with a torch.'),
        widget: 's1-senses/dark-room',
        tasks: [
          { id: 'dark', text: q('Bấm "Tắt đèn". Con thấy gì?', 'Press "Light off". What can you see?'), auto: true },
          { id: 'torch', text: q('Bấm "Đèn pin" rồi soi tìm quả bóng.', 'Press "Torch" and shine it to find the ball.'), auto: true },
          { id: 'drum', text: q('Mở "Cái trống" và bấm "Gõ mạnh".', 'Open "The drum" and press "Hit hard".'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Mỗi giác quan làm một việc', 'Each sense has a job'), items: [
            { text: q('Mắt để nhìn.', 'Eyes are for seeing.'), svg: chainEye, alt: q('Con mắt nhìn bông hoa.', 'An eye looking at a flower.') },
            { text: q('Tai để nghe.', 'Ears are for hearing.'), svg: chainEar, alt: q('Cái tai nghe tiếng chuông kêu.', 'An ear hearing a ringing bell.') },
            { text: q('Mũi để ngửi.', 'The nose is for smelling.'), svg: chainNose, alt: q('Cái mũi ngửi mùi bánh mì thơm.', 'A nose smelling warm bread.') },
            { text: q('Lưỡi để nếm.', 'The tongue is for tasting.'), svg: chainTongue, alt: q('Cái miệng có lưỡi và viên kẹo.', 'A mouth with a tongue, and a sweet.') },
            { text: q('Da biết nóng, lạnh.', 'Skin feels hot and cold.'), svg: chainSkin, alt: q('Bàn tay và viên đá lạnh.', 'A hand and a cold ice cube.') }
          ] },
          { type: 'check', question: {
            id: 'w-bell', type: 'mcq', prompt: q('Con nghe tiếng chuông bằng gì?', 'What do you hear the bell with?'),
            figure: { svg: figBell, alt: q('Cái chuông đang kêu, có vòng tiếng hai bên.', 'A bell ringing, with sound lines on both sides.') },
            options: [
              { text: q('Tai', 'Ears'), svg: pic(ear(80, 60, 1.3)), alt: q('Cái tai.', 'An ear.'), correct: true, feedback: q('Đúng. Tai nghe được tiếng chuông.', 'Yes. Ears hear the bell.') },
              { text: q('Mắt', 'Eyes'), svg: pic(eye(80, 60, 1.5)), alt: q('Con mắt.', 'An eye.'), feedback: q('Mắt thấy cái chuông, nhưng tiếng kêu thì tai mới nghe được.', 'Eyes see the bell, but only ears hear its sound.') }
            ],
            explain: q('Tiếng động thì tai nghe. Hình ảnh thì mắt nhìn.', 'Sounds are for ears. Pictures are for eyes.')
          } },
          { type: 'chain', title: q('Vì sao thấy, vì sao nghe?', 'Why do we see and hear?'), items: [
            { text: q('Có đèn chiếu, mắt thấy quả bóng.', 'Light shines: the eye sees the ball.'), svg: chainLight, alt: q('Bóng đèn chiếu sáng quả bóng, mũi tên từ quả bóng tới con mắt.', 'A lamp lights the ball; an arrow goes from the ball to the eye.') },
            { text: q('Tối om thì mắt không thấy.', 'Pitch dark: the eye sees nothing.'), svg: chainDark, alt: q('Căn phòng tối om, con mắt và dấu hỏi.', 'A pitch-dark room, an eye and a question mark.') },
            { text: q('Gõ trống, mặt trống rung.', 'Hit the drum: its skin shakes.'), svg: chainHit, alt: q('Dùi gõ vào trống, hạt gạo nảy lên, có vạch rung.', 'A stick hits the drum, rice grains jump, shaking lines.') },
            { text: q('Trống đứng yên thì không kêu.', 'A still drum makes no sound.'), svg: chainStill, alt: q('Cái trống đứng yên và cái tai bị gạch chéo.', 'A still drum and a crossed-out ear.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ nhìn kĩ sẽ thấy trong bóng tối. Nhưng không có ánh sáng thì mắt không thấy được.', 'Some think staring hard helps in the dark. Without light, eyes cannot see.') },
          { type: 'callout', kind: 'warning', text: q('Không nhìn thẳng Mặt Trời. Không nhét đồ vào tai, mũi. Không nếm thứ lạ. Tránh tiếng quá to.', 'Never look straight at the Sun. Never put things in your ears or nose. Never taste strange things. Keep away from very loud noise.') },
          { type: 'check', question: {
            id: 'w-still', type: 'mcq', prompt: q('Mặt trống đứng yên. Trống có kêu không?', 'The drum skin is still. Does the drum make a sound?'),
            figure: { svg: card(drum(200, 96, 1.5, false), 220), alt: q('Cái trống đứng yên, hạt gạo nằm yên.', 'A still drum, the rice grains lying still.') },
            options: [
              { text: q('Không kêu', 'No sound'), svg: pic(ear(80, 60, 1.2) + cross(80, 60, 34, GREY)), alt: q('Cái tai bị gạch chéo: không nghe thấy gì.', 'A crossed-out ear: nothing to hear.'), correct: true, feedback: q('Đúng. Mặt trống không rung thì không có tiếng.', 'Yes. The skin is not shaking, so there is no sound.') },
              { text: q('Có kêu', 'It makes a sound'), svg: pic(ear(56, 60, 1.2) + waves(96, 60, 3, 1)), alt: q('Cái tai và các vạch tiếng.', 'An ear and sound lines.'), feedback: q('Tiếng trống chỉ có khi mặt trống rung. Trống đứng yên thì im lặng.', 'A drum only sounds while its skin shakes. A still drum is quiet.') }
            ],
            explain: q('Vật rung thì phát ra tiếng. Không rung thì không có tiếng.', 'Shaking things make sound. No shaking, no sound.')
          } }
        ]
      },
      summary: {
        links: [{ lesson: 'm1-numbers-10', note: { vi: 'Đếm đủ 5 giác quan và đồ vật quanh con.', en: 'Count all 5 senses and objects around you.' } }],
        figure: { svg: figSummary, alt: q('Khuôn mặt bạn nhỏ ở giữa. Xung quanh: mắt để nhìn, tai để nghe, mũi để ngửi, miệng và lưỡi để nếm, bàn tay để chạm.', 'A child’s face in the middle. Around it: eyes to see, ears to hear, a nose to smell, a mouth and tongue to taste, a hand to touch.') },
        keyPoints: [
          { text: q('Mắt nhìn, cần ánh sáng.', 'Eyes see, with light.'), svg: kpEye, alt: q('Bóng đèn sáng và con mắt.', 'A shining lamp and an eye.') },
          { text: q('Tai nghe vật rung.', 'Ears hear shaking things.'), svg: kpEar, alt: q('Cái trống đang rung và cái tai.', 'A shaking drum and an ear.') },
          { text: q('Mũi ngửi mùi.', 'Noses smell.'), svg: kpNose, alt: q('Cái mũi và bông hoa thơm.', 'A nose and a sweet flower.') },
          { text: q('Lưỡi nếm vị.', 'Tongues taste.'), svg: kpTongue, alt: q('Cái miệng và viên kẹo.', 'A mouth and a sweet.') },
          { text: q('Da biết nóng, lạnh.', 'Skin feels hot and cold.'), svg: kpSkin, alt: q('Bàn tay và viên đá.', 'A hand and an ice cube.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-blocked-nose', type: 'mcq', kind: 'find-error',
            prompt: q('Na nói ngạt mũi vẫn ngửi rõ. Na nói đúng không?', 'Na says: a blocked nose still smells well. Is Na right?'),
            figure: { svg: figNoseBlocked, alt: q('Cái mũi bị bịt, bên cạnh là bánh mì thơm.', 'A blocked nose next to warm bread.') },
            options: [
              { text: q('Na sai', 'Na is wrong'), svg: pic(nose(60, 60, 1.1) + smell(104, 84) + cross(112, 62, 22, GREY)), alt: q('Cái mũi, hơi thơm bị gạch chéo: ngửi kém đi.', 'A nose, and the smell crossed out: smelling less.'), correct: true, feedback: q('Đúng. Mũi bị tắc thì mùi khó vào, nên ngửi kém đi.', 'Yes. A blocked nose lets little smell in, so you smell less.') },
              { text: q('Na đúng', 'Na is right'), svg: pic(nose(70, 60, 1.1) + smell(110, 70)), alt: q('Mũi ngửi thấy mùi.', 'A nose smelling.'), feedback: q('Khi bị cảm, mũi tắc, con thấy đồ ăn kém thơm. Mũi cần thông mới ngửi rõ.', 'When you have a cold, food smells weaker. A nose must be clear to smell well.') }
            ],
            explain: q('Mũi thông thì mới ngửi rõ mùi.', 'A clear nose smells best.') },
          { id: 'p-covered-ears', type: 'mcq', kind: 'what-if',
            prompt: q('Con bịt tai lại. Tiếng trống thế nào?', 'You cover your ears. How does the drum sound?'),
            figure: { svg: figCovered, alt: q('Cái trống đang kêu, bàn tay che lên cái tai.', 'A drum sounding, a hand covering an ear.') },
            options: [
              { text: q('Nghe nhỏ đi', 'Quieter'), svg: pic(ear(52, 60, 0.9) + hand(84, 76, 0.7) + waves(128, 60, 1, 1)), alt: q('Tai bị che, chỉ một vạch tiếng nhỏ.', 'A covered ear, one small sound line.'), correct: true, feedback: q('Đúng. Tay chặn bớt tiếng, nên nghe nhỏ đi.', 'Yes. Your hands block some sound, so it is quieter.') },
              { text: q('Nghe to hơn', 'Louder'), svg: pic(ear(50, 60, 0.9) + waves(90, 60, 3, 1)), alt: q('Tai và ba vạch tiếng to.', 'An ear and three big sound lines.'), feedback: q('Bịt tai thì tiếng khó vào tai hơn. Vì vậy tiếng nghe nhỏ đi, không to hơn.', 'Covering your ears lets less sound in. So it sounds quieter, not louder.') }
            ],
            explain: q('Tiếng phải vào được tai thì mới nghe rõ.', 'Sound has to reach your ears for you to hear it well.') },
          { id: 'p-ice', type: 'mcq', kind: 'explain',
            prompt: q('Cái gì giúp con biết cốc nước đá lạnh?', 'What tells you the ice water is cold?'),
            figure: { svg: figIceCup, alt: q('Cốc nước có hai viên đá.', 'A glass of water with two ice cubes.') },
            options: [
              { text: q('Da tay', 'The skin of my hand'), svg: pic(hand(80, 70, 1.2)), alt: q('Bàn tay.', 'A hand.'), correct: true, feedback: q('Đúng. Da tay chạm vào cốc và biết cốc lạnh.', 'Yes. The skin of your hand touches the glass and feels the cold.') },
              { text: q('Tai', 'My ears'), svg: pic(ear(80, 60, 1.3)), alt: q('Cái tai.', 'An ear.'), feedback: q('Tai để nghe tiếng. Nóng hay lạnh thì da mới biết.', 'Ears are for sounds. Skin is what feels hot and cold.') }
            ],
            explain: q('Da cho con biết nóng, lạnh, mềm, cứng.', 'Skin tells you hot, cold, soft and hard.') },
          { id: 'p-bread', type: 'mcq', kind: 'real-world',
            prompt: q('Con biết bánh mì thơm nhờ gì?', 'How do you know the bread smells nice?'),
            figure: { svg: figBreadSmell, alt: q('Ổ bánh mì có hơi thơm bay lên.', 'A loaf of bread with a nice smell rising.') },
            options: [
              { text: q('Mũi', 'My nose'), svg: pic(nose(80, 60, 1.3)), alt: q('Cái mũi.', 'A nose.'), correct: true, feedback: q('Đúng. Mũi ngửi thấy mùi thơm của bánh.', 'Yes. Your nose smells the bread.') },
              { text: q('Lưỡi', 'My tongue'), svg: pic(mouth(80, 60, 1.3)), alt: q('Cái miệng và lưỡi.', 'A mouth and tongue.'), feedback: q('Lưỡi nếm vị khi ăn. Mùi thơm bay tới thì mũi ngửi.', 'The tongue tastes when you eat. A smell in the air is for the nose.') }
            ],
            explain: q('Mùi thì mũi ngửi, vị thì lưỡi nếm.', 'Smells are for the nose; tastes are for the tongue.') }
        ]
      },
      apply: {
        intro: q('Giữ an toàn cho các giác quan.', 'Keep your senses safe.'),
        questions: [
          { id: 'a-candy', type: 'mcq', kind: 'connect',
            prompt: q('Thấy viên kẹo lạ dưới đất, con làm gì?', 'You find a strange sweet on the floor. What do you do?'),
            figure: { svg: figCandyFloor, alt: q('Viên kẹo lạ nằm trên sàn nhà.', 'A strange sweet lying on the floor.') },
            options: [
              { text: q('Báo bố mẹ', 'Tell a parent'), svg: pic('<circle cx="50" cy="44" r="16" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/><rect x="36" y="62" width="28" height="40" rx="8" fill="#2563eb"/><circle cx="112" cy="58" r="12" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/><rect x="102" y="72" width="20" height="30" rx="6" fill="#22c55e"/>'), alt: q('Bạn nhỏ đi tới chỗ bố mẹ.', 'A child going to a parent.'), correct: true, feedback: q('Đúng. Đồ lạ có thể bẩn hoặc độc. Báo bố mẹ là an toàn.', 'Yes. Strange things may be dirty or harmful. Telling a parent is safe.') },
              { text: q('Nếm thử', 'Taste it'), svg: pic(mouth(64, 62, 1) + candy(126, 50, 0.7)), alt: q('Cái miệng sắp ăn viên kẹo.', 'A mouth about to eat the sweet.'), feedback: q('Không nếm đồ lạ. Kẹo rơi dưới đất có thể bẩn hoặc độc.', 'Never taste strange things. A sweet from the floor may be dirty or harmful.') }
            ],
            explain: q('Thấy đồ ăn lạ thì không nếm, báo người lớn.', 'Do not taste strange food; tell a grown-up.') },
          { id: 'a-sun', type: 'mcq', kind: 'real-world',
            prompt: q('Trời nắng to. Con có nhìn thẳng Mặt Trời không?', 'It is very sunny. Do you look straight at the Sun?'),
            figure: { svg: figSunny, alt: q('Bạn nhỏ đội mũ dưới trời nắng to.', 'A child in a cap under a bright sun.') },
            options: [
              { text: q('Không nhìn', 'No'), svg: pic('<circle cx="80" cy="66" r="24" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/><path d="M50,54 Q80,24 110,54 Z" fill="#2563eb"/><path d="M68,72 q6,4 12,0 M86,72 q6,4 12,0" stroke="' + INK + '" stroke-width="3" fill="none"/>'), alt: q('Bạn nhỏ đội mũ, nhìn xuống.', 'A child in a cap looking down.'), correct: true, feedback: q('Đúng. Ánh nắng quá mạnh làm hỏng mắt. Đội mũ và nhìn xuống.', 'Yes. Strong sunlight hurts the eyes. Wear a cap and look away.') },
              { text: q('Nhìn lâu', 'Stare at it'), svg: pic(eye(56, 74, 0.9) + sun(124, 36, 14) + arrow(84, 64, 106, 48, '#64748b', 4)), alt: q('Con mắt nhìn thẳng lên Mặt Trời.', 'An eye looking straight up at the Sun.'), feedback: q('Không được nhìn thẳng Mặt Trời. Ánh nắng mạnh làm đau và hỏng mắt.', 'Never look straight at the Sun. Strong light can hurt your eyes.') }
            ],
            explain: q('Mắt cần ánh sáng, nhưng ánh sáng quá mạnh làm hỏng mắt.', 'Eyes need light, but light that is too strong hurts them.') }
        ],
        mission: q('Con nhắm mắt lại, nghe rồi đoán ba tiếng động trong nhà nhé.', 'Close your eyes, listen and guess three sounds at home.')
      },
      review: {
        cards: [
          { id: 'c-light', front: q('Mắt cần gì để nhìn thấy?', 'What do eyes need to see?'), back: q('Cần ánh sáng.', 'Light.'), figure: { svg: kpEye, alt: q('Bóng đèn sáng và con mắt.', 'A shining lamp and an eye.') } },
          { id: 'c-drum', front: q('Tiếng trống từ đâu ra?', 'Where does the drum sound come from?'), back: q('Mặt trống rung.', 'The shaking drum skin.'), figure: { svg: kpEar, alt: q('Cái trống đang rung và cái tai.', 'A shaking drum and an ear.') } },
          { id: 'c-nose', front: q('Ngạt mũi thì ngửi thế nào?', 'With a blocked nose, how well do you smell?'), back: q('Ngửi kém đi.', 'Less well.') },
          { id: 'c-strange', front: q('Thấy đồ ăn lạ, có nếm không?', 'Do you taste strange food?'), back: q('Không. Báo bố mẹ.', 'No. Tell a parent.') },
          { id: 'c-skin', front: q('Da giúp con biết gì?', 'What does your skin tell you?'), back: q('Nóng, lạnh, mềm, cứng.', 'Hot, cold, soft, hard.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s1-senses", [
 {
  "at": "steps.practice.questions.p-ice.figure",
  "img": "glass-water-two-ice-cubes",
  "h": 400,
  "alt": {
   "vi": "Một cốc thuỷ tinh trong suốt đựng nước mát có hai viên đá lạnh nổi trên mặt nước.",
   "en": "A single clear glass cup of water with two translucent ice cubes floating near the top on a plain table."
  }
 },
 {
  "at": "steps.practice.questions.p-bread.figure",
  "img": "warm-steaming-bread-loaf",
  "h": 400,
  "alt": {
   "vi": "Một ổ bánh mì vàng giòn mới nướng đặt trên thớt gỗ, có làn hơi ấm nhẹ bay lên.",
   "en": "A single freshly baked golden-brown bread loaf on a wooden board with gentle wisps of warm steam rising above it."
  }
 },
 {
  "at": "steps.apply.questions.a-candy.figure",
  "img": "wrapped-candy-on-floor",
  "h": 225,
  "alt": {
   "vi": "Một viên kẹo bọc giấy nhiều màu nằm riêng lẻ trên nền gạch sáng trong nhà.",
   "en": "One single brightly wrapped colorful candy lying alone on a clean pale tiled floor indoors."
  }
 },
 {
  "at": "steps.apply.questions.a-sun.figure",
  "img": "child-hat-sunny-sky",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ Việt Nam đội mũ rộng vành đứng ngoài sân rộng dưới trời nắng sáng.",
   "en": "A cheerful young Vietnamese child wearing a wide-brimmed sun hat standing outdoors under bright sunshine and a blue sky."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
