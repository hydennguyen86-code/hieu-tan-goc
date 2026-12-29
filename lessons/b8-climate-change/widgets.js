/* Widget for b8-climate-change: (1) read a record: rising, no clear rise, or too short to say; (2) does an action cut heat-trapping gas, help people cope, or both.
 * Every guess comes before its result; only the first guess of a case counts. Real records: NASA GISTEMP (decade means, base 1951-1980; the last dot is 2020-2025),
 * NOAA Mauna Loa, Law Dome ice core. The sunlight line is redrawn from NASA's satellite graph (a cycle of about 11 years, no trend). The week and the three summers are assumed. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  /** In Vietnamese a number stays on one line with its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:°C|năm|phần)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }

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

  function sunline() { var a = [], i; for (i = 0; i <= 80; i++) a.push(Math.round(100 * Math.cos((i / 2) * 2 * Math.PI / 11)) / 100); return a; }
  /* years: length of the record; v: values; lo, hi: axis. Value: 1 rising, 0 no clear rise, -1 too short to say */
  var RECORDS = [
    { id: 'r1', years: 145, lo: -0.5, hi: 1.2, ticks: [[0, '0'], [1, '1']], ends: ['1880', '2025'], v: [-0.21, -0.24, -0.31, -0.33, -0.24, -0.12, 0.04, -0.05, -0.03, 0.04, 0.25, 0.39, 0.59, 0.81, 1.07], title: q('so với 1951–1980 (°C)', 'against 1951–1980 (°C)'), opts: [0, -1, 1], answer: 2, ask: q('NASA ghép số đo khắp thế giới thành nhiệt độ của cả Trái Đất, từ năm 1880 tới 2025. Mỗi chấm là khoảng mười năm. Nhiệt độ ấy thế nào?', 'NASA combines measurements from all over the world into one temperature for the Earth, from 1880 to 2025. Each dot covers about ten years. What is this temperature doing?'), why: q('Các chấm có lúc nhích lên, có lúc tụt xuống. Nhưng qua hơn 140 năm thì đi lên rõ rệt.', 'The dots go up and down a little. Over more than 140 years, though, they clearly climb.') },
    { id: 'r2', years: 0, lo: 14, hi: 28, ticks: [[15, '15'], [27, '27']], ends: [q('thứ Hai', 'Monday'), q('Chủ nhật', 'Sunday')], v: [16, 17, 19, 20, 22, 25, 26], title: q('nhiệt độ (°C)', 'temperature (°C)'), opts: [1, 0, -1], answer: 2, ask: q('Giả sử đây là nhiệt độ một tuần tháng 3 ở một thị trấn. Khí hậu của thị trấn thế nào?', 'Suppose this is one March week in a town. What is the climate of the town doing?'), why: q('Bảy ngày chỉ là thời tiết, sang tuần có thể lại rét. Một tuần quá ngắn để nói về khí hậu.', 'Seven days are only weather, and next week may be cold again. A week is far too short to speak of climate.') },
    { id: 'r3', years: 40, lo: -2.2, hi: 2.2, ticks: [], ends: ['1980', '2020'], v: sunline(), line: true, title: q('năng lượng từ Mặt Trời', 'energy from the Sun'), opts: [-1, 0, 1], answer: 1, ask: q('Vệ tinh đo năng lượng Mặt Trời gửi tới Trái Đất. Hình vẽ lại cho gọn, từ năm 1980 tới 2020. Năng lượng ấy thế nào?', 'Satellites measure the energy the Sun sends to the Earth. This is a simplified drawing, from 1980 to 2020. What is that energy doing?'), why: q('Cứ khoảng 11 năm nó lên rồi lại xuống. Sau 40 năm, nó vẫn quanh mức cũ.', 'It goes up and down about every 11 years. After 40 years it is still around the same level.') },
    { id: 'r4', years: 750, lo: 240, hi: 440, ticks: [[250, '250'], [400, '400']], ends: ['1000', '1750'], v: [279, 283, 284, 281, 280, 282, 275, 277, 277], title: q('CO₂ (phần triệu)', 'CO₂ (parts per million)'), opts: [1, 0, -1], answer: 1, ask: q('Bọt khí kẹt trong băng Nam Cực giữ lại không khí ngày xưa. Đây là lượng CO₂ từ năm 1000 tới năm 1750. Nó thế nào?', 'Bubbles trapped in Antarctic ice hold air from long ago. This is the CO₂ from the year 1000 to 1750. What is it doing?'), why: q('Suốt 750 năm, CO₂ chỉ nhích lên xuống quanh 280 phần triệu.', 'For 750 years, CO₂ only wobbled around 280 parts per million.') },
    { id: 'r5', years: 65, lo: 240, hi: 440, ticks: [[250, '250'], [400, '400']], ends: ['1960', '2025'], v: [316.9, 325.7, 338.8, 354.5, 369.7, 390.1, 414.2, 427.4], at: [0, 10, 20, 30, 40, 50, 60, 65], title: q('CO₂ (phần triệu)', 'CO₂ (parts per million)'), opts: [1, -1, 0], answer: 0, ask: q('Một trạm trên núi cao ở Hawaii đo CO₂ trong không khí từ năm 1960 tới 2025. Lượng khí này thế nào?', 'A station on a high mountain in Hawaii has measured CO₂ in the air from 1960 to 2025. What is it doing?'), why: q('Từ khoảng 317 lên hơn 427 phần triệu. Chấm nào cũng cao hơn chấm trước nó.', 'It went from about 317 to over 427 parts per million. Every dot is higher than the one before.') },
    { id: 'r6', years: 3, lo: 27, hi: 31, ticks: [[28, '28'], [30, '30']], ends: [q('hè đầu', 'first'), q('hè thứ ba', 'third')], v: [28.4, 29.1, 29.8], title: q('nhiệt độ mùa hè (°C)', 'summer temperature (°C)'), opts: [-1, 1, 0], answer: 0, ask: q('Giả sử ở một xã, ba mùa hè liền hè sau lại nóng hơn hè trước. Khí hậu của xã thế nào?', 'Suppose that in one commune each of three summers in a row is hotter than the last. What is the climate there doing?'), why: q('Ba hè liền nhau có thể chỉ là tình cờ. Xã ấy phải đo thêm nhiều năm nữa mới biết.', 'Three in a row may be chance. The commune needs many more years of data to know.') }
  ];
  /* Value: 1 cuts heat-trapping gas, 0 does both, -1 helps people and crops cope */
  var HELPS = [
    { id: 'h1', act: 'warn', opts: [0, -1, 1], answer: 1, ask: q('Trước mỗi cơn bão, điện thoại cả vùng nhận tin báo sớm và chỉ chỗ trú.', 'Before every storm, all phones in the area get an early warning and directions to shelter.'), why: q('Bão vẫn tới, nhưng người dân kịp trú. Tin báo không làm bớt khí nào cả.', 'The storm still comes, but people reach shelter in time. A message does not cut any gas.') },
    { id: 'h2', act: 'wind', opts: [1, 0, -1], answer: 0, ask: q('Một nhà máy điện than đóng cửa. Điện gió thay vào đó.', 'A coal power station closes, and wind power takes its place.'), why: q('Bớt đốt than thì bớt CO₂ bay ra. Tua bin không che nắng hay chắn nước cho ai.', 'Less coal burned means less CO₂. The turbines do not shade anyone or hold back water.') },
    { id: 'h3', act: 'mangrove', opts: [0, 1, -1], answer: 0, ask: q('Một xã ven biển trồng lại rừng ngập mặn phía ngoài đê.', 'A coastal commune replants the mangrove forest in front of its sea wall.'), why: q('Cây và bùn dưới rừng cất giữ rất nhiều carbon. Sóng qua rừng cũng yếu đi trước khi tới đê.', 'The trees and the mud below store a great deal of carbon. Waves also weaken in the forest before they reach the wall.') },
    { id: 'h4', act: 'salt', opts: [1, 0, -1], answer: 2, ask: q('Nông dân gần biển đổi sang giống lúa chịu được nước hơi mặn.', 'Farmers near the sea change to a rice variety that can stand slightly salty water.'), why: q('Nước mặn vẫn vào, nhưng lúa đỡ chết. Đổi giống không làm bớt khí giữ nhiệt.', 'Salt water still comes in, but less rice dies. A new variety does not cut heat-trapping gas.') },
    { id: 'h5', act: 'paddy', opts: [1, -1, 0], answer: 2, ask: q('Ruộng ngập nước suốt thì sinh nhiều metan, một khí giữ nhiệt. Nông dân cho ruộng khô bớt từng đợt rồi mới bơm nước lại.', 'A field that is always flooded gives off a lot of methane, a heat-trapping gas. Farmers let it dry a little between floodings.'), why: q('Đất bớt ngập thì bớt metan. Ruộng cũng cần ít nước hơn, dễ qua mùa hạn.', 'Less flooding means less methane. The field also needs less water, so it gets through droughts better.') },
    { id: 'h6', act: 'factory', opts: [-1, 1, 0], answer: 1, ask: q('Một nhà máy thay máy mới. Vẫn làm chừng ấy hàng mà đốt ít than hơn hẳn.', 'A factory installs new machines. It makes just as many goods but burns far less coal.'), why: q('Cùng số hàng mà đốt ít than hơn thì bớt CO₂. Máy mới không giúp ai tránh nắng hay tránh lũ.', 'The same goods for less coal means less CO₂. The new machines do not protect anyone from heat or floods.') }
  ];
  var GAMES = [
    { id: 'records', task: 'b8cc-t1', name: q('Đọc số đo', 'Read the record'), rule: q('Con nhìn hai điều: đường ấy đi lên hay không, và số đo có đủ dài để nói hay chưa.', 'Look at two things: does the line climb, and is the record long enough to tell?'), names: { '1': q('Đang tăng', 'Rising'), '0': q('Không tăng rõ', 'No clear rise'), '-1': q('Chưa đủ để nói', 'Too short to say') }, cases: RECORDS },
    { id: 'helps', task: 'b8cc-t2', name: q('Giúp được gì', 'How does it help'), rule: q('Đám mây là bớt khí giữ nhiệt. Cái ô là giúp người và cây chịu được thay đổi. Có việc chỉ làm được một điều, có việc làm được cả hai.', 'The cloud means less heat-trapping gas. The umbrella means helping people and crops cope. Some actions do one of these, some do both.'), names: { '1': q('Bớt khí giữ nhiệt', 'Less heat-trapping gas'), '0': q('Cả hai', 'Both'), '-1': q('Giúp chịu được', 'Helps us cope') }, cases: HELPS }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a', BLUE = '#1d4ed8', RED = '#b91c1c';
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function box(x, y, w, h, fill, stroke, r) { return '<rect x="' + n1(x) + '" y="' + y + '" width="' + n1(w) + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function at(x, y, k, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ' ' + k + ')">' + s + '</g>'; }
  function lab(x, y, t, anchor) { if (typeof t === 'string') t = { vi: t, en: t }; return KL.svg.t(x, y, t.vi, t.en, { size: 22, weight: 700, fill: INK, anchor: anchor }); }

  var L = 66, RIGHT = 380, BOT = 190;
  /** The record. With the result only: a rising line, a level line, or a bar showing how little of 30 years was measured. */
  function drawRecord(c, open) {
    var v = c.opts[c.answer], top = c.years < 30 ? 134 : 66, n = c.v.length, last = c.at ? c.at[n - 1] : n - 1;
    function x(i) { return n1(L + 10 + (RIGHT - L - 20) * (c.at ? c.at[i] : i) / last); }
    function y(a) { return n1(BOT - 6 - (BOT - top - 12) * (a - c.lo) / (c.hi - c.lo)); }
    var s = '<rect width="400" height="254" rx="16" fill="#f8fafc"/>' + path('M' + L + ',' + top + ' V' + BOT + ' H' + RIGHT, LINE, 2.5) + lab(200, 26, c.title);
    c.ticks.forEach(function (t) { s += path('M' + L + ',' + y(t[0]) + ' H' + RIGHT, '#cbd5e1', 1.5) + lab(56, y(t[0]) + 8, t[1], 'end'); });
    s += path(c.v.map(function (a, i) { return (i ? 'L' : 'M') + x(i) + ',' + y(a); }).join(' '), RED, 3);
    if (!c.line) c.v.forEach(function (a, i) { s += '<circle class="dot" cx="' + x(i) + '" cy="' + y(a) + '" r="5" fill="' + RED + '"/>'; });
    s += lab(typeof c.ends[0] === 'string' ? 96 : 110, 216, c.ends[0]) + lab(typeof c.ends[0] === 'string' ? 350 : 330, 216, c.ends[1]);
    if (!open) return s;
    if (v < 0) return s + '<g class="move" data-v="-1">' + box(L, 62, RIGHT - L, 16, '#ffffff', BLUE, 4) + box(L, 62, Math.max(4, (RIGHT - L) * c.years / 30), 16, BLUE) + lab(223, 102, q('cần khoảng 30 năm', 'about 30 years needed')) + '</g>';
    var a = v > 0 ? y(c.v[0]) - 16 : y(c.v.reduce(function (p, z) { return p + z; }, 0) / n), b = v > 0 ? y(c.v[n - 1]) - 4 : a;
    if (v > 0) return s + '<path class="move" data-v="1" d="M' + x(0) + ',' + n1(a - 10) + ' L' + (RIGHT - 60) + ',' + n1(b + 6) + ' M' + (RIGHT - 78) + ',' + n1(b + 2) + ' L' + (RIGHT - 60) + ',' + n1(b + 6) + ' L' + (RIGHT - 70) + ',' + n1(b + 22) + '" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
    return s + '<path class="move" data-v="0" d="M' + L + ',' + a + ' H' + RIGHT + '" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-dasharray="12 9" stroke-linecap="round"/>';
  }

  function cloud(x, y, k, fill) { return at(x, y, k, shape('M-30,14 Q-46,12 -42,-2 Q-38,-14 -24,-10 Q-18,-28 2,-24 Q18,-22 20,-8 Q40,-10 40,4 Q38,14 26,14 Z', fill, '#64748b')); }
  function turbine(x, y, k) { return at(x, y, k, path('M0,0 V96', '#64748b', 5) + '<path d="M0,0 L-5,-20 L0,-42 L5,-20 Z M0,0 L20,6 L36,21 L15,15 Z M0,0 L-20,6 L-36,21 L-15,15 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2"/><circle cx="0" cy="0" r="5" fill="' + LINE + '"/>'); }
  function rice(x, y, k) { return at(x, y, k || 1, path('M0,20 Q-2,0 -12,-14 M0,20 V-20 M0,20 Q2,0 12,-14', '#4d7c0f', 3.5) + '<ellipse cx="-13" cy="-16" rx="3" ry="6" fill="#facc15"/><ellipse cx="0" cy="-23" rx="3" ry="6" fill="#facc15"/><ellipse cx="13" cy="-16" rx="3" ry="6" fill="#facc15"/>'); }
  function person(x, y, k, c) { return at(x, y, k, '<circle cx="0" cy="-34" r="13" fill="#fcd9b6" stroke="#334155" stroke-width="2.5"/><path d="M-18,30 V-4 Q-16,-18 0,-18 Q16,-18 18,-4 V30 Z" fill="' + c + '" stroke="#334155" stroke-width="2.5"/>'); }
  function stack(x, y) { return shape('M' + (x - 15) + ',' + y + ' L' + (x - 9) + ',' + (y - 84) + ' H' + (x + 9) + ' L' + (x + 15) + ',' + y + ' Z', '#94a3b8'); }
  function mangrove(x, y) { return at(x, y, 1, path('M0,0 V-26 M0,-14 Q-16,-8 -20,16 M0,-14 Q16,-8 20,16 M0,-6 Q-7,0 -8,16 M0,-6 Q7,0 8,16', '#92400e', 4.5) + '<ellipse cx="0" cy="-40" rx="26" ry="20" fill="#4d9f5b" stroke="#166534" stroke-width="2.5"/>'); }
  function ridge(x, y, h) { return path('M' + x + ',' + y + ' q8,-' + h + ' 16,0 q8,' + h + ' 16,0', '#0369a1', 4); }
  var GROUND = 178;
  function scene(sky) { return box(10, 14, 274, 226, sky, null, 14); }
  var ACT = {
    warn: function () { return scene('#e2e8f0') + cloud(74, 60, 1.2, '#64748b') + cloud(170, 52, 1, '#94a3b8') + path('M52,92 l-8,22 M76,92 l-8,22 M100,92 l-8,22 M160,80 l-8,22 M184,80 l-8,22', '#0284c7', 4) + box(10, GROUND + 22, 274, 40, '#d9f0c8') + person(66, 170, 1.1, '#fdba74') + box(116, 122, 62, 108, INK, null, 11) + box(123, 134, 48, 80, '#fef3c7', null, 3) + shape('M147,146 L165,182 H129 Z', '#f59e0b', '#92400e') + path('M147,160 v9', INK, 4) + '<circle cx="147" cy="176" r="2.5" fill="' + INK + '"/>' + shape('M190,168 L232,132 L274,168 Z', '#f87171') + box(202, 168, 60, 38, '#fef3c7', LINE) + box(224, 180, 16, 26, '#93c5fd', LINE); },
    wind: function () { return scene('#e0f2fe') + box(10, GROUND + 14, 274, 48, '#d9f0c8') + stack(52, 194) + box(66, 154, 50, 40, '#cbd5e1', LINE) + path('M32,98 L112,196 M112,98 L32,196', RED, 7) + turbine(158, 100, 1) + turbine(236, 94, 1.05); },
    mangrove: function () { return scene('#e0f2fe') + box(10, 180, 176, 60, '#38bdf8') + ridge(16, 164, 26) + ridge(56, 172, 14) + mangrove(114, 178) + mangrove(158, 182) + shape('M180,240 L200,150 H222 L236,240 Z', '#94a3b8') + shape('M222,146 L252,120 L280,146 Z', '#f87171') + box(228, 146, 46, 46, '#fef3c7', LINE) + box(226, 192, 58, 48, '#d9f0c8'); },
    salt: function () { return scene('#e0f2fe') + box(10, 176, 90, 64, '#38bdf8') + ridge(18, 176, 12) + ridge(56, 176, 12) + box(100, 170, 184, 70, '#d6b38a') + path('M92,214 H268', '#7dd3fc', 16) + [126, 164, 202, 240].map(function (x) { return rice(x, 140, 1.4); }).join('') + [122, 160, 198, 236].map(function (x) { return box(x, 209, 9, 9, '#ffffff', LINE, 1); }).join(''); },
    paddy: function () { return scene('#e0f2fe') + box(10, 170, 274, 70, '#b08968') + path('M36,206 l16,8 l-8,14 M120,204 l14,10 l12,-6 M206,206 l12,12 l16,-4', '#78350f', 3) + [46, 88, 130, 172].map(function (x) { return rice(x, 144, 1.3); }).join('') + shape('M284,112 H226 V146 H242 V128 H284 Z', '#64748b') + path('M234,152 V178', '#0284c7', 9) + '<ellipse cx="234" cy="184" rx="26" ry="7" fill="#7dd3fc"/>'; },
    factory: function () { return scene('#e0f2fe') + box(10, GROUND + 22, 274, 40, '#d9f0c8') + stack(66, 200) + cloud(84, 92, 0.42, '#cbd5e1') + shape('M84,200 V142 L120,118 V142 L156,118 V142 L192,118 V200 Z', '#cbd5e1') + [98, 132, 166].map(function (x) { return box(x, 160, 18, 18, '#fde68a', LINE); }).join('') + '<path d="M210,200 Q222,176 236,182 Q250,184 256,200 Z" fill="#1e293b"/>' + box(206, 208, 26, 22, '#d6b38a', '#78350f') + box(238, 208, 26, 22, '#d6b38a', '#78350f'); }
  };
  function tick(x, y) { return path('M' + (x - 11) + ',' + y + ' l8,9 l15,-19', '#166534', 7); }
  /** Two signs on the right: cloud and umbrella. The ones that fit are framed and ticked with the result only. */
  function drawHelp(c, open) {
    var v = c.opts[c.answer], gas = open && v >= 0, cope = open && v <= 0;
    var s = '<rect width="400" height="254" rx="16" fill="#f8fafc"/>' + ACT[c.act]();
    s += box(296, 14, 96, 108, '#ffffff', gas ? BLUE : '#94a3b8', 12) + cloud(343, 52, 0.85, '#cbd5e1') + path('M326,76 V104 M317,95 L326,104 L335,95', LINE, 4.5);
    s += box(296, 132, 96, 108, '#ffffff', cope ? BLUE : '#94a3b8', 12) + shape('M308,182 Q314,150 344,148 Q374,150 380,182 Z', '#60a5fa') + path('M344,182 V216 Q344,226 334,223', LINE, 4.5);
    if (!open) return s;
    return s + '<g class="move" data-v="' + v + '">' + (gas ? tick(364, 94) : '') + (cope ? tick(368, 214) : '') + '</g>';
  }
  function draw(c, open) { return c.act ? drawHelp(c, open) : drawRecord(c, open); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-climate-change-w', '.b8ccw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ccw .wk-seg{flex-wrap:wrap}.b8ccw .wk-seg button{min-height:46px;min-width:48px}.b8ccw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ccw'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 254, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: GAMES[st.game].names[now().opts[i]] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, RECORDS: RECORDS, HELPS: HELPS, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-climate-change/climate-desk', mount);
})(typeof window !== 'undefined' ? window : globalThis);
