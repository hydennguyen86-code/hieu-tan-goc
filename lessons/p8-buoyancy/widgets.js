/* p8-buoyancy/float-sink: two guess-first games.
 * Game 1 (free): an object is held fully under fresh water and let go. Where does it go?
 * Game 2 (change): an aluminum block hangs under a liquid and ONE thing changes. Does the push F_A get stronger or weaker?
 * Only the first guess of a question counts. Forces and the final place are drawn only after the guess.
 * Weights use g ≈ 10 N/kg. Masses and volumes in game 1 are assumed; sources for the densities are in lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, INK = '#0f172a', GREEN = '#16a34a', RED = '#dc2626', NEED = 4, PAIR = 2, HEIGHT = [286, 330];

  /** First tries of a group of questions. A miss locks the question until a NEW one is right the first time;
   *  when every question left is locked, all of them open again. */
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

  /* ---------- physics ---------- */
  var LIQUIDS = {
    oil: { D: 920, color: '#fde68a', vi: 'Dầu ăn', en: 'Cooking oil' },
    water: { D: 1000, color: '#bae6fd', vi: 'Nước ngọt', en: 'Fresh water' },
    brine: { D: 1030, color: '#99f6e4', vi: 'Nước biển', en: 'Seawater' }
  };
  function round3(n) { return Math.round(n * 1000) / 1000; }
  /* F_A = d * V (N), with V in cm³ converted to m³ (* 1e-6). */
  function buoyant(dLiquid, volumeCm3) { return round3((Number(dLiquid) || 0) * Math.max(0, Number(volumeCm3) || 0) * 1e-6); }
  /* Weight P = 10 * D_obj * V (N), with V in cm³. */
  function weight(Dobj, volumeCm3) { return round3(10 * (Number(Dobj) || 0) * Math.max(0, Number(volumeCm3) || 0) * 1e-6); }
  function floats(Dobj, Dliquid) { return Number(Dobj) < Number(Dliquid); }
  function submergedFraction(Dobj, Dliquid) {
    var o = Number(Dobj) || 0, l = Number(Dliquid) || 1;
    return o >= l ? 1 : round3(o / l);
  }

  /* Game 1: m in grams, V in cm³ (1 mL = 1 cm³) */
  var FREE = [
    { id: 'wood', m: 6000, V: 10000, order: ['up', 'down', 'stay'], name: { vi: 'Khối gỗ', en: 'Wood block' },
      ask: { vi: 'Khối gỗ nặng 6 kg, thể tích 10 lít. Con dìm nó chìm hẳn rồi buông tay. Nó đi đâu?', en: 'A wooden block has a mass of 6 kg and a volume of 10 litres. You hold it fully under, then let go. Where does it go?' },
      why: { vi: '10 lít nước nặng 10 kg, hơn khối gỗ 6 kg. Nước đẩy lên mạnh hơn trọng lượng của gỗ.', en: '10 litres of water has a mass of 10 kg, more than the 6 kg block. The water pushes up harder than the wood weighs.' } },
    { id: 'grape', m: 11, V: 10, order: ['up', 'stay', 'down'], name: { vi: 'Quả nho', en: 'Grape' },
      ask: { vi: 'Quả nho nặng 11 g, thể tích 10 mL. Con giữ nó giữa bể nước rồi buông tay. Nó đi đâu?', en: 'A grape has a mass of 11 g and a volume of 10 mL. You hold it in the middle of the tank, then let go. Where does it go?' },
      why: { vi: '10 mL nước chỉ nặng 10 g, kém quả nho 1 g. Vật nhẹ vẫn chìm được.', en: '10 mL of water has a mass of only 10 g, 1 g less than the grape. A light object can still sink.' } },
    { id: 'melon', m: 3800, V: 4000, order: ['stay', 'down', 'up'], name: { vi: 'Dưa hấu', en: 'Watermelon' },
      ask: { vi: 'Quả dưa hấu nặng 3,8 kg, thể tích 4 lít. Con dìm nó chìm hẳn rồi buông tay. Nó đi đâu?', en: 'A watermelon has a mass of 3.8 kg and a volume of 4 litres. You hold it fully under, then let go. Where does it go?' },
      why: { vi: '4 lít nước nặng 4 kg, hơn quả dưa một chút. Dưa nặng mà vẫn nổi, chỉ nhô lên một ít.', en: '4 litres of water has a mass of 4 kg, slightly more than the melon. It is heavy, yet it floats, with just a little showing.' } },
    { id: 'pebble', m: 26, V: 10, order: ['stay', 'down', 'up'], name: { vi: 'Viên sỏi', en: 'Pebble' },
      ask: { vi: 'Viên sỏi nặng 26 g, thể tích 10 mL. Con giữ nó giữa bể nước rồi buông tay. Nó đi đâu?', en: 'A pebble has a mass of 26 g and a volume of 10 mL. You hold it in the middle of the tank, then let go. Where does it go?' },
      why: { vi: '10 mL nước chỉ nặng 10 g. Nước đẩy lên quá yếu so với trọng lượng viên sỏi.', en: '10 mL of water has a mass of only 10 g. The push is far too weak against the weight of the pebble.' } },
    { id: 'bag', m: 300, V: 300, order: ['down', 'stay', 'up'], name: { vi: 'Túi nước', en: 'Water bag' },
      ask: { vi: 'Túi ni lông rất mỏng đựng đầy nước, không còn bọt khí, nặng 300 g, thể tích 300 mL. Buông tay giữa bể thì túi đi đâu?', en: 'A very thin plastic bag is full of water with no air bubbles: 300 g, 300 mL. You let go in the middle of the tank. Where does it go?' },
      why: { vi: 'Phần nước bị túi chiếm chỗ cũng nặng 300 g. Hai lực bằng nhau nên túi đứng yên.', en: 'The water it displaces also has a mass of 300 g. The two forces are equal, so the bag stays put.' } },
    { id: 'box', m: 300, V: 1200, order: ['up', 'stay', 'down'], name: { vi: 'Hộp rỗng', en: 'Empty box' },
      ask: { vi: 'Hộp nhựa rỗng đậy thật kín, nặng 300 g, thể tích 1,2 lít. Con dìm nó chìm hẳn rồi buông tay. Nó đi đâu?', en: 'An empty plastic box, sealed tight, has a mass of 300 g and a volume of 1.2 litres. You hold it fully under, then let go. Where does it go?' },
      why: { vi: '1,2 lít nước nặng 1,2 kg, gấp 4 lần cái hộp. Hộp rỗng to mà nhẹ nên bật lên rất nhanh.', en: '1.2 litres of water has a mass of 1.2 kg, 4 times the box. An empty box is big but light, so it shoots up.' } }
  ];

  /* Game 2: aluminum, 300 cm³. under = part of the block below the surface; y = height of its centre in the picture */
  var BLOCK = { V: 300, D: 2700 };
  function set(liquid, y, under, stand) { return { liquid: liquid, y: y, under: under, stand: !!stand }; }
  var CHANGE = [
    { id: 'liquid', from: set('oil', 156, 1), to: set('water', 156, 1), order: ['down', 'up', 'same'], name: { vi: 'Dầu → nước', en: 'Oil → water' },
      ask: { vi: 'Khối nhôm chìm hẳn trong dầu ăn. Con chuyển nó sang nước ngọt, vẫn chìm hẳn. F_A thế nào?', en: 'The aluminum block is fully under cooking oil. You move it to fresh water, still fully under. What happens to F_A?' },
      why: { vi: 'Từ 2,76 N lên 3 N. Cùng một thể tích, nước nặng hơn dầu ăn nên đẩy mạnh hơn.', en: 'From 2.76 N to 3 N. For the same volume, water is heavier than cooking oil, so it pushes harder.' } },
    { id: 'deep', from: set('water', 112, 1), to: set('water', 182, 1), order: ['same', 'up', 'down'], name: { vi: 'Hạ sâu', en: 'Go deeper' },
      ask: { vi: 'Khối nhôm đã chìm hẳn. Con thả dây cho nó xuống sâu hơn. F_A thế nào?', en: 'The block is already fully under. You let out string so it goes deeper. What happens to F_A?' },
      why: { vi: 'Vẫn 3 N. Xuống sâu, mặt trên và mặt dưới đều bị ép mạnh thêm như nhau.', en: 'Still 3 N. Deeper down, the top and bottom faces are both pressed harder by the same amount.' } },
    { id: 'lift', from: set('water', 156, 1), to: set('water', 76, 0.5), order: ['down', 'same', 'up'], name: { vi: 'Nhấc lên', en: 'Lift' },
      ask: { vi: 'Con kéo dây cho nửa khối nhôm nhô khỏi mặt nước. F_A thế nào?', en: 'You pull the string until half of the block is out of the water. What happens to F_A?' },
      why: { vi: 'Từ 3 N còn 1,5 N. Nửa khối nhô lên nên lượng nước bị chiếm chỗ chỉ còn một nửa.', en: 'From 3 N to 1.5 N. Half of the block is out, so it displaces only half as much water.' } },
    { id: 'turn', from: set('water', 156, 1), to: set('water', 156, 1, true), order: ['up', 'down', 'same'], name: { vi: 'Dựng đứng', en: 'Stand it up' },
      ask: { vi: 'Khối nhôm đang nằm ngang, chìm hẳn. Con dựng đứng nó lên, vẫn chìm hẳn. F_A thế nào?', en: 'The block lies flat, fully under. You turn it upright, still fully under. What happens to F_A?' },
      why: { vi: 'Vẫn 3 N. Nằm hay đứng, khối nhôm vẫn chiếm chỗ của 300 cm³ nước.', en: 'Still 3 N. Flat or upright, the block displaces the same 300 cm³ of water.' } },
    { id: 'dip', from: set('water', 76, 0.5), to: set('water', 156, 1), order: ['same', 'down', 'up'], name: { vi: 'Nhúng thêm', en: 'Dip more' },
      ask: { vi: 'Khối nhôm mới ngập một nửa. Con hạ dây cho nó chìm hẳn. F_A thế nào?', en: 'Only half of the block is under water. You lower it until it is fully under. What happens to F_A?' },
      why: { vi: 'Từ 1,5 N lên 3 N. Khối nhôm chiếm chỗ gấp đôi lượng nước nên được đẩy mạnh gấp đôi.', en: 'From 1.5 N to 3 N. It displaces twice as much water, so the push is twice as strong.' } },
    { id: 'sea', from: set('brine', 156, 1), to: set('water', 156, 1), order: ['same', 'down', 'up'], name: { vi: 'Biển → ngọt', en: 'Sea → fresh' },
      ask: { vi: 'Khối nhôm chìm hẳn trong nước biển. Con chuyển nó sang nước ngọt, vẫn chìm hẳn. F_A thế nào?', en: 'The block is fully under seawater. You move it to fresh water, still fully under. What happens to F_A?' },
      why: { vi: 'Từ 3,09 N còn 3 N. Cùng một thể tích, nước ngọt nhẹ hơn nước biển một chút.', en: 'From 3.09 N to 3 N. For the same volume, fresh water is slightly lighter than seawater.' } }
  ];
  function pushOf(s) { return buoyant(10 * LIQUIDS[s.liquid].D, BLOCK.V * s.under); }
  /** Forces on a game 1 object held fully under fresh water. */
  function forces(c) { return { P: weight(c.m / c.V * 1000, c.V), F: buoyant(10 * LIQUIDS.water.D, c.V) }; }
  function rightOf(c) {
    if (c.m) { var f = forces(c); return f.F > f.P ? 'up' : f.F < f.P ? 'down' : 'stay'; }
    var d = pushOf(c.to) - pushOf(c.from);
    return d > 0 ? 'up' : d < 0 ? 'down' : 'same';
  }
  /** At least NEED right in a game; in game 1 also PAIR objects that rise (float) or sink (sink). */
  function tasksDone(state) {
    var out = {}, free = FREE.filter(function (c) { return (state.free || {})[c.id]; });
    function kind(k) { return free.filter(function (c) { return rightOf(c) === k; }).length; }
    if (free.length >= NEED && kind('up') >= PAIR) out.float = true;
    if (free.length >= NEED && kind('down') >= PAIR) out.sink = true;
    if (CHANGE.filter(function (c) { return (state.change || {})[c.id]; }).length >= NEED) out['switch'] = true;
    return out;
  }
  function comma(n) { return String(n).replace('.', ','); }

  /* ---------- drawing ---------- */
  function label(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 800, fill: fill || INK, anchor: anchor }); }
  function arr(x, y1, y2, color, cls) {   // the length counts the head
    var by = y2 + (y2 < y1 ? 1 : -1) * Math.min(11, Math.abs(y2 - y1));
    return '<line class="' + cls + '" x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + by.toFixed(2) + '" stroke="' + color + '" stroke-width="5"/>' +
      '<polygon points="' + x + ',' + y2.toFixed(2) + ' ' + (x - 8) + ',' + by.toFixed(2) + ' ' + (x + 8) + ',' + by.toFixed(2) + '" fill="' + color + '"/>';
  }
  /* half height of each object; a sphere needs its own depth for a given part under water */
  var HALF = { wood: 25, grape: 20, melon: 34, pebble: 16, bag: 24, box: 28 };
  function sphereDepth(f) {   // depth : diameter for a sphere with the part f of its volume under water: f = 3h² − 2h³
    var a = 0, b = 1, m;
    for (var i = 0; i < 40; i++) { m = (a + b) / 2; if (3 * m * m - 2 * m * m * m < f) a = m; else b = m; }
    return (a + b) / 2;
  }
  function thing(id, x, y) {
    var h = HALF[id], out;
    function rect(w, rx, fill, stroke) { return '<rect class="obj" x="' + (x - w / 2) + '" y="' + (y - h).toFixed(2) + '" width="' + w + '" height="' + 2 * h + '" rx="' + rx + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
    function round(rx, fill, stroke) { return '<ellipse class="obj" cx="' + x + '" cy="' + y.toFixed(2) + '" rx="' + rx + '" ry="' + h + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
    function lines(d, stroke) { return '<g transform="translate(' + x + ' ' + y.toFixed(2) + ')"><path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="3"/></g>'; }
    if (id === 'wood') out = rect(76, 3, '#fbbf24', '#78350f') + lines('M -30 -10 L 28 -10 M -24 4 L 32 4 M -30 16 L 18 16', '#b45309');
    if (id === 'box') out = rect(76, 6, '#fce7f3', '#9d174d') + lines('M -38 -16 L 38 -16', '#9d174d');
    if (id === 'bag') out = rect(62, 18, '#e0f2fe', '#0369a1') + lines('M -8 -32 L 0 -24 L 8 -32', '#0369a1');
    if (id === 'melon') out = round(34, '#22c55e', '#14532d') + lines('M 0 -33 L 0 33 M -14 -30 Q -28 0 -14 30 M 14 -30 Q 28 0 14 30', '#166534');
    if (id === 'grape') out = round(17, '#a855f7', '#581c87');
    if (id === 'pebble') out = round(27, '#94a3b8', '#334155');
    return out;
  }
  var TOP = 78, FLOOR = 272, MID = 176;   // surface, floor and the place where the object is held
  /** Height of the centre once the object has stopped moving. */
  function restY(c) {
    var k = rightOf(c), h = HALF[c.id], f = submergedFraction(c.m / c.V * 1000, LIQUIDS.water.D);
    if (k === 'stay') return MID;
    if (k === 'down') return FLOOR - 1 - h;
    return TOP + 2 * h * (c.id === 'melon' ? sphereDepth(f) : f) - h;
  }
  function freeScene(c, seen) {
    var out = '<rect x="12" y="12" width="376" height="' + (FLOOR - 12) + '" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/>' +
      '<rect class="surface" x="13.5" y="' + TOP + '" width="373" height="' + (FLOOR - TOP - 1.5) + '" fill="' + LIQUIDS.water.color + '"/>', x = 62;
    if (!seen) return out + '<path class="holder" d="M 200 14 L 200 ' + (MID - HALF[c.id] - 8) + '" fill="none" stroke="#334155" stroke-width="5"/>' + thing(c.id, 200, MID) + label(262, 184, '?', '?', '#9a3412');
    var f = forces(c), k = 70 / Math.max(f.P, f.F);
    return out + thing(c.id, x, MID) + arr(x, MID, MID + k * f.P, RED, 'free-p') + arr(x, MID, MID - k * f.F, GREEN, 'free-fa') +
      label(86, 108, 'F_A = ' + comma(f.F) + ' N', 'F_A = ' + f.F + ' N', '#15803d', 'start') + label(86, 236, 'P = ' + comma(f.P) + ' N', 'P = ' + f.P + ' N', '#b91c1c', 'start') +
      thing(c.id, 322, restY(c));
  }
  /* 24 px = 1 N; the arrow starts in the middle of the part under water */
  function hang(x, s, value, mark) {
    var liq = LIQUIDS[s.liquid], w = s.stand ? 35 : 70, h = s.stand ? 70 : 35, v = pushOf(s), surface = 76;
    var from = s.under < 1 ? surface + h / 4 : s.y, out = '<rect x="' + (x - 88) + '" y="32" width="176" height="188" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/>' +
      '<rect class="surface" x="' + (x - 86.5) + '" y="' + surface + '" width="173" height="142.5" fill="' + liq.color + '"/>' +
      '<path d="M ' + (x - 26) + ' 14 L ' + (x + 26) + ' 14 M ' + x + ' 14 L ' + (x - w / 2 + 5) + ' ' + (s.y - h / 2) + ' M ' + x + ' 14 L ' + (x + w / 2 - 5) + ' ' + (s.y - h / 2) + '" fill="none" stroke="#334155" stroke-width="2.5"/>' +
      '<rect class="hung" x="' + (x - w / 2) + '" y="' + (s.y - h / 2) + '" width="' + w + '" height="' + h + '" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>';
    if (value) out += arr(x, from, from - 24 * v, GREEN, 'hang-fa');
    return out + label(x, 246, liq.vi, liq.en) + (value ? label(x, 294, 'F_A = ' + comma(v) + ' N', 'F_A = ' + v + ' N', '#15803d') : label(x, 294, 'F_A = ?', 'F_A = ?', '#9a3412'));
  }
  function picture(c, seen) {
    return c.m ? S.card(freeScene(c, seen), HEIGHT[0]) : S.card(hang(102, c.from, true) + hang(298, c.to, seen), HEIGHT[1]);
  }
  var END = {
    up: { vi: 'Vật đã nổi lên, một phần nhô khỏi mặt nước.', en: 'It has risen and part of it shows above the surface.' }, down: { vi: 'Vật nằm dưới đáy bể.', en: 'It lies on the bottom of the tank.' }, stay: { vi: 'Vật vẫn ở giữa bể.', en: 'It is still in the middle of the tank.' }
  };
  function where(s) {
    var u = s.under < 1, l = LIQUIDS[s.liquid];
    return { vi: 'khối nhôm ' + (s.stand ? 'đứng, ' : 'nằm, ') + (u ? 'ngập một nửa' : s.y > 170 ? 'chìm hẳn ở sâu' : s.y < 120 ? 'chìm hẳn ở gần mặt thoáng' : 'chìm hẳn') + ' trong ' + l.vi.toLowerCase(),
      en: 'the block ' + (s.stand ? 'upright, ' : 'flat, ') + (u ? 'half under' : s.y > 170 ? 'fully under, deep down,' : s.y < 120 ? 'fully under, near the surface,' : 'fully under') + ' in ' + l.en.toLowerCase() };
  }
  function altText(c, seen) {
    if (c.m) {
      if (!seen) return { vi: c.name.vi + ' đang bị giữ chìm hẳn giữa bể nước ngọt.', en: c.name.en + ' held fully under in a tank of fresh water.' };
      var f = forces(c), e = END[rightOf(c)];
      return { vi: 'Lúc buông tay, F_A = ' + comma(f.F) + ' N hướng lên, P = ' + comma(f.P) + ' N hướng xuống. ' + e.vi, en: 'On letting go, F_A = ' + f.F + ' N points up and P = ' + f.P + ' N points down. ' + e.en };
    }
    var a = where(c.from), b = where(c.to), p = pushOf(c.from), q = pushOf(c.to);
    return { vi: 'Trước là ' + a.vi + ', F_A = ' + comma(p) + ' N. Sau là ' + b.vi + (seen ? ', F_A = ' + comma(q) + ' N.' : ', chưa biết F_A.'), en: 'Before: ' + a.en + ', F_A = ' + p + ' N. After: ' + b.en + (seen ? ', F_A = ' + q + ' N.' : ', F_A not known yet.') };
  }

  var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This question is waiting. Get a new one right first.' };
  var GAMES = [
    { list: FREE, name: { vi: 'Trò 1: Buông tay', en: 'Game 1: Let go' }, start: { vi: 'Nước ngọt đứng yên, 1 lít nước nặng 1 kg, 10 mL nước nặng 10 g. Số của các vật là giả sử, hình không cùng tỉ lệ.', en: 'Still fresh water: 1 litre has a mass of 1 kg, 10 mL has a mass of 10 g. The objects’ numbers are assumed and the pictures are not to one scale.' },
      answer: { up: { vi: 'Nổi lên', en: 'It rises' }, down: { vi: 'Chìm xuống', en: 'It sinks' }, stay: { vi: 'Đứng yên tại chỗ', en: 'It stays put' } } },
    { list: CHANGE, name: { vi: 'Trò 2: Đổi một thứ', en: 'Game 2: Change one thing' }, start: { vi: 'Khối nhôm 300 cm³ treo bằng dây. Bên trái là lúc đầu, bên phải là sau khi đổi.', en: 'A 300 cm³ aluminum block hangs from a string. Left is before, right is after the change.' },
      answer: { up: { vi: 'Mạnh lên', en: 'Stronger' }, down: { vi: 'Yếu đi', en: 'Weaker' }, same: { vi: 'Không đổi', en: 'No change' } } }
  ];

  function floatSink(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-buoyancy-w', '.p8bu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8bu .wk-seg button{min-height:46px;min-width:48px}.p8bu .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8bu'), redraw = [], reported = {}, g = 0, was = '';
    var st = GAMES.map(function (x) { return { at: 0, pick: null, seen: false, note: null, b: marks(x.list.map(function (c) { return c.id; })) }; });
    function me() { return st[g]; }
    function now() { return GAMES[g].list[me().at]; }
    function full(c) { var a = GAMES[g].answer[rightOf(c)]; return { vi: a.vi + '. ' + c.why.vi, en: a.en + '. ' + c.why.en }; }
    function score() {
      var ok = GAMES[g].list.filter(function (c) { return me().b.ok[c.id]; }), n = ok.length;
      function k(x) { return ok.filter(function (c) { return rightOf(c) === x; }).length; }
      return g || !n ? { vi: ' Đã đúng ' + n + ' câu.', en: ' Right so far: ' + n + '.' }
        : { vi: ' Đã đúng ' + n + ' câu, có ' + k('up') + ' vật nổi lên, ' + k('down') + ' vật chìm xuống.', en: ' Right so far: ' + n + ', with ' + k('up') + ' rising and ' + k('down') + ' sinking.' };
    }

    function seg(role, title, n, look, press) {
      var btns = Array.from({ length: n }, function (_, i) { return { was: '', el: h('button', { type: 'button', 'data-value': String(i), onclick: function () { press(i); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x, i) {
          var o = look(i);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(title)]), h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain(title), 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    var pic = S.create(400, HEIGHT[0], { alt: altText(FREE[0], false) });
    pic.setAttribute('data-role', 'picture');
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    var games = seg('game', { vi: 'Con chơi trò nào?', en: 'Which game?' }, 2, function (i) { return { pressed: g === i, label: GAMES[i].name }; }, function (i) { g = i; });
    var cases = seg('case', { vi: 'Con chọn câu nào?', en: 'Which question?' }, 6, function (i) {
      var c = GAMES[g].list[i], b = me().b, m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
      return { pressed: me().at === i, mark: m, label: { vi: c.name.vi + t, en: c.name.en + t } };
    }, function (i) {
      var s = me(), c;
      s.at = i; c = now(); s.pick = null; s.seen = !!s.b.ok[c.id];
      s.note = s.seen ? full(c) : s.b.lock[c.id] ? WAIT : null;
      if (s.seen) s.pick = c.order.indexOf(rightOf(c));
    });
    var picks = seg('pick', { vi: 'Con đoán', en: 'Your guess' }, 3, function (i) {
      return { pressed: me().pick === i, label: GAMES[g].answer[now().order[i]] };
    }, function (i) {
      var s = me(), c = now(), right = c.order[i] === rightOf(c), res, f = full(c), tail, done;
      if (s.b.lock[c.id]) { s.note = WAIT; return; }
      if (s.b.ok[c.id]) { s.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
      res = s.b.guess(c.id, right); s.pick = i; s.seen = true;
      tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The question you missed is open again.' } : { vi: '', en: '' })
        : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining questions again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new question right, then come back to this one.' };
      s.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
      done = tasksDone({ free: st[0].b.ok, change: st[1].b.ok });
      Object.keys(done).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
    });
    [games, cases, ask, pic, picks, msg].forEach(function (x) { wrap.appendChild(x); });
    host.appendChild(wrap);

    redraw.push(function () {
      var c = now(), s = me(), note = s.note || GAMES[g].start, n = score();
      pic.setAttribute('viewBox', '0 0 400 ' + HEIGHT[g]);
      pic.innerHTML = picture(c, s.seen).replace(/^<svg[^>]*>|<\/svg>$/g, '');
      pic.setAttribute('aria-label', KL.i18n.plain(altText(c, s.seen)));
      if (was !== g + c.id) { clear(ask).appendChild(bi(c.ask)); was = g + c.id; }
      clear(msg).appendChild(bi({ vi: note.vi + n.vi, en: note.en + n.en }));
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  floatSink.model = {
    LIQUIDS: LIQUIDS, BLOCK: BLOCK, FREE: FREE, CHANGE: CHANGE, NEED: NEED, PAIR: PAIR, buoyant: buoyant, weight: weight, floats: floats, submergedFraction: submergedFraction,
    sphereDepth: sphereDepth, forces: forces, pushOf: pushOf, rightOf: rightOf, tasksDone: tasksDone, marks: marks, picture: picture, altText: altText
  };

  KL.registerWidget('p8-buoyancy/float-sink', floatSink);
})(typeof window === 'undefined' ? globalThis : window);
