/* Ôn tập kĩ năng Tự nhiên và Xã hội 1: 2 bài lessons/s1-*, mỗi bài 2 kĩ năng, mỗi kĩ năng 2 câu (-de1 thông hiểu, -de2 vận dụng), 8 câu, 1 bộ.
 * Câu, tình huống và hình tự soạn, chỉ dùng điều đã dạy trong bài gốc. Chưa đối chiếu SGK.
 * js/skill-map.js lúc soạn chỉ có kĩ năng của s1-senses: hai mã s1-sk-sun, s1-sk-night (bài s1-sky) là mã đề xuất.
 * Lớp 1 theo docs/LOP1-LOP2.md §9: mỗi câu đúng 2 đáp án, mỗi đáp án có hình; hình trong đáp án màu trung tính.
 * Tệp THUẦN DỮ LIỆU: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Trong q(): đáp án đúng viết đầu tiên; `at` là vị trí hiện của đáp án đúng (0 = A, 1 = B).
 * An toàn (giữ đúng bài gốc): không nhét đồ vào tai, mũi; tránh tiếng quá to; không nhìn thẳng Mặt Trời; báo người lớn.
 * Quy ước hình như bài gốc: phía đông ở bên phải, phía tây ở bên trái.
 * Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh1-on-tap.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn, pic) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (pic) { x.svg = pic.svg; x.alt = pic.alt; }
    return x;
  }
  function q(id, kind, review, at, pVi, pEn, options, eVi, eEn, figure) {
    var right = options[0], list = options.slice(1);
    right.correct = true;
    list.splice(at, 0, right);
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d+$/, ''), review: review, prompt: { vi: pVi, en: pEn }, options: list, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: một câu để hiểu, một câu để dùng.', en: 'Two questions per skill: one to understand, one to use it.' };

  /* ---------- bộ vẽ (chuỗi SVG, khung rộng 400) ---------- */
  var INK = '#0f172a', SOFT = '#475569', LINE = '#94a3b8';
  function r1(n) { return Math.round(n * 10) / 10; }
  function tx(x, y, s, size, fill, cls, a) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || 'middle') + '" font-size="' + (size || 26) + '" font-weight="700" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  /** Nhãn một dòng, cùng chỗ ở cả ba chế độ: tiếng Anh chỉ hiện ở chế độ EN. */
  function sw(x, y, vi, en, size, a) { return vi === en ? tx(x, y, vi, size, INK, '', a) : '<g class="bi-svg">' + tx(x, y, vi, size, INK, 'vi', a) + tx(x, y, en, size, INK, 'en en-swap', a) + '</g>'; }
  function ln(x1, y1, x2, y2, c, w, ex) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (ex || '') + '/>';
  }
  function box(x, y, w, h, fill, stroke, rx, ex) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"' + (ex || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, ex) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"' + (ex || '') + '/>'; }
  function path(d, fill, stroke, w, ex) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round" stroke-linecap="round"' + (ex || '') + '/>'; }
  /** Một vật vẽ quanh gốc (0, 0), đặt tại (x, y); class obj-<tên> để phép thử đếm được. */
  function g(x, y, s, inner, cls) { return '<g' + (cls ? ' class="obj-' + cls + '"' : '') + ' transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + (s || 1) + ')">' + inner + '</g>'; }
  function fig(h, inner, vi, en) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + (h - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + inner + '</svg>', alt: { vi: vi, en: en } };
  }
  /** Mũi tên thẳng có đầu nhọn. */
  function arr(x1, y1, x2, y2, c, ex) {
    var a = Math.atan2(y2 - y1, x2 - x1), p = function (t) { return r1(x2 - 14 * Math.cos(a + t)) + ' ' + r1(y2 - 14 * Math.sin(a + t)); };
    return ln(x1, y1, x2, y2, c || SOFT, 5, ex) + path('M' + p(0.5) + ' L' + r1(x2) + ' ' + r1(y2) + ' L' + p(-0.5), 'none', c || SOFT, 5);
  }
  function row(n, x0, dx, y, draw) { var s = ''; for (var i = 0; i < n; i++) s += draw(x0 + i * dx, y, i); return s; }

  /* ---------- bộ phận cơ thể, đồ vật (vẽ quanh gốc 0, 0; nét như bài lessons/s1-senses) ---------- */
  var SKIN = '#fcd9b6', EDGE = '#9a3412';
  function ear(x, y, s) { return g(x, y, s, path('M-10 -30 C18 -36 30 -10 18 8 C10 20 8 30 -6 30 C-14 30 -16 22 -12 18', SKIN, EDGE, 4) + path('M-2 -16 C12 -18 16 -4 6 6', 'none', EDGE, 3)); }
  function nose(x, y, s) { return g(x, y, s, path('M0 -30 C-4 -10 -16 6 -18 14 C-20 24 -8 26 0 22 C8 26 20 24 18 14 C16 6 4 -10 0 -30 Z', SKIN, EDGE, 4) + '<circle cx="-7" cy="18" r="3" fill="' + EDGE + '"/><circle cx="7" cy="18" r="3" fill="' + EDGE + '"/>'); }
  function mouth(x, y, s) { return g(x, y, s, path('M-30 -6 Q0 -14 30 -6 Q24 26 0 28 Q-24 26 -30 -6 Z', '#7f1d1d', EDGE, 4) + '<path d="M-16 8 Q0 -2 16 8 Q14 24 0 24 Q-14 24 -16 8 Z" fill="#f472b6"/>'); }
  function eye(x, y, s) { return g(x, y, s, path('M-34 0 Q0 -26 34 0 Q0 26 -34 0 Z', '#fff', INK, 4) + '<circle r="12" fill="#2563eb"/><circle r="6" fill="' + INK + '"/>'); }
  function palm(x, y, s) {
    return g(x, y, s, [-17, -6, 5, 16].map(function (f, i) { var len = [26, 32, 30, 22][i]; return box(f - 5, -8 - len, 10, len + 10, SKIN, EDGE, 5); }).join('') + box(-24, -8, 48, 40, SKIN, EDGE, 12));
  }
  function kid(x, y, s, look) {
    var d = look || 0;
    return g(x, y, s, path('M-6 24 V40 M6 24 V40', 'none', '#1e3a8a', 7) + box(-14, -8, 28, 36, '#fbbf24', '#92400e', 9) + dot(0, -24, 15, SKIN, EDGE) + path('M-15 -27 Q0 -48 15 -27 Q5 -34 -15 -27 Z', INK, INK, 2) +
      '<circle cx="' + (d * 4 - 5) + '" cy="-22" r="2" fill="' + INK + '"/><circle cx="' + (d * 4 + 5) + '" cy="-22" r="2" fill="' + INK + '"/>');
  }
  function bulb(x, y, s, c) { return g(x, y, s, dot(0, 0, 18, c) + box(-8, 16, 16, 12, '#94a3b8', INK, 2)); }
  function speaker(x, y, s, waves) {
    var w = waves ? [34, 48, 62].map(function (r) { return path('M' + (r - 4) + ' ' + (-r * 0.6) + ' Q' + (r + 12) + ' 0 ' + (r - 4) + ' ' + (r * 0.6), 'none', '#64748b', 5); }).join('') : '';
    return g(x, y, s, box(-26, -44, 52, 88, '#475569', INK, 6) + dot(0, -20, 11, '#cbd5e1') + dot(0, 16, 18, '#cbd5e1') + dot(0, 16, 6, '#475569') + w);
  }
  function sun(x, y, r) {
    var s = '', i, a;
    for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += ln(x + Math.cos(a) * (r + 5), y + Math.sin(a) * (r + 5), x + Math.cos(a) * (r + 14), y + Math.sin(a) * (r + 14), '#f59e0b', 4); }
    return s + dot(x, y, r, '#fbbf24', '#f59e0b', ' data-part="sun"');
  }
  function star(x, y, r) { var d = '', i, a, k; for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; k = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + r1(x + Math.cos(a) * k) + ' ' + r1(y + Math.sin(a) * k); } return '<path data-part="star" d="' + d + 'Z" fill="#fde68a" stroke="#a16207" stroke-width="1.5"/>'; }
  function moon(x, y, r, sky) { return '<circle data-part="moon" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fde68a"/><circle cx="' + (x + r * 0.5) + '" cy="' + (y - r * 0.2) + '" r="' + r * 0.85 + '" fill="' + sky + '"/>'; }
  function house(x, y, s, lit) { return g(x, y, s, box(-34, -46, 68, 46, lit ? '#475569' : '#fde68a', INK, 0) + path('M-44 -46 L0 -80 L44 -46 Z', lit ? '#64748b' : '#dc2626', INK, 2.5) + box(-12, -34, 24, 20, lit ? '#fde047' : '#bfdbfe', INK, 2)); }

  /* ---------- hình nhỏ trong đáp án, khung 160 × 120 ---------- */
  function pic(inner, vi, en) { return { svg: '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>', alt: { vi: vi, en: en } }; }

  var DAY = '#bfdbfe', DARK = '#1e293b';
  var FIG = {};
  FIG.lemon = fig(190, dot(130, 96, 58, '#fde047', '#a16207') + dot(130, 96, 46, '#fef9c3', '#eab308') + [0, 1, 2, 3, 4, 5].map(function (i) { var a = i * Math.PI / 3; return ln(130, 96, 130 + Math.cos(a) * 44, 96 + Math.sin(a) * 44, '#eab308', 3); }).join('') + arr(204, 96, 256, 96) + tx(310, 118, '?', 64), 'Nửa quả chanh, mũi tên chỉ tới dấu hỏi.', 'Half a lemon with an arrow to a question mark.');
  FIG.dark = fig(210, box(16, 16, 368, 178, DARK, INK, 10) + ln(110, 18, 110, 48, '#94a3b8', 4) + g(110, 76, 1, box(-8, -30, 16, 12, '#94a3b8', '#cbd5e1', 2) + dot(0, 0, 18, '#334155', '#94a3b8')) + box(318, 88, 30, 44, '#475569', '#94a3b8', 4) + box(326, 108, 14, 18, '#94a3b8', '#cbd5e1', 2) + tx(212, 130, '?', 64, '#cbd5e1'), 'Căn phòng tối om, bóng đèn đang tắt, trên tường có công tắc.', 'A pitch-dark room with the lamp off and a switch on the wall.');
  FIG.bean = fig(190, ear(110, 96, 2.3) + arr(258, 96, 192, 96, '#64748b') + '<ellipse cx="300" cy="96" rx="22" ry="15" fill="#84cc16" stroke="#3f6212" stroke-width="3"/>', 'Một hạt đậu và một cái tai, mũi tên từ hạt đậu tới tai.', 'A bean and an ear, with an arrow from the bean to the ear.');
  FIG.loud = fig(200, speaker(90, 100, 1.5, true) + kid(290, 104, 1.5, -1), 'Cái loa đang kêu, có nhiều vòng tiếng, bạn nhỏ đứng phía trước.', 'A speaker making lots of sound waves, a child standing in front.');
  FIG.pole = (function () {
    var s = box(4, 4, 392, 156, DAY, 'none', 12) + box(4, 160, 392, 44, '#86efac', 'none', 0) + sun(340, 118, 18);
    s += '<g data-part="pole">' + ln(200, 172, 200, 44, '#475569', 7) + path('M200 46 H256 L244 64 L256 82 H200 Z', '#dc2626', '#7f1d1d', 2.5) + '</g>';
    return fig(208, s + tx(112, 194, '?', 34) + tx(288, 194, '?', 34), 'Cột cờ giữa sân, Mặt Trời thấp ở bên phải. Hai bên chân cột có dấu hỏi.', 'A flagpole in a yard with the Sun low on the right. Question marks on both sides of the pole.');
  })();
  FIG.rise = (function () {
    var panel = function (x, sx, n) {
      return '<g data-panel="' + n + '" data-x="' + x + '">' + box(x, 48, 182, 96, DAY, INK, 0) + box(x, 128, 182, 34, '#86efac', INK, 0) + sun(sx, 100, 14) + house(x + 91, 134, 0.6) + sw(x + 30, 188, 'tây', 'west', 24) + sw(x + 150, 188, 'đông', 'east', 24) + dot(x + 91, 26, 18, '#fef08a') + tx(x + 91, 35, n, 26) + '</g>';
    };
    return fig(202, panel(12, 44, 1) + panel(206, 356, 2), 'Hai tranh có ngôi nhà ở giữa. Tranh 1 Mặt Trời thấp ở phía tây. Tranh 2 Mặt Trời thấp ở phía đông.', 'Two pictures with a house in the middle. In 1 the Sun is low in the west. In 2 it is low in the east.');
  })();
  FIG.sky = fig(210, box(4, 4, 392, 160, DARK, 'none', 12) + box(4, 164, 392, 42, '#14532d', 'none', 0) + [[50, 44], [120, 78], [170, 32], [236, 66], [40, 112], [356, 112]].map(function (p) { return star(p[0], p[1], 10); }).join('') + moon(320, 54, 26, DARK) + house(210, 176, 0.9, true), 'Trên trời có trăng và sao. Cửa sổ ngôi nhà sáng đèn.', 'The Moon and stars are in the sky. The window of the house is lit.');
  FIG.wish = fig(210, box(4, 4, 392, 166, DAY, 'none', 12) + box(4, 170, 392, 36, '#86efac', 'none', 0) + sun(342, 52, 20) + kid(80, 146, 1.2, 1) + '<ellipse cx="200" cy="66" rx="66" ry="42" fill="#fff" stroke="#64748b" stroke-width="3"/>' + dot(132, 104, 7, '#fff', '#64748b') + dot(116, 118, 4, '#fff', '#64748b') + star(172, 66, 15) + star(202, 52, 15) + star(230, 74, 15), 'Trời xanh có nắng. Bạn nhỏ đang nghĩ tới những ngôi sao.', 'A sunny blue sky. A child is thinking of stars.');

  var P = {
    left: pic(ln(80, 28, 80, 92, '#475569', 6) + arr(72, 92, 22, 92), 'Mũi tên chỉ sang bên trái cây cột.', 'An arrow to the left of the pole.'),
    right: pic(ln(80, 28, 80, 92, '#475569', 6) + arr(88, 92, 138, 92), 'Mũi tên chỉ sang bên phải cây cột.', 'An arrow to the right of the pole.')
  };
  var ALL = [
    q('s1-sn-organs-de1', 'explain', 's1-senses', 0, 'Con biết quả chanh chua nhờ gì?', 'What tells you that a lemon is sour?', [
      o('Lưỡi', 'Tongue', 'Đúng rồi! Lưỡi nếm được vị chua.', 'Right! The tongue tastes sour things.', pic(mouth(80, 54, 1.5), 'Cái miệng có lưỡi.', 'A mouth with a tongue.')),
      o('Mũi', 'Nose', 'Mũi ngửi được mùi chanh. Còn chua là vị, con nghĩ xem bộ phận nào nếm vị nhé.', 'The nose smells the lemon. Sour is a taste. Which part tastes?', pic(nose(80, 62, 1.4), 'Cái mũi.', 'A nose.')) // lỗi: lẫn mùi với vị
    ], 'Lưỡi nếm vị, mũi ngửi mùi.', 'The tongue tastes and the nose smells.', FIG.lemon),
    q('s1-sn-organs-de2', 'real-world', 's1-senses', 1, 'Phòng tối om. Làm sao để thấy con gấu bông?', 'The room is pitch dark. How can you see your teddy?', [
      o('Bật đèn lên', 'Put a light on', 'Đúng rồi! Có ánh sáng thì mắt mới thấy.', 'Right! Eyes need light to see.', pic(bulb(80, 52, 1.5, '#e2e8f0'), 'Cái bóng đèn.', 'A light bulb.')),
      o('Mở to mắt', 'Open eyes wide', 'Mở mắt to mà vẫn tối om thì chưa thấy được. Con nghĩ xem mắt cần gì nhé.', 'Even wide eyes cannot see in the pitch dark. What do eyes need?', pic(eye(80, 60, 1.7), 'Con mắt mở to.', 'A wide-open eye.')) // lỗi: tưởng nhìn kĩ là thấy
    ], 'Mắt cần ánh sáng mới nhìn thấy đồ vật.', 'Eyes need light to see things.', FIG.dark),
    q('s1-sn-safe-de1', 'real-world', 's1-senses', 1, 'Bạn định nhét hạt đậu vào tai. Con làm gì?', 'A friend is about to push a bean into an ear. What do you do?', [
      o('Ngăn bạn ngay', 'Stop my friend', 'Đúng rồi! Con ngăn bạn rồi gọi người lớn nhé.', 'Right! Stop your friend, then call a grown-up.', pic(palm(80, 68, 1.3), 'Bàn tay giơ ra.', 'A hand held up.')),
      o('Nhét thật nhẹ', 'Push it gently', 'Nhét nhẹ cũng không được. Hạt đậu có thể kẹt và làm đau tai, con gọi người lớn nhé.', 'Not even gently. The bean can get stuck and hurt. Call a grown-up.', pic(ear(58, 62, 1.4) + '<ellipse cx="122" cy="62" rx="13" ry="9" fill="#cbd5e1" stroke="#334155" stroke-width="3"/>', 'Cái tai và hạt đậu.', 'An ear and a bean.')) // lỗi: tưởng nhẹ tay là an toàn
    ], 'Không nhét đồ vào tai, vào mũi.', 'Never put things in your ears or nose.', FIG.bean),
    q('s1-sn-safe-de2', 'real-world', 's1-senses', 0, 'Loa kêu rất to. Con làm gì?', 'The speaker is very loud. What do you do?', [
      o('Đi ra xa loa', 'Go far away', 'Đúng rồi! Ra xa thì tiếng nhỏ bớt, tai đỡ đau.', 'Right! Farther away it is quieter and kinder to your ears.', pic(speaker(34, 60, 0.8) + arr(92, 98, 146, 98) + kid(120, 48, 0.8, 1), 'Bạn nhỏ đứng cách xa loa, mũi tên chỉ ra xa.', 'A child away from the speaker, an arrow pointing farther off.')),
      o('Đứng sát loa', 'Stand close', 'Đứng sát thì tiếng càng to, hại tai. Con nên đứng ở đâu cho tai dễ chịu?', 'Close up it is even louder and hurts your ears. Where is it kinder to stand?', pic(speaker(34, 60, 0.8) + arr(140, 98, 72, 98) + kid(84, 48, 0.8, -1), 'Bạn nhỏ đứng cạnh loa, mũi tên chỉ lại gần.', 'A child beside the speaker, an arrow pointing closer.')) // lỗi: lại gần tiếng quá to
    ], 'Tiếng quá to làm hại tai, nên con tránh ra xa.', 'Very loud sound harms your ears, so keep away.', FIG.loud),
    q('s1-sk-sun-de1', 'explain', 's1-sky', 0, 'Mặt Trời ở bên phải. Bóng cột cờ ngả về bên nào?', 'The Sun is on the right. Which side is the pole\'s shadow?', [
      o('Bên trái', 'Left side', 'Đúng rồi! Bóng ngả về phía không có Mặt Trời.', 'Right! The shadow falls away from the Sun.', P.left),
      o('Bên phải', 'Right side', 'Bên này có Mặt Trời. Bóng nằm ở phía ngược lại, con nhìn hình nhé.', 'That is the Sun\'s side. The shadow is on the opposite one. Look again.', P.right) // lỗi: bóng cùng phía Mặt Trời
    ], 'Mặt Trời ở một bên thì bóng ngả sang bên kia.', 'With the Sun on one side, the shadow falls on the other.', FIG.pole),
    q('s1-sk-sun-de2', 'explain', 's1-sky', 1, 'Tranh nào là lúc Mặt Trời mọc?', 'Which picture shows the Sun rising?', [
      o('Tranh 2', 'Picture 2', 'Đúng rồi! Mặt Trời mọc ở phía đông.', 'Right! The Sun rises in the east.', pic(tx(80, 80, 2, 60), 'Số 2.', 'The number 2.')),
      o('Tranh 1', 'Picture 1', 'Tranh này Mặt Trời ở phía tây, đó là lúc lặn. Con tìm phía Mặt Trời mọc nhé.', 'Here the Sun is in the west, where it sets. Find where it rises.', pic(tx(80, 80, 1, 60), 'Số 1.', 'The number 1.')) // lỗi: lẫn đông với tây
    ], 'Sáng mọc đằng đông, chiều lặn đằng tây.', 'The Sun rises in the east and sets in the west.', FIG.rise),
    q('s1-sk-night-de1', 'explain', 's1-sky', 1, 'Con nhìn bầu trời trong tranh. Lúc này là lúc nào?', 'Look at the sky in the picture. When is this?', [
      o('Ban đêm', 'Night time', 'Đúng rồi! Trời tối, có trăng và nhiều sao.', 'Right! It is dark, with the Moon and many stars.', pic(path('M88 28 A32 32 0 1 0 111 73 A27 27 0 0 1 88 28 Z', '#fde68a', '#a16207', 3), 'Vầng trăng khuyết.', 'A crescent Moon.')),
      o('Ban ngày', 'Day time', 'Lúc đó trời sáng, nắng chói nên không thấy sao. Con nhìn màu trời nhé.', 'Then the sky is bright and we see no stars. Look at the colour of the sky.', pic(sun(80, 60, 24), 'Mặt Trời.', 'The Sun.')) // lỗi: thấy trăng sáng tưởng trời sáng
    ], 'Trời tối thì thấy sao. Trăng thì có hôm ban ngày cũng thấy.', 'We see stars when it is dark. Some days we see the Moon by day too.', FIG.sky),
    q('s1-sk-night-de2', 'real-world', 's1-sky', 0, 'Trời đang nắng. Con đợi khi nào để ngắm sao?', 'It is sunny now. When can you look at the stars?', [
      o('Khi trời tối', 'When it is dark', 'Đúng rồi! Hết nắng chói thì mắt thấy sao.', 'Right! With no bright sunlight we can see the stars.', pic(box(20, 16, 120, 88, DARK, INK, 10) + star(56, 44, 12) + star(100, 58, 12) + star(66, 82, 12), 'Ô trời tối có sao.', 'A dark sky with stars.')),
      o('Khi trời nắng', 'When it is sunny', 'Nắng chói thì không thấy sao. Con đừng nhìn thẳng Mặt Trời, hại mắt lắm.', 'Bright sunlight hides the stars. Never look straight at the Sun, it harms your eyes.', pic(box(20, 16, 120, 88, DAY, INK, 10) + sun(80, 60, 20), 'Ô trời xanh có Mặt Trời.', 'A blue sky with the Sun.')) // lỗi: tưởng trời sáng thì nhìn rõ sao hơn
    ], 'Ban ngày sao vẫn ở trên trời, nhưng nắng chói quá nên không thấy.', 'By day the stars are still there, but the sunlight is too bright.', FIG.wish)
  ];

  /** Bộ vẽ dùng chung cho drills/tnxh1-ung-dung-1.js (nạp sau tệp này). */
  KL.tnxh1Ve = { o: o, q: q, lv: lv, g: g, fig: fig, pic: pic, arr: arr, tx: tx, sw: sw, ln: ln, box: box, dot: dot, path: path, kid: kid, eye: eye, ear: ear, sun: sun, star: star, moon: moon, house: house, palm: palm, DAY: DAY, DARK: DARK, INK: INK, SOFT: SOFT };

  KL.tnxh1OnTapDrills = [
    { id: 'tnxh1-ot-giac-quan-bau-troi', title: { vi: 'Tự nhiên và Xã hội 1 · Giác quan và bầu trời', en: 'Nature and Society 1 · Our senses and the sky' }, goal: GOAL,
      levels: [lv('s1-sn-organs', 'Năm giác quan', 'The five senses'), lv('s1-sn-safe', 'Giữ an toàn cho giác quan', 'Keeping the senses safe'), lv('s1-sk-sun', 'Mặt Trời và cái bóng', 'The Sun and shadows'), lv('s1-sk-night', 'Ban ngày, ban đêm', 'Day and night')],
      questions: ALL }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh1: KL.tnxh1OnTapDrills };
})(typeof window !== 'undefined' ? window : globalThis);
