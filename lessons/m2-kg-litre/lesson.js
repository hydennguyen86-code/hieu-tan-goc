/* [Opus] m2-kg-litre · Ki-lô-gam và lít (grade 2, Toán). docs/LOP1-LOP2.md §3.4.
 * Based on the Toán 2 programme (GDPT 2018), topic "Làm quen với khối lượng, dung tích". CHỜ ĐỐI CHIẾU SGK: lesson name,
 * lesson number and wording ("cân đĩa", "quả cân", "thăng bằng", "ca 1 lít", "nặng hơn / nhẹ hơn") have not been checked
 * against the Kết nối tri thức book (no Toán 2 PDF in Book Source on 06/12/2026).
 * The masses of the things (watermelon 3 kg, pumpkin, bags of rice and sugar...) are ILLUSTRATIVE numbers, chosen to be
 * plausible; the widget says so on screen. Balance pictures tilt by the same rule as the widget (model.tilt, capped angle),
 * computed with trigonometry; container pictures have areas proportional to their capacity.
 * Grade 2: answers are picture buttons (three, so the read-aloud gate has two real reasons); pictures never give the answer
 * away (a question's balance shows what the question gives, never the unknown).
 * Counting rule used by the tests: obj-weight (data-kg="<n>"), obj-jug, obj-melon, obj-orange... carry their class.
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m2-kg-litre/balance'].model;
  var INK = '#1e293b', RED = '#dc2626', GREY = '#475569', GREEN = '#15803d', BLUE = '#2563eb';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function say(x, y, s, size, fill) { return T(x, y, String(s), String(s), { size: size || 34, weight: 800, fill: fill || INK }); }
  function label(x, y, vi, en, size, fill) { return T(x, y, vi, en, { size: size || 26, weight: 800, fill: fill || INK }); }
  function row(n, x0, dx, y, draw) { var s = ''; for (var i = 0; i < n; i++) s += draw(x0 + i * dx, y, i); return s; }
  function f1(v) { return (Math.round(v * 10) / 10).toString(); }

  /* ---------- drawing kit ---------- */
  /** a pan balance: pivot (cx, py), arm length, angle in degrees (positive = right side down, as model.tilt);
   *  left(x, y) / right(x, y) draw what sits on each pan (y = pan top). k scales strings and pans. */
  function scale(cx, py, arm, angle, left, right, k) {
    k = k || 1;
    var a = angle * Math.PI / 180, c = Math.cos(a) * arm, sn = Math.sin(a) * arm, hang = 50 * k, pw = 46 * k;
    var L = { x: cx - c, y: py - sn }, R = { x: cx + c, y: py + sn }, base = py + 46 * k + arm * 0.62;
    var s = '<g class="scale" data-angle="' + angle + '"><path d="M' + f1(cx - 28 * k) + ',' + f1(base) + ' h' + f1(56 * k) + ' l-' + f1(10 * k) + ',-' + f1(12 * k) + ' h-' + f1(36 * k) + ' z" fill="#78716c"/>' +
      '<rect x="' + f1(cx - 4 * k) + '" y="' + py + '" width="' + f1(8 * k) + '" height="' + f1(base - py - 10 * k) + '" fill="#78716c"/>' +
      '<line class="beam" x1="' + f1(L.x) + '" y1="' + f1(L.y) + '" x2="' + f1(R.x) + '" y2="' + f1(R.y) + '" stroke="#334155" stroke-width="' + f1(7 * k) + '" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + py + '" r="' + f1(7 * k) + '" fill="#f59e0b" stroke="#334155" stroke-width="2.5"/>';
    [L, R].forEach(function (p) {
      var y = p.y + hang;
      s += '<line x1="' + f1(p.x - pw * 0.8) + '" y1="' + f1(y) + '" x2="' + f1(p.x) + '" y2="' + f1(p.y) + '" stroke="#64748b" stroke-width="2"/><line x1="' + f1(p.x + pw * 0.8) + '" y1="' + f1(y) + '" x2="' + f1(p.x) + '" y2="' + f1(p.y) + '" stroke="#64748b" stroke-width="2"/>' +
        '<path d="M' + f1(p.x - pw) + ',' + f1(y) + ' q' + f1(pw) + ',' + f1(20 * k) + ' ' + f1(2 * pw) + ',0 z" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>';
    });
    return s + (left ? left(L.x, L.y + hang) : '') + (right ? right(R.x, R.y + hang) : '') + '</g>';
  }
  function tiltOf(l, r) { return M.tilt(l, r).angle; }
  /** a kitchen weight standing on y (bottom), with its label inside when big enough */
  function weight(kg, x, y, k) {
    k = k || 1;
    var w = (kg === 5 ? 80 : kg === 2 ? 70 : 64) * k, hh = (kg === 5 ? 44 : kg === 2 ? 38 : 34) * k;
    return '<g class="obj-weight" data-kg="' + kg + '"><path d="M' + f1(x - w / 2) + ',' + f1(y) + ' l' + f1(6 * k) + ',-' + f1(hh) + ' h' + f1(w - 12 * k) + ' l' + f1(6 * k) + ',' + f1(hh) + ' z" fill="#94a3b8" stroke="' + INK + '" stroke-width="2"/>' +
      '<circle cx="' + f1(x) + '" cy="' + f1(y - hh - 5 * k) + '" r="' + f1(5 * k) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
      (k >= 0.9 ? T(x, y - 8 * k, kg + ' kg', kg + ' kg', { size: 22, weight: 800, fill: '#0f172a' }) : '') + '</g>';
  }
  function melon(x, y, k) {
    k = k || 1;
    return '<g class="obj-melon"><ellipse cx="' + f1(x) + '" cy="' + f1(y - 24 * k) + '" rx="' + f1(36 * k) + '" ry="' + f1(24 * k) + '" fill="#22c55e" stroke="#14532d" stroke-width="3"/>' +
      '<path d="M' + f1(x - 24 * k) + ',' + f1(y - 40 * k) + ' q' + f1(24 * k) + ',' + f1(14 * k) + ' ' + f1(48 * k) + ',0 M' + f1(x - 32 * k) + ',' + f1(y - 24 * k) + ' q' + f1(32 * k) + ',' + f1(14 * k) + ' ' + f1(64 * k) + ',0" fill="none" stroke="#14532d" stroke-width="2"/></g>';
  }
  function ball(x, y, r) {   // a big, light plastic ball (y = bottom)
    return '<g class="obj-ball"><circle cx="' + f1(x) + '" cy="' + f1(y - r) + '" r="' + r + '" fill="#fef08a" stroke="#a16207" stroke-width="3"/>' +
      '<path d="M' + f1(x - r) + ',' + f1(y - r) + ' q' + r + ',' + f1(-r * 0.6) + ' ' + (2 * r) + ',0" fill="#f87171" stroke="#a16207" stroke-width="2"/>' +
      '<path d="M' + f1(x - r * 0.7) + ',' + f1(y - r * 0.3) + ' q' + f1(r * 0.7) + ',' + f1(r * 0.4) + ' ' + f1(r * 1.4) + ',0" fill="none" stroke="#2563eb" stroke-width="4"/></g>';
  }
  function orange(x, y, r) { r = r || 16; return '<g class="obj-orange"><circle cx="' + f1(x) + '" cy="' + f1(y - r) + '" r="' + r + '" fill="#fb923c" stroke="#9a3412" stroke-width="3"/><path d="M' + f1(x) + ',' + f1(y - 2 * r) + ' l4,-7" stroke="' + GREEN + '" stroke-width="3"/></g>'; }
  function box(x, y, cls) { return '<rect class="obj-box' + (cls ? ' obj-' + cls : '') + '" x="' + f1(x - 22) + '" y="' + f1(y - 36) + '" width="44" height="36" rx="4" fill="#fdba74" stroke="#9a3412" stroke-width="3"/>'; }
  function cotton(x, y, k) {
    k = k || 1;
    return '<g class="obj-cotton"><path d="M' + f1(x - 40 * k) + ',' + f1(y) + ' q' + f1(-8 * k) + ',' + f1(-44 * k) + ' ' + f1(14 * k) + ',' + f1(-56 * k) + ' q' + f1(26 * k) + ',' + f1(-14 * k) + ' ' + f1(52 * k) + ',0 q' + f1(22 * k) + ',' + f1(12 * k) + ' ' + f1(14 * k) + ',' + f1(56 * k) + ' z" fill="#fff" stroke="#64748b" stroke-width="3"/>' +
      '<path d="M' + f1(x - 8 * k) + ',' + f1(y - 60 * k) + ' l' + f1(8 * k) + ',' + f1(-8 * k) + ' l' + f1(8 * k) + ',' + f1(8 * k) + '" fill="none" stroke="#64748b" stroke-width="3"/></g>';
  }
  function iron(x, y, k) { k = k || 1; return '<rect class="obj-iron" x="' + f1(x - 15 * k) + '" y="' + f1(y - 18 * k) + '" width="' + f1(30 * k) + '" height="' + f1(18 * k) + '" rx="3" fill="#475569" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function pumpkin(x, y) {
    return '<g class="obj-pumpkin"><ellipse cx="' + f1(x) + '" cy="' + f1(y - 30) + '" rx="44" ry="30" fill="#fb923c" stroke="#9a3412" stroke-width="3"/><path d="M' + f1(x) + ',' + f1(y - 60) + ' v60 M' + f1(x - 22) + ',' + f1(y - 56) + ' q-8,26 0,54 M' + f1(x + 22) + ',' + f1(y - 56) + ' q8,26 0,54" fill="none" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M' + f1(x) + ',' + f1(y - 60) + ' l4,-10" stroke="' + GREEN + '" stroke-width="5"/></g>';
  }
  function sack(x, y, w, h, fill, cls) {
    return '<g class="obj-' + cls + '"><path d="M' + f1(x - w / 2) + ',' + f1(y) + ' l' + f1(w * 0.1) + ',-' + f1(h) + ' q' + f1(w * 0.4) + ',-' + f1(h * 0.2) + ' ' + f1(w * 0.8) + ',0 l' + f1(w * 0.1) + ',' + f1(h) + ' z" fill="' + fill + '" stroke="#a16207" stroke-width="3"/></g>';
  }
  /** a 1-litre jug standing on y (bottom) */
  function jug(x, y, k) {
    k = k || 1;
    return '<g class="obj-jug"><path d="M' + f1(x - 18 * k) + ',' + f1(y - 50 * k) + ' h' + f1(36 * k) + ' l-' + f1(3 * k) + ',' + f1(50 * k) + ' h-' + f1(30 * k) + ' z" fill="#bfdbfe" stroke="#0369a1" stroke-width="3"/>' +
      '<path d="M' + f1(x + 18 * k) + ',' + f1(y - 42 * k) + ' q' + f1(12 * k) + ',' + f1(4 * k) + ' 0,' + f1(24 * k) + '" fill="none" stroke="#0369a1" stroke-width="3"/></g>';
  }
  /** a container drawn with area proportional to `litres` (unit = area of one litre), with `fill` litres of water */
  function vessel(x, y, w, litres, unit, fill) {
    var h = litres * unit / w, lv = (fill || 0) * unit / w, s = '';
    if (lv) s += '<rect x="' + f1(x) + '" y="' + f1(y - lv) + '" width="' + w + '" height="' + f1(lv) + '" fill="#3b82f6" opacity=".75"/>';
    s += '<path class="vessel" data-litres="' + litres + '" d="M' + f1(x) + ',' + f1(y - h) + ' V' + y + ' H' + f1(x + w) + ' V' + f1(y - h) + '" fill="none" stroke="#0f172a" stroke-width="4"/>';
    for (var i = 1; i < litres; i++) s += '<line x1="' + f1(x) + '" y1="' + f1(y - i * unit / w) + '" x2="' + f1(x + 10) + '" y2="' + f1(y - i * unit / w) + '" stroke="#0f172a" stroke-width="2"/>';
    return s;
  }
  function numCard(text) { return pic(say(80, 80, text, String(text).length > 4 ? 38 : 46)); }
  /** answer picture: a small balance, level or tilted (dir -1 left down, 1 right down), bag on the left, block on the right */
  function scalePic(dir) {
    return pic(scale(80, 34, 52, dir * 12, function (x, y) { return cotton(x, y, 0.42); }, function (x, y) { return iron(x, y, 0.7); }, 0.62));
  }

  /* ---------- figures ---------- */
  var figHook = card(ball(120, 190, 70) + orange(300, 190, 20) + '<line x1="30" y1="192" x2="370" y2="192" stroke="#a8a29e" stroke-width="4"/>', 215);

  var chainHeavy = card(scale(200, 60, 130, tiltOf(2, 0), function (x, y) { return orange(x, y, 18); }, function (x, y) { return ball(x, y, 34); }), 230);
  var chainLevel = card(scale(200, 70, 130, tiltOf(1, 1), function (x, y) { return box(x, y, 'left'); }, function (x, y) { return box(x, y, 'right'); }), 230);
  var chainWeights = card(weight(1, 80, 130) + weight(2, 200, 130) + weight(5, 320, 130) + label(80, 172, 'nhẹ', 'light', 26) + label(320, 172, 'nặng', 'heavy', 26) +
    arrow(118, 162, 282, 162, GREY, 4), 210);
  var chainMelon = card(scale(200, 60, 130, tiltOf(3, 3), function (x, y) { return melon(x, y); }, function (x, y) { return weight(2, x - 22, y, 0.62) + weight(1, x + 24, y, 0.62); }) +
    say(330, 160, '2 kg + 1 kg', 24) + say(70, 160, '? kg', 24), 230);
  var chainMelon3 = card(melon(80, 120) + say(80, 170, '3 kg', 34, GREEN) + say(270, 104, '2 kg + 1 kg', 34) + say(270, 150, '= 3 kg', 34), 200);

  var figCotton = card(cotton(110, 170, 1.4) + iron(290, 170, 1) + '<line x1="30" y1="172" x2="370" y2="172" stroke="#a8a29e" stroke-width="4"/>' +
    say(110, 206, '1 kg', 30) + say(290, 206, '1 kg', 30) + label(110, 40, 'bông', 'cotton', 26) + label(290, 120, 'sắt', 'iron', 26), 225);

  var chainJug = card(jug(130, 170, 1.6) + '<rect x="108" y="108" width="40" height="58" fill="#60a5fa" opacity=".6"/>' + say(270, 120, '1 l', 56), 200);
  var chainBucket = card(row(3, 50, 56, 150, function (x, y) { return jug(x, y, 0.9); }) + arrow(206, 120, 244, 120, GREY, 4) + vessel(260, 170, 110, 3, 3300, 3) +
    say(315, 50, '3 l', 34, GREEN) + label(106, 190, '3 ca', '3 jugs', 26), 225);
  var chainSame = card(vessel(80, 200, 44, 4, 1600, 4) + vessel(190, 200, 176, 4, 1600, 4) + say(102, 44, '4 l', 34, GREEN) + say(278, 146, '4 l', 34, GREEN), 220);

  var figTank = card(row(5, 40, 46, 150, function (x, y) { return jug(x, y, 0.8); }) + arrow(250, 110, 284, 110, GREY, 4) +
    '<rect x="296" y="60" width="80" height="110" rx="6" fill="#e0f2fe" stroke="#0f172a" stroke-width="4"/>' + say(336, 130, '?', 44, BLUE) + label(132, 192, '5 ca đầy thùng', '5 jugs fill it', 26), 230);

  var figSummary = (function () {
    var s = '<ellipse cx="200" cy="218" rx="70" ry="34" fill="#fde68a" stroke="' + GREY + '" stroke-width="3"/>' + say(200, 230, 'kg · l', 34);
    s += scale(100, 30, 62, tiltOf(2, 0), function (x, y) { return orange(x, y, 12); }, function (x, y) { return ball(x, y, 18); }, 0.6) + label(100, 140, 'nặng thì hạ', 'heavy goes down', 24);
    s += weight(1, 244, 90, 0.7) + weight(2, 298, 90, 0.7) + weight(5, 358, 90, 0.7) + say(300, 128, '1, 2, 5 kg', 26) + label(300, 160, 'quả cân', 'weights', 24);
    s += jug(70, 350, 1) + say(140, 330, '1 l', 34) + label(100, 392, 'ca 1 lít', '1-litre jug', 24);
    s += vessel(256, 360, 24, 2, 1100, 2) + vessel(296, 360, 90, 2, 1100, 2) + label(296, 398, 'chứa bằng nhau', 'hold the same', 24);
    return card(s, 430);
  })();

  var kpDown = card(scale(200, 40, 120, tiltOf(2, 0), function (x, y) { return orange(x, y, 16); }, function (x, y) { return ball(x, y, 28); }, 0.9), 200);
  var kpLevel = card(scale(200, 46, 120, 0, function (x, y) { return melon(x, y, 0.8); }, function (x, y) { return weight(2, x - 22, y, 0.6) + weight(1, x + 22, y, 0.6); }, 0.9) + say(80, 190, '3 kg', 30) + say(300, 190, '2 kg + 1 kg', 24), 205);
  var kpKg = card(weight(1, 90, 110) + weight(2, 200, 110) + weight(5, 310, 110) + say(200, 160, 'kg', 40), 180);
  var kpLitre = card(jug(120, 150, 1.4) + say(260, 110, '1 l', 50), 180);
  var kpBig = card(cotton(120, 150, 1.3) + iron(290, 150) + say(120, 30, '1 kg', 28) + say(290, 120, '1 kg', 28) + say(205, 100, '=', 40), 180);

  var figPumpkin = card(scale(200, 56, 130, tiltOf(0, 2), function (x, y) { return pumpkin(x, y); }, function (x, y) { return sack(x, y, 46, 50, '#fef3c7', 'rice'); }), 235);
  var figMelonPlus = card(scale(200, 70, 130, tiltOf(3, 3), function (x, y) { return melon(x, y); }, function (x, y) { return weight(2, x - 22, y, 0.62) + weight(1, x + 24, y, 0.62); }) +
    weight(1, 366, 48, 0.62) + arrow(366, 56, 352, 90, GREY, 4) + say(300, 30, '+ 1 kg', 26, BLUE) + say(330, 176, '2 kg + 1 kg', 24) + say(70, 176, '3 kg', 24), 240);
  var figBags = card(sack(110, 170, 100, 110, '#fef3c7', 'rice') + say(110, 132, '8 kg', 30) + sack(290, 170, 76, 80, '#fff', 'sugar') + say(290, 148, '5 kg', 30) +
    label(110, 204, 'gạo', 'rice', 24) + label(290, 204, 'đường', 'sugar', 24), 230);
  var figVaseBasin = card(vessel(70, 190, 50, 3, 2200, 0) + vessel(170, 190, 200, 5, 2200, 0) + label(95, 28, 'bình', 'vase', 26) + label(270, 100, 'chậu', 'basin', 26) +
    say(95, 216, '3 ca', 24) + say(270, 216, '5 ca', 24), 230);
  var figShopping = card(sack(110, 160, 80, 70, '#fed7aa', 'oranges') + orange(96, 106, 12) + orange(122, 104, 12) + say(110, 196, '2 kg', 30) +
    sack(290, 160, 90, 100, '#fef3c7', 'rice') + say(290, 196, '5 kg', 30) + say(200, 120, '+', 40), 215);
  var figCan = card('<rect x="50" y="50" width="120" height="140" rx="10" fill="#e0f2fe" stroke="#0f172a" stroke-width="4"/><rect x="150" y="30" width="24" height="24" fill="#94a3b8" stroke="#0f172a" stroke-width="3"/>' +
    say(110, 130, '10 l', 34) + arrow(190, 110, 236, 110, GREY, 4) + row(4, 262, 34, 150, function (x, y) { return jug(x, y, 0.7); }) + say(312, 196, '4 l', 30), 215);

  var lesson = {
    id: 'm2-kg-litre',
    version: 1,
    minutes: 15,
    summary: q('Quả bóng to hay quả cam nhỏ, cái nào nặng hơn?', 'A big ball or a small orange: which is heavier?'),
    terms: [
      { vi: 'nặng hơn', en: 'heavier' },
      { vi: 'nhẹ hơn', en: 'lighter' },
      { vi: 'cân đĩa', en: 'pan balance' },
      { vi: 'quả cân', en: 'weight' },
      { vi: 'ki-lô-gam', en: 'kilogram' },
      { vi: 'lít', en: 'litre' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình làm quen cân đĩa và đơn vị ki-lô-gam', en: 'Animated intro to balance scales and kilograms' },
        url: 'https://www.youtube.com/watch?v=P5TGyT263tg' },
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình đo nước bằng ca 1 lít và đơn vị lít', en: 'Animated intro to measuring water with a 1-liter cup' },
        url: 'https://www.youtube.com/watch?v=sq6w6YTOy2g' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'So sánh nặng nhẹ, cân thăng bằng và đọc số ki-lô-gam', en: 'Comparing weights, balance scales, and reading kg' },
        url: 'https://www.youtube.com/watch?v=AfSluOrdVRM' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cân đĩa và lít cho trẻ (tiếng Anh)', 'Balance scales and litres for kids'), url: searchUrl('balance scale heavier lighter kilograms litres for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Quả bóng nhựa to hơn quả cam rất nhiều.', 'The plastic ball is much bigger than the orange.'),
        figure: { svg: figHook, alt: q('Một quả bóng nhựa to và một quả cam nhỏ đặt trên sàn.', 'A big plastic ball and a small orange on the floor.') },
        prompt: q('Quả nào nặng hơn?', 'Which one is heavier?'),
        options: [
          { text: q('Quả bóng to', 'The big ball'), svg: pic(ball(80, 112, 46)), alt: q('Quả bóng nhựa to.', 'The big plastic ball.') },
          { text: q('Quả cam', 'The orange'), svg: pic(orange(80, 100, 26)), alt: q('Quả cam.', 'The orange.') }
        ],
        answer: 1,
        reveal: q('Quả cam nặng hơn. Bóng nhựa to nhưng rỗng, rất nhẹ. Muốn biết nặng nhẹ thì đặt lên cân.', 'The orange is heavier. The ball is big but hollow and very light. To know, put them on a balance.')
      },
      explore: {
        intro: q('Con đặt quả cân cho cân thăng bằng. Rồi sang Lít để rót nước.', 'Add weights until the balance is level. Then go to Litres and pour.'),
        widget: 'm2-kg-litre/balance',
        tasks: [
          { id: 'balance', text: q('Đặt quả cân cho cân thăng bằng.', 'Add weights until the balance is level.'), auto: true },
          { id: 'cotton-iron', text: q('Cân túi bông, rồi cân cục sắt.', 'Weigh the bag of cotton, then the iron block.'), auto: true },
          { id: 'fill', text: q('Bấm Lít, rót đầy một cái.', 'Press Litres and fill one container.'), auto: true },
          { id: 'compare', text: q('Rót đầy cả bình cao và chậu thấp.', 'Fill both the tall vase and the low basin.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cân đĩa', 'The pan balance'), items: [
            { text: q('Bên nặng hơn thì đĩa hạ xuống.', 'The heavier side goes down.'), svg: chainHeavy, alt: q('Cân đĩa: đĩa trái có quả cam hạ xuống, đĩa phải có quả bóng to nâng lên.', 'A pan balance: the left pan with the orange is down, the right pan with the big ball is up.') },
            { text: q('Nặng bằng nhau thì cân thăng bằng.', 'Equal weights: the balance is level.'), svg: chainLevel, alt: q('Cân đĩa thăng bằng, mỗi đĩa có một cái hộp giống nhau.', 'A level pan balance with the same box on each pan.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Vật to hơn chưa chắc nặng hơn. Quả bóng to mà nhẹ hơn quả cam.', 'Bigger is not always heavier. The big ball is lighter than the orange.') },
          { type: 'chain', title: q('Ki-lô-gam', 'Kilograms'), items: [
            { text: q('Quả cân 1 kg, 2 kg, 5 kg.', 'Weights of 1 kg, 2 kg and 5 kg.'), svg: chainWeights, alt: q('Ba quả cân 1 kg, 2 kg, 5 kg, từ nhẹ đến nặng.', 'Three weights, 1 kg, 2 kg and 5 kg, from light to heavy.') },
            { text: q('Dưa hấu cân bằng 2 kg và 1 kg.', 'The watermelon balances 2 kg and 1 kg.'), svg: chainMelon, alt: q('Cân thăng bằng: đĩa trái có quả dưa hấu, đĩa phải có quả cân 2 kg và 1 kg.', 'A level balance: a watermelon on the left, weights of 2 kg and 1 kg on the right.') },
            { text: q('Vậy dưa hấu nặng 3 kg.', 'So the watermelon weighs 3 kg.'), svg: chainMelon3, alt: { vi: 'Quả dưa hấu 3 kg. 2 kg + 1 kg = 3 kg.', en: 'A 3 kg watermelon. 2 kg + 1 kg = 3 kg.', say: q('Quả dưa hấu 3 ki-lô-gam. 2 ki-lô-gam cộng 1 ki-lô-gam bằng 3 ki-lô-gam.', 'A 3 kilogram watermelon. 2 kilograms plus 1 kilogram equals 3 kilograms.') } }
          ] },
          { type: 'check', question: {
            id: 'w-cotton', type: 'mcq', prompt: q('1 kg bông và 1 kg sắt, bên nào nặng hơn?', '1 kg of cotton and 1 kg of iron: which is heavier?'),
            figure: { svg: figCotton, alt: q('Một túi bông to ghi 1 kg và một cục sắt nhỏ ghi 1 kg.', 'A big bag of cotton marked 1 kg and a small iron block marked 1 kg.') },
            options: [
              { text: q('Nặng bằng nhau', 'They weigh the same'), svg: scalePic(0), alt: q('Cân thăng bằng.', 'A level balance.'), correct: true, feedback: q('Đúng. Cả hai đều nặng 1 kg, đặt lên cân thì cân thăng bằng.', 'Yes. Both weigh 1 kg, so the balance is level.') },
              { text: q('Sắt nặng hơn', 'The iron'), svg: scalePic(1), alt: q('Cân lệch, bên cục sắt hạ xuống.', 'A tilted balance, the iron side down.'), feedback: q('Sắt nhỏ mà chắc, nhưng ở đây cả hai đều nặng 1 kg. Cân sẽ thăng bằng.', 'Iron is small and solid, but here both weigh 1 kg. The balance stays level.') },
              { text: q('Bông nặng hơn', 'The cotton'), svg: scalePic(-1), alt: q('Cân lệch, bên túi bông hạ xuống.', 'A tilted balance, the cotton side down.'), feedback: q('Túi bông to hơn nhưng vẫn chỉ nặng 1 kg, bằng 1 kg sắt.', 'The bag is bigger but still weighs 1 kg, the same as 1 kg of iron.') }
            ],
            explain: q('Cùng 1 kg thì nặng bằng nhau, dù to hay nhỏ.', 'The same number of kilograms weighs the same, big or small.')
          } },
          { type: 'chain', title: q('Lít', 'Litres'), items: [
            { text: q('Ca này chứa 1 lít nước.', 'This jug holds 1 litre of water.'), svg: chainJug, alt: q('Một cái ca có nước, ghi 1 l.', 'A jug of water marked 1 l.') },
            { text: q('Rót 3 ca thì đầy xô, xô chứa 3 l.', '3 jugs fill the bucket: it holds 3 l.'), svg: chainBucket, alt: q('Ba ca nước rót vào xô. Xô đầy, ghi 3 l.', 'Three jugs poured into a bucket. It is full: 3 l.') },
            { text: q('Bình cao và chậu thấp đều chứa 4 l.', 'The tall vase and the low basin both hold 4 l.'), svg: chainSame, alt: q('Một bình cao hẹp và một chậu thấp rộng, cái nào cũng đầy 4 l nước.', 'A tall narrow vase and a low wide basin, each full with 4 l.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Bình cao hơn chưa chắc chứa nhiều hơn. Phải rót bằng ca 1 lít mới biết.', 'A taller container does not always hold more. Pour 1-litre jugs to find out.') },
          { type: 'check', question: {
            id: 'w-tank', type: 'mcq', prompt: q('Rót 5 ca 1 lít thì đầy thùng. Thùng chứa mấy lít?', '5 one-litre jugs fill the tank. How many litres does it hold?'),
            figure: { svg: figTank, alt: q('Năm cái ca, mũi tên chỉ vào cái thùng có dấu hỏi. Chữ ghi 5 ca đầy thùng.', 'Five jugs and an arrow to a tank with a question mark. 5 jugs fill it.') },
            options: [
              { text: q('5 l', '5 l'), svg: numCard('5 l'), alt: q('5 lít.', '5 litres.'), correct: true, feedback: q('Đúng. Mỗi ca 1 lít, 5 ca là 5 lít.', 'Yes. Each jug is 1 litre, so 5 jugs are 5 litres.') },
              { text: q('1 l', '1 l'), svg: numCard('1 l'), alt: q('1 lít.', '1 litre.'), feedback: q('1 lít chỉ là một ca. Rót 5 ca mới đầy, nên thùng chứa 5 lít.', '1 litre is just one jug. It takes 5 jugs, so the tank holds 5 litres.') },
              { text: q('6 l', '6 l'), svg: numCard('6 l'), alt: q('6 lít.', '6 litres.'), feedback: q('Đếm từng ca một, được 5 ca. Thùng chứa 5 lít, không phải 6.', 'Count the jugs one by one: 5. The tank holds 5 litres, not 6.') }
            ],
            explain: q('Rót mấy ca 1 lít thì chứa mấy lít.', 'As many 1-litre jugs, as many litres.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ở giữa: kg và l. Xung quanh: cân đĩa, bên nặng hạ xuống; quả cân 1, 2, 5 kg; ca 1 lít; bình cao và chậu thấp chứa bằng nhau.', 'In the middle: kg and l. Around it: a pan balance, the heavy side down; weights of 1, 2 and 5 kg; a 1-litre jug; a tall vase and a low basin holding the same.') },
        keyPoints: [
          { text: q('Bên nặng hơn thì hạ xuống.', 'The heavier side goes down.'), svg: kpDown, alt: q('Cân lệch, bên quả cam hạ xuống.', 'A tilted balance, the orange side down.') },
          { text: q('Thăng bằng là nặng bằng nhau.', 'Level means the same weight.'), svg: kpLevel, alt: q('Cân thăng bằng: dưa hấu 3 kg, quả cân 2 kg và 1 kg.', 'A level balance: a 3 kg watermelon against 2 kg and 1 kg.') },
          { text: q('Cân bằng ki-lô-gam.', 'Weigh in kilograms.'), svg: kpKg, alt: q('Quả cân 1 kg, 2 kg, 5 kg.', 'Weights of 1 kg, 2 kg, 5 kg.') },
          { text: q('Đo nước bằng ca 1 lít.', 'Measure water with a 1-litre jug.'), svg: kpLitre, alt: q('Ca 1 lít.', 'A 1-litre jug.') },
          { text: q('To hơn chưa chắc nặng hơn.', 'Bigger is not always heavier.'), svg: kpBig, alt: q('1 kg bông bằng 1 kg sắt.', '1 kg of cotton equals 1 kg of iron.') }
        ],
        links: [{ lesson: 'm2-add-sub-20', note: q('Cộng, trừ số ki-lô-gam, số lít cũng là cộng, trừ qua 10, như 8 + 5 hay 10 − 4.', 'Adding and subtracting kilograms or litres is adding and subtracting across 10, like 8 + 5 or 10 − 4.') }]
      },
      practice: {
        questions: [
          { id: 'p-pumpkin', type: 'mcq', kind: 'find-error',
            prompt: q('Bin nói: quả bí to hơn nên nặng hơn túi gạo. Đúng không?', 'Bin says: the pumpkin is bigger, so it is heavier than the bag of rice. Is he right?'),
            figure: { svg: figPumpkin, alt: q('Cân đĩa: đĩa trái có quả bí to nâng lên, đĩa phải có túi gạo nhỏ hạ xuống.', 'A pan balance: the left pan with a big pumpkin is up, the right pan with a small bag of rice is down.') },
            options: [
              { text: q('Sai, gạo nặng hơn', 'No, the rice is heavier'), svg: pic(sack(80, 100, 56, 64, '#fef3c7', 'rice')), alt: q('Túi gạo.', 'The bag of rice.'), correct: true, feedback: q('Đúng. Đĩa có túi gạo hạ xuống, nên gạo nặng hơn dù nhỏ hơn.', 'Yes. The pan with the rice is down, so the rice is heavier, though smaller.') },
              { text: q('Đúng, bí nặng hơn', 'Yes, the pumpkin is'), svg: pic(pumpkin(80, 100)), alt: q('Quả bí.', 'The pumpkin.'), feedback: q('Nhìn cân: đĩa có quả bí lại nâng lên. Bên nhẹ hơn mới nâng lên.', 'Look at the balance: the pumpkin pan is up. The lighter side goes up.') },
              { text: q('Sai, nặng bằng nhau', 'No, they weigh the same'), svg: pic(say(80, 82, '=', 56)), alt: q('Dấu bằng.', 'An equals sign.'), feedback: q('Nặng bằng nhau thì cân thăng bằng. Ở đây cân lệch về phía túi gạo.', 'The same weight would make the balance level. Here it tilts towards the rice.') }
            ],
            explain: q('Xem đĩa nào hạ xuống, đừng nhìn vật nào to.', 'Look at which pan goes down, not at which thing is bigger.') },
          { id: 'p-add-kg', type: 'mcq', kind: 'what-if',
            prompt: q('Cân đang thăng bằng. Thêm 1 kg vào đĩa phải thì sao?', 'The balance is level. What if you add 1 kg to the right pan?'),
            figure: { svg: figMelonPlus, alt: q('Cân thăng bằng: dưa hấu ở đĩa trái, quả cân 2 kg và 1 kg ở đĩa phải. Một quả cân 1 kg nữa sắp đặt vào đĩa phải.', 'A level balance: a watermelon on the left, 2 kg and 1 kg on the right. One more 1 kg weight is about to go on the right.') },
            options: [
              { text: q('Đĩa phải hạ xuống', 'The right pan goes down'), svg: pic(scale(80, 34, 52, 12, function (x, y) { return melon(x, y, 0.4); }, function (x, y) { return weight(2, x - 10, y, 0.4) + weight(1, x + 10, y, 0.4) + weight(1, x, y - 16, 0.4); }, 0.62)), alt: q('Cân lệch, đĩa phải hạ xuống.', 'A tilted balance, the right pan down.'), correct: true, feedback: q('Đúng. Đĩa phải thành 4 kg, nặng hơn quả dưa 3 kg, nên hạ xuống.', 'Yes. The right pan now has 4 kg, more than the 3 kg melon, so it goes down.') },
              { text: q('Đĩa trái hạ xuống', 'The left pan goes down'), svg: pic(scale(80, 34, 52, -12, function (x, y) { return melon(x, y, 0.4); }, function (x, y) { return weight(2, x - 10, y, 0.4) + weight(1, x + 10, y, 0.4) + weight(1, x, y - 16, 0.4); }, 0.62)), alt: q('Cân lệch, đĩa trái hạ xuống.', 'A tilted balance, the left pan down.'), feedback: q('Thêm quả cân vào đĩa phải thì đĩa phải nặng hơn. Đĩa phải mới hạ xuống.', 'Adding a weight on the right makes the right heavier. The right pan goes down.') },
              { text: q('Vẫn thăng bằng', 'It stays level'), svg: pic(scale(80, 34, 52, 0, function (x, y) { return melon(x, y, 0.4); }, function (x, y) { return weight(2, x - 10, y, 0.4) + weight(1, x + 10, y, 0.4) + weight(1, x, y - 16, 0.4); }, 0.62)), alt: q('Cân thăng bằng.', 'A level balance.'), feedback: q('Đang bằng nhau mà thêm 1 kg vào một bên thì bên đó nặng hơn.', 'They were equal; adding 1 kg to one side makes that side heavier.') }
            ],
            explain: q('Thêm vào bên nào thì bên đó nặng hơn và hạ xuống.', 'Add to one side and that side gets heavier and goes down.') },
          { id: 'p-bags', type: 'mcq', kind: 'connect',
            prompt: q('Túi gạo nặng 8 kg, túi đường nặng 5 kg. Cả hai nặng mấy ki-lô-gam?', 'The rice weighs 8 kg and the sugar 5 kg. How many kilograms together?'),
            figure: { svg: figBags, alt: q('Túi gạo ghi 8 kg và túi đường ghi 5 kg.', 'A bag of rice marked 8 kg and a bag of sugar marked 5 kg.') },
            options: [
              { text: q('13 kg', '13 kg'), svg: numCard('13 kg'), alt: q('13 ki-lô-gam.', '13 kilograms.'), correct: true, feedback: q('Đúng. 8 + 5 = 13. 8 thêm 2 là 10, thêm 3 là 13. Cả hai nặng 13 kg.', 'Yes. 8 + 5 = 13: 8 and 2 make 10, 3 more make 13. Together 13 kg.') },
              { text: q('12 kg', '12 kg'), svg: numCard('12 kg'), alt: q('12 ki-lô-gam.', '12 kilograms.'), feedback: q('8 thêm 2 là 10, còn 3. 10 và 3 là 13, không phải 12.', '8 and 2 make 10, with 3 left. 10 and 3 make 13, not 12.') },
              { text: q('3 kg', '3 kg'), svg: numCard('3 kg'), alt: q('3 ki-lô-gam.', '3 kilograms.'), feedback: q('Hỏi cả hai thì gộp lại, làm phép cộng. 8 + 5 = 13.', 'Both together means put together: add. 8 + 5 = 13.') }
            ],
            explain: q('Gộp hai túi thì cộng số ki-lô-gam, cộng qua 10 như bài trước.', 'Two bags together: add the kilograms, across 10 like the last lesson.') },
          { id: 'p-vase', type: 'mcq', kind: 'explain',
            prompt: q('Bình cao và chậu thấp, cái nào chứa nhiều nước hơn?', 'The tall vase or the low basin: which holds more water?'),
            figure: { svg: figVaseBasin, alt: q('Bình cao hẹp rót được 3 ca. Chậu thấp rộng rót được 5 ca.', 'The tall narrow vase takes 3 jugs. The low wide basin takes 5 jugs.') },
            options: [
              { text: q('Chậu thấp', 'The low basin'), svg: pic(vessel(30, 100, 100, 5, 1000, 0)), alt: q('Chậu thấp, rộng.', 'The low, wide basin.'), correct: true, feedback: q('Đúng. Chậu rót được 5 ca, bình chỉ 3 ca. Chậu chứa nhiều hơn.', 'Yes. The basin takes 5 jugs, the vase only 3. The basin holds more.') },
              { text: q('Bình cao', 'The tall vase'), svg: pic(vessel(62, 100, 36, 3, 1000, 0)), alt: q('Bình cao, hẹp.', 'The tall, narrow vase.'), feedback: q('Bình cao hơn nhưng hẹp. Đếm ca thì bình 3 l, chậu 5 l.', 'The vase is taller but narrow. Counting jugs: vase 3 l, basin 5 l.') },
              { text: q('Bằng nhau', 'The same'), svg: pic(say(80, 82, '=', 56)), alt: q('Dấu bằng.', 'An equals sign.'), feedback: q('Bình rót 3 ca, chậu rót 5 ca. Hai cái chứa không bằng nhau.', 'The vase takes 3 jugs, the basin 5. They do not hold the same.') }
            ],
            explain: q('Muốn biết chứa bao nhiêu thì đếm số ca 1 lít.', 'To know how much it holds, count the 1-litre jugs.') }
        ]
      },
      apply: {
        intro: q('Cân và đo ở nhà nào.', 'Weighing and measuring at home.'),
        questions: [
          { id: 'a-shopping', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ mua 2 kg cam và 5 kg gạo. Mẹ xách tất cả mấy ki-lô-gam?', 'Mum buys 2 kg of oranges and 5 kg of rice. How many kilograms does she carry?'),
            figure: { svg: figShopping, alt: q('Túi cam ghi 2 kg và túi gạo ghi 5 kg.', 'A bag of oranges marked 2 kg and a bag of rice marked 5 kg.') },
            options: [
              { text: q('7 kg', '7 kg'), svg: numCard('7 kg'), alt: q('7 ki-lô-gam.', '7 kilograms.'), correct: true, feedback: q('Đúng. 2 + 5 = 7. Mẹ xách 7 kg.', 'Yes. 2 + 5 = 7. Mum carries 7 kg.') },
              { text: q('3 kg', '3 kg'), svg: numCard('3 kg'), alt: q('3 ki-lô-gam.', '3 kilograms.'), feedback: q('Xách cả hai túi thì gộp lại, làm phép cộng. 2 + 5 = 7.', 'Carrying both bags means putting together: add. 2 + 5 = 7.') },
              { text: q('6 kg', '6 kg'), svg: numCard('6 kg'), alt: q('6 ki-lô-gam.', '6 kilograms.'), feedback: q('Từ 5 đếm tiếp 6, 7. Vậy 2 + 5 = 7, không phải 6.', 'From 5, count on 6, 7. So 2 + 5 = 7, not 6.') }
            ],
            explain: q('Cả hai túi thì cộng số ki-lô-gam.', 'Both bags: add the kilograms.') },
          { id: 'a-water', type: 'mcq', kind: 'real-world',
            prompt: q('Can có 10 l nước. Mẹ rót ra 4 l. Can còn mấy lít?', 'The can holds 10 l of water. Mum pours out 4 l. How many litres are left?'),
            figure: { svg: figCan, alt: q('Can nước ghi 10 l. Bốn ca 1 lít được rót ra, ghi 4 l.', 'A water can marked 10 l. Four 1-litre jugs are poured out: 4 l.') },
            options: [
              { text: q('6 l', '6 l'), svg: numCard('6 l'), alt: q('6 lít.', '6 litres.'), correct: true, feedback: q('Đúng. 10 − 4 = 6. Can còn 6 l. Thử lại: 6 + 4 = 10.', 'Yes. 10 − 4 = 6. 6 l are left. Check: 6 + 4 = 10.') },
              { text: q('14 l', '14 l'), svg: numCard('14 l'), alt: q('14 lít.', '14 litres.'), feedback: q('Rót ra thì nước ít đi, phải làm phép trừ. 10 − 4 = 6.', 'Pouring out leaves less water: subtract. 10 − 4 = 6.') },
              { text: q('4 l', '4 l'), svg: numCard('4 l'), alt: q('4 lít.', '4 litres.'), feedback: q('4 l là phần rót ra. Can còn 10 − 4 = 6 l.', '4 l is what was poured out. The can has 10 − 4 = 6 l left.') }
            ],
            explain: q('Rót ra là bớt đi, làm phép trừ.', 'Pouring out is taking away: subtract.') }
        ],
        mission: q('Con nhờ bố mẹ xem túi gạo, gói đường ghi mấy ki-lô-gam, chai nước ghi mấy lít.', 'Ask your parents to show you how many kilograms a bag of rice says, and how many litres a bottle says.')
      },
      review: {
        cards: [
          { id: 'c-down', front: q('Cân đĩa: bên nào hạ xuống?', 'Pan balance: which side goes down?'), back: q('Bên nặng hơn.', 'The heavier side.'), figure: { svg: kpDown, alt: q('Bên quả cam hạ xuống.', 'The orange side is down.') } },
          { id: 'c-level', front: q('Cân thăng bằng nghĩa là gì?', 'What does a level balance mean?'), back: q('Hai bên nặng bằng nhau.', 'Both sides weigh the same.') },
          { id: 'c-cotton', front: q('1 kg bông và 1 kg sắt, cái nào nặng hơn?', '1 kg of cotton or 1 kg of iron: which is heavier?'), back: q('Nặng bằng nhau, đều 1 kg.', 'The same: both are 1 kg.') },
          { id: 'c-units', front: q('Ki-lô-gam và lít viết tắt thế nào?', 'How do you write kilograms and litres short?'), back: { vi: 'Ki-lô-gam viết là kg, lít viết là l.', en: 'Kilograms: kg. Litres: l.', say: { vi: 'Ki-lô-gam viết là ca gờ, lít viết là e lờ.', en: 'Kilograms are written k g, litres are written l.' } } },
          { id: 'c-tall', front: q('Bình cao hơn có chắc chứa nhiều hơn không?', 'Does a taller container always hold more?'), back: q('Chưa chắc. Phải rót ca 1 lít để đo.', 'Not always. Pour 1-litre jugs to measure.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
