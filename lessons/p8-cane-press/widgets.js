/* Widget for p8-cane-press:
 *   0: "Nước ra nhiều hơn hay ít hơn?" — change one thing from a supposed 1-pass medium cane press
 *      (answers: [0, 2, 2, 1, 1, 0], NEED = 4)
 *   1: "Dấu này nói gì?" — read a real cane-press clue and pick A, B or C
 *      (answers: [2, 0, 0, 1, 1, 2], NEED = 4)
 * Every guess comes before its result; only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function q(vi, en) { return { vi: vi, en: en }; }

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

  var INK = '#0f172a', LINE = '#334155', METAL = '#cbd5e1', METAL_DK = '#64748b',
    CANE = '#65a30d', CANE_DK = '#3f6212', BAGASSE = '#d6d3d1',
    JUICE = '#bef264', JUICE_DK = '#65a30d', BLUE = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706';

  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') +
      '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function circle(cx, cy, r, fill, stroke, sw, extra) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function line(x1, y1, x2, y2, stroke, sw, extra) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 +
      '" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round"' + (extra || '') + '/>';
  }

  function roller(cx, cy, r, opts) {
    opts = opts || {};
    var out = circle(cx, cy, r, opts.fill || METAL, LINE, 2.2);
    if (!opts.smooth) {
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        out += line((cx + Math.cos(a) * (r - 5)).toFixed(1), (cy + Math.sin(a) * (r - 5)).toFixed(1),
          (cx + Math.cos(a) * r).toFixed(1), (cy + Math.sin(a) * r).toFixed(1), METAL_DK, 2);
      }
    }
    out += circle(cx, cy, 4.5, '#f8fafc', LINE, 1.8);
    return out;
  }

  function canePress(cx, cy, opts) {
    opts = opts || {};
    var r = opts.r || 17, gap = opts.gap !== undefined ? opts.gap : 6;
    var yTop = cy - r - gap / 2, yBot = cy + r + gap / 2;
    var caneR = opts.caneR || 7;
    var caneFill = opts.dry ? '#d97706' : CANE;
    var caneStroke = opts.dry ? '#78350f' : CANE_DK;
    var out = '';

    out += rect(cx - r - 6, yTop - 5, r * 2 + 12, yBot - yTop + 20, '#f1f5f9', '#94a3b8', 1.5, 6);
    if (opts.folded) {
      out += rect(cx - r - 38, cy - 6, 36, 5, BAGASSE, '#78716c', 1.5, 2);
      out += rect(cx - r - 38, cy + 1, 36, 5, BAGASSE, '#78716c', 1.5, 2);
    } else {
      out += rect(cx - r - 38, cy - caneR, 38, caneR * 2, caneFill, caneStroke, 1.8, 3);
      out += line(cx - r - 24, cy - caneR, cx - r - 24, cy + caneR, caneStroke, 1.4);
      out += line(cx - r - 12, cy - caneR, cx - r - 12, cy + caneR, caneStroke, 1.4);
    }
    if (opts.showOut) {
      var outH = opts.wideOut ? Math.max(9, gap) : Math.max(3.5, Math.min(gap, 6));
      out += rect(cx + r, cy - outH / 2, 34, outH, opts.dry ? '#fde68a' : BAGASSE, '#78716c', 1.5, 2);
    }
    out += roller(cx, yTop, r, { smooth: opts.smooth });
    out += roller(cx, yBot, r, { smooth: opts.smooth });

    if (opts.spinArrows) {
      out += path('M' + (cx - 10) + ',' + (yTop - r - 6) + ' A14,14 0 0 1 ' + (cx + 10) + ',' + (yTop - r - 6), BLUE, 2.5);
      out += path('M' + (cx + 6) + ',' + (yTop - r - 10) + ' L' + (cx + 11) + ',' + (yTop - r - 6) + ' L' + (cx + 6) + ',' + (yTop - r - 2), BLUE, 2.5);
      out += path('M' + (cx - 10) + ',' + (yBot + r + 6) + ' A14,14 0 0 0 ' + (cx + 10) + ',' + (yBot + r + 6), BLUE, 2.5);
      out += path('M' + (cx + 6) + ',' + (yBot + r + 2) + ' L' + (cx + 11) + ',' + (yBot + r + 6) + ' L' + (cx + 6) + ',' + (yBot + r + 10), BLUE, 2.5);
    }
    if (opts.crankR) {
      var cr = opts.crankR, ccol = opts.crankColor || BLUE;
      out += circle(cx + r + 16, yTop, cr, 'none', ccol, 3);
      out += line(cx + r + 16, yTop - cr, cx + r + 16, yTop + cr, ccol, 1.8);
      out += line(cx + r + 16 - cr, yTop, cx + r + 16 + cr, yTop, ccol, 1.8);
    }
    var ty = yBot + r + 10;
    out += rect(cx - 28, ty, 56, 20, opts.plasticTray ? '#dbeafe' : '#e2e8f0', opts.plasticTray ? BLUE : LINE, 1.8, 4);
    if (opts.juiceLevel) {
      out += rect(cx - 25, ty + 18 - opts.juiceLevel, 50, opts.juiceLevel, JUICE, JUICE_DK, 1.2, 2);
      out += path('M' + cx + ',' + (cy + 4) + ' V' + (ty + 16 - opts.juiceLevel), JUICE_DK, opts.juiceLevel > 9 ? 3.2 : 2);
    }
    return '<g class="press" data-gap="' + gap + '">' + out + '</g>';
  }

  var G1_OPTS = [
    q('Nhiều hơn', 'More juice'),
    q('Gần như vẫn thế', 'About the same'),
    q('Ít hơn', 'Less juice')
  ];
  var G1_RES = [
    q('nhiều nước hơn', 'more juice'),
    q('gần như vẫn thế', 'about the same'),
    q('ít nước hơn', 'less juice')
  ];

  var CHANGE = [
    {
      id: 's1', game: 'change', kind: 'fold', answer: 0, opts: G1_OPTS,
      tag: q('Gập bã, ép thêm 1 lượt', 'Fold bagasse, press again'),
      ask: q('So với mẫu giả sử (ép 1 lượt cây mía cỡ vừa qua hai trục có rãnh, khe hẹp vừa), ta gập đôi dải bã rồi ép thêm 1 lượt nữa. Tổng nước ra thế nào?',
        'Compared with a supposed sample (one pass of a medium cane through grooved rollers, medium gap), fold the bagasse and press once more. How does total juice change?'),
      why: q('Lần đầu vẫn còn nhiều ô chưa vỡ; gập bã dày lên rồi ép thêm lượt nữa giúp vắt thêm được nước.',
        'The first pass leaves many cells unbroken; folding and pressing again squeezes out extra juice.')
    },
    {
      id: 's2', game: 'change', kind: 'wideGap', answer: 2, opts: G1_OPTS,
      tag: q('Nới khe gần bằng thân mía', 'Widen gap near stalk width'),
      ask: q('Giả sử nới khe giữa hai trục rộng gần bằng độ dày cây mía, các phần khác giữ nguyên. Lượng nước chảy ra thay đổi thế nào?',
        'Suppose you widen the roller gap to nearly the thickness of the stalk while keeping everything else the same. How does juice output change?'),
      why: q('Khe rộng làm cây mía hầu như không bị nén dẹt, áp suất nhỏ nên rất ít ô nước bị vỡ.',
        'A wide gap barely flattens the cane, keeping pressure low so few juice cells burst.')
    },
    {
      id: 's3', game: 'change', kind: 'dryCane', answer: 2, opts: G1_OPTS,
      tag: q('Mía để héo khô nhiều tuần', 'Cane left dry for weeks'),
      ask: q('Giả sử thay cây mía tươi bằng cây mía cùng cỡ nhưng đã để héo khô suốt nhiều tuần. Lượng nước chảy ra thay đổi thế nào?',
        'Suppose you swap fresh cane for a same-size stalk left dry for weeks. How does the juice output change?'),
      why: q('Mía héo đã mất phần lớn nước bên trong các ô, nên ép cùng máy vẫn cho ít nước hơn hẳn.',
        'Dried cane has already lost most water inside its cells, so the same press yields far less juice.')
    },
    {
      id: 's4', game: 'change', kind: 'yellowCrank', answer: 1, opts: G1_OPTS,
      tag: q('Sơn tay quay màu vàng', 'Paint crank yellow'),
      ask: q('Giả sử sơn lại tay quay từ màu xanh sang màu vàng, mọi kích thước và khe ép giữ nguyên. Lượng nước chảy ra thay đổi thế nào?',
        'Suppose you paint the crank yellow instead of blue while keeping every size and gap unchanged. How does juice output change?'),
      why: q('Màu sơn không làm đổi lực ép, khe trục hay lượng nước trong cây mía nên nước ra gần như vẫn thế.',
        'Paint colour does not change pressing force, gap width or cane water, so juice stays about the same.')
    },
    {
      id: 's5', game: 'change', kind: 'plasticTray', answer: 1, opts: G1_OPTS,
      tag: q('Đổi khay nhôm sang nhựa', 'Swap metal tray for plastic'),
      ask: q('Giả sử đặt khay nhựa thay cho khay nhôm bên dưới hai trục ép, cách ép giữ nguyên. Lượng nước ép ra thay đổi thế nào?',
        'Suppose you place a plastic tray instead of an aluminium tray under the rollers, pressing the same way. How does juice change?'),
      why: q('Khay chỉ hứng nước chảy xuống chứ không tham gia nén cây mía, nên lượng nước ra gần như vẫn thế.',
        'The tray only catches dripping juice and never presses the cane, so the output stays about the same.')
    },
    {
      id: 's6', game: 'change', kind: 'tightGap', answer: 0, opts: G1_OPTS,
      tag: q('Vặn khe hẹp hơn một chút', 'Tighten gap slightly'),
      ask: q('Giả sử vặn khe hai trục hẹp hơn mẫu một chút mà tay vẫn quay đều qua hết cây mía. Lượng nước chảy ra thay đổi thế nào?',
        'Suppose you narrow the gap slightly compared with the sample while still turning smoothly through the stalk. How does juice change?'),
      why: q('Khe hẹp hơn ép thân mía dẹt hơn, làm vỡ thêm nhiều ô chứa nước nên nước ra nhiều hơn.',
        'A narrower gap flattens the cane further and bursts more juice cells, giving more juice.')
    }
  ];

  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'flatOut', answer: 2,
      tag: q('Bã ra dẹt như dải giấy', 'Bagasse exits paper-thin'),
      resTag: q('C. qua khe ép rất hẹp', 'C. through very narrow gap'),
      ask: q('Dải bã đi ra phía sau dẹt lép như tờ giấy mỏng. Dấu hiệu này nói lên điều gì?',
        'The bagasse comes out the back as flat as a sheet of paper. What does this clue show?'),
      opts: [
        q('A. Cây mía ban đầu vốn đã rỗng ruột sẵn', 'A. The cane stalk was already hollow'),
        q('B. Trục ép chỉ quay rất chậm bằng tay', 'B. The rollers only turned slowly by hand'),
        q('C. Mía vừa đi qua khe ép rất hẹp', 'C. The cane passed through a very narrow gap')
      ],
      why: q('Thân mía tròn chỉ có thể ép thành dải dẹt mỏng khi buộc phải chui qua khe rất hẹp giữa hai trục.',
        'A round stalk becomes a flat strip only when forced through a very narrow gap between rollers.')
    },
    {
      id: 'd2', game: 'clue', kind: 'grooves', answer: 0,
      tag: q('Mặt trục có nhiều rãnh nhỏ', 'Roller has parallel grooves'),
      resTag: q('A. bám vỏ mía khỏi trượt', 'A. grips rind without slip'),
      ask: q('Mặt hai trục sắt được tiện nhiều rãnh nhỏ song song. Các rãnh này chủ yếu để làm gì?',
        'Both steel rollers have fine parallel grooves cut along their surface. What are these grooves mainly for?'),
      opts: [
        q('A. Bám vào vỏ mía để kéo đi khỏi trượt', 'A. Grip the cane rind so it pulls without slipping'),
        q('B. Làm trục sắt nhẹ bớt một nửa khối lượng', 'B. Cut the steel roller weight in half'),
        q('C. Trang trí cho chiếc xe ép trông đẹp hơn', 'C. Decorate the cart so it looks nicer')
      ],
      why: q('Vỏ mía ướt dễ trơn; các rãnh nhỏ tăng độ bám giúp hai trục kẹp và kéo thân mía đi tới đều.',
        'Wet cane rind is slippery; fine grooves add grip so both rollers pull the stalk forward steadily.')
    },
    {
      id: 'd3', game: 'clue', kind: 'wideWheel', answer: 0,
      tag: q('Vành tay quay to hơn trục', 'Wide handwheel on roller'),
      resTag: q('A. đẩy nhẹ, trục kéo mạnh', 'A. light push, strong pull'),
      ask: q('Vành vô lăng quay tay làm to gấp nhiều lần bán kính trục ép. Thiết kế này mang lại ích lợi nào?',
        'The handwheel is made many times wider than the roller radius. What benefit does this design give?'),
      opts: [
        q('A. Tay đẩy nhẹ ở vành nhưng trục kéo mía mạnh', 'A. Light push at the rim gives strong pull at the roller'),
        q('B. Tay chỉ cần quay đoạn rất ngắn là xong mía', 'B. Your hand only moves a tiny distance per stalk'),
        q('C. Nước mía chảy ra ngọt hơn so với trục nhỏ', 'C. The cane juice tastes sweeter than with a small wheel')
      ],
      why: q('Đặt lực xa trục quay làm tăng tác dụng làm quay: tay đẩy nhẹ ở vành lớn, đổi lại tay đi quãng dài hơn.',
        'Pushing far from the axle boosts turning effect: a light push at the wide rim, paid for by longer hand travel.')
    },
    {
      id: 'd4', game: 'clue', kind: 'oppSpin', answer: 1,
      tag: q('Hai trục quay ngược chiều', 'Rollers spin opposite ways'),
      resTag: q('B. cùng kéo mía đi tới', 'B. both pull cane forward'),
      ask: q('Nhìn từ bên hông, trục trên quay xuôi chiều kim đồng hồ còn trục dưới quay ngược chiều. Vì sao phải vậy?',
        'Seen from the side, the top roller turns clockwise while the bottom turns anticlockwise. Why must they do that?'),
      opts: [
        q('A. Để giữ yên cây mía đứng một chỗ không di chuyển', 'A. To hold the cane stalk frozen in one spot'),
        q('B. Để hai mép trục cùng kéo thân mía đi tới một phía', 'B. So both rims pull the cane forward the same way'),
        q('C. Để đẩy cây mía bật ngược trở lại tay người bán', 'C. To push the cane straight back at the seller')
      ],
      why: q('Quay ngược chiều nhau khiến mép dưới trục trên và mép trên trục dưới đi cùng một hướng, kéo mía xuyên qua khe.',
        'Opposite spins make both inner rims move in the same direction, pulling the cane straight through the gap.')
    },
    {
      id: 'd5', game: 'clue', kind: 'secondPass', answer: 1,
      tag: q('Ép lần hai chỉ rỉ vài giọt', 'Second pass drips little'),
      resTag: q('B. phần lớn ra ở lượt đầu', 'B. most came out pass one'),
      ask: q('Lần ép đầu nước chảy thành dòng; gập bã ép lần hai chỉ rỉ ra thêm một ít. Điều này cho thấy gì?',
        'The first pass pours a steady stream; folding and pressing again drips only a little. What does this show?'),
      opts: [
        q('A. Lần hai máy ép bị hỏng nên không nén được nữa', 'A. The press broke on the second pass'),
        q('B. Phần lớn nước mía đã bị vắt ra ở lượt ép đầu', 'B. Most of the juice already came out on pass one'),
        q('C. Nước mía trong bã biến mất hết khi gặp không khí', 'C. Juice in bagasse vanishes on touching air')
      ],
      why: q('Lượt đầu làm vỡ phần lớn ô chứa nước, nên các lượt sau chỉ vắt thêm được phần ít còn sót lại.',
        'Pass one bursts most juice cells, so later passes only squeeze out a smaller remaining share.')
    },
    {
      id: 'd6', game: 'clue', kind: 'gears', answer: 2,
      tag: q('Động cơ nhanh, trục chậm', 'Fast motor, slow rollers'),
      resTag: q('C. đổi nhanh lấy lực lớn', 'C. trades speed for force'),
      ask: q('Trong máy ép chạy điện, động cơ quay rất nhanh còn trục ép chỉ quay chậm. Bộ bánh răng giữa chúng có tác dụng gì?',
        'In an electric press, the motor spins very fast while the rollers turn slowly. What do the gears between them do?'),
      opts: [
        q('A. Làm giảm lực kéo ở trục ép cho máy đỡ nóng', 'A. Lower roller pulling force to keep it cool'),
        q('B. Chỉ để đổi màu vỏ máy từ trắng sang xám', 'B. Only change the case colour from white to grey'),
        q('C. Đổi tốc độ quay nhanh lấy lực kéo lớn hơn ở trục', 'C. Trade fast spin for a stronger pull at the rollers')
      ],
      why: q('Giống tay quay lớn, hạ tốc độ quay qua bánh răng giúp tăng lực kéo ở trục ép để nghiền được cây mía cứng.',
        'Like a wide crank, slowing rotation through gears multiplies pulling force at the rollers to crush hard cane.')
    }
  ];

  var GAMES = [
    {
      id: 'change', task: 'p8mi-t1',
      name: q('Nước ra nhiều hơn hay ít hơn?', 'Does more or less juice come out?'),
      rule: q('Mỗi ca đổi một thứ so với mẫu giả sử: ép 1 lượt cây mía cỡ vừa qua hai trục có rãnh, khe hẹp vừa. Đoán lượng nước ra.',
        'Each case changes one thing from a supposed sample: 1 pass of medium cane through grooved rollers, medium gap. Predict juice output.'),
      cases: CHANGE
    },
    {
      id: 'clue', task: 'p8mi-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Quan sát một chi tiết trên xe nước mía rồi chọn ý A, B hay C đúng nhất.',
        'Look at one detail on a cane press and pick the best option A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function changeBadge(ans) {
    var col = ans === 0 ? GREEN : ans === 1 ? BLUE : RED;
    var bg = ans === 0 ? '#dcfce7' : ans === 1 ? '#dbeafe' : '#fee2e2';
    var s = rect(326, 74, 60, 58, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += KL.svg.arrow(356, 120, 356, 86, GREEN, 4.5);
    else if (ans === 1) s += path('M341,98 H371 M341,108 H371', BLUE, 4);
    else s += KL.svg.arrow(356, 86, 356, 120, RED, 4.5);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'change') {
      s += canePress(84, 92, { r: 15, gap: 6, showOut: true, juiceLevel: done ? 9 : 0 });
      s += KL.svg.arrow(140, 92, 166, 92, LINE, 3.4);
      if (c.kind === 'fold') {
        s += canePress(232, 92, { r: 15, gap: 6, folded: true, showOut: done, juiceLevel: done ? 14 : 0 });
      } else if (c.kind === 'wideGap') {
        s += canePress(232, 92, { r: 15, gap: 14, wideOut: true, showOut: done, juiceLevel: done ? 3 : 0 });
      } else if (c.kind === 'dryCane') {
        s += canePress(232, 92, { r: 15, gap: 6, dry: true, showOut: done, juiceLevel: done ? 3 : 0 });
      } else if (c.kind === 'yellowCrank') {
        s += canePress(220, 92, { r: 15, gap: 6, crankR: 18, crankColor: '#eab308', showOut: done, juiceLevel: done ? 9 : 0 });
      } else if (c.kind === 'plasticTray') {
        s += canePress(232, 92, { r: 15, gap: 6, plasticTray: true, showOut: done, juiceLevel: done ? 9 : 0 });
      } else {
        s += canePress(232, 92, { r: 15, gap: 3, showOut: done, juiceLevel: done ? 14 : 0 });
      }
      if (!done) {
        s += KL.svg.t(356, 112, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 214, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
        s += '<g class="found" data-ans="' + c.answer + '">' + changeBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 214, G1_RES[c.answer].vi, G1_RES[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue */
    if (c.kind === 'flatOut') {
      s += canePress(154, 96, { r: 20, gap: 4, showOut: true, juiceLevel: 10 });
    } else if (c.kind === 'grooves') {
      s += roller(156, 102, 44, {});
      s += KL.svg.arrow(76, 102, 104, 102, BLUE, 3.6);
    } else if (c.kind === 'wideWheel') {
      s += canePress(130, 96, { r: 16, gap: 6, crankR: 38, showOut: true });
    } else if (c.kind === 'oppSpin') {
      s += canePress(156, 98, { r: 20, gap: 6, spinArrows: true, showOut: true });
    } else if (c.kind === 'secondPass') {
      s += rect(48, 66, 74, 78, '#ffffff', LINE, 2, 6);
      s += rect(51, 84, 68, 57, JUICE, JUICE_DK, 1.5, 3);
      s += rect(176, 66, 74, 78, '#ffffff', LINE, 2, 6);
      s += rect(179, 122, 68, 19, JUICE, JUICE_DK, 1.5, 3);
    } else {
      s += circle(94, 102, 18, '#fef3c7', AMBER, 2.5);
      s += circle(94, 102, 5, AMBER, LINE, 1.5);
      s += circle(204, 102, 42, METAL, LINE, 2.5);
      s += circle(204, 102, 8, '#f8fafc', LINE, 2);
      s += line(112, 88, 192, 62, LINE, 2.5);
      s += line(112, 116, 192, 142, LINE, 2.5);
    }

    if (!done) {
      s += KL.svg.t(351, 112, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 214, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(316, 72, 70, 64, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(351, 114, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 214, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-cane-press-w', '.p8mi .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8mi .wk-seg{flex-wrap:wrap}.p8mi .wk-seg button{min-height:46px;min-width:48px}.p8mi .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8mi'), redraw = [];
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
      alt: q('Hình xe ép mía giả sử hoặc chi tiết máy cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Supposed cane press or clue picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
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
    marks: marks, CHANGE: CHANGE, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: { rect: rect, path: path, circle: circle, line: line, roller: roller, canePress: canePress }
  };
  KL.registerWidget('p8-cane-press/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
