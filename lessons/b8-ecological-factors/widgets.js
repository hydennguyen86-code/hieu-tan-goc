/* b8-ecological-factors/tolerance-curve. Version 3: three games, guess first and only then see the result
 * (which zone a value falls in, which factor is at work, which of two species survives a change). Only the first guess of a case counts.
 * All species and their numbers in games 1 and 3 are made up ("giả sử"). Sources of the scenes in game 2, read 26/12/2026:
 * pale, stretched plants in the dark: Kimball's Biology 16.4C, https://bio.libretexts.org/Bookshelves/Introductory_and_General_Biology/Biology_(Kimball)/16%3A_The_Anatomy_and_Physiology_of_Plants/16.04%3A_Plant_Development_-_Fundamentals/16.4C%3A_Etiolation ;
 * crowded plants: https://en.wikipedia.org/wiki/Thinning ; ectotherms on rocks and in cooler places: OpenStax Biology 2e, 33.3,
 * https://openstax.org/books/biology-2e/pages/33-3-homeostasis , and https://www.nps.gov/glca/learn/nature/reptiles.htm ;
 * bagged guava and fruit flies: https://agris.fao.org/search/en/records/65fc0ebfce216acd4b808454 ;
 * trees shaped by steady wind: https://www.weathergamut.com/2011/12/15/flag-trees/ */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4, NB = '\u00a0';

  /* ---------- tolerance curve, shared by the lesson figure (tilapia) and game 1 ---------- */
  var TILAPIA = { min: 5.6, optLow: 20, opt: 30, optHigh: 35, max: 42, scaleMin: 0, scaleMax: 50 };   // 5.6, 30, 42: textbook; 20 and 35: assumed
  function xOf(v, lim) { var L = lim || TILAPIA; return L === TILAPIA ? 60 + v * 6.4 : 36 + (v - L.scaleMin) / (L.scaleMax - L.scaleMin) * 332; }
  function zone(v, lim) {
    var L = lim || TILAPIA;
    if (v < L.min || v > L.max) return 'lethal';
    return v >= L.optLow && v <= L.optHigh ? 'optimal' : 'stress';
  }
  /** How well the species lives, 0 to 1: 0 at both limits, 1 at the optimum, smooth in between. */
  function act(v, lim) {
    var L = lim || TILAPIA;
    if (v <= L.min || v >= L.max) return 0;
    var u = v <= L.opt ? (v - L.min) / (L.opt - L.min) : (L.max - v) / (L.max - L.opt);
    return u * u * (3 - 2 * u);
  }
  function activityLevel(v, lim) { return Math.round(act(v, lim) * 100); }
  function yOf(v, lim) { return lim && lim !== TILAPIA ? 176 - 110 * act(v, lim) : 238 - 120 * act(v); }
  function curvePath(lim) {
    var L = lim || TILAPIA, d = '', n = 120;
    for (var i = 0; i <= n; i++) { var v = L.min + (L.max - L.min) * i / n; d += (i ? 'L' : 'M') + xOf(v, L).toFixed(2) + ',' + yOf(v, L).toFixed(2); }
    return d;
  }

  /** a sentence in both languages; in Vietnamese a number and its unit never part */
  function q(v, e) { return { vi: v.replace(/(\d) (°C|g\/L|giờ)/g, '$1' + NB + '$2'), en: e }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- game 1: which zone does this value fall in? ---------- */
  var ZONE = { optimal: q('Thuận lợi', 'Optimal range'), stress: q('Chống chịu', 'Stress zone'), lethal: q('Ngoài giới hạn', 'Beyond the limits') };
  function species(min, lo, hi, max, s0, s1) { return { min: min, optLow: lo, opt: (lo + hi) / 2, optHigh: hi, max: max, scaleMin: s0, scaleMax: s1 }; }
  var TEMP = q('Nhiệt độ (°C)', 'Temperature (°C)'), SALT = q('Độ mặn (g/L)', 'Salt (g/L)'), SUN = q('Giờ nắng mỗi ngày', 'Hours of sun a day');
  var CURVE = [
    { id: 'greens', name: q('Rau', 'Greens'), axis: TEMP, lim: species(5, 14, 22, 33, 0, 40), value: 29, order: ['lethal', 'stress', 'optimal'],
      say: q('Giả sử một loài rau sống được ở 5–33 °C, lớn tốt nhất ở 14–22 °C. Cả tuần nay vườn 29 °C. Rau đang ở khoảng nào?', 'Suppose a leafy vegetable can live at 5–33 °C and grows best at 14–22 °C. The garden has been at 29 °C all week. Which zone is it in?'),
      why: q('29 đã qua 22 nhưng chưa tới 33. Rau còn sống, chỉ lớn chậm.', '29 is past 22 but not yet 33. The plants are alive, only growing slowly.') },
    { id: 'balcony', name: q('Cây ban công', 'Balcony plant'), axis: SUN, lim: species(2, 4, 7, 10, 0, 12), value: 5, order: ['optimal', 'stress', 'lethal'],
      say: q('Giả sử một loài cây sống được khi có 2–10 giờ nắng mỗi ngày, lớn tốt nhất ở 4–7 giờ. Ban công có 5 giờ. Cây đang ở khoảng nào?', 'Suppose a plant can live with 2–10 hours of sun a day and grows best with 4–7. The balcony gets 5 hours. Which zone is it in?'),
      why: q('5 nằm giữa 4 và 7. Nắng tới 9 giờ thì cây này lại yếu đi, không phải càng nhiều càng tốt.', '5 lies between 4 and 7. With 9 hours this plant would get weaker, so more is not always better.') },
    { id: 'shrimp', name: q('Tôm', 'Shrimp'), axis: SALT, lim: species(5, 14, 24, 40, 0, 45), value: 3, order: ['lethal', 'optimal', 'stress'],
      say: q('Giả sử một loài tôm sống được khi nước có 5–40 g/L muối, lớn tốt nhất ở 14–24 g/L. Mưa mấy ngày, nước chỉ còn 3 g/L. Tôm đang ở khoảng nào?', 'Suppose a shrimp can live in water with 5–40 g/L of salt and grows best at 14–24 g/L. After days of rain the water has only 3 g/L. Which zone is it in?'),
      why: q('3 thấp hơn 5. Nước quá nhạt, để lâu thì tôm chết.', '3 is lower than 5. The water is not salty enough, and in time the shrimp die.') },
    { id: 'worm', name: q('Giun', 'Worms'), axis: q('Độ ẩm đất (%)', 'Soil moisture (%)'), lim: species(30, 50, 72, 88, 20, 100), value: 36, order: ['optimal', 'lethal', 'stress'],
      say: q('Giả sử một loài giun sống được khi đất ẩm 30–88%, khoẻ nhất ở 50–72%. Đất vườn đang khô dần, còn 36%. Giun đang ở khoảng nào?', 'Suppose a worm can live in soil with 30–88% moisture and does best at 50–72%. The garden is drying out and is now at 36%. Which zone is it in?'),
      why: q('36 vẫn trên 30 nhưng dưới 50. Giun còn sống mà yếu. Khô thêm nữa là nguy.', '36 is still above 30 but below 50. The worms are alive but weak. Any drier and they are in danger.') },
    { id: 'coldfish', name: q('Cá suối', 'Stream fish'), axis: TEMP, lim: species(3, 9, 16, 23, 0, 30), value: 27, order: ['optimal', 'stress', 'lethal'],
      say: q('Giả sử một loài cá suối lạnh sống được ở 3–23 °C, khoẻ nhất ở 9–16 °C. Có người thả nó vào hồ 27 °C. Cá ở khoảng nào?', 'Suppose a cold-stream fish can live at 3–23 °C and does best at 9–16 °C. Someone puts it in a lake at 27 °C. Which zone is it in?'),
      why: q('27 °C mình thấy dễ chịu, nhưng đã cao hơn 23. Phải so với giới hạn của cá, không so với mình.', '27 °C feels pleasant to us, but it is above 23. Compare with the limits of the fish, not with your own.') },
    { id: 'algae', name: q('Tảo', 'Algae'), axis: TEMP, lim: species(12, 20, 30, 37, 5, 45), value: 21, order: ['stress', 'optimal', 'lethal'],
      say: q('Giả sử một loài tảo sống được ở 12–37 °C, lớn nhanh nhất ở 20–30 °C. Bể nuôi đang 21 °C. Tảo ở khoảng nào?', 'Suppose an alga can live at 12–37 °C and grows fastest at 20–30 °C. The tank is at 21 °C. Which zone is it in?'),
      why: q('21 sát mép 20 nhưng vẫn nằm trong 20–30.', '21 is close to the edge at 20 but still inside 20–30.') }
  ];
  CURVE.forEach(function (c) { c.result = zone(c.value, c.lim); });

  /* ---------- game 2: two living things side by side; which factor makes the difference? ---------- */
  var FACTOR = { light: q('Ánh sáng', 'Light'), temp: q('Nhiệt độ', 'Temperature'), water: q('Nước', 'Water'), wind: q('Gió', 'Wind'),
    crowd: q('Cây mọc chen', 'Crowding plants'), insect: q('Côn trùng', 'Insects') };
  var CAUSE = [
    { id: 'grass', name: q('Bãi cỏ', 'Lawn'), order: ['wind', 'insect', 'light'], result: 'light',
      say: q('Con nhấc tấm ván nằm lâu ngày trên bãi cỏ. Cỏ ở dưới vàng nhạt, thân dài ngoằng. Cỏ xung quanh xanh. Do đâu?', 'You lift a board that has lain on the lawn for a long time. The grass below is pale yellow with long thin stems. The grass around it is green. What caused it?'),
      why: q('Ở chỗ tối, cỏ không tạo được chất diệp lục nên vàng nhạt, thân cố vươn dài.', 'In the dark, grass cannot make its green pigment, so it is pale, and its stems stretch.') },
    { id: 'trays', name: q('Hai khay rau', 'Two trays'), order: ['crowd', 'temp', 'insect'], result: 'crowd',
      say: q('Hai khay rau cùng giống, để cạnh nhau, tưới như nhau. Khay gieo dày cây nào cũng gầy. Khay gieo thưa cây mập. Do đâu?', 'Two trays of the same vegetable stand side by side and get the same water. In the thickly sown tray every plant is thin. In the other they are sturdy. What caused it?'),
      why: q('Gieo dày thì cây tranh nhau nước, ánh sáng và chất khoáng. Nhổ tỉa bớt thì cây còn lại lớn khoẻ.', 'Thickly sown plants compete for water, light and minerals. Thin them out and the rest grow well.') },
    { id: 'lizard', name: q('Thằn lằn', 'Lizard'), order: ['temp', 'wind', 'water'], result: 'temp',
      say: q('Sáng sớm trời lạnh, thằn lằn bò ra tảng đá có nắng. Giữa trưa nó lại chui vào bụi cây. Do đâu?', 'On a cold early morning a lizard crawls onto a sunny rock. At noon it hides under a bush. What caused it?'),
      why: q('Thân nó ấm hay lạnh theo xung quanh. Nó tìm chỗ ấm lúc lạnh, tìm chỗ mát lúc nóng.', 'Its body warms and cools with its surroundings. It looks for warmth when cold and for shade when hot.') },
    { id: 'guava', name: q('Quả ổi', 'Guavas'), order: ['light', 'insect', 'water'], result: 'insect',
      say: q('Trên một cành ổi, quả bọc trong túi mỏng, trong suốt thì lành. Quả không bọc có lỗ nhỏ, bổ ra thấy dòi. Do đâu?', 'On one guava branch, the fruit in a thin clear bag is sound. The fruit with no bag has a tiny hole and maggots inside. What caused it?'),
      why: q('Ruồi đục quả đẻ trứng vào quả ổi, trứng nở thành dòi. Túi bọc chặn ruồi lại.', 'Fruit flies lay eggs in the guava and the eggs hatch into maggots. The bag keeps the flies out.') },
    { id: 'hill', name: q('Cây trên đồi', 'Hilltop tree'), order: ['light', 'wind', 'insect'], result: 'wind',
      say: q('Một cây đứng một mình trên đồi trống, bốn phía nắng như nhau. Cành chỉ còn ở một bên, trông như lá cờ. Do đâu?', 'A tree stands alone on a bare hill, with the same sun on every side. It has branches on one side only, like a flag. What caused it?'),
      why: q('Gió mạnh thổi mãi một hướng làm hỏng cành ở phía đón gió. Cành phía sau được thân che.', 'Strong wind from one direction damages the branches facing it. The trunk shelters those behind.') },
    { id: 'wall', name: q('Chân tường', 'By the wall'), order: ['temp', 'light', 'water'], result: 'water',
      say: q('Mùa khô, bụi cỏ dưới vòi rỉ nước vẫn xanh. Cỏ cách đó hai bước, cùng nắng, cùng đất, thì khô vàng. Do đâu?', 'In the dry season, the grass under a dripping tap stays green. Two steps away, with the same sun and soil, the grass is dry and yellow. What caused it?'),
      why: q('Chỉ có một thứ khác nhau là nước. Muốn biết do đâu, con tìm thứ khác nhau.', 'Only one thing differs: water. To find the cause, look for what is different.') }
  ];

  /* ---------- game 3: conditions change for many days; which species is still inside its limits? ---------- */
  var WHO = { p: q('Chỉ loài P', 'Only P'), q: q('Chỉ loài Q', 'Only Q'), both: q('Cả hai', 'Both'), none: q('Không loài nào', 'Neither') };
  var CHANGE = [
    { id: 'heat', name: q('Nắng nóng', 'Heatwave'), axis: TEMP, p: [12, 30], q: [16, 41], from: 24, by: 9, scale: [0, 45], order: ['q', 'both', 'p'],
      say: q('Ao đang 24 °C. Nắng nóng kéo dài làm nước tăng thêm 9 °C. Loài nào trụ được?', 'The pond is at 24 °C. A long heatwave warms it by 9 °C. Which one survives?'),
      why: q('24 + 9 = 33. Số này quá 30 của P, chưa tới 41 của Q.', '24 + 9 = 33. That is past the 30 of P but not the 41 of Q.') },
    { id: 'cold', name: q('Rét đậm', 'Cold spell'), axis: TEMP, p: [4, 27], q: [14, 37], from: 20, by: -9, scale: [0, 45], order: ['both', 'p', 'q'],
      say: q('Ao đang 20 °C. Rét đậm kéo dài làm nước giảm 9 °C. Loài nào trụ được?', 'The pond is at 20 °C. A long cold spell cools it by 9 °C. Which one survives?'),
      why: q('20 − 9 = 11. Số này còn trên 4 của P, nhưng dưới 14 của Q.', '20 − 9 = 11. That is still above the 4 of P but below the 14 of Q.') },
    { id: 'tide', name: q('Nước mặn vào', 'Salt water'), axis: SALT, p: [0, 16], q: [6, 35], from: 8, by: 6, scale: [0, 40], order: ['p', 'both', 'q'],
      say: q('Đầm đang có 8 g/L muối. Nước biển tràn vào, độ mặn tăng thêm 6 g/L. Loài nào trụ được?', 'The lagoon has 8 g/L of salt. Sea water flows in and adds 6 g/L. Which one survives?'),
      why: q('8 + 6 = 14. Số này vẫn dưới 16 của P và trên 6 của Q.', '8 + 6 = 14. That is still below the 16 of P and above the 6 of Q.') },
    { id: 'chill', name: q('Trời trở lạnh', 'Colder weeks'), axis: TEMP, p: [13, 33], q: [17, 42], from: 21, by: -10, scale: [0, 45], order: ['q', 'p', 'none'],
      say: q('Vườn đang 21 °C. Đợt lạnh dài ngày làm giảm 10 °C. Cây nào trụ được?', 'The garden is at 21 °C. A long cold spell lowers it by 10 °C. Which plant survives?'),
      why: q('21 − 10 = 11. Số này dưới cả 13 của P và 17 của Q.', '21 − 10 = 11. That is below both the 13 of P and the 17 of Q.') },
    { id: 'hotlake', name: q('Hồ nóng lên', 'Warming lake'), axis: TEMP, p: [21, 35], q: [3, 29], from: 23, by: 9, scale: [0, 45], order: ['both', 'q', 'p'],
      say: q('Hồ đang 23 °C rồi nóng thêm 9 °C trong nhiều ngày. Loài nào trụ được?', 'The lake is at 23 °C and then stays 9 °C warmer for many days. Which one survives?'),
      why: q('23 + 9 = 32. Thanh của Q dài hơn mà vẫn thua, vì nó dừng ở 29.', '23 + 9 = 32. The bar of Q is longer and still loses, because it stops at 29.') },
    { id: 'shade', name: q('Bị che nắng', 'Less sun'), axis: SUN, p: [1, 7], q: [3, 11], from: 6, by: -2, scale: [0, 12], order: ['both', 'q', 'none'],
      say: q('Sân có 6 giờ nắng mỗi ngày. Nhà bên xây cao, sân bớt 2 giờ nắng. Cây nào trụ được?', 'The yard gets 6 hours of sun a day. A tall house next door takes away 2 hours. Which plant survives?'),
      why: q('6 − 2 = 4. Số này nằm trong cả hai thanh.', '6 − 2 = 4. That lies inside both bars.') }
  ];
  function inside(v, r) { return v >= r[0] && v <= r[1]; }
  CHANGE.forEach(function (c) { c.to = c.from + c.by; var a = inside(c.to, c.p), b = inside(c.to, c.q); c.result = a && b ? 'both' : a ? 'p' : b ? 'q' : 'none'; });

  /* ---------- pictures ---------- */
  var INK = '#334155';
  function text(x, y, v, e, color, size, anchor) { return KL.svg.t(x, y, v, e, { size: size || 23, weight: 700, fill: color || '#0f172a', anchor: anchor || 'middle' }); }
  function back(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }
  function line(x1, y1, x2, y2, c, w, more) { return '<line x1="' + (+x1).toFixed(1) + '" y1="' + y1 + '" x2="' + (+x2).toFixed(1) + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  function path(d, c, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (c || fill) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '"' + (c ? ' stroke="' + c + '" stroke-width="2"' : '') + '/>'; }

  function drawCurve(c, open) {
    var L = c.lim, X = function (v) { return xOf(v, L); }, s = back(278);
    function band(a, b, fill, name) { return '<rect class="' + name + '" x="' + X(a).toFixed(2) + '" y="66" width="' + (X(b) - X(a)).toFixed(2) + '" height="110" fill="' + fill + '"/>'; }
    if (open) s += band(L.min, L.optLow, '#fde68a', 'stress') + band(L.optLow, L.optHigh, '#86efac', 'optimal') + band(L.optHigh, L.max, '#fde68a', 'stress');
    s += line(28, 176, 380, 176, INK, 3);
    [L.min, L.optLow, L.optHigh, L.max].forEach(function (v) { s += line(X(v), 176, X(v), 184, INK, 3) + text(X(v), 208, String(v), String(v), INK, 22); });
    s += text(200, 32, c.axis.vi, c.axis.en, '#1d4ed8');
    return s + (open ? path(curvePath(L), '#1d4ed8', 4) + '<path class="mark" data-x="' + X(c.value).toFixed(2) + '" d="M' + X(c.value).toFixed(2) + ',178V62" stroke="#b91c1c" stroke-width="3" fill="none"/>' +
      '<circle class="dot" cx="' + X(c.value).toFixed(2) + '" cy="' + yOf(c.value, L).toFixed(2) + '" r="8" fill="#b91c1c" stroke="#ffffff" stroke-width="2.5"/>' +
      text(200, 244, 'Vạch đỏ: ' + c.value, 'Red line: ' + c.value, '#b91c1c') : text(200, 132, '?', '?', '#64748b', 44));
  }

  function tuft(x, y, c, k) { return path([[-16, -26], [-8, -40], [0, -46], [8, -40], [16, -26]].map(function (p) { return 'M' + x + ',' + y + 'Q' + (x + p[0] * 0.3) + ',' + (y + p[1] * 0.6 * k) + ' ' + (x + p[0]) + ',' + (y + p[1] * k); }).join(''), c, 4); }
  function sprout(x, y, h, w, leaf) { return line(x, y, x, y - h, '#15803d', w) + '<ellipse cx="' + (x - leaf) + '" cy="' + (y - h) + '" rx="' + leaf + '" ry="' + leaf * 0.5 + '" fill="#22c55e"/><ellipse cx="' + (x + leaf) + '" cy="' + (y - h) + '" rx="' + leaf + '" ry="' + leaf * 0.5 + '" fill="#22c55e"/>'; }
  function sunAt(x, y) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += line(x + Math.cos(a) * 19, (y + Math.sin(a) * 19).toFixed(1), x + Math.cos(a) * 26, (y + Math.sin(a) * 26).toFixed(1), '#f59e0b', 3); } return s + dot(x, y, 14, '#facc15', '#d97706'); }
  function lizard(x, y) { return path('M' + (x - 40) + ',' + (y + 4) + 'Q' + (x - 26) + ',' + (y - 8) + ' ' + (x - 14) + ',' + y, '#65a30d', 5) + path('M' + (x - 8) + ',' + y + 'l-6,10M' + (x + 10) + ',' + y + 'l6,10', '#4d7c0f', 4) +
    '<ellipse cx="' + x + '" cy="' + (y - 1) + '" rx="18" ry="7" fill="#84cc16" stroke="#4d7c0f" stroke-width="2"/>' + dot(x + 23, y - 5, 7, '#84cc16', '#4d7c0f') + dot(x + 25, y - 7, 1.5, '#0f172a'); }
  function guava(x, y) { return line(x, 44, x, y - 26, '#78350f', 4) + '<ellipse cx="' + x + '" cy="' + y + '" rx="25" ry="28" fill="#bef264" stroke="#4d7c0f" stroke-width="2.5"/>'; }
  var HALVES = box(12, 12, 182, 164, '#f0f9ff', '#94a3b8', 12) + box(206, 12, 182, 164, '#f0f9ff', '#94a3b8', 12);
  function ground(c) { return box(15, 150, 176, 23, c, null, 8) + box(209, 150, 176, 23, c, null, 8); }
  var SCENE = {
    grass: HALVES + ground('#d6a77a') + [44, 84, 124, 164].map(function (x) { return tuft(x, 150, '#16a34a', 1); }).join('') + [238, 278, 318, 358].map(function (x) { return tuft(x, 150, '#d9c84a', 1.6); }).join('') + box(226, 28, 142, 14, '#b45309', '#78350f', 3),
    trays: HALVES + box(24, 140, 158, 26, '#92400e', '#78350f', 5) + box(218, 140, 158, 26, '#92400e', '#78350f', 5) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return sprout(36 + i * 15, 140, 58 + (i % 3) * 8, 2, 5); }).join('') + [244, 297, 350].map(function (x) { return sprout(x, 140, 62, 7, 15); }).join(''),
    lizard: HALVES + ground('#d6a77a') + sunAt(48, 50) + path('M60,150Q66,112 110,110Q160,112 172,150Z', '#57534e', 2.5, '#a8a29e') + lizard(116, 100) + sunAt(297, 46) + lizard(300, 140) + [252, 284, 316, 348].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (i % 3 ? 98 : 108) + '" r="22" fill="#15803d"/>'; }).join('') + line(240, 118, 240, 150, '#78350f', 5) + line(362, 118, 362, 150, '#78350f', 5),
    guava: HALVES + line(24, 44, 182, 44, '#78350f', 7) + line(218, 44, 376, 44, '#78350f', 7) + guava(103, 106) + '<path d="M94,58Q103,53 112,58Q142,78 140,110Q134,146 103,146Q72,146 66,110Q64,78 94,58Z" fill="#e0f2fe" fill-opacity="0.5" stroke="#0369a1" stroke-width="2.5"/>' + guava(297, 106) + dot(306, 98, 4, '#451a03') + path('M306,100q8,6 4,14q-4,6 2,10', '#fef9c3', 5),
    hill: box(12, 12, 376, 164, '#e0f2fe', '#94a3b8', 12) + path('M15,172Q200,84 385,172Z', '#4d7c0f', 2, '#a3e635') + line(200, 130, 200, 34, '#78350f', 8) + [[40, 74], [64, 88], [90, 66]].map(function (b) { return line(200, b[0], 200 + b[1], b[0] - 4, '#78350f', 4) + '<ellipse cx="' + (200 + b[1] * 0.68) + '" cy="' + (b[0] - 6) + '" rx="' + b[1] * 0.5 + '" ry="10" fill="#16a34a"/>'; }).join('') + line(200, 58, 186, 55, '#78350f', 4) + line(200, 84, 184, 82, '#78350f', 4),
    wall: HALVES + ground('#d6a77a') + box(15, 15, 30, 135, '#fca5a5', '#b91c1c') + box(212, 15, 30, 135, '#fca5a5', '#b91c1c') + path('M46,54H92V72', '#64748b', 9) + dot(92, 90, 4, '#38bdf8') + dot(92, 106, 4, '#38bdf8') + [78, 112, 146].map(function (x) { return tuft(x, 150, '#16a34a', 0.9); }).join('') + [270, 308, 346].map(function (x) { return tuft(x, 150, '#ca9a2c', 0.6); }).join('')
  };
  function drawCause(c, open) { var f = FACTOR[c.result]; return back(250) + SCENE[c.id] + (open ? text(200, 210, f.vi, f.en, '#b91c1c', 26) : text(200, 216, '?', '?', '#64748b', 34)); }

  function drawChange(c, open) {
    var X = function (v) { return 60 + (v - c.scale[0]) / (c.scale[1] - c.scale[0]) * 300; }, s = back(278) + text(200, 32, c.axis.vi, c.axis.en, '#1d4ed8');
    [['p', 'P', 74, '#7dd3fc', '#0369a1'], ['q', 'Q', 146, '#fdba74', '#c2410c']].forEach(function (b) {
      var r = c[b[0]], y = b[2];
      s += text(28, y + 20, b[1], b[1], b[4], 26) + '<rect class="' + b[0] + '" x="' + X(r[0]).toFixed(1) + '" y="' + y + '" width="' + (X(r[1]) - X(r[0])).toFixed(1) + '" height="24" rx="4" fill="' + b[3] + '" stroke="' + b[4] + '" stroke-width="2"/>' +
        r.map(function (v) { return text(X(v), y + 50, String(v), String(v), INK, 22); }).join('');
    });
    s += line(60, 206, 370, 206, INK, 3);
    if (open) s += [[74, 98], [146, 170]].map(function (y) { return '<path class="now" data-x="' + X(c.to).toFixed(1) + '" d="M' + X(c.to).toFixed(1) + ',' + (y[0] - 6) + 'V' + (y[1] + 6) + '" stroke="#b91c1c" stroke-width="5" stroke-linecap="round" fill="none"/>'; }).join('') +
      dot(X(c.to).toFixed(1), 206, 6, '#b91c1c') + text(200, 242, 'Vạch đỏ: ' + c.to, 'Red line: ' + c.to, '#b91c1c');
    else s += dot(X(c.from).toFixed(1), 206, 6, INK) + text(200, 242, 'Lúc đầu: ' + c.from + ', sau đó: ?', 'At first: ' + c.from + ', then: ?', INK);
    return s;
  }

  var GAMES = {
    curve: { task: 'optimal', list: CURVE, draw: drawCurve, height: 278, labels: ZONE, tab: q('Sống khoẻ hay yếu?', 'Healthy or weak?'), pickCase: q('Chọn một loài', 'Pick a species'),
      note: q('Thuận lợi: khoẻ, lớn nhanh. Chống chịu: còn sống nhưng yếu, lớn chậm. Ngoài giới hạn: ở lâu thì chết. Các số đều là giả sử.', 'Optimal range: healthy, fast growth. Stress zone: alive but weak and slow. Beyond the limits: dies in time. All numbers are made up.'),
      alt: q('Trục số có bốn mốc của loài; đoán xong mới hiện đường cong và vạch đỏ', 'A number line with the four marks of the species; the curve and the red line show only after the guess') },
    cause: { task: 'stress', list: CAUSE, draw: drawCause, labels: FACTOR, tab: q('Do đâu?', 'What caused it?'), pickCase: q('Con thấy ở đâu?', 'Where do you see it?'),
      note: q('Con tìm xem hai bên khác nhau ở điều gì.', 'Look for what is different between the two sides.'),
      alt: q('Cảnh ngoài đời có hai bên khác nhau; đoán xong mới hiện nguyên nhân', 'A real-life scene with a difference; the cause shows only after the guess') },
    change: { task: 'lethal', list: CHANGE, draw: drawChange, height: 278, labels: WHO, tab: q('Loài nào trụ được?', 'Which one survives?'), pickCase: q('Chuyện gì xảy ra?', 'What happens?'),
      note: q('Mỗi thanh màu là giới hạn của một loài. Giả sử thay đổi kéo dài nhiều ngày và chỉ xét nhân tố này.', 'Each coloured bar shows the limits of one species. Suppose the change lasts many days and only this factor matters.'),
      alt: q('Hai thanh giới hạn của loài P và loài Q; đoán xong mới hiện vạch đỏ', 'Two bars with the limits of species P and Q; the red mark shows only after the guess') }
  };

  function toleranceCurve(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b8-ecological-factors-w', '.b8ef .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ef .wk-seg{flex-wrap:wrap}.b8ef .wk-seg button{min-height:46px;min-width:48px}.b8ef .wk-group{margin-top:.6rem}');
    var wrap = h('div.b8ef'), redraw = [], mode = 'curve';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { var l = g.labels[c.result]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, g.height || 250, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg, h('p.muted', { 'data-role': 'note-' + key }, [bi(g.note)])]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  toleranceCurve.model = { TILAPIA: TILAPIA, xOf: xOf, yOf: yOf, act: act, zone: zone, activityLevel: activityLevel, curvePath: curvePath, marks: marks, CURVE: CURVE, CAUSE: CAUSE, CHANGE: CHANGE, NEED: NEED };
  KL.registerWidget('b8-ecological-factors/tolerance-curve', toleranceCurve);
})(typeof window === 'undefined' ? globalThis : window);
