/* Widget for p8-frost: (1) two beds on the same night that differ in one thing: whose leaves are colder, (2) what is on a surface in the morning: ice, drops or nothing.
 * Every guess comes before its result; only the first guess of a case counts. All temperatures are made up; their order follows the physics
 * (clear sky, no wind, open sky above and low ground make leaves colder; moonlight and a tiny LED lamp give almost no heat).
 * The drawing functions are pure (SVG strings) and are used by lesson.js too, so pictures and game match. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi.replace(/(\d) (°C|m)(?![a-zà-ỹ])/g, '$1\u00a0$2'), en: en.replace(/(\d) (°C|m)(?![a-z])/g, '$1\u00a0$2') }; }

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

  /* ---------- drawings ---------- */
  var LINE = '#334155', INK = '#0f172a', RED = '#dc2626', NIGHT = '#1e293b', SOIL = '#a16207', LEAF = '#65a30d', VEIN = '#3f6212';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function box(x, y, w, h, fill, rx, sw) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 2) + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="' + (sw || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2) + '"/>'; }
  function at(x, y, k, s) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + (k || 1) + ')">' + s + '</g>'; }
  function star(x, y) { return path('M' + x + ',' + (y - 4) + ' V' + (y + 4) + ' M' + (x - 4) + ',' + y + ' H' + (x + 4), '#fde68a', 2); }
  function stars(x, y, w) { return [[0.12, 6], [0.36, 22], [0.6, 4], [0.86, 20]].map(function (p) { return star(r1(x + p[0] * w), y + p[1]); }).join(''); }
  function moon(x, y) { return dot(x, y, 15, '#fef9c3', '#fde68a'); }
  function cloud(x, y, k) { return at(x, y, k, shape('M0,0 H84 Q102,-4 96,-22 Q88,-36 70,-30 Q60,-52 36,-44 Q20,-42 18,-28 Q-6,-28 -8,-12 Q-8,0 0,0 Z', '#cbd5e1', '#64748b')); }
  /** One six-armed ice crystal. */
  function flake(x, y, r, col) { var s = '', i, a; for (i = 0; i < 3; i++) { a = Math.PI / 6 + i * Math.PI / 3; s += 'M' + r1(x - r * Math.cos(a)) + ',' + r1(y - r * Math.sin(a)) + ' L' + r1(x + r * Math.cos(a)) + ',' + r1(y + r * Math.sin(a)) + ' '; } return '<path class="ice" d="' + s.trim() + '" fill="none" stroke="' + (col || '#0284c7') + '" stroke-width="2.5" stroke-linecap="round"/>'; }
  function drop(x, y) { return '<path class="drop" d="M' + x + ',' + (y - 10) + ' Q' + (x + 9) + ',' + (y + 2) + ' ' + x + ',' + (y + 5) + ' Q' + (x - 9) + ',' + (y + 2) + ' ' + x + ',' + (y - 10) + ' Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>'; }
  /** A cabbage standing on x, y; about 68 wide and 46 high at k = 1. o.frost: white rims; o.wilt: brown and hanging */
  function cab(x, y, k, o) {
    o = o || {}; var f = o.wilt ? '#a3a35a' : LEAF, v = o.wilt ? '#57530f' : VEIN, s = '';
    if (o.wilt) s = shape('M0,0 Q-20,-22 -36,-2 Q-24,4 0,0 Z', f, v) + shape('M0,0 Q20,-22 36,-2 Q24,4 0,0 Z', f, v) + shape('M0,-1 Q-14,-12 -4,-24 Q16,-14 0,-1 Z', f, v);
    else {
      s = shape('M0,0 Q-32,-2 -34,-30 Q-12,-30 0,-6 Z', f, v) + shape('M0,0 Q32,-2 34,-30 Q12,-30 0,-6 Z', f, v) + shape('M0,-2 Q-21,-20 0,-46 Q21,-20 0,-2 Z', '#84cc16', v) + path('M0,-8 V-34', v, 2);
      if (o.frost) s += path('M-33,-31 Q-14,-31 -5,-14 M33,-31 Q14,-31 5,-14 M-10,-24 Q-7,-38 0,-46 Q7,-38 10,-24', '#ffffff', 5) + dot(-22, -16, 2.5, '#ffffff', '#bae6fd', 1) + dot(22, -16, 2.5, '#ffffff', '#bae6fd', 1) + dot(-15, -7, 2, '#ffffff', '#bae6fd', 1) + dot(15, -7, 2, '#ffffff', '#bae6fd', 1);
    }
    return at(x, y, k, s);
  }
  function tree(x, y, h) { return box(x - 6, y - h * 0.5, 12, h * 0.5, '#92400e', 2) + dot(x, y - h * 0.68, r1(h * 0.33), '#15803d', '#14532d', 2.5); }
  function wind(x, y, w) { return path('M' + x + ',' + y + ' h' + w + ' q12,-1 10,-11 q-7,-8 -13,1 M' + (x + 8) + ',' + (y + 14) + ' h' + (w - 18) + ' M' + (x - 4) + ',' + (y + 28) + ' h' + (w - 8), '#e2e8f0', 3.5); }
  /** Thermometer with its bulb at x, y; f from 0 to 1 is how high the red column stands. */
  function thermo(x, y, h, f) { return box(x - 6, y - h, 12, h, '#ffffff', 6, 2) + '<rect class="column" x="' + (x - 2.5) + '" y="' + r1(y - 6 - f * (h - 16)) + '" width="5" height="' + r1(6 + f * (h - 16)) + '" fill="' + RED + '"/>' + dot(x, y + 3, 9, RED, LINE); }
  /** Night over a flat field: sky and soil in one frame. */
  function night(x, y, w, h, soil) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + NIGHT + '"/><rect x="' + x + '" y="' + (y + h - (soil || 22)) + '" width="' + w + '" height="' + (soil || 22) + '" fill="' + SOIL + '"/>'; }
  function car(x, y, k, o) {
    o = o || {}; var body = o.body || '#f87171';
    return at(x, y, k, shape('M0,-16 Q2,-36 26,-38 L52,-66 H120 L146,-38 Q172,-36 174,-16 Z', body) + shape('M56,-60 H84 V-40 H38 Z', '#e0f2fe') + shape('M90,-60 H116 L134,-40 H90 Z', '#e0f2fe') + dot(38, -14, 14, INK, INK) + dot(138, -14, 14, INK, INK) + dot(38, -14, 6, '#cbd5e1') + dot(138, -14, 6, '#cbd5e1') + (o.frost ? path('M54,-69 H118 M50,-65 L27,-41', '#ffffff', 7) + path('M56,-74 v-3 M70,-74 v-3 M84,-74 v-3 M98,-74 v-3 M112,-74 v-3', '#bae6fd', 3) : ''));
  }

  /* ---------- cases ---------- */
  var PICK = { A: q('Lá ở luống A', 'Leaves in bed A'), B: q('Lá ở luống B', 'Leaves in bed B'), same: q('Gần như nhau', 'About the same') };
  function pair(id, a, b, temp, opts, answer, ask, why) { return { id: id, a: a, b: b, temp: temp, cause: temp[0] === temp[1] ? 'same' : temp[0] < temp[1] ? 'A' : 'B', keys: opts, opts: opts.map(function (k) { return PICK[k]; }), answer: answer, ask: ask, why: why }; }
  var PAIRS = [
    pair('l1', {}, { cloud: true }, [-3, 1], ['A', 'same', 'B'], 0, q('Hai luống ở hai xã cách xa nhau. Trên luống A trời đầy sao, trên luống B mây dày kín. Cả hai nơi đều lặng gió.', 'Two beds in two villages far apart. Bed A lies under a starry sky, bed B under thick cloud. There is no wind in either place.'), q('Mây gửi tia nhiệt trở lại nên lá B đỡ lạnh. Trời quang gửi lại ít hơn nhiều.', 'Cloud sends heat rays back, so leaves B stay less cold. A clear sky sends back much less.')),
    pair('l2', { wind: true }, {}, [1, -3], ['A', 'same', 'B'], 2, q('Trời quang ở cả hai nơi. Luống A có gió thổi đều, luống B lặng gió.', 'The sky is clear in both places. Bed A has a steady breeze, bed B has no wind.'), q('Gió đưa không khí ấm hơn từ trên cao xuống sát lá A. Quanh lá B, lớp khí đã lạnh cứ nằm yên.', 'Wind brings warmer air down to leaves A. Around leaves B the chilled air just stays.')),
    pair('l3', { moon: true }, {}, [-3, -3], ['A', 'B', 'same'], 2, q('Hai đêm đều quang mây, lặng gió. Đêm ở luống A có trăng tròn, đêm ở luống B không trăng.', 'Two clear, calm nights. Bed A has a full moon, bed B has no moon.'), q('Ánh trăng sáng nhưng gần như không mang nhiệt. Đêm trăng hay lạnh là vì trời quang mới thấy rõ trăng.', 'Moonlight looks bright but brings almost no heat. Moonlit nights are often cold because a clear sky is what lets you see the moon.')),
    pair('l4', { low: true }, { high: true }, [-4, 0], ['same', 'A', 'B'], 1, q('Cùng một đêm quang mây, lặng gió. Luống A ở đáy thung lũng, luống B ở lưng chừng đồi.', 'The same clear, calm night. Bed A is on the valley floor, bed B is halfway up the hill.'), q('Không khí lạnh nặng hơn nên chảy xuống và dồn lại dưới đáy.', 'Cold air is denser, so it flows down and collects at the bottom.')),
    pair('l5', { lamp: true }, {}, [-3, -3], ['A', 'same', 'B'], 1, q('Hai luống cạnh nhau dưới trời quang. Bên luống A có treo một bóng LED nhỏ, ánh vàng.', 'Two beds side by side under a clear sky. A tiny LED bulb with yellow light hangs by bed A.'), q('Ánh vàng trông ấm mắt, nhưng bóng LED nhỏ toả ra rất ít nhiệt.', 'Yellow light looks warm, but a tiny LED bulb gives off very little heat.')),
    pair('l6', { tree: true }, {}, [1, -3], ['B', 'A', 'same'], 0, q('Cùng một vườn, trời quang, lặng gió. Luống A nằm dưới tán cây rậm, luống B ở chỗ trống.', 'The same garden under a clear, calm sky. Bed A is under a dense tree, bed B is in the open.'), q('Tán cây ấm hơn bầu trời nên gửi lại lá A nhiều tia nhiệt hơn. Lá B thì ngửa thẳng lên trời.', 'The tree is warmer than the sky, so it sends more heat rays back to leaves A. Leaves B face the open sky.'))
  ];
  var SEE = { ice: q('Băng trắng', 'White ice'), drop: q('Giọt nước', 'Water drops'), none: q('Khô, không có gì', 'Dry, nothing') };
  function morn(id, scene, own, air, damp, opts, answer, ask, why) {
    return { id: id, scene: scene, own: own, air: air, damp: damp, cause: !damp || own >= air ? 'none' : own < 0 ? 'ice' : 'drop', keys: opts, opts: opts.map(function (k) { return SEE[k]; }), answer: answer, ask: ask, why: why };
  }
  var MORNS = [
    morn('m1', 'leaf', -2, 3, true, ['drop', 'ice', 'none'], 1, q('Không khí ẩm, trên cao đo được 3 °C. Mặt lá lạnh tới −2 °C.', 'The air is damp and reads 3 °C higher up. The leaf surface is down to −2 °C.'), q('Hơi nước chạm mặt lá dưới 0 °C thì thành băng. Con nhìn nhiệt độ mặt lá, đừng nhìn nhiệt độ trên cao.', 'Water vapour that meets a leaf below 0 °C turns to ice. Look at the leaf temperature, not the reading higher up.')),
    morn('m2', 'grass', 2, 6, true, ['drop', 'none', 'ice'], 0, q('Không khí ẩm, trên cao đo được 6 °C. Ngọn cỏ lạnh tới 2 °C.', 'The air is damp and reads 6 °C higher up. The grass is down to 2 °C.'), q('Ngọn cỏ lạnh hơn không khí nhưng vẫn trên 0 °C, nên hơi nước đọng thành giọt.', 'The grass is colder than the air but still above 0 °C, so the vapour settles as drops.')),
    morn('m3', 'leaf', -3, 1, false, ['none', 'ice', 'drop'], 0, q('Mặt lá lạnh tới −3 °C. Nhưng mấy hôm nay không khí rất khô, gần như không có hơi nước.', 'The leaf surface is down to −3 °C. But the air has been very dry for days, with hardly any water vapour.'), q('Không có hơi nước thì không có gì để thành băng trắng. Cây vẫn có thể hỏng vì nước bên trong lá đóng băng.', 'Without vapour there is nothing to make white ice. The plant can still be harmed, as water inside the leaf may freeze.')),
    morn('m4', 'car', -1, 4, true, ['drop', 'none', 'ice'], 2, q('Không khí ẩm, trên cao đo được 4 °C. Nóc xe để ngoài trời lạnh tới −1 °C.', 'The air is damp and reads 4 °C higher up. The roof of a car parked outside is down to −1 °C.'), q('Nóc xe cũng như lá rau. Mặt nào lạnh dưới 0 °C mà gặp hơi nước thì có thể bám băng.', 'A car roof is like a leaf. Any surface below 0 °C that meets water vapour can collect ice.')),
    morn('m5', 'leaf', 9, 9, true, ['ice', 'drop', 'none'], 2, q('Đêm nhiều mây và có gió, không khí hơi ẩm. Mặt lá 9 °C, không khí cũng 9 °C.', 'A cloudy, windy night with slightly damp air. The leaf is at 9 °C and so is the air.'), q('Lá không lạnh hơn không khí nên hơi nước không đọng lại trên lá.', 'The leaf is not colder than the air, so vapour does not settle on it.')),
    morn('m6', 'leaf', 21, 24, true, ['ice', 'drop', 'none'], 1, q('Đêm hè quang mây, không khí rất ẩm, 24 °C. Mặt lá mát hơn, còn 21 °C.', 'A clear summer night with very damp air at 24 °C. The leaf is cooler, at 21 °C.'), q('Mùa hè lá cũng mất nhiệt lên trời, nên sáng ra cỏ cây hay ướt sương.', 'Leaves lose heat to the sky in summer too. That is why plants are often wet with dew in the morning.'))
  ];
  var GAMES = [
    { id: 'pairs', task: 'p8fr-t1', name: q('Lá ở luống nào lạnh hơn?', 'Which leaves are colder?'), rule: q('Chập tối, lá ở hai luống ấm như nhau. Gần sáng, lá ở luống nào lạnh hơn?', 'At dusk the leaves in both beds are equally warm. Just before dawn, which ones are colder?'), cases: PAIRS },
    { id: 'morns', task: 'p8fr-t2', name: q('Sáng ra thấy gì?', 'What is there in the morning?'), rule: q('Con đọc nhiệt độ và xem không khí ẩm hay khô. Sáng ra, trên mặt vật ấy có gì?', 'Read the temperatures and check if the air is damp or dry. What is on the surface in the morning?'), cases: MORNS }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 44, weight: 800, fill: '#b45309' }); }
  function label(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 23, weight: 800, fill: fill || INK }); }
  function deg(n) { return (n < 0 ? '−' + -n : n) + '\u00a0°C'; }
  function bed(x, o) {
    var y = 146, cx = x + 92, s;
    if (o.low || o.high) {
      s = '<rect x="' + x + '" y="12" width="184" height="152" rx="6" fill="' + NIGHT + '"/>' + shape('M' + x + ',164 V' + (o.low ? 70 : 84) + (o.low ? ' Q' + (x + 40) + ',146 ' + cx + ',146 Q' + (x + 144) + ',146 ' + (x + 184) + ',70 V164 Z' : ' H' + (x + 40) + ' L' + (x + 70) + ',110 H' + (x + 124) + ' L' + (x + 184) + ',160 V164 Z'), SOIL, SOIL, 1);
      y = o.low ? 146 : 110; if (o.high) cx = x + 97;
      return s + stars(x, 28, 184) + (o.low ? cab(cx - 24, y, 0.62) + cab(cx + 24, y, 0.62) : cab(cx, y, 0.62));
    }
    s = night(x, 12, 184, 152);
    if (o.cloud) s += cloud(x + 12, 66, 0.85) + cloud(x + 88, 74, 0.9); else s += stars(x, 30, 184);
    if (o.moon) s += moon(x + 92, 58);
    if (o.wind) s += wind(x + 30, 78, 110);
    if (o.tree) s += [26, 158, 58, 126, 92].map(function (d, i) { return dot(x + d, i < 2 ? 72 : i < 4 ? 58 : 50, i < 2 ? 20 : 27, '#15803d', '#14532d'); }).join('') + box(x + 86, 76, 12, 70, '#92400e', 2) + cab(cx - 44, y, 0.8) + cab(cx + 44, y, 0.8);
    else s += cab(cx - 44, y, 0.8) + cab(cx + 26, y, 0.8);
    if (o.lamp) s += path('M' + (x + 164) + ',146 V88 H' + (x + 146), '#94a3b8', 4) + dot(x + 146, 96, 7, '#fde047', '#ca8a04');
    return s;
  }
  function drawPair(c, open) {
    var s = bed(8, c.a) + bed(208, c.b) + label(30, 204, 'A', 'A') + label(230, 204, 'B', 'B');
    if (!open) return s + big(110, 205, '?') + big(310, 205, '?');
    return s + '<g class="found" data-cause="' + c.cause + '">' + label(110, 204, deg(c.temp[0]), deg(c.temp[0])) + label(310, 204, deg(c.temp[1]), deg(c.temp[1])) + '</g>';
  }
  function grass(x, y) { var s = '', i; for (i = 0; i < 13; i++) s += path('M' + (x + i * 15) + ',' + y + ' Q' + (x + i * 15 + (i % 2 ? 6 : -4)) + ',' + (y - 30) + ' ' + (x + i * 15 + (i % 2 ? 14 : -8)) + ',' + (y - 52 - (i % 3) * 6), LEAF, 6); return s; }
  function bigLeaf() { return shape('M22,150 Q60,96 130,102 Q196,108 232,140 Q180,176 118,172 Q60,170 22,150 Z', LEAF, VEIN, 3) + path('M22,150 Q120,130 232,140', VEIN, 3); }
  var SPOTS = { leaf: [[62, 112], [96, 100], [130, 98], [164, 102], [198, 114]], grass: [[29, 118], [65, 112], [125, 106], [148, 106], [215, 106]], car: [[97, 103], [111, 103], [125, 103], [139, 103], [153, 103]] };
  function drawMorn(c, open) {
    var s = c.scene === 'leaf' ? bigLeaf() : c.scene === 'grass' ? path('M20,172 H236', SOIL, 8) + grass(36, 168) : path('M20,184 H236', '#64748b', 6) + car(34, 180, 1.05, { body: '#60a5fa' });
    var name = c.scene === 'leaf' ? ['mặt lá', 'leaf'] : c.scene === 'grass' ? ['ngọn cỏ', 'grass'] : ['nóc xe', 'car roof'];
    s += label(322, 34, 'không khí', 'air') + label(322, 84, deg(c.air), deg(c.air)) + label(322, 132, name[0], name[1]) + label(322, 182, deg(c.own), deg(c.own));
    if (!open) return s + big(126, 70, '?');
    return s + '<g class="found" data-cause="' + c.cause + '">' + (c.cause === 'none' ? '' : SPOTS[c.scene].map(function (p) { return c.cause === 'ice' ? flake(p[0], p[1], c.scene === 'car' ? 7 : 9) : drop(p[0], p[1]); }).join('')) + label(126, 52, c.cause === 'ice' ? 'băng' : c.cause === 'drop' ? 'giọt nước' : 'khô', c.cause === 'ice' ? 'ice' : c.cause === 'drop' ? 'drops' : 'dry') + '</g>';
  }
  function draw(c, open) { return '<rect width="400" height="222" rx="16" fill="#f1f5f9"/>' + (c.id.charAt(0) === 'l' ? drawPair(c, open) : drawMorn(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-frost-w', '.p8fr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8fr .wk-seg{flex-wrap:wrap}.p8fr .wk-seg button{min-height:46px;min-width:48px}.p8fr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8fr'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, name, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(name)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 222, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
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

  mount.model = { marks: marks, PICK: PICK, SEE: SEE, PAIRS: PAIRS, MORNS: MORNS, GAMES: GAMES, NEED: NEED,
    draw: { path: path, shape: shape, box: box, dot: dot, at: at, stars: stars, moon: moon, cloud: cloud, flake: flake, drop: drop, cab: cab, tree: tree, wind: wind, thermo: thermo, night: night, car: car } };
  KL.registerWidget('p8-frost/night-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
