/* Tự nhiên và Xã hội 1, luyện cho bài Giữ gìn mắt, tai, mũi, lưỡi và da: 2 kĩ năng s1-se-*, mỗi kĩ năng 2 câu (-tt1, -tt2), 4 câu, 1 bộ.
 * Gemini soạn ý, Claude viết lại câu và vẽ hình; chỉ dùng điều đã dạy trong lessons/s1-senses-care.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; chữ rất ngắn.
 * Dùng bộ vẽ KL.tnxh1Ve của drills/tnxh1-on-tap.js nên phải nạp sau tệp đó. Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop1-bai-moi-5.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, V = KL.tnxh1Ve;
  if (!V && typeof require === 'function') { require('./tnxh1-on-tap.js'); V = KL.tnxh1Ve; }
  var o = V.o, q = V.q, lv = V.lv, g = V.g, fig = V.fig, pic = V.pic, tx = V.tx, ln = V.ln, box = V.box, dot = V.dot, path = V.path, INK = V.INK, SKIN = '#fcd9b6', EDGE = '#9a3412';
  var GOAL = { vi: 'Con nhìn kĩ tranh rồi chọn nhé.', en: 'Look closely at the picture, then choose.' };

  function arm(d) { return path(d, 'none', EDGE, 11) + path(d, 'none', SKIN, 7); }
  /** Bạn nhỏ nhìn thẳng; L, R: đường vẽ hai tay; legs: đường vẽ chân; extra vẽ sau cùng. */
  function kid(x, y, s, shirt, L, R, legs, extra) {
    return g(x, y, s, path(legs || 'M-7 26 V48 M7 26 V48', 'none', '#1e3a8a', 8) + arm(L || 'M-13 -2 L-22 16') + arm(R || 'M13 -2 L22 16') + box(-14, -8, 28, 36, shirt, '#334155', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) + '<circle cx="-5" cy="-22" r="2" fill="' + INK + '"/><circle cx="5" cy="-22" r="2" fill="' + INK + '"/>' + path('M-4 -16 Q0 -13 4 -16', 'none', EDGE, 2) + (extra || ''), 'kid');
  }
  function waves(x, y, n, c) { var s = ''; for (var i = 0; i < n; i++) { var r = 12 + i * 11; s += path('M' + (x + r * 0.7) + ' ' + (y - r * 0.7) + ' A' + r + ' ' + r + ' 0 0 1 ' + (x + r * 0.7) + ' ' + (y + r * 0.7), 'none', c, 4); } return s; }
  function phones() { return path('M-17 -24 Q-18 -46 0 -46 Q18 -46 17 -24', 'none', '#7c3aed', 5) + box(-23, -31, 9, 17, '#7c3aed', '#4c1d95', 4) + box(14, -31, 9, 17, '#7c3aed', '#4c1d95', 4); }
  /** Ti vi nhìn nghiêng, màn hình quay sang phải; bạn nhỏ ngồi ghế nhìn sang trái. */
  function tv(x, y) { return '<g data-tv="' + x + '">' + box(x - 6, y - 70, 12, 66, '#334155', INK, 3) + path('M' + (x + 8) + ' ' + (y - 66) + ' V' + (y - 8), 'none', '#38bdf8', 5) + box(x - 16, y - 4, 32, 34, '#a16207', '#78350f', 3) + '</g>'; }
  function sitter(x, y, s, c) { return '<g data-ban="' + x + '">' + g(x, y, s, box(-14, 26, 34, 6, '#a16207', '#78350f', 2) + path('M-10 32 V50 M16 32 V50', 'none', '#78350f', 5) + path('M4 22 H-18 V48', 'none', '#1e3a8a', 9) + box(-10, -10, 24, 36, c, '#334155', 8) + arm('M0 0 L-12 14') + dot(0, -25, 15, SKIN, EDGE) + path('M-8 -38 Q6 -46 15 -30 Q18 -16 10 -13 Q8 -28 -8 -38 Z', INK, INK, 2) + '<circle cx="-7" cy="-26" r="2" fill="' + INK + '"/>') + '</g>'; }
  function knee(s, more) { return g(80, 60, s, path('M-62 -18 L8 -14 L5 40', 'none', EDGE, 33) + path('M-62 -18 L8 -14 L5 40', 'none', SKIN, 28) + path('M-62 -18 L-40 -17', 'none', '#1e3a8a', 36) + path('M2 -20 Q12 -26 18 -15 Q19 -4 10 -3 Q-1 -6 2 -20 Z', '#7f1d1d', '#450a0a', 2) + (more || '')); }
  function bottle(x, y, s) { return g(x, y, s, path('M-5 -30 L-3 -44 H3 L5 -30 Z', '#e0f2fe', '#0369a1') + box(-9, -30, 18, 9, '#0ea5e9', '#0369a1', 2) + box(-15, -21, 30, 42, '#e0f2fe', '#0369a1', 6) + path('M-10 0 Q0 -11 10 0 Q0 11 -10 0 Z', '#fff', '#0369a1', 2) + dot(0, 0, 3.5, '#0369a1', '#0369a1'), 'lo'); }

  var FIG = {};
  FIG.tv = fig(220, ln(200, 12, 200, 208, '#cbd5e1', 3) + '<rect x="6" y="170" width="388" height="8" rx="3" fill="#a8a29e"/>' + tv(34, 140) + sitter(82, 112, 1.15, '#fb923c') + tv(228, 140) + sitter(356, 112, 1.15, '#34d399') + tx(100, 208, 'Mai', 28) + tx(300, 208, 'An', 28),
    'Mai ngồi ngay sát ti vi. An ngồi ghế lùi ra xa ti vi.', 'Mai sits right up against the TV. An sits well back from the TV.');
  FIG.phones = fig(210, '<rect x="6" y="196" width="388" height="8" rx="3" fill="#a8a29e"/>' + kid(130, 122, 1.45, '#60a5fa', null, null, null, phones()) + waves(168, 84, 2, '#7c3aed') + '<g transform="translate(260 0) scale(-1 1)">' + waves(168, 84, 2, '#7c3aed') + '</g>' + kid(296, 108, 1.75, '#f472b6', 'M-13 -2 L-20 -14', null, 'M-7 26 V50 M7 26 V50'),
    'Con đeo tai nghe đang mở to. Chị đứng ngay bên cạnh, đưa tay lên miệng gọi.', 'You are wearing headphones turned up loud. Your sister stands right beside you, hand to mouth, calling.');
  FIG.knee = fig(180, '<g transform="translate(56 10) scale(1.55)">' + knee(1) + '</g>', 'Đầu gối có vết xước đã khô, đóng vảy nâu.', 'A knee with a dry graze under a brown scab.');
  FIG.drops = fig(210, '<rect x="6" y="196" width="388" height="8" rx="3" fill="#a8a29e"/>' + kid(120, 122, 1.45, '#60a5fa', null, 'M13 -2 L20 -18', null, '<ellipse cx="6" cy="-22" rx="5" ry="4.5" fill="#fda4af"/><circle cx="6" cy="-22" r="2" fill="' + INK + '"/>') + kid(290, 122, 1.45, '#facc15', 'M-13 -2 L-34 -6') + bottle(226, 104, 0.8),
    'Một bên mắt con hơi đỏ. Bạn bên cạnh đưa cho con một lọ thuốc nhỏ mắt.', 'One of your eyes looks a little red. A friend is holding out a bottle of eye drops.');

  var ALL = [
    q('s1-se-habits-tt1', 'explain', 's1-senses-care', 0, 'Mai và An cùng xem ti vi. Mắt bạn nào đỡ mỏi hơn?', 'Mai and An are watching TV. Whose eyes get less tired?', [
      o('Mắt An', 'An’s eyes', 'Đúng rồi! An ngồi lùi ra xa màn hình.', 'Right! An sits well back from the screen.', pic(sitter(80, 58, 1, '#34d399'), 'An ngồi trên ghế.', 'An on a chair.')),
      o('Mắt Mai', 'Mai’s eyes', 'Con nhìn khoảng cách từ mắt Mai tới màn hình xem.', 'Look at how far Mai’s eyes are from the screen.', pic(sitter(80, 58, 1, '#fb923c'), 'Mai ngồi trên ghế.', 'Mai on a chair.')) // lỗi: nghĩ ngồi gần nhìn rõ hơn nên mắt đỡ mệt
    ], 'Xem ti vi thì ngồi lùi ra xa. Xem một lúc rồi cho mắt nghỉ.', 'Sit well back when you watch TV, and rest your eyes after a while.', FIG.tv),
    q('s1-se-habits-tt2', 'real-world', 's1-senses-care', 1, 'Chị gọi ngay bên cạnh mà con không nghe thấy. Con làm gì?', 'Your sister calls right beside you but you cannot hear. What do you do?', [
      o('Vặn nhỏ lại', 'Turn it down', 'Đúng rồi! Không nghe tiếng ngay bên cạnh là đang mở to quá.', 'Right! If you cannot hear someone beside you, it is too loud.', pic('<g transform="translate(66 72)">' + phones() + '</g>' + waves(92, 48, 1, '#7c3aed') + path('M126 70 V100 M114 88 L126 101 L138 88', 'none', INK, 5), 'Tai nghe, mũi tên chỉ xuống.', 'Headphones with an arrow pointing down.')),
      o('Nhờ chị gọi to', 'Ask for shouting', 'Tiếng trong tai nghe vẫn to như cũ. Tai có được nghỉ không?', 'The headphones are still just as loud. Do your ears get a rest?', pic(kid(56, 66, 1.05, '#f472b6', 'M-13 -2 L-20 -14') + waves(74, 48, 4, '#dc2626'), 'Chị gọi rất to.', 'The sister shouting.')) // lỗi: sửa tiếng gọi, không sửa tiếng trong tai nghe
    ], 'Đeo tai nghe, con vẫn phải nghe được người bên cạnh nói.', 'With headphones on, you should still hear people beside you.', FIG.phones),
    q('s1-se-help-tt1', 'real-world', 's1-senses-care', 1, 'Vết xước đóng vảy, hơi ngứa. Con làm gì?', 'A graze has a scab and itches a little. What do you do?', [
      o('Để yên cho lành', 'Leave it alone', 'Đúng rồi! Da mới đang mọc ở dưới lớp vảy.', 'Right! New skin is growing under the scab.', pic(knee(0.95), 'Đầu gối có vảy, không ai chạm vào.', 'A knee with a scab, left alone.')),
      o('Cậy vảy ra', 'Pick it off', 'Cậy ra thì chỗ da non bên dưới sẽ thế nào?', 'If you pick it off, what happens to the new skin below?', pic(knee(0.95, path('M66 -48 L26 -20', 'none', EDGE, 15) + path('M66 -48 L26 -20', 'none', SKIN, 10)), 'Ngón tay chạm vào vảy.', 'A finger touching the scab.')) // lỗi: tưởng hết vảy là hết đau
    ], 'Vảy che cho da non. Con giữ sạch, khi lành vảy tự bong.', 'A scab covers new skin. Keep it clean; it falls off when healed.', FIG.knee),
    q('s1-se-help-tt2', 'what-if', 's1-senses-care', 0, 'Mắt con ngứa. Bạn cho mượn thuốc nhỏ mắt. Con làm gì?', 'Your eye itches. A friend lends you eye drops. What do you do?', [
      o('Hỏi người lớn trước', 'Ask a grown-up first', 'Đúng rồi! Người lớn xem mắt con cần gì.', 'Right! A grown-up can see what your eye needs.', pic(kid(46, 72, 0.85, '#60a5fa') + kid(108, 58, 1.15, '#a78bfa', 'M-13 -2 L-34 4', null, 'M-7 26 V50 M7 26 V50'), 'Con đứng cạnh một người lớn.', 'You standing beside a grown-up.')),
      o('Nhỏ thử một giọt', 'Try just one drop', 'Thuốc của bạn có chắc hợp với mắt con không?', 'Can you be sure your friend’s drops suit your eye?', pic(bottle(80, 58, 1.05), 'Lọ thuốc nhỏ mắt.', 'A bottle of eye drops.')) // lỗi: tưởng một giọt thì không sao, thuốc ai dùng cũng được
    ], 'Không dùng chung thuốc nhỏ mắt. Mắt ngứa, con đừng dụi và nói người lớn.', 'Never share eye drops. If your eye itches, do not rub; tell a grown-up.', FIG.drops)
  ];

  KL.tnxh1BaiMoi5Drills = [
    { id: 'tnxh1-bm-giac-quan', title: { vi: 'Tự nhiên và Xã hội 1 · Luyện: giữ gìn giác quan', en: 'Nature and Society 1 · Practise: caring for your senses' }, goal: GOAL,
      levels: [lv('s1-se-habits', 'Thói quen tốt', 'Good habits'), lv('s1-se-help', 'Xử lí khi khó chịu', 'When something feels wrong')], questions: ALL }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1BaiMoi5Drills };
})(typeof window !== 'undefined' ? window : globalThis);
