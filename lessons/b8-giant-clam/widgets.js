/* Widget for b8-giant-clam: (1) whether algae in a supposed giant clam makes less, much the same,
 * or more sugar after one change from a sample clam on a clear shallow reef: attaching a small
 * number tag to the shell, thick dark clouds all day, clam keeping shells shut almost all day,
 * clear sunny sky all day, moving slightly shallower, renaming the reef; (2) classifying six
 * real marine organisms by how they get food (seagrass, giant clam, reef coral with algae inside,
 * grouper hunting small fish, sea star eating snails, seaweed on rock).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|kg|ml|câu|con|năm|tháng|ngày|phần|li|muỗng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|kg|ml|cases?|clams?|years?|months?|days?|units?|glasses?|spoons?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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

  /* ---------- pure SVG drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    SKY = '#e0f2fe', WATER = '#bae6fd', SURF = '#0284c7', BLUE = '#2563eb',
    BLUE_DARK = '#1d4ed8', SHELL = '#fef3c7', SHELL_STROKE = '#94a3b8',
    ALGAE = '#16a34a', SUN = '#ca8a04', SUN_FILL = '#facc15',
    SUGAR = '#ea580c', REEF = '#d6d3d1', GREEN = '#15803d',
    RED = '#dc2626', AMBER = '#d97706';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, deg) {
    var tr = deg ? ' transform="rotate(' + r1(deg) + ' ' + r1(cx) + ' ' + r1(cy) + ')"' : '';
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + tr + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.3) + '" stroke-linejoin="round"' : '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /** Side-view giant clam centered at (cx, cy), scale s.
   *  opts: { shut, tag, pale, sugarArrows, filterBits } */
  function giantClam(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, out = '';
    if (o.shut) {
      out += '<path d="M' + r1(cx - 46 * k) + ',' + r1(cy + 14 * k) +
        ' Q' + r1(cx - 44 * k) + ',' + r1(cy - 22 * k) + ' ' + r1(cx) + ',' + r1(cy - 24 * k) +
        ' Q' + r1(cx + 44 * k) + ',' + r1(cy - 22 * k) + ' ' + r1(cx + 46 * k) + ',' + r1(cy + 14 * k) +
        ' Q' + r1(cx) + ',' + r1(cy + 28 * k) + ' ' + r1(cx - 46 * k) + ',' + r1(cy + 14 * k) +
        ' Z" fill="' + SHELL + '" stroke="' + SHELL_STROKE + '" stroke-width="' + r1(2.2 * k) + '"/>';
      out += path(
        'M' + r1(cx - 44 * k) + ',' + r1(cy + 2 * k) +
        ' Q' + r1(cx - 22 * k) + ',' + r1(cy - 6 * k) + ' ' + r1(cx) + ',' + r1(cy + 2 * k) +
        ' Q' + r1(cx + 22 * k) + ',' + r1(cy - 6 * k) + ' ' + r1(cx + 44 * k) + ',' + r1(cy + 2 * k),
        SLATE, r1(2.2 * k), ' stroke-linecap="round"'
      );
    } else {
      out += '<path d="M' + r1(cx - 50 * k) + ',' + r1(cy + 14 * k) +
        ' Q' + r1(cx - 58 * k) + ',' + r1(cy - 14 * k) + ' ' + r1(cx - 38 * k) + ',' + r1(cy - 22 * k) +
        ' Q' + r1(cx - 18 * k) + ',' + r1(cy - 14 * k) + ' ' + r1(cx) + ',' + r1(cy - 20 * k) +
        ' Q' + r1(cx + 18 * k) + ',' + r1(cy - 14 * k) + ' ' + r1(cx + 38 * k) + ',' + r1(cy - 22 * k) +
        ' Q' + r1(cx + 58 * k) + ',' + r1(cy - 14 * k) + ' ' + r1(cx + 50 * k) + ',' + r1(cy + 14 * k) +
        ' Q' + r1(cx) + ',' + r1(cy + 30 * k) + ' ' + r1(cx - 50 * k) + ',' + r1(cy + 14 * k) +
        ' Z" fill="' + SHELL + '" stroke="' + SHELL_STROKE + '" stroke-width="' + r1(2.2 * k) + '"/>';
      var mantleFill = o.pale ? '#93c5fd' : BLUE;
      var mantleStroke = o.pale ? '#60a5fa' : BLUE_DARK;
      out += '<path d="M' + r1(cx - 44 * k) + ',' + r1(cy - 14 * k) +
        ' Q' + r1(cx - 28 * k) + ',' + r1(cy - 28 * k) + ' ' + r1(cx - 14 * k) + ',' + r1(cy - 16 * k) +
        ' Q' + r1(cx) + ',' + r1(cy - 30 * k) + ' ' + r1(cx + 14 * k) + ',' + r1(cy - 16 * k) +
        ' Q' + r1(cx + 28 * k) + ',' + r1(cy - 28 * k) + ' ' + r1(cx + 44 * k) + ',' + r1(cy - 14 * k) +
        ' Q' + r1(cx + 32 * k) + ',' + r1(cy - 2 * k) + ' ' + r1(cx) + ',' + r1(cy) +
        ' Q' + r1(cx - 32 * k) + ',' + r1(cy - 2 * k) + ' ' + r1(cx - 44 * k) + ',' + r1(cy - 14 * k) +
        ' Z" fill="' + mantleFill + '" stroke="' + mantleStroke + '" stroke-width="' + r1(1.6 * k) + '"/>';
      var algaePts = [[-28, -14], [-14, -12], [0, -16], [14, -12], [28, -14], [-7, -8], [7, -8]];
      algaePts.forEach(function (pt) {
        out += dot(cx + pt[0] * k, cy + pt[1] * k, 2.4 * k, o.pale ? '#86efac' : ALGAE);
      });
    }
    if (o.tag) {
      out += rect(cx + 20 * k, cy + 2 * k, 16 * k, 10 * k, '#f97316', '#9a3412', r1(1.2 * k), 2);
    }
    if (o.sugarArrows) {
      out += KL.svg.arrow(cx, cy - 6 * k, cx, cy + 16 * k, SUGAR, r1(2.8 * k));
    }
    if (o.filterBits) {
      out += dot(cx - 64 * k, cy - 12 * k, 2.4 * k, SLATE) +
        dot(cx - 56 * k, cy - 4 * k, 2.2 * k, SLATE) +
        dot(cx - 70 * k, cy - 2 * k, 2.1 * k, SLATE) +
        path('M' + r1(cx - 62 * k) + ',' + r1(cy - 6 * k) + ' H' + r1(cx - 42 * k), SLATE, r1(1.6 * k), ' stroke-dasharray="3 2"');
    }
    return out;
  }

  function sunRays(xs, y1, y2, dashed) {
    var out = '';
    xs.forEach(function (x) {
      if (dashed) {
        out += path('M' + r1(x) + ',' + r1(y1) + ' V' + r1(y2), SUN, 2.2, ' stroke-dasharray="4 4"');
      } else {
        out += KL.svg.arrow(x, y1, x, y2, SUN, 2.6);
      }
    });
    return out;
  }

  function cloudShape(cx, cy, s) {
    var k = s || 1;
    return '<path d="M' + r1(cx - 26 * k) + ',' + r1(cy + 8 * k) +
      ' Q' + r1(cx - 30 * k) + ',' + r1(cy - 6 * k) + ' ' + r1(cx - 14 * k) + ',' + r1(cy - 8 * k) +
      ' Q' + r1(cx - 4 * k) + ',' + r1(cy - 18 * k) + ' ' + r1(cx + 12 * k) + ',' + r1(cy - 10 * k) +
      ' Q' + r1(cx + 28 * k) + ',' + r1(cy - 8 * k) + ' ' + r1(cx + 26 * k) + ',' + r1(cy + 8 * k) +
      ' Z" fill="#64748b" stroke="#475569" stroke-width="1.2"/>';
  }

  function reefBed(x, y, w, h) {
    return rect(x, y, w, h, REEF, null, 0, 4) +
      path('M' + r1(x) + ',' + r1(y) + ' Q' + r1(x + w * 0.25) + ',' + r1(y - 5) + ' ' + r1(x + w * 0.5) + ',' + r1(y) +
        ' Q' + r1(x + w * 0.75) + ',' + r1(y + 4) + ' ' + r1(x + w) + ',' + r1(y), '#a8a29e', 1.8);
  }

  function seagrassShape(cx, baseY, s) {
    var k = s || 1, out = '';
    [-22, -11, 0, 11, 22].forEach(function (dx, i) {
      var sway = i % 2 ? 8 * k : -8 * k;
      out += path('M' + r1(cx + dx * k) + ',' + r1(baseY) + ' Q' + r1(cx + dx * k + sway) + ',' + r1(baseY - 28 * k) +
        ' ' + r1(cx + dx * k + sway * 0.4) + ',' + r1(baseY - 56 * k), ALGAE, r1(4.5 * k), ' stroke-linecap="round"');
    });
    return out;
  }

  function coralShape(cx, baseY, s) {
    var k = s || 1, out = '';
    out += path(
      'M' + r1(cx - 12 * k) + ',' + r1(baseY) + ' V' + r1(baseY - 26 * k) + ' L' + r1(cx - 28 * k) + ',' + r1(baseY - 46 * k) +
      ' M' + r1(cx) + ',' + r1(baseY) + ' V' + r1(baseY - 50 * k) +
      ' M' + r1(cx + 12 * k) + ',' + r1(baseY) + ' V' + r1(baseY - 24 * k) + ' L' + r1(cx + 28 * k) + ',' + r1(baseY - 44 * k),
      '#f97316', r1(8 * k), ' stroke-linecap="round" stroke-linejoin="round"'
    );
    [[-22, -38], [0, -44], [22, -36], [0, -24]].forEach(function (pt) {
      out += dot(cx + pt[0] * k, baseY + pt[1] * k, 2.2 * k, ALGAE);
    });
    return out;
  }

  function fishShape(cx, cy, s, fill, flip) {
    var k = s || 1, dir = flip ? -1 : 1;
    return poly(
      r1(cx - dir * 18 * k) + ',' + r1(cy) + ' ' +
      r1(cx - dir * 30 * k) + ',' + r1(cy - 10 * k) + ' ' +
      r1(cx - dir * 30 * k) + ',' + r1(cy + 10 * k),
      fill, LINE, r1(1.1 * k)
    ) +
      oval(cx, cy, 20 * k, 11 * k, fill, LINE) +
      dot(cx + dir * 11 * k, cy - 3 * k, 2.2 * k, '#ffffff') +
      dot(cx + dir * 12 * k, cy - 3 * k, 1.1 * k, INK);
  }

  function starShape(cx, cy, s) {
    var k = s || 1, pts = [];
    for (var i = 0; i < 10; i++) {
      var ang = -Math.PI / 2 + i * Math.PI / 5;
      var rad = (i % 2 === 0 ? 22 : 9) * k;
      pts.push(r1(cx + Math.cos(ang) * rad) + ',' + r1(cy + Math.sin(ang) * rad));
    }
    return poly(pts.join(' '), '#ef4444', '#b91c1c', 1.4);
  }

  function snailShape(cx, cy, s) {
    var k = s || 1;
    return dot(cx, cy, 12 * k, SHELL, AMBER) +
      path('M' + r1(cx - 5 * k) + ',' + r1(cy) + ' a5 5 0 1 0 10 0 a3 3 0 1 0 -6 0', AMBER, r1(1.5 * k));
  }

  function seaweedShape(cx, baseY, s) {
    var k = s || 1;
    return oval(cx, baseY + 2 * k, 26 * k, 10 * k, '#78716c', LINE) +
      path('M' + r1(cx - 10 * k) + ',' + r1(baseY - 4 * k) + ' Q' + r1(cx - 18 * k) + ',' + r1(baseY - 26 * k) + ' ' + r1(cx - 8 * k) + ',' + r1(baseY - 48 * k), GREEN, r1(5.5 * k), ' stroke-linecap="round"') +
      path('M' + r1(cx + 2 * k) + ',' + r1(baseY - 6 * k) + ' Q' + r1(cx + 12 * k) + ',' + r1(baseY - 30 * k) + ' ' + r1(cx + 2 * k) + ',' + r1(baseY - 52 * k), ALGAE, r1(5.5 * k), ' stroke-linecap="round"') +
      path('M' + r1(cx + 14 * k) + ',' + r1(baseY - 4 * k) + ' Q' + r1(cx + 22 * k) + ',' + r1(baseY - 24 * k) + ' ' + r1(cx + 12 * k) + ',' + r1(baseY - 44 * k), GREEN, r1(5 * k), ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Does algae make less or more sugar? Answers: [1, 0, 0, 2, 2, 1] ---------- */
  var LIGHT_OPTS = [
    q('Ít hơn', 'Less'),
    q('Gần như vẫn thế', 'Much the same'),
    q('Nhiều hơn', 'More')
  ];
  function lCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'light', kind: kind, tag: tag, keys: [0, 1, 2], opts: LIGHT_OPTS, answer: answer, ask: ask, why: why };
  }
  var LIGHT_CASES = [
    lCase('l1', 'tag', q('gắn thẻ số lên vỏ', 'tag on shell'), 1,
      q('Giả sử một con trai mẫu nằm trên rạn nông, trời nắng vừa. Người nghiên cứu gắn một thẻ số nhỏ lên vỏ trai rồi rời đi. Tảo trong trai làm đường ra sao?',
        'Suppose a sample clam sits on a clear shallow reef under moderate sun. A researcher puts a small number tag on its shell and leaves. How much sugar does its algae make?'),
      q('Thẻ số nhỏ gắn trên vỏ không đổi lượng ánh sáng chiếu vào áo trai, nên tảo làm đường gần như vẫn thế.',
        'A small tag on the shell does not change sunlight reaching the mantle, so the algae makes much the same sugar.')),
    lCase('l2', 'cloud', q('mây đen che kín', 'dark clouds'), 0,
      q('Giả sử cùng con trai mẫu ấy gặp ngày mây đen che kín bầu trời suốt từ sáng tới chiều. Tảo trong trai làm đường ra sao?',
        'Suppose the same sample clam faces thick dark clouds covering the sky all day. How much sugar does its algae make?'),
      q('Mây đen chặn bớt ánh sáng chiếu xuống nước, nên tảo nhận ít nắng hơn và làm ít đường hơn.',
        'Dark clouds block sunlight reaching the water, so the algae gets less light and makes less sugar.')),
    lCase('l3', 'shut', q('khép vỏ cả ngày', 'shut all day'), 0,
      q('Giả sử con trai mẫu đó bị động nên khép kín hai mảnh vỏ gần như cả ngày. Tảo trong trai làm đường ra sao?',
        'Suppose the sample clam is disturbed and keeps its shells shut almost all day. How much sugar does its algae make?'),
      q('Khi vỏ khép kín, ánh sáng không chiếu tới được lớp áo chứa tảo bên trong, nên tảo làm ít đường hơn.',
        'When shells stay shut, sunlight cannot reach the algae-filled mantle inside, so it makes less sugar.')),
    lCase('l4', 'clear', q('trời quang mây', 'clear sunny sky'), 2,
      q('Giả sử trời chuyển sang quang mây suốt ngày, nắng chiếu mạnh thẳng xuống rạn nông nơi con trai đang mở vỏ. Tảo làm đường ra sao?',
        'Suppose the sky turns clear and sunny all day over the shallow reef where the clam opens its shells. How much sugar does its algae make?'),
      q('Trời quang mang nhiều ánh sáng hơn chiếu tới lớp áo mở, nên tảo quang hợp mạnh hơn và làm nhiều đường hơn.',
        'Clear skies send more sunlight to the open mantle, so the algae photosynthesizes faster and makes more sugar.')),
    lCase('l5', 'shallow', q('dời lên nông hơn', 'slightly shallower'), 2,
      q('Giả sử người ta dời con trai mẫu lên chỗ rạn nông hơn một chút, nước vẫn trong và trời nắng như cũ. Tảo làm đường ra sao?',
        'Suppose the sample clam is moved slightly shallower on the same clear reef under the same sun. How much sugar does its algae make?'),
      q('Ở chỗ nông hơn, lớp nước mỏng hơn nên nhiều ánh sáng xuyên tới áo trai hơn, giúp tảo làm nhiều đường hơn.',
        'In shallower water, sunlight passes through less water so more reaches the mantle and the algae makes more sugar.')),
    lCase('l6', 'rename', q('đổi tên cái rạn', 'rename the reef'), 1,
      q('Giả sử bản đồ biển đổi tên gọi của rạn san hô nơi con trai mẫu đang sống, còn nắng và nước giữ nguyên. Tảo làm đường ra sao?',
        'Suppose a sea map gives the reef a new name while sunlight and water stay unchanged. How much sugar does the algae make?'),
      q('Đổi tên cái rạn không làm thay đổi lượng ánh sáng chiếu tới lớp áo trai, nên tảo làm đường gần như vẫn thế.',
        'Renaming the reef does not alter sunlight reaching the mantle, so the algae makes much the same sugar.'))
  ];

  /* ---------- Game 2: How does it get its food? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var FEED_OPTS = [
    q('Tự quang hợp', 'Photosynthesizes'),
    q('Ăn sinh vật khác', 'Eats organisms'),
    q('Vừa ăn vừa nhờ tảo', 'Eats + algae')
  ];
  function fCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'feed', kind: kind, tag: tag, keys: [0, 1, 2], opts: FEED_OPTS, answer: answer, ask: ask, why: why };
  }
  var FEED_CASES = [
    fCase('f1', 'seagrass', q('cỏ biển', 'seagrass'), 0,
      q('Cỏ biển mọc thành thảm xanh ở vùng nước nông có nắng. Nó lấy thức ăn kiểu nào?',
        'Seagrass grows in green meadows in sunlit shallow water. How does it get its food?'),
      q('Cỏ biển là thực vật có màu xanh; nó tự dùng ánh sáng mặt trời để quang hợp tạo thức ăn.',
        'Seagrass is a green plant that uses sunlight to make its own food by photosynthesis.')),
    fCase('f2', 'clam', q('trai tai tượng', 'giant clam'), 2,
      q('Trai tai tượng nằm trên rạn san hô nông, mở vỏ phơi lớp áo chứa tảo và vẫn lọc nước. Nó lấy thức ăn kiểu nào?',
        'A giant clam sits on a shallow reef, exposing its algae-filled mantle while still filtering water. How does it get its food?'),
      q('Trai tai tượng vừa lọc sinh vật li ti trong nước, vừa nhận phần lớn thức ăn từ tảo sống trong lớp áo.',
        'A giant clam both filters tiny organisms from water and gets most of its food from algae in its mantle.')),
    fCase('f3', 'coral', q('san hô tạo rạn', 'reef coral'), 2,
      q('San hô tạo rạn có tảo sống trong mình, đồng thời dùng xúc tu bắt sinh vật nhỏ trôi qua. Nó lấy thức ăn kiểu nào?',
        'Reef coral has algae living inside it and also catches tiny drifting organisms with tentacles. How does it get its food?'),
      q('San hô tạo rạn vừa ăn sinh vật nhỏ bắt được, vừa nhận đường từ tảo quang hợp sống bên trong nó.',
        'Reef coral both eats small organisms it catches and receives sugar from algae living inside it.')),
    fCase('f4', 'grouper', q('cá mú rình cá nhỏ', 'hunting grouper'), 1,
      q('Cá mú nấp gần hốc đá trên rạn để rình đớp cá nhỏ bơi ngang qua. Nó lấy thức ăn kiểu nào?',
        'A grouper hides near reef rocks to ambush small fish swimming past. How does it get its food?'),
      q('Cá mú không tự quang hợp và không có tảo nuôi; nó lấy thức ăn bằng cách ăn sinh vật khác.',
        'A grouper neither photosynthesizes nor hosts algae; it gets food by eating other organisms.')),
    fCase('f5', 'starfish', q('sao biển ăn ốc', 'sea star & snail'), 1,
      q('Sao biển bò trên nền rạn để tìm và ăn các loài ốc biển. Nó lấy thức ăn kiểu nào?',
        'A sea star crawls across the reef to find and eat sea snails. How does it get its food?'),
      q('Sao biển là động vật săn ốc biển, nên nó lấy thức ăn bằng cách ăn sinh vật khác.',
        'A sea star preys on sea snails, so it gets food by eating other organisms.')),
    fCase('f6', 'seaweed', q('rong biển bám đá', 'seaweed on rock'), 0,
      q('Rong biển bám trên tảng đá ở vùng nước nông đầy ánh sáng mặt trời. Nó lấy thức ăn kiểu nào?',
        'Seaweed clings to rocks in bright, sunlit shallow water. How does it get its food?'),
      q('Rong biển là sinh vật sản xuất tự dùng ánh sáng mặt trời để quang hợp tạo thức ăn.',
        'Seaweed is a producer that uses sunlight to photosynthesize and make its own food.'))
  ];

  var GAMES = [
    {
      id: 'light', task: 'b8ts-t1',
      name: q('Tảo trong trai làm ít đường hơn hay nhiều hơn?', 'Does the algae in the clam make less or more sugar?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết so với con trai mẫu trên rạn nông. Con đoán lượng đường tảo làm ra đổi thế nào.',
        'Each case changes one detail for a supposed clam on a shallow reef. Predict how much sugar its algae makes.'),
      cases: LIGHT_CASES
    },
    {
      id: 'feed', task: 'b8ts-t2',
      name: q('Nó lấy thức ăn kiểu nào?', 'How does it get its food?'),
      rule: q('Quan sát từng sinh vật biển có thật rồi xếp xem nó tự quang hợp, ăn sinh vật khác hay vừa ăn vừa nhờ tảo nuôi.',
        'Look at each real marine organism and decide whether it photosynthesizes, eats other organisms, or both eats and relies on algae.'),
      cases: FEED_CASES
    }
  ];

  var NEED = 4;

  function drawLightEvent(kind) {
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
      rect(20, 52, 160, 108, WATER, null, 0, 0) +
      path('M20,52 H180', SURF, 2) +
      reefBed(20, 136, 160, 24);
    if (kind === 'cloud') {
      s += cloudShape(68, 34, 0.95) + cloudShape(126, 36, 1.05) +
        sunRays([84, 116], 54, 96, true) +
        giantClam(100, 126, 0.85, {});
    } else if (kind === 'shut') {
      s += dot(154, 34, 10, SUN_FILL, SUN) +
        sunRays([82, 118], 54, 96, false) +
        giantClam(100, 126, 0.85, { shut: true });
    } else if (kind === 'clear') {
      s += dot(154, 34, 11, SUN_FILL, SUN) +
        sunRays([64, 88, 112, 136], 54, 98, false) +
        giantClam(100, 126, 0.85, {});
    } else if (kind === 'shallow') {
      s += dot(154, 34, 10, SUN_FILL, SUN) +
        sunRays([76, 100, 124], 54, 80, false) +
        reefBed(20, 112, 160, 48) +
        giantClam(106, 104, 0.82, {}) +
        KL.svg.arrow(38, 134, 38, 96, GREEN, 3.4);
    } else if (kind === 'tag') {
      s += dot(154, 34, 10, SUN_FILL, SUN) +
        sunRays([82, 118], 54, 98, false) +
        giantClam(100, 126, 0.85, { tag: true });
    } else {
      s += dot(154, 34, 10, SUN_FILL, SUN) +
        sunRays([92, 126], 54, 98, false) +
        giantClam(112, 126, 0.78, {}) +
        path('M44,136 V94', SLATE, 2.5) +
        rect(26, 78, 36, 20, '#ffffff', LINE, 1.6, 3) +
        path('M32,86 H56 M32,92 H50', SLATE, 2);
    }
    return s;
  }

  function drawLightResult(ans) {
    var bg = ans === 2 ? '#f0fdf4' : ans === 0 ? '#fef2f2' : '#ffffff';
    var bd = ans === 2 ? GREEN : ans === 0 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10);
    if (ans === 2) {
      s += giantClam(286, 112, 0.78, { sugarArrows: true }) +
        KL.svg.arrow(354, 118, 354, 54, GREEN, 5) +
        checkMark(354, 140);
    } else if (ans === 1) {
      s += giantClam(286, 112, 0.78, {}) +
        path('M336,80 H368 M336,96 H368', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += giantClam(286, 112, 0.78, { pale: true }) +
        KL.svg.arrow(354, 54, 354, 118, RED, 5) +
        crossMark(354, 140, 8);
    }
    return s + '</g>';
  }

  function drawFeedSubject(kind) {
    var s = rect(18, 18, 164, 144, WATER, LINE, 2, 10) +
      reefBed(20, 134, 160, 26);
    if (kind === 'seagrass') {
      s += dot(154, 36, 10, SUN_FILL, SUN) +
        sunRays([82, 116], 40, 74, false) +
        seagrassShape(100, 136, 1.0);
    } else if (kind === 'clam') {
      s += dot(154, 36, 10, SUN_FILL, SUN) +
        sunRays([84, 118], 40, 84, false) +
        giantClam(104, 122, 0.85, { filterBits: true });
    } else if (kind === 'coral') {
      s += dot(154, 36, 10, SUN_FILL, SUN) +
        sunRays([100], 40, 78, false) +
        coralShape(100, 136, 1.0) +
        dot(56, 86, 2.5, SLATE) + dot(144, 92, 2.5, SLATE);
    } else if (kind === 'grouper') {
      s += fishShape(74, 86, 1.05, '#0f766e', false) +
        fishShape(146, 92, 0.56, '#f97316', false) +
        KL.svg.arrow(102, 88, 122, 90, SUGAR, 3);
    } else if (kind === 'starfish') {
      s += starShape(74, 104, 1.0) +
        snailShape(140, 118, 1.0) +
        KL.svg.arrow(100, 108, 122, 114, SUGAR, 3);
    } else {
      s += dot(154, 36, 10, SUN_FILL, SUN) +
        sunRays([84, 116], 40, 74, false) +
        seaweedShape(100, 136, 1.0);
    }
    return s;
  }

  function drawFeedResult(ans) {
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#eff6ff' : '#fff7ed';
    var bd = ans === 0 ? GREEN : ans === 2 ? BLUE : SUGAR;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10);
    if (ans === 0) {
      s += dot(303, 52, 14, SUN_FILL, SUN) +
        KL.svg.arrow(303, 72, 303, 102, SUN, 3.8) +
        oval(303, 126, 30, 16, ALGAE, GREEN) +
        checkMark(356, 40);
    } else if (ans === 1) {
      s += fishShape(278, 92, 0.85, '#0f766e', false) +
        KL.svg.arrow(306, 92, 326, 92, SUGAR, 3.4) +
        oval(346, 92, 14, 9, '#f97316', LINE) +
        checkMark(356, 40);
    } else {
      s += dot(268, 48, 11, SUN_FILL, SUN) +
        KL.svg.arrow(268, 64, 286, 92, SUN, 3) +
        dot(336, 52, 4, SLATE) + dot(346, 62, 3.5, SLATE) +
        KL.svg.arrow(334, 66, 314, 92, SLATE, 3) +
        giantClam(303, 122, 0.72, { sugarArrows: true }) +
        checkMark(356, 40);
    }
    return s + '</g>';
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    s += (c.game === 'light' ? drawLightEvent(c.kind) : drawFeedSubject(c.kind)) +
      KL.svg.arrow(188, 90, 218, 90, SURF, 5);
    if (!done) {
      s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
    } else {
      s += c.game === 'light' ? drawLightResult(c.answer) : drawFeedResult(c.answer);
    }
    s += KL.svg.t(200, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-giant-clam-w', '.b8ts .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ts .wk-seg{flex-wrap:wrap}.b8ts .wk-seg button{min-height:46px;min-width:48px}.b8ts .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ts'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 256, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: now().opts[i] };
      },
      function (i) {
        var g = st.game, c = now();
        if (st.shown[g]) { st.shown[g].late = true; return; }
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
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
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

  mount.model = {
    marks: marks, LIGHT_CASES: LIGHT_CASES, FEED_CASES: FEED_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      giantClam: giantClam, sunRays: sunRays, cloudShape: cloudShape,
      reefBed: reefBed, seagrassShape: seagrassShape, coralShape: coralShape,
      fishShape: fishShape, starShape: starShape, snailShape: snailShape,
      seaweedShape: seaweedShape, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-giant-clam/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
