/* Lesson: b11-excretion — Bài tiết và cân bằng nội môi (Sinh học 11, Chương 1, Bài 13). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-excretion/balance-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function big(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function man(x, y, c) { return dot(x, y, 14, c || '#fcd9b6') + path('M' + x + ',' + (y + 14) + ' V' + (y + 52) + ' M' + (x - 18) + ',' + (y + 28) + ' H' + (x + 18) + ' M' + x + ',' + (y + 52) + ' L' + (x - 13) + ',' + (y + 76) + ' M' + x + ',' + (y + 52) + ' L' + (x + 13) + ',' + (y + 76), INK, 6); }
  function sun(x, y) { return path('M' + (x - 26) + ',' + y + ' H' + (x + 26) + ' M' + x + ',' + (y - 26) + ' V' + (y + 26) + ' M' + (x - 18) + ',' + (y - 18) + ' L' + (x + 18) + ',' + (y + 18) + ' M' + (x - 18) + ',' + (y + 18) + ' L' + (x + 18) + ',' + (y - 18), '#f59e0b', 4) + dot(x, y, 14, '#fde047'); }
  function leaf(x, y) { return '<path d="M' + (x - 34) + ',' + y + ' Q' + x + ',' + (y - 40) + ' ' + (x + 34) + ',' + y + ' Q' + x + ',' + (y + 40) + ' ' + (x - 34) + ',' + y + ' Z" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 26) + ',' + y + ' H' + (x + 26), '#15803d', 4); }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 13) + ' Q' + (x + 15) + ',' + (y + 8) + ' ' + x + ',' + (y + 11) + ' Q' + (x - 15) + ',' + (y + 8) + ' ' + x + ',' + (y - 13) + ' Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="2"/>'; }
  function tree(x, y) { return tile(x - 8, y + 24, 16, 52, '#a16207') + '<ellipse cx="' + x + '" cy="' + y + '" rx="44" ry="27" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>'; }
  function roots(x, y) { return path('M' + x + ',' + y + ' V' + (y + 66) + ' M' + x + ',' + (y + 18) + ' L' + (x - 24) + ',' + (y + 40) + ' M' + x + ',' + (y + 18) + ' L' + (x + 24) + ',' + (y + 40) + ' M' + x + ',' + (y + 40) + ' L' + (x - 16) + ',' + (y + 60) + ' M' + x + ',' + (y + 40) + ' L' + (x + 16) + ',' + (y + 60), '#a16207', 6); }
  function dots(list, c) { return list.map(function (p) { return dot(p[0], p[1], 8, c); }).join(''); }
  function tuber(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="19" fill="#d6a76a" stroke="' + INK + '" stroke-width="3"/>'; }
  function gate(x, y, open) { var d = open ? 22 : 11, r = open ? 13 : 10; return [-1, 1].map(function (k) { return '<ellipse cx="' + (x + k * d) + '" cy="' + y + '" rx="' + r + '" ry="36" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>'; }).join(''); }
  function sep(x) { return path('M' + x + ',14 V110', '#94a3b8', 3); }

  function fish(x, y) { return '<path d="M' + (x - 44) + ',' + y + ' Q' + (x - 6) + ',' + (y - 38) + ' ' + (x + 30) + ',' + y + ' L' + (x + 50) + ',' + (y - 18) + ' V' + (y + 18) + ' L' + (x + 30) + ',' + y + ' Q' + (x - 6) + ',' + (y + 38) + ' ' + (x - 44) + ',' + y + ' Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + dot(x - 28, y - 4, 4, '#fff') + path('M' + (x - 12) + ',' + (y - 13) + ' Q' + (x - 4) + ',' + y + ' ' + (x - 12) + ',' + (y + 13), '#dc2626', 4); }
  function worm(x, y) { return path('M' + (x - 40) + ',' + (y + 8) + ' Q' + (x - 20) + ',' + (y - 22) + ' ' + x + ',' + y + ' Q' + (x + 20) + ',' + (y + 22) + ' ' + (x + 40) + ',' + (y - 8), '#f472b6', 14); }
  function lungs(x, y) { return [-1, 1].map(function (k) { return '<ellipse cx="' + (x + k * 23) + '" cy="' + (y + 10) + '" rx="18" ry="32" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>'; }).join('') + path('M' + x + ',' + (y - 44) + ' V' + (y - 14) + ' M' + x + ',' + (y - 14) + ' L' + (x - 17) + ',' + y + ' M' + x + ',' + (y - 14) + ' L' + (x + 17) + ',' + y, INK, 5); }
  function sacs(x, y) { return [[0, -16], [-15, -2], [15, -2], [-8, 15], [9, 15]].map(function (p) { return dot(x + p[0], y + p[1], 12, '#fda4af'); }).join(''); }
  function insect(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="48" ry="22" fill="#bef264" stroke="' + INK + '" stroke-width="3"/>' + [-26, 0, 26].map(function (d) { return dot(x + d, y + 14, 4, INK) + path('M' + (x + d) + ',' + (y + 12) + ' V' + (y - 10), '#0369a1', 4); }).join(''); }

  function germ(x, y, r) { var k = r * 1.6, d = k * 0.7; return path('M' + (x - k) + ',' + y + ' H' + (x + k) + ' M' + x + ',' + (y - k) + ' V' + (y + k) + ' M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), '#7c3aed', 4) + dot(x, y, r, '#a78bfa'); }
  function wye(x, y) { return path('M' + x + ',' + (y + 18) + ' V' + y + ' L' + (x - 12) + ',' + (y - 13) + ' M' + x + ',' + y + ' L' + (x + 12) + ',' + (y - 13), '#0369a1', 6); }
  function needle(x, y) { return tile(x, y - 11, 60, 22, '#bae6fd') + path('M' + (x + 60) + ',' + y + ' H' + (x + 92), INK, 4) + path('M' + (x - 18) + ',' + y + ' H' + x + ' M' + (x - 18) + ',' + (y - 12) + ' V' + (y + 12), INK, 5); }

  function kidney(x, y, k) { return '<path d="M' + (x - 7 * k) + ',' + (y - 34) + ' C' + (x + 27 * k) + ',' + (y - 42) + ' ' + (x + 27 * k) + ',' + (y + 42) + ' ' + (x - 7 * k) + ',' + (y + 34) + ' C' + (x - 19 * k) + ',' + (y + 22) + ' ' + x + ',' + (y + 14) + ' ' + x + ',' + y + ' C' + x + ',' + (y - 14) + ' ' + (x - 19 * k) + ',' + (y - 22) + ' ' + (x - 7 * k) + ',' + (y - 34) + ' Z" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>'; }
  function glass(x, y, c) { return path('M' + (x - 22) + ',' + (y - 32) + ' L' + (x - 15) + ',' + (y + 32) + ' H' + (x + 15) + ' L' + (x + 22) + ',' + (y - 32), INK, 4) + '<path d="M' + (x - 17) + ',' + (y - 6) + ' H' + (x + 17) + ' L' + (x + 13) + ',' + (y + 28) + ' H' + (x - 13) + ' Z" fill="' + c + '"/>'; }

  var figHook = card(path('M14,50 Q34,32 54,50 Q74,68 94,50 Q114,32 134,50 M14,82 Q34,64 54,82 Q74,100 94,82 Q114,64 134,82', '#0284c7', 7) + glass(196, 62, '#7dd3fc') + big(330, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figWaste = card(lungs(56, 62) + sep(118) + kidney(176, 62, 1) + sep(238) + path('M262,84 H380', '#fcd9b6', 30) + drop(290, 40) + drop(322, 32) + drop(354, 40), 124);
  var figUrea = card(big(60, 72, 'NH₃', RED, 30) + go(104, 62, 142, 62, INK) + '<path d="M156,44 Q210,14 256,50 Q236,96 176,92 Q152,76 156,44 Z" fill="#9a3412" stroke="' + INK + '" stroke-width="3"/>' + go(268, 62, 302, 62, INK) + dots([[326, 40], [354, 60], [330, 84]], '#fde047'), 124);

  /* learning part 2 */
  var figFilter = card('<circle cx="74" cy="56" r="30" fill="#fecaca" stroke="' + INK + '" stroke-width="3"/>' + path('M54,46 Q74,30 90,48 Q96,68 74,72 Q56,70 62,58', '#ef4444', 5) + go(112, 56, 158, 56, BLUE) + dots([[182, 36], [204, 58], [180, 80], [226, 36], [228, 82]], '#7dd3fc') + dots([[264, 48], [264, 76]], '#fde047') + big(334, 73, '170 L', INK, 27), 124);
  var figBack = card(path('M24,40 H290', '#ef4444', 13) + path('M24,96 H376', '#f59e0b', 13) + go(80, 86, 80, 54, BLUE) + go(150, 86, 150, 54, BLUE) + go(220, 86, 220, 54, BLUE) + drop(340, 60), 124);
  var figUrine = card(big(80, 73, '170 L', INK, 27) + go(136, 62, 184, 62, INK) + drop(230, 62) + big(316, 73, '2 L', INK, 27), 124);

  /* learning part 3 */
  var figLoop = card(path('M20,62 H380', '#16a34a', 4) + path('M24,62 Q56,2 88,62 Q112,106 136,62 Q156,26 176,62 Q192,90 208,62 Q222,44 236,62 H372', RED, 5), 124);
  var figSugar = card(go(60, 100, 60, 26, RED) + big(118, 73, '+', INK, 30) + '<path d="M150,46 Q198,18 240,52 Q222,94 168,90 Q146,76 150,46 Z" fill="#9a3412" stroke="' + INK + '" stroke-width="3"/>' + big(272, 73, '−', INK, 30) + go(330, 26, 330, 100, BLUE), 126);
  var figWater = card(glass(50, 62, '#7dd3fc') + go(88, 62, 126, 62, BLUE) + kidney(160, 62, 1) + go(200, 62, 236, 62, '#f59e0b') + dot(272, 62, 20, '#fef9c3') + dot(336, 62, 20, '#d97706'), 124);

  /* questions */
  var figC1 = card(tile(24, 40, 96, 44, '#fca5a5') + dot(44, 62, 7, '#fff') + go(134, 62, 176, 62, INK) + dots([[202, 46], [228, 62], [202, 80]], '#fde047') + big(330, 84, '?', RED, 54), 126);
  var figC2 = card(kidney(60, 62, 1) + go(100, 62, 142, 62, '#f59e0b') + dots([[172, 46], [200, 46], [172, 78], [200, 78]], '#fff') + big(330, 84, '?', RED, 54), 126);
  var figP1 = card(path('M20,52 H160', '#fcd9b6', 26) + drop(50, 88) + drop(90, 96) + drop(130, 88) + big(226, 73, 'O₂', INK, 28) + big(330, 84, '?', RED, 54), 126);
  var figP2 = card(sun(46, 46) + path('M90,30 Q104,46 90,62 Q76,78 90,94 M120,30 Q134,46 120,62 Q106,78 120,94', '#38bdf8', 6) + dot(206, 62, 22, '#b45309') + big(330, 84, '?', RED, 54), 126);
  var figP3 = card(dot(50, 62, 20, '#fcd9b6') + path('M84,46 L96,54 L84,62 L96,70 L84,78 M108,46 L120,54 L108,62 L120,70 L108,78', BLUE, 5) + big(206, 73, '18 °C', BLUE, 27) + big(330, 84, '?', RED, 54), 126);
  var figP4 = card(big(76, 73, '180 L', INK, 28) + go(136, 62, 184, 62, INK) + big(232, 73, '99%', BLUE, 28) + big(340, 84, '?', RED, 54), 126);
  var figP5 = card('<circle cx="66" cy="62" r="32" fill="#fecaca" stroke="' + INK + '" stroke-width="3"/>' + path('M46,52 Q66,36 82,54 Q88,74 66,78 Q48,76 54,64', '#ef4444', 5) + sep(130) + path('M196,84 V108', '#f59e0b', 9) + dot(196, 56, 30, '#fde047') + sep(262) + path('M284,62 H378', '#ef4444', 15), 124);
  var figP6 = card(kidney(50, 62, 1) + big(142, 73, '5 L', RED, 29) + big(240, 73, '180 L', INK, 27) + big(346, 84, '?', RED, 54), 126);
  var figA1 = card(drop(44, 62) + drop(74, 40) + drop(74, 84) + glass(140, 62, '#e0f2fe') + big(228, 73, '1 L', INK, 28) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(24, 26, 96, 70, '#e2e8f0') + big(73, 71, '26 °C', INK, 24) + path('M150,40 H190 M150,62 H206 M150,84 H190', '#38bdf8', 6) + big(330, 84, '?', RED, 54), 126);
  var figA3 = card(kidney(44, 62, 1) + tile(110, 36, 46, 52, '#bbf7d0') + dots([[190, 46], [218, 62], [190, 80]], '#fff') + big(330, 84, '?', RED, 54), 126);
  var figSummary = card(kidney(50, 62, 1) + sep(108) + path('M126,62 H266', '#16a34a', 4) + path('M130,62 Q154,14 178,62 Q198,98 218,62 Q230,42 242,62 H264', RED, 5) + sep(284) + glass(338, 62, '#7dd3fc'), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-excretion',
    version: 1,
    minutes: 45,
    summary: q('Tế bào con sống trong một biển nhỏ có độ mặn, độ ngọt, độ ấm gần như không đổi. Thận lọc cái biển ấy hàng chục lần mỗi ngày để giữ nó như vậy.', 'Your cells live in a small inner sea whose salt, sugar and warmth hardly change. The kidneys filter that sea dozens of times a day to keep it so.'),
    terms: [q('bài tiết', 'excretion'), q('nephron', 'nephron'), q('cân bằng nội môi', 'homeostasis'), q('liên hệ ngược', 'negative feedback')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh 11, Bài 13: Bài tiết và cân bằng nội môi', 'Grade 11 biology: excretion and homeostasis (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9-EmyhT2BHU' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Hệ bài tiết và nephron (tiếng Anh)', 'The excretory system and the nephron'), url: 'https://www.youtube.com/watch?v=q5qaGHfdmYM' }
    ],
    steps: {
      hook: {
        scenario: q('Người đi biển lạc nhiều ngày, xung quanh toàn nước. Ai cũng dặn: khát mấy cũng đừng uống nước biển.', 'Sailors adrift for days are surrounded by water. Everyone warns them: however thirsty, never drink the sea.'),
        prompt: q('Uống nước biển vào thì sao?', 'What happens if they drink it?'),
        figure: { svg: figHook, alt: q('Sóng biển, cốc nước và dấu hỏi.', 'Sea waves, a glass of water and a question mark.') },
        options: [
          { text: q('Đỡ khát được vài giờ', 'It eases thirst for some hours') },
          { text: q('Không sao, chỉ hơi mặn', 'Nothing, it is just salty') },
          { text: q('Cơ thể mất nước nhiều hơn', 'The body loses even more water') }
        ],
        answer: 2,
        reveal: q('Nước tiểu của người không đặc muối bằng nước biển. Muốn thải hết muối trong một cốc nước biển, thận phải dùng hơn một cốc nước. Càng uống càng khô.', 'Human urine cannot get as salty as the sea. To flush out the salt from one glass of seawater, the kidneys must spend more than one glass of water. The more you drink, the drier you get.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-excretion/balance-lab',
        tasks: [
          { id: 'b11xc-t1', auto: true, text: q('Mở Ra lối nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way out. Get 4 cases right on the first guess.') },
          { id: 'b11xc-t2', auto: true, text: q('Mở Kéo về chuẩn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Back to the set point. Get 4 cases right on the first guess.') },
          { id: 'b11xc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: phân có phải là chất bài tiết không, vì sao?', 'Answer for yourself, then tick: is solid waste from the gut excretion, and why?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Rác của tế bào', 'Waste from cells'),
            items: [
              { svg: figWaste, alt: q('Phổi, thận và da có mồ hôi.', 'Lungs, a kidney and sweating skin.'), text: q('**Bài tiết** là thải chất thừa, chất độc do tế bào làm ra. Phổi thải CO₂, thận thải nước tiểu, da thải mồ hôi.', '**Excretion** removes surplus and poisons made by cells. Lungs pass out CO₂, kidneys urine, skin sweat.') },
              { svg: figUrea, alt: q('NH₃ vào gan, ra thành urea.', 'NH₃ enters the liver and leaves as urea.'), text: q('Đạm thừa bị phá ra NH₃ rất độc. Gan đổi nó thành **urea** ít độc hơn, rồi máu chở tới thận.', 'Spare protein breaks down to very toxic NH₃. The liver turns it into milder **urea**, which blood carries to the kidneys.') }
            ]
          },
          { type: 'check', question: mc('b11xc-c1', 'predict',
            q('Một bạn tập tạ ăn thịt gấp ba ngày thường, cơ thể không dùng hết. Thứ gì trong nước tiểu tăng rõ nhất?', 'A weightlifter eats three times the usual meat, more than the body can use. What rises most in the urine?'),
            [
              [q('Đạm nguyên vẹn từ miếng thịt', 'Whole protein from the meat'), q('Đạm đi vào máu ở dạng nào sau khi tiêu hoá?', 'In what form does protein enter blood after digestion?')],
              [q('Urea do gan làm ra', 'Urea made by the liver'), q('Thận bận hơn, nên cần uống thêm nước.', 'The kidneys work harder, so more water is needed.'), true],
              [q('CO₂ dạng bọt khí', 'CO₂ as bubbles of gas'), q('Khí ấy ra bằng lối nào?', 'By which way does that gas leave?')],
              [q('Chất béo nổi trên mặt', 'Fat floating on top'), q('Mỡ thừa được cất ở đâu?', 'Where is spare fat stored?')]
            ],
            q('Cơ thể không có kho chứa đạm. Ăn dư thì phần chứa nitơ thành rác, phần còn lại bị đốt hoặc hoá mỡ.', 'The body has no store for protein. Of any surplus, the nitrogen part becomes waste and the rest is burnt or turned to fat.'),
            { svg: figC1, alt: q('Miếng thịt và các hạt vàng.', 'A piece of meat and yellow dots.') }) },
          {
            type: 'chain',
            title: q('Thận lọc hai bước', 'The two-step kidney'),
            items: [
              { svg: figFilter, alt: q('Búi mạch lọc ra nước và chất tan, 170 L.', 'A knot of vessels filters water and small stuff, 170 L.'), text: q('Mỗi thận có khoảng một triệu **nephron**. Bước một: áp lực máu ép nước, chất nhỏ qua **cầu thận**; tế bào, protein ở lại.', 'Each kidney has about a million **nephrons**. Step one: blood pressure squeezes water and small molecules through the **glomerulus**. Cells and protein stay.') },
              { svg: figBack, alt: q('Ba mũi tên đưa chất từ ống thận về mạch máu.', 'Three arrows take things from the tubule back to blood.'), text: q('Bước hai: **ống thận** lấy lại toàn bộ glucose, phần lớn nước và muối. Rác thì bị bỏ lại trong ống.', 'Step two: the **tubule** takes back all the glucose and most water and salts. Waste is left in the tube.') },
              { svg: figUrine, alt: q('170 L còn 2 L.', '170 L becomes 2 L.'), text: q('Lọc khoảng 170 lít mỗi ngày mà chỉ thải chừng 1 tới 2 lít nước tiểu. Gần hết đã được lấy lại.', 'About 170 litres are filtered a day, yet just 1 to 2 litres leave as urine. Nearly all is taken back.') }
            ]
          },
          { type: 'check', question: mc('b11xc-c2', 'explain',
            q('Người bệnh tiểu đường có đường trong nước tiểu, kiến bu lại. Thận họ vẫn tốt. Vì sao đường lọt ra?', 'A person with diabetes has sugar in the urine and ants gather. The kidneys are still fine. Why does sugar escape?'),
            [
              [q('Thận của họ tự làm ra đường mới', 'Their kidneys are making new sugar'), q('Đường ấy có trong máu trước khi tới thận không?', 'Was that sugar in blood before it reached the kidney?')],
              [q('Đường của họ to, không lọc được', 'Their sugar is too big to be filtered'), q('Không lọc được thì có ra ngoài không?', 'If it cannot be filtered, could it come out?')],
              [q('Đường nhiều quá, ống thận lấy lại không kịp', 'There is too much for the tubule to take back'), q('Các “cửa” lấy đường đều đã bận.', 'All the sugar “doors” are busy.'), true],
              [q('Họ uống quá nhiều nước nên đường trôi', 'They drink so much that sugar washes out'), q('Khát nhiều là nguyên nhân hay hậu quả?', 'Is great thirst the cause or the result?')]
            ],
            q('Đường kéo nước theo nên họ tiểu nhiều, khát nhiều, sụt cân. Thấy ba dấu hiệu này cùng lúc thì nên đi đo đường máu.', 'Sugar drags water along, so they pass more urine, feel thirsty and lose weight. If you see these three together, get blood sugar tested.'),
            { svg: figC2, alt: q('Thận và các viên đường.', 'A kidney and sugar lumps.') }) },
          {
            type: 'chain',
            title: q('Kéo về mức chuẩn', 'Back to the set point'),
            items: [
              { svg: figLoop, alt: q('Đường đỏ dao động nhỏ dần quanh vạch xanh.', 'A red curve swings less and less around a green line.'), text: q('**Cân bằng nội môi**: hễ lệch khỏi mức chuẩn thì cơ thể đẩy ngược lại. Cách tự sửa này gọi là **liên hệ ngược**.', '**Homeostasis**: whenever a level drifts from its set point, the body pushes back. This self-correction is **negative feedback**.') },
              { svg: figSugar, alt: q('Mũi tên đỏ lên, gan, mũi tên xanh xuống.', 'A red arrow up, the liver, a blue arrow down.'), text: q('Đường máu cao: tuỵ tiết **insulin**, đường vào tế bào và vào kho ở gan. Đường máu thấp: **glucagon** gọi gan mở kho.', 'High sugar: the pancreas releases **insulin**, sending sugar into cells and liver stores. Low sugar: **glucagon** tells the liver to open them.') },
              { svg: figWater, alt: q('Cốc nước, thận, nước tiểu nhạt và đậm.', 'A glass, a kidney, pale and dark urine.'), text: q('Thiếu nước: não tiết **ADH**, thận giữ nước, nước tiểu vàng đậm. Uống đủ: ADH giảm, nước tiểu nhạt màu.', 'Short of water: the brain releases **ADH**, the kidneys save water, urine turns dark. Drink enough and ADH falls; urine is pale.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Mức chuẩn không phải một con số cứng. Thân nhiệt thấp nhất lúc gần sáng, đường máu nhích lên sau bữa ăn; đó đều là bình thường.', 'A set point is not one rigid number. Body heat dips before dawn and sugar rises after meals; both are normal.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Thận, đường dao động về vạch chuẩn, cốc nước.', 'A kidney, a curve settling on its line, a glass of water.') },
        keyPoints: [
          { svg: figWaste, alt: q('Ba lối ra.', 'Three ways out.'), text: q('Phổi, thận, da cùng thải rác do tế bào làm ra.', 'Lungs, kidneys and skin all remove waste made by cells.') },
          { svg: figBack, alt: q('Lấy lại.', 'Taking back.'), text: q('Thận lọc gần hết mọi thứ nhỏ, rồi lấy lại thứ cần dùng.', 'Kidneys filter nearly everything small, then take back what is needed.') },
          { svg: figLoop, alt: q('Dao động về chuẩn.', 'Settling to the set point.'), text: q('Lệch chỗ nào, cơ thể đẩy ngược lại chỗ đó.', 'Wherever it drifts, the body pushes the other way.') }
        ],
        links: [
          { lesson: 'b11-circulation', note: q('Huyết áp là lực ép nước qua cầu thận.', 'Blood pressure is what pushes water through the glomerulus.') },
          { lesson: 'b11-digestion', note: q('Đạm thừa từ bữa ăn thành urea.', 'Spare protein from meals becomes urea.') }
        ]
      },
      practice: {
        questions: [
          mc('b11xc-p1', 'find-error',
            q('Một quảng cáo viết: “Xông hơi cho ra mồ hôi là thải hết chất độc khỏi máu.” Câu này sai ở đâu?', 'An advert says: “A sauna makes you sweat all the toxins out of your blood.” What is wrong?'),
            [
              [q('Xông hơi không làm người ta ra mồ hôi', 'A sauna does not make anyone sweat'), q('Con đã vào phòng nóng ẩm bao giờ chưa?', 'Have you ever been in a hot steamy room?')],
              [q('Máu của người khoẻ không có chất thải', 'Healthy blood holds no waste'), q('Tế bào người khoẻ có làm ra CO₂ và urea không?', 'Do healthy cells make CO₂ and urea?')],
              [q('Mồ hôi thật ra chỉ gồm oxygen lỏng', 'Sweat is really just liquid oxygen'), q('Liếm môi lúc chạy thấy vị gì?', 'What do your lips taste of when you run?')],
              [q('Mồ hôi chủ yếu là nước và muối', 'Sweat is mostly water and salt'), q('Lọc chất độc là việc của gan và thận.', 'Clearing toxins is work for liver and kidneys.'), true]
            ],
            q('Xông hơi có thể dễ chịu, nhưng mất nhiều nước. Người huyết áp thấp, đang sốt hay vừa uống rượu thì không nên xông.', 'A sauna can feel good, but it costs you water. People with low blood pressure, a fever or alcohol in them should stay out.'),
            { svg: figP1, alt: q('Da và các giọt mồ hôi.', 'Skin and drops of sweat.') }),
          mc('b11xc-p2', 'what-if',
            q('Trời nóng, con chơi cả buổi quên uống nước. Nước tiểu ít hẳn và vàng đậm. Nếu cứ vậy thì cơ thể xoay xở thế nào?', 'On a hot day you play for hours and forget to drink. Urine is scant and dark. How is the body coping?'),
            [
              [q('Thận ngừng hẳn, chờ con uống nước', 'The kidneys stop and wait for a drink'), q('Rác có ngừng sinh ra không?', 'Does waste stop being made?')],
              [q('Thận bỏ thêm nước để rửa rác', 'The kidneys spend more water on rinsing'), q('Vậy sao nước tiểu lại ít đi?', 'Then why is there less urine?')],
              [q('ADH tăng, thận giữ lại nhiều nước hơn', 'ADH rises and the kidneys save more water'), q('Ít nước mà rác vẫn vậy nên màu đậm.', 'Less water with the same waste looks darker.'), true],
              [q('Da hút nước từ không khí để bù', 'The skin draws in water from the air'), q('Ngồi chỗ ẩm có hết khát không?', 'Does sitting in damp air end thirst?')]
            ],
            q('Màu nước tiểu là máy đo có sẵn: vàng nhạt là đủ nước. Vàng đậm thì uống thêm, đừng đợi khát.', 'Urine colour is a built-in gauge: pale yellow means enough water. If it is dark, drink more before thirst tells you.'),
            { svg: figP2, alt: q('Nắng, hơi nước bay, nước tiểu đậm.', 'Sun, water leaving, dark urine.') }),
          mc('b11xc-p3', 'explain',
            q('Ngồi phòng lạnh 18 °C, con đi tiểu nhiều hơn hẳn dù không uống thêm. Lời giải thích nào hợp lí?', 'In an 18 °C room you pass far more urine without drinking more. Which explanation makes sense?'),
            [
              [q('Lạnh làm bàng quang to ra gấp đôi', 'Cold makes the bladder swell to about twice its size'), q('Bàng quang to thì đi thường hơn hay thưa hơn?', 'Would a bigger bladder mean more trips or fewer?')],
              [q('Mồ hôi ít hẳn đi, nước dư ra theo thận', 'With less sweat, spare water exits by the kidneys'), q('Lối này khép bớt thì lối kia chảy nhiều hơn.', 'When one exit narrows, the other flows more.'), true],
              [q('Không khí lạnh tự ngấm vào máu và hoá thành nước', 'Cold air soaks into blood and turns to water'), q('Không khí có biến thành nước trong máu không?', 'Does air become water in the blood?')],
              [q('Thận nghỉ khi trời lạnh', 'Kidneys rest in the cold'), q('Nghỉ thì nước tiểu nhiều hay ít?', 'Would resting mean more urine or less?')]
            ],
            q('Còn một lí do nữa: lạnh làm mạch ở da co lại, máu dồn vào trong, thận thấy “dư nước” nên thải bớt.', 'There is one more reason: cold narrows skin vessels, blood moves inwards, and the kidneys read this as spare water.'),
            { svg: figP3, alt: q('Người run, 18 °C.', 'A shivering person, 18 °C.') }),
          {
            id: 'b11xc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một người có thận lọc ra 180 lít dịch mỗi ngày, ống thận lấy lại 99%. Mỗi ngày người đó thải bao nhiêu mL nước tiểu?', 'One person’s kidneys filter 180 litres of fluid a day and the tubules take back 99%. How many mL of urine leave each day?'),
            figure: { svg: figP4, alt: q('180 L, lấy lại 99%.', '180 L, 99% taken back.') },
            answer: 1800, tolerance: 0, unit: q('mL', 'mL'),
            commonErrors: [
              { value: 178200, feedback: q('Đó là phần được lấy lại. Đề hỏi phần còn sót.', 'That is the part taken back. The question asks what is left.') },
              { value: 1.8, feedback: q('Con tính ra lít rồi. Đổi sang mL nữa.', 'You have litres. Now change to mL.') }
            ],
            wrongFeedback: q('Lấy lại 99% thì còn sót mấy phần trăm?', 'If 99% is taken back, what percentage is left?'),
            hint: q('Tìm phần sót tính bằng lít, rồi đổi ra mL.', 'Find what is left in litres, then change to mL.'),
            explain: q('1% của 180 lít là 1,8 lít = 1800 mL. Chỉ cần lấy lại 98% thôi là lượng nước tiểu đã gấp đôi.', '1% of 180 litres is 1.8 litres = 1800 mL. If just 98% were taken back, urine would double.')
          },
          {
            id: 'b11xc-p5', type: 'order', kind: 'predict',
            prompt: q('Theo một phân tử urea từ gan ra ngoài. Xếp thứ tự.', 'Follow a urea molecule from the liver to the outside. Put it in order.'),
            figure: { svg: figP5, alt: q('Búi mạch, bàng quang, mạch máu.', 'A knot of vessels, a bladder, a blood vessel.') },
            items: [
              { text: q('Rời gan, theo máu tới thận', 'Leaves the liver in blood for the kidney') },
              { text: q('Bị ép qua cầu thận vào ống', 'Is squeezed through the glomerulus into a tube') },
              { text: q('Ở lại trong ống khi nước rút về máu', 'Stays in the tube as water returns to blood') },
              { text: q('Xuống bàng quang rồi ra ngoài', 'Goes down to the bladder and out') }
            ],
            wrongFeedback: q('Lọc trước hay lấy lại trước?', 'Which comes first, filtering or taking back?'),
            hint: q('Máu, lọc, lấy lại, bàng quang.', 'Blood, filter, take back, bladder.'),
            explain: q('Nhịn tiểu lâu thì vi khuẩn có thời gian sinh sôi trong bàng quang, dễ viêm. Buồn thì đi, đừng ráng.', 'Holding on for long gives bacteria time to grow in the bladder and cause infection. When you need to go, go.')
          },
          mc('b11xc-p6', 'compute',
            q('Người ta có khoảng 5 lít máu. Mỗi ngày 180 lít dịch được ép qua cầu thận. Lượng dịch ấy gấp mấy lần lượng máu?', 'A person has about 5 litres of blood. Each day 180 litres of fluid pass the glomeruli. How many times the blood volume is that?'),
            [
              [q('36 lần', '36 times'), q('Lọc đi lọc lại suốt ngày đêm.', 'It is filtered over and over, day and night.'), true],
              [q('90 lần', '90 times'), q('Con đã chia cho mấy?', 'What did you divide by?')],
              [q('175 lần', '175 times'), q('Con trừ. Gấp mấy lần thì dùng phép gì?', 'You subtracted. Which operation gives “how many times”?')],
              [q('900 lần', '900 times'), q('Nhân hay chia?', 'Multiply or divide?')]
            ],
            q('180 : 5 = 36. Vì vậy khi thận hỏng, chỉ vài ngày là rác dồn đầy máu, phải chạy thận bằng máy vài lần mỗi tuần.', '180 : 5 = 36. So when kidneys fail, waste fills the blood in days, and a machine must clean it several times a week.'),
            { svg: figP6, alt: q('Thận, 5 L và 180 L.', 'A kidney, 5 L and 180 L.') })
        ]
      },
      apply: {
        intro: q('Em bé tiêu chảy, cái máy lạnh trong phòng, lọ thuốc nam chữa thận.', 'A toddler with diarrhoea, an air conditioner, a jar of herbal kidney cure.'),
        questions: [
          mc('b11xc-a1', 'real-world',
            q('Em con hai tuổi tiêu chảy năm lần từ sáng, môi khô. Nhà có gói oresol ghi pha với 1 lít nước. Làm sao cho đúng?', 'Your two-year-old sibling has had diarrhoea five times today and has dry lips. The oral rehydration sachet says 1 litre of water. What is right?'),
            [
              [q('Pha cả gói vào đúng 1 lít, cho uống từng ngụm', 'Mix the whole sachet in exactly 1 litre, give sips'), q('Đúng độ mặn thì ruột mới hút được nước vào.', 'At the right saltiness the gut can draw water in.'), true],
              [q('Pha cả gói vào một cốc nhỏ cho đậm, mau khỏi', 'Mix it all in one small cup so it is stronger'), q('Nước quá mặn vào ruột thì kéo nước theo chiều nào?', 'Which way does very salty fluid pull water?')],
              [q('Cho nhịn uống để em khỏi đi ngoài nữa', 'Stop all drinks so the diarrhoea ends'), q('Nước đang mất đi, nhịn thì bù bằng gì?', 'Water is being lost, so what would replace it?')],
              [q('Cho uống nước ngọt có ga thay oresol cho dễ', 'Give fizzy drinks since they go down easily'), q('Nước ngọt có đủ muối không, đường có quá nhiều không?', 'Does soda have enough salt, or too much sugar?')]
            ],
            q('Pha quá đặc có thể làm trẻ co giật. Nếu em lừ đừ, mắt trũng, khóc không ra nước mắt, không uống nổi hoặc phân có máu thì đưa đi viện ngay.', 'Too strong a mix can cause fits. If the child is drowsy, has sunken eyes, cries without tears, cannot drink or has blood in the stool, go to hospital at once.'),
            { svg: figA1, alt: q('Giọt nước, cốc nước, 1 L.', 'Drops, a glass, 1 L.') }),
          mc('b11xc-a2', 'connect',
            q('Máy lạnh đặt 26 °C. Phòng nóng hơn thì máy chạy, đủ mát thì máy nghỉ, nóng lên lại chạy. Giống điều gì trong bài?', 'An air conditioner is set to 26 °C. If the room is warmer it runs, once cool it rests, then runs again. What is this like?'),
            [
              [q('Cầu thận giữ protein lại trong máu', 'The glomerulus keeps protein in blood'), q('Máy lạnh có lọc lớn nhỏ không?', 'Does the machine sort by size?')],
              [q('Gan đổi NH₃ thành urea', 'The liver turns NH₃ into urea'), q('Có chất nào biến thành chất khác không?', 'Is one substance turned into another?')],
              [q('Nước tiểu ở trong bàng quang', 'Urine is held in the bladder'), q('Trong chuyện có gì được chứa lại không?', 'Is anything being stored?')],
              [q('Liên hệ ngược giữ mức chuẩn', 'Feedback holds a set point'), q('Lệch thì sửa, hết lệch thì thôi.', 'Correct the drift, then stop.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: máy chỉ biết làm lạnh, còn cơ thể đẩy được cả hai chiều, như insulin và glucagon.', 'The picture breaks at one point: the machine can just cool, while the body can push both ways, as with insulin and glucagon.'),
            { svg: figA2, alt: q('Máy lạnh 26 °C.', 'An air conditioner at 26 °C.') }),
          {
            id: 'b11xc-a3', type: 'open', kind: 'explain',
            prompt: q('Bác hàng xóm bị suy thận, định bỏ thuốc bác sĩ để uống thuốc lá gia truyền mua trên mạng, “toàn cây cỏ nên lành”. Con nói gì?', 'A neighbour with kidney disease plans to drop the prescribed pills for a herbal cure bought online, “just plants, so it is safe”. What do you say?'),
            figure: { svg: figA3, alt: q('Thận, lọ thuốc lá, viên thuốc.', 'A kidney, a herbal jar, pills.') },
            points: [
              q('Thận yếu lọc kém, nên chất lạ ở lại trong máu lâu hơn.', 'Weak kidneys filter poorly, so odd substances stay in blood longer.'),
              q('Cây cỏ vẫn có thể độc; có loại làm hỏng thận thêm.', 'Plants can still be toxic; some harm the kidneys further.'),
              q('Đừng tự bỏ thuốc; đem lọ thuốc đó hỏi bác sĩ.', 'Do not just stop the pills; show that jar to the doctor.')
            ],
            model: q('Bác ơi, thận bác đang yếu, lọc kém, nên chất gì lạ vào cũng ở lại trong máu lâu hơn. Cây cỏ vẫn có loại độc, có loại làm hỏng thận thêm. Bác đừng bỏ thuốc đang uống. Bác đem lọ này cho bác sĩ xem trước, con chở bác đi nhé.', 'Your kidneys are weak and filter slowly, so anything odd stays in the blood longer. Plants can be toxic too, and some damage kidneys further. Please do not stop your pills. Show this jar to the doctor first, and I will go with you.'),
            explain: q('Thuốc giảm đau mua ngoài tiệm uống nhiều ngày cũng có thể hại thận. Có bệnh thận thì hỏi bác sĩ trước khi uống bất cứ thuốc gì.', 'Painkillers from a shop, taken for many days, can harm kidneys too. With kidney disease, ask a doctor before taking anything.')
          }
        ],
        mission: q('Trong một ngày, ghi lại số cốc nước con uống và màu nước tiểu mỗi lần. Tìm lúc nào trong ngày con thiếu nước nhất.', 'For one day, note how many glasses you drink and the urine colour each time. Find when in the day you are shortest of water.')
      },
      review: {
        cards: [
          { id: 'b11xc-r1', front: q('Bài tiết là gì?', 'What is excretion?'), back: q('Thải chất thừa, chất độc do tế bào làm ra: qua phổi, thận, da.', 'Removing surplus and toxins made by cells, by lungs, kidneys and skin.') },
          { id: 'b11xc-r2', front: q('Thận tạo nước tiểu theo hai bước nào?', 'In which two steps do kidneys make urine?'), back: q('Lọc ở cầu thận, rồi lấy lại chất cần ở ống thận.', 'Filtering in the glomerulus, then taking back in the tubule.') },
          { id: 'b11xc-r3', front: q('Đường máu cao thì tuỵ tiết gì?', 'What does the pancreas release when sugar is high?'), back: q('Insulin, đưa đường vào tế bào và kho.', 'Insulin, which moves sugar into cells and stores.') },
          { id: 'b11xc-r4', front: q('ADH làm gì?', 'What does ADH do?'), back: q('Báo thận giữ nước, nước tiểu ít và đậm.', 'It tells kidneys to save water, so urine is scant and dark.') },
          { id: 'b11xc-r5', front: q('Vì sao không uống nước biển?', 'Why not drink seawater?'), back: q('Thận phải dùng nhiều nước hơn lượng uống vào để thải muối.', 'Kidneys must spend more water than you drank to remove the salt.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
