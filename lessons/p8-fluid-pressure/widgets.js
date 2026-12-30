/* Interactive widget for p8-fluid-pressure. Version 3: three games, guess first.
   "deep": in which of two places water presses harder; "ear": which way the eardrum is pushed; "pascal": what the right piston of a press gets.
   Qualitative depth pressure (no p = d·h formula, faithful to KHTN 8 KNTT). Only the first guess of a case counts. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', WATER = '#bae6fd';

  /* ---------- kept from version 2 ---------- */
  var MAX_DEPTH = 20;
  function depthLevel(depthM) {
    var d = Math.max(0, Math.min(MAX_DEPTH, Number(depthM) || 0));
    if (d === 0) return { code: 'surface', vi: 'mặt thoáng (chỉ có khí quyển)', en: 'surface (air only)' };
    if (d < 6) return { code: 'low', vi: 'áp suất nhỏ', en: 'low pressure' };
    if (d < 12) return { code: 'medium', vi: 'áp suất trung bình', en: 'medium pressure' };
    return { code: 'high', vi: 'áp suất lớn', en: 'high pressure' };
  }
  function arrowLen(depthM) { return 6 + Math.max(0, Math.min(MAX_DEPTH, Number(depthM) || 0)) * 1.1; }
  function earAlert(prevM, nextM) { return Math.abs((Number(nextM) || 0) - (Number(prevM) || 0)) >= 6; }
  /** Pascal's principle: p1 = p2 => F2 = F1 * (S2 / S1). */
  function transmit(F1, S1, S2) {
    var f1 = Number(F1), s1 = Number(S1), s2 = Number(S2);
    if (!(f1 >= 0) || !(s1 > 0) || !(s2 > 0)) return { p: 0, F2: 0, ratio: 0 };
    function r(v) { return Math.round(v * 100) / 100; }
    return { p: r(f1 / s1), F2: r(f1 * s2 / s1), ratio: r(s2 / s1) };
  }

  var NEED = 3, TASK = { deep: 'deep', ear: 'ear', pascal: 'pascal' };
  /** right: number of cases right in each game, for example { deep: 3 } */
  function tasksDone(right) { return Object.keys(TASK).filter(function (k) { return ((right || {})[k] || 0) >= NEED; }).map(function (k) { return TASK[k]; }); }

  /** First tries of a group of cases. A miss locks the case until a NEW one is right the first time; when every case left is
   *  locked, the others open again. The one just missed stays shut unless it is the last one. */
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
          var others = ids.filter(function (k) { return k !== id && !ok[k]; });
          lock[id] = true;
          if (others.every(function (k) { return lock[k]; })) {
            out.reopened = true;
            (others.length ? others : [id]).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- cases: the places of the right button are 2 1 1 0, 0 1 1 2 and 1 1 0 0 ---------- */
  function q(vi, en) { return { vi: vi, en: en }; }
  /* depth of A and B below the water surface in cm, drawn 4 px to 1 cm (the pool: in m, 40 px to 1 m) */
  var DEEP = [
    { id: 'd1', a: 12, b: 25, unit: 'cm', px: 4 },
    { id: 'd2', a: 22, b: 22, unit: 'cm', px: 4 },
    { id: 'd3', a: 3, b: 3, unit: 'm', px: 40 },
    { id: 'd4', a: 26, b: 13, unit: 'cm', px: 4 }
  ];
  /* push on each side of the eardrum, only larger, equal or smaller */
  var EAR = [{ id: 'e1', out: 2, inn: 1 }, { id: 'e2', out: 2, inn: 2 }, { id: 'e3', out: 2, inn: 2 }, { id: 'e4', out: 1, inn: 2 }];
  /* s: areas in cm²; f: push on the left piston in N; down: how far it goes in cm; px: drawn width of 1 cm² */
  var PRESS = [
    { id: 'k1', s: [5, 30], f: 20, px: 4, choices: [20, 120, 600] },
    { id: 'k2', s: [20, 20], f: 70, px: 3, choices: [35, 70, 140] },
    { id: 'k3', s: [6, 24], down: 12, px: 5, choices: [3, 12, 48] },
    { id: 'k4', s: [45, 15], f: 240, px: 2.4, choices: [80, 240, 720] }
  ];
  function result(c) { return c.down ? c.down * c.s[0] / c.s[1] : transmit(c.f, c.s[0], c.s[1]).F2; }
  /** place of the right button */
  function answer(game, c) {
    if (game === 'deep') return 1 + Math.sign(c.b - c.a);
    if (game === 'ear') return 1 + Math.sign(c.inn - c.out);
    return c.choices.indexOf(result(c));
  }

  /* ---------- drawings ---------- */
  function label(x, y, vi, en, color, anchor, size) { return S.t(x, y, vi, en, { size: size || 22, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function ask(x, y) { return label(x, y, '?', '?', RED, 'middle', 34); }
  function push(cls, x1, y1, x2, y2, color) {   // force arrow: the length counts the head
    var a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), bx = x2 - 9 * c, by = y2 - 9 * s;
    return '<line class="' + cls + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + color + '" stroke-width="5"/>' +
      '<polygon points="' + [[x2, y2], [bx - 7 * s, by + 7 * c], [bx + 7 * s, by - 7 * c]].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="' + color + '"/>';
  }

  /* top: y of the water surface; letters: where A and B are written. Bottle of d4: 60 px wide, 182 px long, water 130 px long on its axis,
     A and B on the axis 26 px from the base; tilted 60° the depth is halved. */
  function box(d) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3"/>'; }
  function water(d) { return '<path class="water" d="' + d + '" fill="' + WATER + '"/>'; }
  var SCENE = {
    d1: { top: 40, A: [90, 88], B: [300, 140], letters: [106, 96, 316, 148], draw: water('M 20 40 H 190 V 104 H 20 Z') + box('M 20 24 V 104 H 190 V 24') + water('M 230 40 H 380 V 214 H 230 Z') + box('M 230 24 V 214 H 380 V 24') },
    d2: { top: 40, A: [116, 128], B: [310, 128], letters: [132, 136, 352, 136], draw: water('M 20 40 L 80 180 H 152 L 212 40 Z') + box('M 13 24 L 80 180 H 152 L 219 24') + water('M 280 40 H 340 V 180 H 280 Z') + box('M 280 24 V 180 H 340 V 24') },
    d3: { top: 40, A: [90, 160], B: [300, 160], letters: [106, 168, 316, 168], draw: water('M 12 40 H 388 V 210 H 12 Z') + '<path class="rock" d="M 12 40 H 180 V 116 H 40 V 210 H 12 Z" fill="#a8a29e"/>' + box('M 12 24 V 210 H 388 V 24') },
    d4: (function () {
      var c = Math.cos(Math.PI / 3), s = Math.sin(Math.PI / 3), bx = 180, by = 70 + 130 * c, h = 30 * s / c;   // (bx, by): middle of the tilted base; the level surface meets the long sides h px nearer and farther
      function at(along, side) { return (bx + along * s + side * c).toFixed(1) + ' ' + (by - along * c + side * s).toFixed(1); }
      return { top: 70, A: [70, 174], B: [bx + 26 * s, by - 26 * c], letters: [114, 182, 214, 184], draw: water('M 40 70 H 100 V 200 H 40 Z') + box('M 40 18 V 200 H 100 V 18') +
        water('M ' + at(130 - h, -30) + ' L ' + at(0, -30) + ' L ' + at(0, 30) + ' L ' + at(130 + h, 30) + ' Z') + '<line class="level" x1="160" y1="70" x2="290" y2="70" stroke="#0284c7" stroke-width="2" stroke-dasharray="3 5"/>' + box('M ' + at(182, -30) + ' L ' + at(0, -30) + ' L ' + at(0, 30) + ' L ' + at(182, 30)) };
    })()
  };
  function deepPicture(c, seen) {
    var z = SCENE[c.id], out = z.draw, most = 200 / Math.max(c.a, c.b);
    ['A', 'B'].forEach(function (n, i) {
      var p = z[n], d = i ? c.b : c.a, y = 246 + 36 * i, x = p[0].toFixed(1);
      if (seen) out += '<line class="depth-' + n + '" x1="' + x + '" y1="' + z.top + '" x2="' + x + '" y2="' + (p[1] - 7).toFixed(1) + '" stroke="' + RED + '" stroke-width="3" stroke-dasharray="6 4"/>' +
        label(20, y, n + ': ' + d + '\u00a0' + c.unit, n + ': ' + d + '\u00a0' + c.unit, INK, 'start') + '<rect class="bar-' + n + '" x="150" y="' + (y - 17) + '" width="' + (d * most).toFixed(1) + '" height="20" fill="' + RED + '"/>';
      out += '<circle class="point-' + n + '" cx="' + x + '" cy="' + p[1].toFixed(1) + '" r="7" fill="#0f172a"/>' + label(z.letters[2 * i], z.letters[2 * i + 1], n, n, '#0f172a', 'start');
    });
    return out + (seen ? '' : ask(200, 268));
  }

  var UNIT = 42, BULGE = 24;   // arrow px for one step of push; how far the middle of the eardrum moves (exaggerated)
  function earPicture(c, seen) {
    var b = seen ? BULGE * Math.sign(c.out - c.inn) : 0;
    var out = '<path d="M 16 92 H 200 V 162 H 16 Z" fill="#fde8d7"/><path d="M 16 92 H 200 M 16 162 H 200" fill="none" stroke="#b45309" stroke-width="4"/>' +
      '<path d="M 200 92 Q 206 72 260 72 Q 330 72 330 127 Q 330 176 260 178 Q 206 180 200 162" fill="#fef9c3" stroke="#b45309" stroke-width="4"/>' +
      (b ? '<path d="M 200 92 Q ' + (200 + 2 * b) + ' 127 200 162 Z" fill="' + (b > 0 ? '#fde8d7' : '#fef9c3') + '"/>' : '') +
      '<path class="tube" d="M 316 162 L 372 250" fill="none" stroke="#b45309" stroke-width="' + (c.id === 'e2' ? 16 : 5) + '"/>' +
      '<path class="drum" d="M 200 92 Q ' + (200 + 2 * b) + ' 127 200 162" fill="none" stroke="#be123c" stroke-width="6"/>' +
      label(100, 34, 'Phía ngoài', 'Outside', BLUE) + label(286, 34, 'Tai giữa', 'Middle ear', '#92400e') + label(210, 222, 'Vòi tai', 'Eustachian tube', '#92400e');
    if (!seen) return out + ask(110, 139);
    return out + push('from-out', 188 + b - UNIT * c.out, 127, 188 + b, 127, BLUE) + push('from-in', 212 + b + UNIT * c.inn, 127, 212 + b, 127, RED);
  }

  var REST = 130, CM = 4;   // resting height of both pistons; 1 cm of travel = 4 px
  function pressPicture(c, seen) {
    var w1 = c.s[0] * c.px, w2 = c.s[1] * c.px, L = 40, R = 360, l = L + w1, r = R - w2, m1 = L + w1 / 2, m2 = R - w2 / 2;
    var down = seen && c.down ? c.down * CM : 0, up = seen && c.down ? result(c) * CM : 0, y1 = REST + down, y2 = REST - up;
    var out = '<path class="water" d="M ' + L + ' ' + y1 + ' H ' + l + ' V 200 H ' + r + ' V ' + y2 + ' H ' + R + ' V 228 H ' + L + ' Z" fill="' + WATER + '"/>' +
      '<path d="M ' + L + ' 112 V 228 H ' + R + ' V 112 M ' + l + ' 112 V 200 H ' + r + ' V 112" fill="none" stroke="#0284c7" stroke-width="3"/>' +
      '<rect class="left" x="' + L + '" y="' + y1 + '" width="' + w1 + '" height="12" fill="#475569"/><rect class="right" x="' + r + '" y="' + y2 + '" width="' + w2 + '" height="12" fill="#1e293b"/>';
    out += label(90, 256, 'S₁ = ' + c.s[0] + '\u00a0cm²', 'S₁ = ' + c.s[0] + '\u00a0cm²') + label(306, 256, 'S₂ = ' + c.s[1] + '\u00a0cm²', 'S₂ = ' + c.s[1] + '\u00a0cm²');
    var u1 = c.f ? 'F₁ = ' + c.f + '\u00a0N' : c.down + '\u00a0cm', u2 = c.f ? 'F₂ = ' + result(c) + '\u00a0N' : result(c) + '\u00a0cm', k = c.f ? 80 / Math.max(c.f, result(c)) : 0;
    if (c.f) {
      out += push('f1', m1, +(REST - k * c.f).toFixed(1), m1, REST, BLUE) + label(Math.max(m1, 84), +(REST - k * c.f - 10).toFixed(1), u1, u1, BLUE);
      return out + (seen ? push('f2', m2, REST, m2, +(REST - k * result(c)).toFixed(1), RED) + label(Math.min(m2, 316), +(REST - k * result(c) - 10).toFixed(1), u2, u2, RED) : ask(m2, 104));
    }
    out += '<path class="start" d="M 20 ' + REST + ' H ' + (l + 16) + ' M ' + (r - 16) + ' ' + REST + ' H 384" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 4"/>' + label(m1, 98, u1, u1, BLUE) + push('go-down', 26, REST, 26, REST + c.down * CM, BLUE);
    return out + (seen ? push('go-up', 374, REST, 374, y2, RED) + label(m2, 98, u2, u2, RED) : ask(m2, 104));
  }

  /* ---------- words ---------- */
  var PLACES = [q('Chỗ A', 'Place A'), q('Bằng nhau', 'The same'), q('Chỗ B', 'Place B')];
  var DRUM = [q('Bị đẩy vào trong', 'Pushed inward'), q('Vẫn phẳng', 'Stays flat'), q('Bị đẩy ra ngoài', 'Pushed outward')];
  var WORDS = {
    d1: { ask: q('A ở sát đáy bể cạn. B ở lưng chừng bể sâu. Nước ép chỗ nào mạnh hơn?', 'A is close to the bottom of a shallow tank. B is halfway down a deep one. Where does water press harder?'),
      why: q('B bị ép mạnh hơn. Phải đo từ mặt nước xuống, không phải từ đáy lên. Trên B có lớp nước dày hơn.', 'B is pressed harder. Measure down from the surface, not up from the bottom. A thicker layer of water lies above B.'),
      alt: q('Hai bể có mặt nước ngang nhau. A gần đáy bể cạn, B ở giữa bể sâu và thấp hơn A', 'Two tanks with level surfaces. A is near the bottom of the shallow one; B is in the middle of the deep one, lower than A') },
    d2: { ask: q('Bình loe chứa nhiều nước, ống thẳng chứa ít nước hơn. A và B thấp ngang nhau. Nước ép chỗ nào mạnh hơn?', 'The flared vessel holds a lot of water, the straight tube holds less. A and B are at the same level. Where does water press harder?'),
      why: q('Hai chỗ bằng nhau. Nước ở hai bên thành loe do chính thành bình đỡ, không đè thêm lên A.', 'Both are the same. The sloping walls hold up the extra water at the sides, so it does not press more on A.'),
      alt: q('Bình loe miệng rộng và ống thẳng hẹp, mặt nước ngang nhau, A và B sâu bằng nhau', 'A flared vessel and a narrow straight tube with level surfaces; A and B are equally deep') },
    d3: { ask: q('Trong hồ, A nằm dưới gầm đá, trên đầu chỉ có ít nước rồi tới đá. B ở chỗ trống. Nước ép chỗ nào mạnh hơn?', 'In a lake, A is under a rock ledge with only a little water and then rock above. B is in the open. Where does water press harder?'),
      why: q('Hai chỗ bằng nhau. Nước dưới gầm đá thông với nước bên ngoài, áp suất ở cùng độ sâu truyền ngang vào tới A.', 'Both are the same. The water under the ledge joins the open water, and the pressure at that depth passes sideways to A.'),
      alt: q('Hồ nước có gầm đá nhô ra che phía trên A, B ở chỗ trống, A và B sâu bằng nhau', 'A lake with a rock ledge over A; B is in the open; A and B are equally deep') },
    d4: { ask: q('Cùng một chai, cùng lượng nước, lúc dựng đứng và lúc nghiêng. A và B đều gần đáy chai. Nước ép chỗ nào mạnh hơn?', 'The same bottle with the same water, upright and tilted. A and B are both near its base. Where does water press harder?'),
      why: q('A bị ép mạnh hơn. Nghiêng chai thì mặt nước thấp xuống, nên B gần mặt nước hơn. Độ sâu phải đo thẳng đứng.', 'A is pressed harder. Tilting brings the surface down, so B is nearer to it. Depth is measured straight down.'),
      alt: q('Chai nước dựng đứng có A gần đáy, cùng chai ấy nằm nghiêng có B gần đáy', 'An upright bottle with A near its base, and the same bottle tilted with B near its base') },
    e1: { ask: q('Thợ lặn vừa xuống nhanh, vòi tai chưa kịp mở. Màng nhĩ thế nào?', 'A diver has just gone down fast and the Eustachian tube has not opened yet. What happens to the eardrum?'),
      why: q('Màng nhĩ bị đẩy vào trong. Nước bên ngoài ép mạnh lên, còn khí trong tai giữa vẫn ép như cũ. Tai thấy đau.', 'It is pushed inward. The water outside presses harder while the air in the middle ear still presses as before. The ear hurts.') },
    e2: { ask: q('Máy bay đang hạ thấp, tai hành khách bị ù. Người đó nuốt mấy cái, vòi tai mở ra. Lúc này màng nhĩ thế nào?', 'A plane is coming down and a passenger’s ears feel blocked. The passenger swallows a few times and the Eustachian tube opens. What does the eardrum do now?'),
      why: q('Màng nhĩ phẳng lại. Khí đi qua vòi tai vào tai giữa cho tới khi hai bên ép bằng nhau.', 'It is flat again. Air passes through the tube into the middle ear until both sides press equally.') },
    e3: { ask: q('Người thợ lặn ngồi yên dưới nước đã lâu, vòi tai đã mở nhiều lần. Màng nhĩ thế nào?', 'The diver has been still under water for a while and the tube has opened many times. What does the eardrum do?'),
      why: q('Màng nhĩ vẫn phẳng. Ở sâu mà hai bên ép bằng nhau thì không sao. Tai đau là do hai bên lệch nhau.', 'It stays flat. Being deep is fine when both sides press equally. The pain comes from a difference between the two sides.') },
    e4: { ask: q('Người thợ lặn ấy ngoi lên nhanh, vòi tai chưa kịp mở. Màng nhĩ thế nào?', 'The same diver comes up fast and the tube has not opened yet. What happens to the eardrum?'),
      why: q('Màng nhĩ bị đẩy ra ngoài. Nước bên ngoài ép yếu đi, còn khí trong tai giữa vẫn ép mạnh như lúc ở dưới.', 'It is pushed outward. The water outside presses less, while the air in the middle ear still presses as hard as it did below.') },
    k1: { ask: q('Ấn pit-tông trái 20\u00a0N. S₂ gấp 6 lần S₁. Pit-tông phải được đẩy lên với lực bao nhiêu?', 'Push the left piston with 20 N. S₂ is 6 times S₁. With what force is the right piston pushed up?'),
      why: q('120\u00a0N. Mỗi cm² đều bị ép 4\u00a0N, mà pit-tông phải có 30\u00a0cm².', '120 N. Every cm² is pressed with 4 N, and the right piston has 30 cm².') },
    k2: { ask: q('Hai pit-tông rộng bằng nhau, nối bằng ống dài. Ấn bên trái 70\u00a0N. Bên phải được đẩy lên với lực bao nhiêu?', 'The pistons are equal in area and joined by a long pipe. Push the left one with 70 N. With what force is the right one pushed up?'),
      why: q('70\u00a0N. Áp suất truyền đi nguyên vẹn, đường dài cũng không yếu bớt.', '70 N. The pressure passes on unchanged and a long way does not weaken it.') },
    k3: { ask: q('Pit-tông trái đi xuống 12\u00a0cm. S₂ gấp 4 lần S₁. Pit-tông phải đi lên bao nhiêu?', 'The left piston goes down 12 cm. S₂ is 4 times S₁. How far does the right piston rise?'),
      why: q('3\u00a0cm. Nước bên trái dồn sang phải, trải ra chỗ rộng gấp 4 nên chỉ dâng bằng một phần tư.', '3 cm. The water from the left spreads over 4 times the area, so it rises only a quarter as much.') },
    k4: { ask: q('Lần này ấn pit-tông **rộng** 240\u00a0N. S₂ chỉ bằng một phần ba S₁. Bên phải được đẩy lên với lực bao nhiêu?', 'This time push the **wide** piston with 240 N. S₂ is only a third of S₁. With what force is the right one pushed up?'),
      why: q('80\u00a0N. Áp suất vẫn bằng nhau, nhưng bên phải hẹp hơn 3 lần nên lực nhỏ đi 3 lần.', '80 N. The pressure is still equal, but the right side has a third of the area, so it gets a third of the force.') }
  };
  function alt(game, c, seen) {
    var w = WORDS[c.id], end = seen ? w.why : q('Chưa hiện kết quả.', 'No result yet.');
    if (game === 'deep') return q(w.alt.vi + '. ' + end.vi, w.alt.en + '. ' + end.en);
    if (game === 'ear') return q('Hình cắt tai: ống tai, màng nhĩ, tai giữa, vòi tai. ' + end.vi, 'Section of an ear: ear canal, eardrum, middle ear, Eustachian tube. ' + end.en);
    return q('Hai pit-tông nối nhau bằng nước, S₁ = ' + c.s[0] + '\u00a0cm², S₂ = ' + c.s[1] + '\u00a0cm². ' + end.vi, 'Two pistons joined by water, S₁ = ' + c.s[0] + ' cm², S₂ = ' + c.s[1] + ' cm². ' + end.en);
  }
  var GAMES = {
    deep: { tab: q('Nước ép ở đâu mạnh hơn', 'Where does water press harder'), list: DEEP, height: 304, draw: deepPicture, label: function (c, i) { return PLACES[i]; },
      hint: q('Thanh đỏ dài gấp mấy lần thì áp suất của nước lớn gấp mấy lần. Tất cả đều là nước ngọt.', 'A red bar twice as long means twice the water pressure. It is all fresh water.') },
    ear: { tab: q('Màng nhĩ', 'Eardrum'), list: EAR, height: 268, draw: earPicture, label: function (c, i) { return DRUM[i]; },
      hint: q('Đây là mô phỏng, hình vẽ phóng đại. Ngoài đời, lặn phải có người hướng dẫn và xuống thật từ từ.', 'This is a simulation and the drawing is exaggerated. In real life, dive only with an instructor and go down slowly.') },
    pascal: { tab: q('Hai pit-tông', 'Two pistons'), list: PRESS, height: 272, draw: pressPicture,
      label: function (c, i) { var u = c.choices[i] + '\u00a0' + (c.f ? 'N' : 'cm'); return q(u, u); },
      hint: q('Giả sử không có ma sát và hai pit-tông ngang nhau lúc đầu.', 'Suppose there is no friction and the pistons start level.') }
  };
  function picture(game, c, seen) { return S.card(GAMES[game].draw(c, seen), GAMES[game].height); }

  function widget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, redraw = [], mode = 'deep', reported = {};
    KL.ui.addStyle('p8-fluid-pressure-w', '.p8fp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8fp .wk-seg{flex-wrap:wrap}.p8fp .wk-seg button{min-height:46px;min-width:48px}.p8fp .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8fp');
    host.appendChild(wrap);

    function seg(role, title, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x) {
          var o = look(x.v);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(title)]), h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain(title), 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], b = marks(g.list.map(function (c) { return c.id; })), st = { at: 0, pick: null, seen: false, note: null }, was = '';
      function now() { return g.list[st.at]; }
      function why(c) { return WORDS[c.id].why; }
      var pic = S.create(400, g.height, { alt: alt(key, g.list[0], false) });
      pic.setAttribute('data-role', 'picture');
      var question = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', q('Con xem câu nào?', 'Which case?'), [0, 1, 2, 3], function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q('Câu ' + (i + 1) + t, 'Case ' + (i + 1) + t) };
        }, function (i) {
          st.at = i; st.seen = !!b.ok[now().id]; st.pick = st.seen ? answer(key, now()) : null;
          st.note = st.seen ? why(now()) : b.lock[now().id] ? WAIT : null;
        }),
        question, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.label(now(), i) }; }, function (i) {
          var c = now(), right = answer(key, c) === i, f = why(c), res, tail, count = {};
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = true;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? (b.lock[c.id] ? q(' Con được thử lại các câu sai trước đó.', ' You can try the ones you missed earlier again.') : q(' Con được thử lại câu này.', ' You can try this one again.')) : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          count[key] = b.count();
          tasksDone(count).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
        }),
        msg, h('p.wk-label', { style: 'margin-top:.6rem' }, [bi(g.hint)])]);
      wrap.appendChild(panel);
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = picture(key, c, st.seen).replace(/^<svg[^>]*>|<\/svg>$/g, '');
        pic.setAttribute('aria-label', KL.i18n.plain(alt(key, c, st.seen)));
        if (was !== c.id) { clear(question).appendChild(bi(WORDS[c.id].ask)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi hình mới hiện kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then the picture shows the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  widget.model = {
    MAX_DEPTH: MAX_DEPTH, depthLevel: depthLevel, arrowLen: arrowLen, earAlert: earAlert, transmit: transmit, tasksDone: tasksDone,
    NEED: NEED, GAMES: GAMES, marks: marks, answer: answer, result: result, picture: picture
  };

  KL.registerWidget('p8-fluid-pressure/diver-depth', widget);
})(typeof window === 'undefined' ? globalThis : window);
