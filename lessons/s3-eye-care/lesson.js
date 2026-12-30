/* s3-eye-care - Đọc sách, xem màn hình: giữ mắt khoẻ thế nào? (Liên môn TNXH 3 Giác quan x Toán 3 Đo cm, xem giờ).
 * Original text, problems and SVG figures; aligned with Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * School desks/chairs: Thông tư liên tịch 13/2016/TTLT-BYT-BGDĐT (Bộ Y tế & Bộ GD&ĐT) says desk and chair sizes follow
 *   TTLT 26/2011/TTLT-BGDĐT-BKHCN-BYT; it gives NO eye-to-book reading distance. The 25 cm used here is only this lesson's
 *   mark for measuring and subtracting practice, never a universal safe line (checked 2026-12-19).
 * General reference on near work and myopia in children: AAPOS, https://aapos.org/glossary/myopia-and-treatment-of-myopia-in-children
 *   (numbers in this lesson are not taken from it).
 * Break rule (20-20-20) & eye-strain checkup guidance: American Academy of Ophthalmology (AAO, 2025).
 * All student scenarios and measurements are assumed illustrative numbers (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', SKIN = '#fcd9b6', HAIR = '#3f2a1d', WOOD = '#d6a06b', DARK = '#8a5a34', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', red: '#fee2e2' };

  /* Một nhãn hai thứ tiếng: dòng Việt class "vi", dòng Anh class "en" ngay dưới, trong <g class="bi-svg">. */
  function B(x, y, vi, en, color, anchor) {
    var a = '" text-anchor="' + (anchor || 'middle') + '" font-weight="800" fill="' + (color || INK) + '"';
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + a + ' font-size="22">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + 25) + a + ' font-size="18">' + en + '</text></g>';
  }
  /* Số đo, dấu hỏi: viết giống nhau ở cả hai thứ tiếng nên không cần cặp vi/en. */
  function N(x, y, text, color, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 22) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function at(x, y, s, body) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + body + '</g>'; }
  function line(d, color, w, more) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2"/>'; }

  /* ---------- Hình vẽ nhỏ ---------- */
  /** Đầu nhìn nghiêng, mặt quay sang phải. (x, y) đúng là vị trí MẮT. o.eye: 'open' | 'tired' | 'squint'. */
  function head(x, y, s, o) {
    o = o || {};
    var eye = o.eye === 'squint' ? line('M-5,-1 L4,1 M-5,3 L4,1', INK, 2.2) : o.eye === 'tired' ? line('M-5,-1 Q0,4 5,-1', INK, 2.4) : '<circle r="3" fill="' + INK + '"/>';
    return at(x, y, s, (o.pony ? '<path d="M-30,-8 Q-54,-4 -48,26 Q-38,20 -32,8 Z" fill="' + HAIR + '"/>' : '') +
      '<circle cx="-10" cy="2" r="24" fill="' + SKIN + '" stroke="#b97a45" stroke-width="1.6"/>' +
      '<path d="M12,-3 q8,8 0,11" fill="' + SKIN + '" stroke="#b97a45" stroke-width="1.6"/>' +
      '<path d="M8,-17 A26,26 0 1 0 -24,22 Q-19,10 -17,-3 Q0,-5 8,-17 Z" fill="' + HAIR + '"/>' +
      '<circle cx="-15" cy="7" r="5" fill="' + SKIN + '" stroke="#b97a45" stroke-width="1.4"/>' + eye + line(o.eye && o.eye !== 'open' ? 'M2,16 q4,-3 8,0' : 'M1,14 q5,4 9,0', '#9a3412', 2));
  }
  /** Bạn nhỏ ngồi ghế, nhìn nghiêng sang phải; (x, y) là điểm giữa ghế trên sàn. o.lift: vai nhô, chân lơ lửng. */
  function sitter(x, y, s, o) {
    o = o || {};
    var up = o.lift ? 10 : 0, foot = o.lift ? -26 : -6, shirt = o.shirt || '#60a5fa';
    return at(x, y, s, line('M-26,-56 L26,-56 M-26,-56 L-31,-116 M-22,-52 L-22,-2 M22,-52 L22,-2', DARK, 6) +
      line('M-8,-67 L36,-67 L' + (o.lift ? 34 : 39) + ',' + (foot - 4), '#334155', 14) + '<ellipse cx="' + (o.lift ? 41 : 47) + '" cy="' + foot + '" rx="12" ry="5.5" fill="' + RED + '"/>' +
      line('M-7,-72 L-3,' + (-108 - up), shirt, 27) + head(18, -143, 0.95, { eye: o.eye, pony: o.pony }) +
      line(o.lift ? 'M-1,-116 L16,-112 L42,-116' : 'M-1,-104 L20,-86 L50,-95', o.lift ? shirt : shirt, 10) + '<circle cx="' + (o.lift ? 46 : 54) + '" cy="' + (o.lift ? -117 : -96) + '" r="6" fill="' + SKIN + '"/>');
  }
  /** Bàn: (x, y) là góc trái dưới sàn, w rộng, h cao. */
  function desk(x, y, w, h) {
    return line('M' + (x + 12) + ',' + (y - h) + ' V' + (y - 2) + ' M' + (x + w - 12) + ',' + (y - h) + ' V' + (y - 2), DARK, 7) + '<rect x="' + x + '" y="' + (y - h - 5) + '" width="' + w + '" height="10" rx="4" fill="' + WOOD + '"/>';
  }
  /** Quyển sách mở nhìn từ phía trước, (x, y) là gáy sách ở dưới. */
  function book(x, y, s) {
    return at(x, y, s, '<path d="M0,0 Q-18,-14 -40,-4 L-40,-36 Q-18,-46 0,-32 Q18,-46 40,-36 L40,-4 Q18,-14 0,0 Z" fill="#fff" stroke="' + BLUE + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      line('M0,-32 V0', BLUE, 2.2) + line('M-32,-30 Q-18,-36 -8,-29 M-32,-20 Q-18,-26 -8,-19 M8,-29 Q18,-36 32,-30 M8,-19 Q18,-26 32,-20', '#94a3b8', 2.2));
  }
  /** Quyển vở dựng nghiêng; mép trang ngang tầm mắt nằm đúng ở x. */
  function page(x, y) { return at(x, y, 1, '<path d="M-6,-24 L6,-24 L14,30 L2,30 Z" fill="#fff" stroke="' + BLUE + '" stroke-width="2.4" stroke-linejoin="round"/>'); }
  function clock(x, y, r, h, m, nums) {
    var p = KL.svg.onCircle, s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + BLUE + '" stroke-width="' + (r > 50 ? 6 : 4) + '"/>', i, a, b;
    for (i = 1; i <= 12; i++) {
      a = p(x, y, r * 0.78, i * 30);
      if (nums) s += N(a.x, +(a.y + 8).toFixed(1), i, INK, 22);
      else { b = p(x, y, r * 0.9, i * 30); s += line('M' + a.x + ',' + a.y + ' L' + b.x + ',' + b.y, '#94a3b8', 2); }
    }
    a = p(x, y, r * 0.42, (h % 12) * 30 + m / 2); b = p(x, y, r * 0.62, m * 6);
    return s + '<line x1="' + x + '" y1="' + y + '" x2="' + a.x + '" y2="' + a.y + '" stroke="' + INK + '" stroke-width="' + (r > 50 ? 8 : 5) + '" stroke-linecap="round" data-hand="hour"/>' +
      '<line x1="' + x + '" y1="' + y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + RED + '" stroke-width="' + (r > 50 ? 5 : 3) + '" stroke-linecap="round" data-hand="minute"/><circle cx="' + x + '" cy="' + y + '" r="4" fill="' + INK + '"/>';
  }
  function tree(x, y, s) {
    return at(x, y, s, '<rect x="-6" y="-44" width="12" height="44" rx="3" fill="' + DARK + '"/><circle cx="0" cy="-70" r="28" fill="#4ade80"/><circle cx="-20" cy="-54" r="19" fill="#22c55e"/><circle cx="20" cy="-54" r="19" fill="#22c55e"/>');
  }
  function sun(x, y) { return line('M' + x + ',' + (y - 26) + ' v-8 M' + x + ',' + (y + 26) + ' v8 M' + (x - 26) + ',' + y + ' h-8 M' + (x + 26) + ',' + y + ' h8 M' + (x - 19) + ',' + (y - 19) + ' l-6,-6 M' + (x + 19) + ',' + (y - 19) + ' l6,-6 M' + (x - 19) + ',' + (y + 19) + ' l-6,6 M' + (x + 19) + ',' + (y + 19) + ' l6,6', '#f59e0b', 4) + '<circle cx="' + x + '" cy="' + y + '" r="17" fill="#fbbf24"/>'; }
  /** Đèn bàn soi xuống quyển vở (không có tay, không gợi ý bên trái hay phải). (x, y) là giữa quyển vở. */
  function lampBook(x, y, s) {
    return at(x, y, s, '<path d="M-24,-78 L24,-78 L52,2 L-52,2 Z" fill="#fef3c7"/>' + line('M0,-94 V-112', '#64748b', 5) +
      '<path d="M-13,-96 L13,-96 L26,-76 L-26,-76 Z" fill="' + ORANGE + '"/><circle cx="0" cy="-74" r="8" fill="#fde047"/>') + book(x, y + 8 * s, s);
  }

  /* Mở bài: chỉ có cảnh, đồng hồ và dấu hỏi, không chữ */
  var figHook = card('<rect x="0" y="222" width="400" height="28" fill="#e2e8f0"/>' + sitter(112, 226, 1.25, { eye: 'tired' }) + desk(156, 226, 170, 104) + book(222, 118, 0.95) +
    clock(330, 60, 38, 4, 0) + N(196, 62, '?', PURPLE, 44), 250);

  /* Chuỗi 1: khoảng cách từ mắt tới vở vẽ đúng tỉ lệ 1 cm = 8; mắt ở x = 36, vạch 25 cm ở x = 236 */
  function eyeRow(y, cm, color, fill) {
    var x = 36 + cm * 8;
    return head(36, y, 0.85) + page(x, y) + line('M44,' + y + ' H' + (x - 6), color, 2.6, ' stroke-dasharray="3 7"') +
      '<rect x="36" y="' + (y + 40) + '" width="' + cm * 8 + '" height="32" rx="6" fill="' + fill + '" stroke="' + color + '" stroke-width="2" data-bar="' + cm + '"/>' + N(36 + cm * 4, y + 64, cm + ' cm', color);
  }
  var picDistance = card(eyeRow(38, 15, RED, FILL.red) + eyeRow(142, 28, GREEN, FILL.green) +
    '<line x1="236" y1="12" x2="236" y2="226" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="6 5" data-mark="25"/>' +
    B(318, 74, 'Gần hơn mốc', 'Nearer', RED) + B(328, 198, 'Xa hơn mốc', 'Farther', GREEN) + B(236, 252, 'Mốc 25 cm', '25 cm mark', PURPLE), 290);

  /* Chuỗi 2: đọc gần 20 phút, rồi 20 giây nhìn cái cây ở xa 6 m */
  var picBreak = card(box(8, 10, 176, 250, FILL.blue, BLUE) + sitter(56, 176, 0.92) + desk(88, 176, 86, 78) + book(134, 96, 0.72) + B(96, 214, '20 phút', '20 minutes', BLUE) +
    box(194, 10, 198, 250, FILL.green, GREEN) + head(240, 104, 1.05) + tree(350, 156, 1) + line('M262,104 H314', ORANGE, 3.5, ' stroke-dasharray="4 8"') + N(284, 88, '6 m', ORANGE) +
    B(293, 214, '20 giây', '20 seconds', GREEN), 270);

  /* Câu p6: đồng hồ 7 giờ 10 phút và quyển sách, không chữ */
  var figClock = card(clock(130, 125, 108, 7, 10, true) + book(318, 172, 1.5), 250);

  /* Vận dụng: ba bạn, chỉ dữ kiện của đề */
  var figApply = card(box(8, 8, 188, 196, FILL.blue, BLUE) + sitter(60, 148, 0.76) + desk(88, 148, 92, 64) + book(134, 80, 0.7) + B(102, 172, 'Minh: 80 phút', 'Minh: 80 min', BLUE) +
    box(204, 8, 188, 196, FILL.yellow, ORANGE) + sitter(254, 148, 0.76, { lift: true, shirt: '#f472b6', pony: true }) + desk(284, 148, 96, 86) + book(336, 58, 0.7) + B(298, 172, 'Hà', 'Ha', ORANGE) +
    box(8, 214, 384, 178, FILL.green, GREEN) + sitter(62, 380, 0.85, { eye: 'squint', shirt: '#a78bfa' }) + desk(92, 380, 74, 72) + sitter(208, 380, 0.7, { shirt: '#fbbf24' }) +
    '<rect x="276" y="230" width="100" height="72" rx="5" fill="#166534" stroke="' + DARK + '" stroke-width="4"/>' + line('M290,250 h46 M290,267 h68 M290,284 h34', '#fff', 3) + B(326, 344, 'Tùng', 'Tung', GREEN), 400);

  /* Sơ đồ tóm tắt: bốn ô hình, mỗi ô một nhãn ngắn */
  var figMap = card(B(200, 32, 'Giữ đôi mắt khoẻ', 'Keep eyes healthy', '#1e3a8a') +
    box(8, 70, 188, 176, '#fff', GREEN) + head(56, 124, 1) + page(160, 124) + line('M68,124 H152', GREEN, 3, ' stroke-dasharray="4 7"') + line('M56,170 H160 M56,163 V177 M160,163 V177', GREEN, 4) + B(102, 206, 'Khoảng cách', 'Distance', GREEN) +
    box(204, 70, 188, 176, '#fff', ORANGE) + clock(252, 124, 34, 4, 20) + tree(340, 172, 0.9) + B(298, 206, 'Nghỉ mắt', 'Eye breaks', ORANGE) +
    box(8, 254, 188, 176, '#fff', BLUE) + lampBook(102, 356, 0.8) + B(102, 390, 'Ánh sáng', 'Light', BLUE) +
    box(204, 254, 188, 176, '#fff', PURPLE) + sitter(270, 362, 0.62) + desk(290, 362, 72, 52) + '<path d="M322,290 Q346,268 370,290 Q346,312 322,290 Z" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.6"/><circle cx="346" cy="290" r="8" fill="' + PURPLE + '"/>' + B(298, 390, 'Tư thế, mắt', 'Posture, eyes', PURPLE), 438);

  /* Thẻ ý chính: chỉ có hình, chữ nằm ngay dưới thẻ */
  var kpDist = card(head(70, 76, 1.6) + page(312, 76) + line('M90,76 H302', GREEN, 3.5, ' stroke-dasharray="4 9"') +
    '<rect x="70" y="128" width="242" height="30" rx="5" fill="#fde68a" stroke="' + ORANGE + '" stroke-width="2.4"/>' + line('M94,130 v10 M118,130 v10 M142,130 v10 M166,130 v10 M191,130 v16 M215,130 v10 M239,130 v10 M263,130 v10 M287,130 v10', ORANGE, 2.4), 180);
  var kpBreak = card('<rect x="0" y="146" width="400" height="34" fill="#bbf7d0"/>' + clock(84, 82, 52, 4, 20) + tree(330, 152, 1.25) + sun(200, 46) + '<circle cx="222" cy="142" r="14" fill="' + RED + '"/>' + line('M210,138 q12,8 24,0', '#fff', 3), 180);
  var kpLight = card(lampBook(200, 152, 1.25), 180);
  var kpCare = card('<rect x="0" y="164" width="400" height="16" fill="#e2e8f0"/>' + sitter(116, 168, 0.95) + desk(152, 168, 108, 80) + book(208, 88, 0.75) +
    '<path d="M290,84 Q330,46 370,84 Q330,122 290,84 Z" fill="#fff" stroke="' + PURPLE + '" stroke-width="3.5"/><circle cx="330" cy="84" r="14" fill="' + PURPLE + '"/><circle cx="335" cy="79" r="4" fill="#fff"/>', 180);

  KL.registerLesson({
    id: 's3-eye-care',
    version: 2,
    minutes: 18,
    summary: {
      vi: 'Đo khoảng cách mắt – sách bằng cm, căn giờ nghỉ 20-20-20, chọn bàn ghế, ánh sáng phù hợp và nhận biết sớm dấu hiệu mỏi mắt.',
      en: 'Measure eye-to-book distance in cm, time 20-20-20 breaks, fit your desk and lighting, and spot early signs of eye strain.'
    },

    terms: [
      { vi: 'khoảng cách mắt – vở', en: 'eye-to-book distance', note: { vi: 'đo từ mắt tới mặt vở bằng thước cm; bài này dùng mốc 25 cm để luyện đo và trừ', en: 'measured from eyes to the page with a cm ruler; this lesson uses a 25 cm mark for measuring practice' } },
      { vi: 'quy tắc 20-20-20', en: '20-20-20 rule', note: { vi: 'cứ 20 phút nhìn gần thì nghỉ 20 giây, nhìn vật ở xa khoảng 6 m (mốc luyện tập)', en: 'every 20 minutes of near work, rest 20 seconds looking 6 m away (a practice mark)' } },
      { vi: 'ánh sáng thuận chiều', en: 'shadow-free light', note: { vi: 'ánh sáng chiếu từ phía không bị bàn tay viết đổ bóng lên vở', en: 'light shining from the side not blocked by your writing hand' } },
      { vi: 'dấu hiệu mỏi mắt', en: 'eye-strain signs', note: { vi: 'cảm giác cay rát, nhòe chữ, hay phải nheo mắt hoặc nhức đầu', en: 'stinging, blurry text, squinting, or headaches' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Quy tắc 20-20-20 và cách phòng cận thị cho trẻ (Bệnh viện Mắt Hà Nội 2)', en: 'The 20-20-20 rule and preventing short-sight in children (Hanoi Eye Hospital 2)' },
        url: 'https://www.youtube.com/watch?v=HigqMxWCGqQ' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Tư thế ngồi và cách cầm bút đúng cho học sinh tiểu học', en: 'Good sitting posture and pen grip for primary pupils' },
        url: 'https://www.youtube.com/watch?v=KD1IXzi7Qw8' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Kỹ năng sống: bảo vệ đôi mắt', en: 'Life skills: protecting your eyes' },
        url: 'https://www.youtube.com/watch?v=6o0FGo3fUEI' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách bảo vệ đôi mắt cho học sinh (tiếng Anh)', en: 'How to protect your eyes kids science 20-20-20' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('20 20 20 rule eye care for kids science') }
    ],

    steps: {
      hook: {
        scenario: { vi: 'Buổi chiều, Minh ngồi đọc truyện suốt một tiếng (giả sử). Truyện rất hay mà mắt Minh vẫn mỏi.', en: 'One afternoon Minh reads a story for a whole hour (assumed). The story is great, yet his eyes feel tired.' },
        figure: {
          svg: figHook,
          alt: { vi: 'Minh ngồi đọc truyện bên bàn, trên tường có đồng hồ.', en: 'Minh reads a story at a desk with a clock on the wall.' }
        },
        prompt: { vi: 'Theo con, vì sao mắt Minh mỏi?', en: 'Why do you think his eyes are tired?' },
        options: [
          { text: { vi: 'Vì quyển truyện có quá nhiều trang', en: 'Because the book has too many pages' } },
          { text: { vi: 'Vì buổi chiều thì mắt ai cũng mỏi', en: 'Because all eyes tire in the afternoon' } },
          { text: { vi: 'Vì mắt phải nhìn gần mãi không nghỉ', en: 'Because they looked close with no rest' } }
        ],
        answer: 2,
        reveal: { vi: '**Nhìn gần quá lâu làm mắt mỏi!** Bài này giúp con đo khoảng cách, chọn ánh sáng và chia giờ nghỉ mắt.', en: '**Looking close for too long tires your eyes!** This lesson helps you measure distance, choose light and plan eye breaks.' }
      },

      explore: {
        intro: {
          vi: 'Bấm lên thước cm và các nút đèn bàn để thử góc học tập rồi hoàn thành hai nhiệm vụ.',
          en: 'Tap the cm ruler and desk-lamp buttons to test study setups, then finish both tasks.'
        },
        widget: 's3-eye-care/eye-desk',
        tasks: [
          { id: 'check-dist', auto: true, text: { vi: 'Chọn một khoảng cách mắt–sách đạt mốc 25 cm trong bài.', en: 'Pick an eye-to-book distance that reaches the lesson\u2019s 25 cm mark.' } },
          { id: 'check-lamp', auto: true, text: { vi: 'Chọn cách đặt đèn không che bóng cho người viết tay phải.', en: 'Pick the shadow-free lamp setup for a right-handed writer.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đo cự li bằng cm và căn giờ nghỉ đều giúp đôi mắt học lâu vẫn thoải mái.',
            en: 'Measuring cm distance and timing breaks keeps eyes comfortable while studying.'
          } },
          { type: 'chain', title: { vi: 'Mốc 25 cm trong bài và nhịp nghỉ 20-20-20', en: 'The lesson\u2019s 25 cm mark and 20-20-20 breaks' }, items: [
            { svg: picDistance, alt: { vi: 'Mắt cách vở 15 cm: gần hơn mốc 25 cm trong bài. Mắt cách vở 28 cm: xa hơn mốc đó.', en: 'Eyes 15 cm from the notebook: nearer than the lesson\u2019s 25 cm mark. Eyes 28 cm away: past that mark.' },
              text: { vi: 'So số đo với **mốc 25 cm trong bài**, chỉ là mốc luyện đo.', en: 'Compare with **the lesson\u2019s 25 cm mark**, only a practice mark.' } },
            { svg: picBreak, alt: { vi: 'Bạn nhỏ đọc sách 20 phút, rồi nhìn cái cây ở xa 6 m trong 20 giây.', en: 'A child reads for 20 minutes, then looks at a tree 6 m away for 20 seconds.' },
              text: { vi: 'Cứ **20 phút** nhìn gần, nghỉ **20 giây** nhìn xa **6 m** (AAO 2025).', en: 'Per AAO (2025), every **20 minutes** near, rest **20 seconds** looking **6 m** away.' } }
          ] },
          { type: 'check', question: { id: 's3ec-c1', type: 'mcq',
            prompt: { vi: 'Bốn bạn đo khoảng cách mắt–vở (giả sử). Cô muốn nhắc bạn có mắt gần vở nhất. Đó là bạn nào?', en: 'Four friends measure eye-to-book distance (assumed). The teacher will remind the one whose eyes are closest to the book. Who is it?' },
            options: [
              { text: { vi: 'An: 14 cm', en: 'An: 14 cm' }, correct: true, feedback: { vi: 'Đúng! 14 cm nhỏ nhất nên mắt An gần vở nhất.', en: 'Right! 14 cm is smallest, so An\u2019s eyes are closest.' } },
              { text: { vi: 'Bình: 19 cm', en: 'Binh: 19 cm' }, feedback: { vi: '19 cm chưa phải số đo nhỏ nhất. Con so lại cả bốn bạn nhé.', en: '19 cm is not the smallest distance. Compare all four pupils again.' } },
              { text: { vi: 'Chi: 26 cm', en: 'Chi: 26 cm' }, feedback: { vi: '26 cm chưa phải số nhỏ nhất; số càng lớn thì mắt càng xa vở.', en: '26 cm is not the smallest number; a larger number means further from the book.' } },
              { text: { vi: 'Dũng: 29 cm', en: 'Dung: 29 cm' }, feedback: { vi: '29 cm là số lớn nhất, nên mắt Dũng xa vở nhất chứ không phải gần nhất.', en: '29 cm is the biggest, so Dung\u2019s eyes are the farthest, not the closest.' } }
            ],
            explain: { vi: '14 cm bé hơn 19 cm, 26 cm và 29 cm, nên mắt An gần vở nhất. Số đo này chỉ cho biết khoảng cách, chưa cho biết lưng thẳng hay cong.', en: '14 cm is less than 19 cm, 26 cm and 29 cm, so An\u2019s eyes are closest. The number only tells distance; it does not show posture.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo tự kiểm:** Nhờ người lớn đo khoảng cách mắt – vở bằng thước cm. Tư thế thì xem riêng: lưng thẳng, chân chạm sàn.',
            en: '**Quick check:** Ask an adult to measure eye-to-book distance with a cm ruler. Check posture separately: back straight, feet on the floor.'
          } },
          { type: 'check', question: { id: 's3ec-c2', type: 'mcq',
            prompt: { vi: 'Đến giờ nghỉ mắt, Nga gấp sách rồi xem điện thoại 5 phút. Mắt Nga đã được nghỉ chưa?', en: 'At eye-break time, Nga closes her book and watches a phone for 5 minutes. Have her eyes had a rest?' },
            options: [
              { text: { vi: 'Rồi, vì Nga không đọc sách nữa', en: 'Yes, because Nga stopped reading' }, feedback: { vi: 'Nga thôi đọc sách, nhưng mắt lại nhìn điện thoại.', en: 'Nga stopped reading, but her eyes moved on to a phone.' } },
              { text: { vi: 'Rồi, vì 5 phút dài hơn 20 giây', en: 'Yes, as 5 minutes beats 20 seconds' }, feedback: { vi: 'Đủ lâu, nhưng mắt vẫn phải nhìn gần suốt 5 phút.', en: 'Long enough, but her eyes looked close the whole time.' } },
              { text: { vi: 'Chưa, vì điện thoại vẫn ở gần mắt', en: 'No, because the phone is still close' }, correct: true, feedback: { vi: 'Đúng. Mắt nghỉ khi được nhìn ra xa.', en: 'Yes. Eyes rest when they look far away.' } },
              { text: { vi: 'Chưa, vì phải nghỉ đủ 20 phút', en: 'No, a break must last 20 minutes' }, feedback: { vi: '20 phút là lúc nhìn gần. Nghỉ thì chỉ cần 20 giây nhìn xa.', en: '20 minutes is the near-work time. The break needs only 20 seconds of looking far.' } }
            ],
            explain: { vi: 'Xem điện thoại vẫn là nhìn gần. Muốn mắt nghỉ, con nhìn ra xa.', en: 'Watching a phone is still looking close. To rest your eyes, look far away.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Bốn ô hình: khoảng cách mắt tới vở, đồng hồ và cái cây khi nghỉ mắt, đèn soi vở, bạn nhỏ ngồi học và con mắt.', en: 'Four picture boxes: eye-to-book distance, a clock and a tree for eye breaks, a lamp over a book, a child at a desk and an eye.' },
          caption: { vi: 'Những thói quen cốt lõi giúp bảo vệ đôi mắt khỏe khi học tập.', en: 'Core habits that protect healthy eyes while studying.' }
        },
        keyPoints: [
          { svg: kpDist, alt: { vi: 'Thước cm đặt giữa mắt bạn nhỏ và quyển vở.', en: 'A cm ruler between a child\u2019s eyes and a notebook.' },
            text: { vi: 'Đo khoảng cách mắt – vở bằng cm.', en: 'Measure eye-to-book cm distance.' } },
          { svg: kpBreak, alt: { vi: 'Đồng hồ, bên cạnh là sân có nắng, cây xanh và quả bóng.', en: 'A clock beside a sunny yard with a tree and a ball.' },
            text: { vi: 'Căn giờ nghỉ mắt và chơi ngoài trời.', en: 'Time eye breaks and play outdoors.' } },
          { svg: kpLight, alt: { vi: 'Đèn bàn soi xuống quyển vở mở.', en: 'A desk lamp shining on an open book.' },
            text: { vi: 'Để ý ánh sáng ở góc học.', en: 'Check the light at your desk.' } },
          { svg: kpCare, alt: { vi: 'Bạn nhỏ ngồi thẳng bên bàn học, bên cạnh là hình con mắt.', en: 'A child sits up straight at a desk; beside it is an eye.' },
            text: { vi: 'Để ý tư thế ngồi và đôi mắt.', en: 'Mind how you sit and how your eyes feel.' } }
        ],
        links: [
          { lesson: 's3-nervous', note: { vi: 'Bài Cơ quan thần kinh ôn lại cách mắt gửi tín hiệu hình ảnh về não.', en: 'Nervous system reviews how eyes send visual signals to the brain.' } },
          { lesson: 's3-sleep-hours', note: { vi: 'Bài Ngủ mấy giờ cùng luyện kỹ năng xem đồng hồ và tính số phút trong ngày.', en: 'Sleep hours also practices reading clocks and counting minutes in a day.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3ec-p1', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Lan viết bằng tay trái. Lan nên đặt đèn bàn ở đâu để trang vở sáng rõ?', en: 'Lan writes with her left hand. Where should she put the desk lamp so the page is well lit?' },
            options: [
              { text: { vi: 'Bên trái, ngay cạnh tay cầm bút', en: 'On the left, next to her pen hand' }, feedback: { vi: 'Tay trái của Lan sẽ che đèn, chữ nằm trong bóng tối.', en: 'Lan’s left hand blocks the lamp and shades her writing.' } },
              { text: { vi: 'Bên phải, phía tay không cầm bút', en: 'On the right, away from her pen' }, correct: true, feedback: { vi: 'Đúng. Ánh sáng tới trang vở mà không bị tay che.', en: 'Yes. The light reaches the page without her hand in the way.' } },
              { text: { vi: 'Sau lưng, chiếu qua vai xuống vở', en: 'Behind her, shining over a shoulder' }, feedback: { vi: 'Đầu và vai Lan sẽ che mất ánh sáng.', en: 'Lan’s head and shoulders block the light.' } },
              { text: { vi: 'Bên nào cũng được, miễn đèn sáng', en: 'Either side, if the lamp is bright' }, feedback: { vi: 'Đèn sáng mà đặt sai bên thì tay vẫn đổ bóng.', en: 'Even a bright lamp on the wrong side leaves a hand shadow.' } }
            ],
            explain: { vi: 'Đèn đặt ở phía không cầm bút thì tay không che mất ánh sáng.', en: 'Put the lamp on the side away from your writing hand so the hand does not block the light.' } },

          { id: 's3ec-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Nhiều bác sĩ mắt khuyên trẻ em chơi ngoài trời khoảng 2 giờ (120 phút) mỗi ngày để giảm nguy cơ cận thị. Hôm nay Lan chơi ngoài sân 45 phút buổi sáng và 50 phút buổi chiều (giả sử). Lan cần ra ngoài thêm bao nhiêu phút nữa mới đủ?', en: 'Many eye doctors advise children to play outdoors about 2 hours (120 minutes) a day to lower the risk of short-sightedness. Today Lan played outside 45 minutes in the morning and 50 minutes in the afternoon (assumed). How many more minutes does Lan need outdoors?' },
            answer: 25, tolerance: 0, unit: { vi: 'phút', en: 'min' },
            commonErrors: [
              { value: 95, feedback: { vi: '95 phút là số Lan đã chơi; còn phải so với 120 phút.', en: '95 minutes is what Lan already played; compare it with 120 minutes.' } },
              { value: 75, feedback: { vi: 'Con mới trừ buổi sáng. Hãy cộng cả hai buổi rồi mới so với 120.', en: 'You only subtracted the morning. Add both sessions, then compare with 120.' } }
            ],
            wrongFeedback: { vi: 'Cộng hai buổi Lan đã chơi, rồi xem còn thiếu bao nhiêu để đủ 120 phút.', en: 'Add the two sessions Lan played, then see how much is missing to reach 120 minutes.' },
            explain: { vi: '45 + 50 = 95 phút; 120 − 95 = 25 phút. Chơi ngoài trời đủ lâu giúp mắt nhìn xa và có ánh sáng tự nhiên, giúp phòng cận thị (khuyến cáo của nhiều hội nhãn khoa, ví dụ Hội Nhãn khoa Nhi Hoa Kỳ AAPOS).', en: '45 + 50 = 95 minutes; 120 − 95 = 25 minutes. Enough outdoor time lets eyes look far in daylight, which helps prevent short-sightedness (advice from many eye-care groups, e.g. AAPOS).' } },

          { id: 's3ec-p3', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Bàn học của Minh cạnh cửa sổ. Buổi trưa, nắng chiếu thẳng xuống trang vở trắng, rất chói. Minh nên làm gì?', en: 'Minh’s desk is by a window. At noon the sun shines straight onto his white page and it glares. What should he do?' },
            options: [
              { text: { vi: 'Viết tiếp, vì càng sáng càng tốt', en: 'Keep writing; brighter is better' }, feedback: { vi: 'Sáng quá cũng làm mắt chói và mỏi.', en: 'Too much light also dazzles and tires your eyes.' } },
              { text: { vi: 'Đóng rèm thật kín, học trong tối', en: 'Shut thick curtains, work in the dark' }, feedback: { vi: 'Từ quá sáng thành quá tối, mắt vẫn mệt.', en: 'That goes from too bright to too dark; eyes still tire.' } },
              { text: { vi: 'Kéo rèm mỏng cho nắng dịu bớt', en: 'Draw a thin curtain to soften it' }, correct: true, feedback: { vi: 'Đúng. Trang vở vẫn sáng mà không chói.', en: 'Yes. The page stays light without the glare.' } },
              { text: { vi: 'Đeo kính râm rồi ngồi viết tiếp', en: 'Put on sunglasses and keep writing' }, feedback: { vi: 'Kính râm làm chữ tối đi, khó nhìn hơn.', en: 'Sunglasses darken the words and make them harder to see.' } }
            ],
            explain: { vi: 'Quá tối hay quá chói đều làm mắt mỏi. Ánh sáng dịu là vừa.', en: 'Too dark or too bright both tire your eyes. Soft light is best.' } },

          { id: 's3ec-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Mắt Khôi cách vở 12 cm. Khôi ngồi lại, mắt xa vở thêm 6 cm (giả sử). Còn thiếu mấy cm nữa mới tới mốc 25 cm trong bài?', en: 'Khoi’s eyes are 12 cm from the notebook. Khoi sits back and they move 6 cm farther away (assumed). How many more cm to reach this lesson’s 25 cm mark?' },
            answer: 7, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 13, feedback: { vi: 'Con lấy 25 − 12. Khôi đã lùi thêm 6 cm rồi.', en: 'You did 25 − 12, but Khoi has already moved 6 cm.' } },
              { value: 18, feedback: { vi: '18 cm là khoảng cách bây giờ. Còn thiếu bao nhiêu để tới 25?', en: '18 cm is the distance now. How much is missing to 25?' } },
              { value: 19, feedback: { vi: 'Con lấy 25 − 6, quên 12 cm lúc đầu.', en: 'You did 25 − 6 and forgot the first 12 cm.' } }
            ],
            wrongFeedback: { vi: 'Tìm khoảng cách bây giờ trước, rồi so với mốc.', en: 'First find the distance now, then compare it with the mark.' },
            explain: { vi: '12 + 6 = 18 (cm); 25 − 18 = 7 (cm). Mắt Khôi cần xa vở thêm 7 cm để tới mốc 25 cm trong bài.', en: '12 + 6 = 18 cm; 25 − 18 = 7 cm. Khoi’s eyes need 7 cm more to reach this lesson’s 25 cm mark.' } },

          { id: 's3ec-p5', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Chữ trên máy tính bảng nhỏ, Nam đưa máy sát mặt và nói: "Càng gần càng rõ, mắt càng khoẻ!" Con khuyên Nam thế nào?', en: 'The words on a tablet are small. Nam holds it right up to his face and says, "Closer is clearer and better for my eyes!" What do you advise?' },
            options: [
              { text: { vi: 'Phóng to chữ và để máy ra xa hơn', en: 'Make the words bigger, hold it farther' }, correct: true, feedback: { vi: 'Đúng. Chữ to thì để xa vẫn đọc được.', en: 'Yes. Bigger words can be read from farther away.' } },
              { text: { vi: 'Cứ để gần, chỉ cần giảm độ sáng', en: 'Keep it close, just dim the screen' }, feedback: { vi: 'Giảm sáng thì mắt vẫn phải nhìn quá gần.', en: 'Dimming it still leaves your eyes looking too close.' } },
              { text: { vi: 'Cứ để gần, miễn là xem thật nhanh', en: 'Keep it close, just read very fast' }, feedback: { vi: 'Đọc nhanh thì mắt vẫn phải nhìn quá gần.', en: 'Reading fast still means looking too close.' } },
              { text: { vi: 'Tắt đèn phòng để chữ hiện rõ hơn', en: 'Turn off the lights to see it better' }, feedback: { vi: 'Phòng tối làm màn hình chói hơn. Con vẫn bật đèn nhé.', en: 'A dark room makes the screen glare. Keep a light on.' } }
            ],
            explain: { vi: 'Chữ nhỏ thì phóng to, đừng đưa máy sát mắt.', en: 'If words are small, enlarge them; do not bring the screen to your eyes.' } },

          { id: 's3ec-p6', type: 'mcq', kind: 'connect',
            figure: {
              svg: figClock,
              alt: { vi: 'Đồng hồ chỉ 7 giờ 10 phút bên quyển sách mở.', en: 'A clock showing 7:10 beside an open book.' }
            },
            prompt: { vi: 'Nối bài Ngủ mấy giờ: buổi tối Hoa bắt đầu đọc lúc 7 giờ 10 phút, cứ 20 phút nghỉ mắt một lần (giả sử). Lần nghỉ thứ hai là lúc mấy giờ?', en: 'Linking Sleep Hours: one evening Hoa starts reading at 7:10 and takes an eye break every 20 minutes (assumed). When is her second break?' },
            options: [
              { text: { vi: '7 giờ 30 phút', en: 'At 7:30' }, feedback: { vi: 'Đó là lần nghỉ thứ nhất. Con cộng thêm 20 phút nữa.', en: 'That is the first break. Add 20 more minutes.' } },
              { text: { vi: '7 giờ 50 phút', en: 'At 7:50' }, correct: true, feedback: { vi: 'Đúng. 7 giờ 10, rồi 7 giờ 30, rồi 7 giờ 50.', en: 'Yes. 7:10, then 7:30, then 7:50.' } },
              { text: { vi: '7 giờ 40 phút', en: 'At 7:40' }, feedback: { vi: 'Con cộng 30 phút. Hai lần 20 phút là 40 phút.', en: 'You added 30 minutes. Two lots of 20 make 40 minutes.' } },
              { text: { vi: '8 giờ 10 phút', en: 'At 8:10' }, feedback: { vi: 'Đó là sau ba lần 20 phút.', en: 'That is after three lots of 20 minutes.' } }
            ],
            explain: { vi: '10 + 20 + 20 = 50, nên lần nghỉ thứ hai là 7 giờ 50 phút.', en: '10 + 20 + 20 = 50, so the second break is at 7:50.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Con xem hình ba bạn (giả sử) rồi giúp mỗi bạn giữ mắt khoẻ.',
          en: 'Look at the three children (assumed) and help each one care for their eyes.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Minh định đọc truyện 80 phút. Hà ngồi học bên bàn cao, chân không chạm sàn. Tùng ngồi giữa lớp nheo mắt nhìn bảng.', en: 'Minh plans to read for 80 minutes. Ha studies at a tall table with her feet off the floor. Tung squints at the board from mid-class.' }
        },
        questions: [
          { id: 's3ec-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Minh định đọc truyện 80 phút. Cứ 20 phút Minh nghỉ mắt một lần, không tính lúc gấp sách cuối buổi. Minh cần hẹn chuông nghỉ mấy lần?', en: 'Minh plans to read for 80 minutes. He rests his eyes every 20 minutes, not counting when he closes the book at the end. How many break alarms does he need?' },
            answer: 3, tolerance: 0, unit: { vi: 'lần', en: 'breaks' },
            commonErrors: [
              { value: 4, feedback: { vi: 'Phút 80 Minh gấp sách rồi, không cần chuông nữa.', en: 'At minute 80 he closes the book, so no alarm is needed.' } },
              { value: 2, feedback: { vi: 'Con đếm lại các mốc 20 phút trước phút 80 nhé.', en: 'Count again the 20-minute marks before minute 80.' } }
            ],
            wrongFeedback: { vi: 'Vẽ một đoạn 80 phút, chia thành các phần 20 phút rồi đếm vạch ở giữa.', en: 'Draw an 80-minute line, split it into 20-minute parts and count the marks inside.' },
            explain: { vi: 'Chuông reo ở phút 20, 40 và 60. Phút 80 Minh đã gấp sách, nên cần 3 lần.', en: 'The alarm rings at minutes 20, 40 and 60. At 80 he closes the book, so he needs 3.' } },

          { id: 's3ec-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Hà học ở bàn ăn cao. Hai vai Hà phải nhô lên, chân không chạm sàn. Cách nào sửa được cả hai chỗ?', en: 'Ha studies at a tall dining table. Her shoulders are pushed up and her feet do not reach the floor. Which fix solves both?' },
            options: [
              { text: { vi: 'Lót đệm chắc lên ghế, ngồi lùi vào sâu', en: 'Put a firm cushion on, sit well back' }, feedback: { vi: 'Vai đã đỡ nhô, nhưng chân còn lơ lửng cao hơn.', en: 'Her shoulders drop, but her feet hang even higher.' } },
              { text: { vi: 'Lót đệm chắc lên ghế, kê bục dưới chân', en: 'Put a firm cushion on, add a footrest' }, correct: true, feedback: { vi: 'Đúng. Vai hạ xuống và chân có chỗ đặt.', en: 'Yes. Her shoulders drop and her feet have support.' } },
              { text: { vi: 'Ngồi ra mép ghế, duỗi cho chân chạm sàn', en: 'Sit on the edge, stretch her feet down' }, feedback: { vi: 'Chân chạm sàn nhưng vai vẫn nhô, ngồi mép ghế dễ ngã.', en: 'Her feet touch, but her shoulders stay up and she may slip.' } },
              { text: { vi: 'Kê vở lên chồng sách, giữ lưng cho thẳng', en: 'Raise the book on a stack, sit up straight' }, feedback: { vi: 'Vở cao hơn thì vai càng phải nhô.', en: 'A higher book pushes her shoulders up even more.' } }
            ],
            explain: { vi: 'Ngồi cao lên thì vai hạ xuống; có bục thì chân không lơ lửng. Nhờ người lớn kê giúp cho chắc.', en: 'Sitting higher lowers her shoulders; a footrest supports her feet. Ask an adult to set it up firmly.' } },

          { id: 's3ec-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Mấy tuần nay Tùng ngồi bàn giữa lớp nhưng hay phải nheo mắt mới nhìn rõ bảng và thỉnh thoảng nhức đầu. Tùng nên làm gì?', en: 'For weeks Tung sits mid-class yet often squints to read the board and gets headaches. What should Tung do?' },
            options: [
              { text: { vi: 'Mượn kính cận của bạn đeo thử trong lớp', en: 'Borrow a classmate’s glasses in class' }, feedback: { vi: 'Mỗi người có độ mắt khác nhau; đeo kính của người khác gây chóng mặt và hại mắt.', en: 'Every eye prescription differs; wearing someone else’s glasses harms your eyes.' } },
              { text: { vi: 'Chỉ cần xin cô cho lên ngồi bàn đầu lớp', en: 'Just ask to sit in the front row instead' }, feedback: { vi: 'Ngồi gần thì đỡ nheo, nhưng chưa biết mắt bị làm sao. Tùng vẫn cần đi khám.', en: 'Sitting closer helps a little, but Tung still does not know what is wrong. An eye check is needed.' } },
              { text: { vi: 'Báo bố mẹ hoặc thầy cô để đi khám mắt', en: 'Tell parents or teacher for an eye exam' }, correct: true, feedback: { vi: 'Chuẩn! Hay nheo mắt nhìn bảng và nhức đầu là dấu hiệu cần bác sĩ chuyên khoa mắt kiểm tra sớm.', en: 'Spot on! Frequent squinting at the board and headaches need a prompt professional eye check.' } },
              { text: { vi: 'Tự mua một lọ thuốc nhỏ mắt về dùng thử', en: 'Buy any eye drops to try on his own' }, feedback: { vi: 'Không tự ý mua hay nhỏ thuốc khi chưa có chỉ định của bác sĩ và người lớn.', en: 'Never buy or use eye drops without an adult and doctor’s guidance.' } }
            ],
            explain: { vi: 'Khi thường xuyên phải nheo mắt nhìn bảng hoặc nhức đầu, học sinh cần báo ngay bố mẹ hoặc thầy cô để đi khám mắt sớm tại cơ sở y tế.', en: 'Frequent squinting at the board or headaches should be reported promptly to parents or teachers for an eye exam.' } }
        ],
        mission: {
          vi: 'Tối nay con hãy nhờ người lớn dùng thước cm đo khoảng cách mắt–vở của con rồi so với mốc 25 cm trong bài, kiểm tra xem bàn chân ngồi học đã chạm sàn vững chưa và tập nghỉ 20 giây sau mỗi 20 phút học nhé.',
          en: 'Tonight ask an adult to measure your eye-to-book distance with a cm ruler and compare it with the lesson\u2019s 25 cm mark, see if your feet rest flat at your desk, and practise a 20-second far break every 20 minutes.'
        }
      },

      review: {
        cards: [
          { id: 's3ec-r1', front: { vi: 'Mắt cách vở 20 cm. Còn thiếu bao nhiêu cm để lên mốc 25 cm trong bài?', en: 'Eyes are 20 cm from the book. How many cm are missing to reach the lesson\u2019s 25 cm mark?' },
            back: { vi: '25 − 20 = 5 cm. Mốc 25 cm là mốc luyện đo của bài, không phải ranh giới an toàn chung.', en: '25 − 20 = 5 cm. The 25 cm mark is this lesson\u2019s practice mark, not a universal safe line.' } },
          { id: 's3ec-r2', front: { vi: 'Quy tắc 20-20-20 (AAO 2025) nhắc ta làm gì?', en: 'What does the 20-20-20 rule (AAO 2025) recommend?' },
            back: { vi: 'Cứ 20 phút nhìn gần thì nghỉ 20 giây, nhìn vật ở xa khoảng 6 m (mốc luyện tập dễ nhớ).', en: 'Every 20 minutes near, rest 20 seconds looking about 6 m away (an easy practice mark).' } },
          { id: 's3ec-r3', front: { vi: 'Nên đặt đèn bàn phía nào và có nên tắt đèn phòng khi xem màn hình không?', en: 'Where should a desk lamp sit, and should room lights be off with screens?' },
            back: { vi: 'Đặt đèn ngược phía tay cầm bút để tránh bóng tay; luôn bật đèn phòng sáng dịu khi xem màn hình.', en: 'Place the lamp opposite your writing hand to avoid shadows; keep gentle room light on with screens.' } },
          { id: 's3ec-r4', front: { vi: 'Tư thế ngồi học với bàn ghế vừa tầm đúng chuẩn trông như thế nào?', en: 'What does proper sitting posture with a fitted desk and chair look like?' },
            back: { vi: 'Lưng thẳng, hai bàn chân đặt phẳng vững xuống sàn (hoặc bục kê chân) và khuỷu tay ngang mặt bàn.', en: 'Back straight, both feet flat on the floor (or footrest), and elbows level with the desktop.' } },
          { id: 's3ec-r5', front: { vi: 'Khi thấy nhòe chữ, cay rát mắt hoặc hay phải nheo mắt nhìn bảng, học sinh cần làm gì?', en: 'What should a student do when text blurs, eyes sting, or squinting at the board becomes frequent?' },
            back: { vi: 'Dừng nhìn gần ngay để mắt nghỉ, không dụi mắt mạnh và nhờ người lớn đưa đi kiểm tra thị lực sớm.', en: 'Stop near work to rest, avoid rubbing eyes, and ask an adult to schedule an early vision check.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
