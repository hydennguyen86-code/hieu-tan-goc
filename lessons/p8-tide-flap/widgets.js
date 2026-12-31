/* Interactive lab for p8-tide-flap — Nắp cống ruộng tự đóng mở theo triều.
 * Two predict-first games (6 cases x 3 choices, 4 right on first guess to finish).
 * All drawings are self-authored SVG: field on the LEFT, river on the RIGHT,
 * earthen bank in the middle, flap hung from top hinge on the RIVER (right) side,
 * swinging ONLY outward toward the river. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var S = KL.svg, NEED = 4;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', SKY = '#e0f2fe', WATER = '#60a5fa', WATER_DK = '#2563eb',
    BANK = '#a16207', PIPE = '#cbd5e1', FLAP = '#475569', RUST = '#b45309',
    GRASS = '#16a34a', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|m|kg|N|lít|phút|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|mm|m|kg|N|L|minutes?|cases?|tries)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }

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

  /* Cross-section culvert in box (x,y,w,h): LEFT=field, MIDDLE=bank, RIGHT=river.
   * Flap hangs at top hinge on the RIVER (right) mouth and swings ONLY right (angleDeg >= 0). */
  function gateBox(x, y, w, h, opts) {
    opts = opts || {};
    var bankX = x + Math.round(w * 0.38), bankW = Math.round(w * 0.24);
    var pipeY = y + Math.round(h * 0.56), pipeH = Math.round(h * 0.24);
    var fTop = y + Math.round(h * (opts.fFrac != null ? opts.fFrac : 0.34));
    var rTop = y + Math.round(h * (opts.rFrac != null ? opts.rFrac : 0.56));
    var hingeX = bankX + bankW + 3, hingeY = pipeY;
    var deg = Math.max(0, opts.deg || 0);
    var flapColor = opts.paint ? '#0284c7' : FLAP;
    var s = rect(x, y, w, h, SKY, LINE, 1.6, 8);
    /* water on field (left) and river (right) */
    s += rect(x + 1, fTop, bankX - x, y + h - 1 - fTop, WATER, null);
    s += rect(bankX + bankW - 1, rTop, x + w - (bankX + bankW), y + h - 1 - rTop, WATER, null);
    s += path('M' + (x + 1) + ',' + fTop + ' H' + bankX, WATER_DK, 2.2);
    s += path('M' + (bankX + bankW) + ',' + rTop + ' H' + (x + w - 1), WATER_DK, 2.2);
    /* earthen bank */
    s += rect(bankX, y + Math.round(h * 0.22), bankW, y + h - 1 - (y + Math.round(h * 0.22)), BANK, LINE, 1.4);
    /* pipe through bank */
    s += rect(bankX - 2, pipeY, bankW + 4, pipeH, PIPE, LINE, 1.6);
    s += rect(bankX - 1, pipeY + 4, bankW + 2, pipeH - 8, WATER, null);
    if (opts.twoPipes) {
      var p2Y = pipeY - pipeH - 8;
      s += rect(bankX - 2, p2Y, bankW + 4, pipeH, PIPE, LINE, 1.6);
      s += rect(bankX - 1, p2Y + 4, bankW + 2, pipeH - 8, WATER, null);
      s += '<g transform="rotate(' + (-deg) + ' ' + hingeX + ' ' + p2Y + ')">' +
        rect(hingeX - 2, p2Y, 7, pipeH, flapColor, INK, 1.3, 2) + '</g>' +
        dot(hingeX + 1, p2Y, 3.2, AMBER, INK, 1.2);
    }
    /* flap rotated outward to the RIGHT (counterclockwise = negative SVG angle around top hinge) */
    s += '<g data-deg="' + deg + '" transform="rotate(' + (-deg) + ' ' + hingeX + ' ' + hingeY + ')">' +
      rect(hingeX - 2, hingeY, 7, pipeH + 2, flapColor, INK, 1.4, 2) + '</g>';
    /* hinge pin */
    s += dot(hingeX + 1, hingeY, opts.rust ? 5 : 3.5, opts.rust ? RUST : AMBER, INK, 1.3);
    if (opts.cloud) {
      s += '<ellipse cx="' + (x + 42) + '" cy="' + (y + 24) + '" rx="20" ry="9" fill="#cbd5e1" stroke="' + SLATE + '" stroke-width="1.2"/>' +
        '<ellipse cx="' + (x + 56) + '" cy="' + (y + 21) + '" rx="14" ry="8" fill="#cbd5e1" stroke="' + SLATE + '" stroke-width="1.2"/>';
    }
    if (opts.flowOut) {
      s += S.arrow(bankX + 6, pipeY + Math.round(pipeH * 0.5), bankX + bankW + 30, pipeY + Math.round(pipeH * 0.5), WATER_DK, 3.2);
    }
    if (opts.leakIn) {
      s += S.arrow(bankX + bankW - 2, pipeY + Math.round(pipeH * 0.6), bankX - 24, pipeY + Math.round(pipeH * 0.6), RED, 3);
    }
    if (opts.grassRight) {
      var gx = bankX + bankW + 20, gy = y + h - 8;
      s += path('M' + gx + ',' + gy + ' Q' + (gx + 10) + ',' + (gy - 12) + ' ' + (gx + 24) + ',' + (gy - 18), GRASS, 2.4) +
        path('M' + (gx + 12) + ',' + gy + ' Q' + (gx + 22) + ',' + (gy - 10) + ' ' + (gx + 34) + ',' + (gy - 14), GRASS, 2.4);
    }
    if (opts.shinyRing) {
      s += rect(bankX + bankW - 1, pipeY - 2, 5, pipeH + 4, '#fef08a', AMBER, 1.6, 2);
    }
    if (opts.pole) {
      s += path('M' + (hingeX + 44) + ',' + (y + 18) + ' L' + (hingeX + 8) + ',' + (pipeY + pipeH - 4), '#78350f', 3.4);
    }
    if (opts.handPull) {
      s += S.arrow(hingeX + 10, pipeY + Math.round(pipeH * 0.5), hingeX + 36, pipeY + Math.round(pipeH * 0.5), RED, 3.2);
    }
    return s;
  }

  function drawG1(c, done) {
    var s = '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>';
    var left = gateBox(14, 16, 174, 146, c.scene);
    if (!done) {
      return s + left +
        S.arrow(194, 88, 220, 88, SLATE, 4) +
        rect(226, 16, 160, 146, '#f8fafc', SLATE, 1.8, 10, ' stroke-dasharray="6 5"') +
        same(306, 98, '?', RED, 40) +
        lab(101, 202, c.tag.vi, c.tag.en, INK, 22) +
        lab(306, 202, 'ra sao?', 'result?', SLATE, 22);
    }
    var col = c.answer === 0 ? GREEN : (c.answer === 1 ? BLUE : RED);
    var rvi = c.answer === 0 ? 'nhanh hơn' : (c.answer === 1 ? 'vẫn thế' : 'chậm hơn');
    var ren = c.answer === 0 ? 'faster' : (c.answer === 1 ? 'same' : 'slower');
    var resScene = Object.assign({}, c.scene, {
      deg: c.answer === 0 ? 44 : (c.answer === 1 ? 26 : 10),
      flowOut: true
    });
    return s + left +
      S.arrow(194, 88, 220, 88, col, 4) +
      gateBox(226, 16, 160, 146, resScene) +
      rect(226, 16, 160, 146, 'none', col, 2.6, 8, ' class="found"') +
      '<g class="badge" data-ans="' + c.answer + '"></g>' +
      lab(101, 202, c.tag.vi, c.tag.en, INK, 22) +
      lab(306, 202, rvi, ren, col, 22);
  }

  function drawG2(c, done) {
    var s = '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>';
    var body = gateBox(22, 18, 356, 146, c.scene);
    var mark = done ? rect(22, 18, 356, 146, 'none', GREEN, 2.8, 8, ' class="found"') : '';
    var capVi = done ? c.doneCap.vi : c.clueCap.vi;
    var capEn = done ? c.doneCap.en : c.clueCap.en;
    return s + body + mark + lab(200, 202, capVi, capEn, done ? GREEN : INK, 22);
  }

  var GAMES = [
    {
      id: 'drain', task: 'p8tg-t1',
      name: q('Lúc nước ròng ruộng thoát nhanh hơn hay chậm hơn?', 'At ebb tide, does the field drain faster or slower?'),
      rule: q('Mỗi câu giả sử đổi một thứ so với cống mẫu (ruộng cao hơn sông 20 cm, nắp nặng vừa, ống sạch). Con đoán tốc độ thoát nước.',
        'Each case changes one thing from a supposed baseline gate (field 20 cm higher than river, medium flap, clean pipe). Predict the drainage speed.'),
      choices: [q('Nhanh hơn', 'Faster'), q('Gần như vẫn thế', 'About the same'), q('Chậm hơn', 'Slower')],
      cases: [
        {
          id: 'g1-1', answer: 1, scene: { fFrac: 0.34, rFrac: 0.56, deg: 24, paint: true }, tag: q('sơn mỏng', 'thin coat'),
          ask: q('Giả sử sơn thêm một lớp sơn chống gỉ mỏng lên tấm nắp cống.', 'Suppose a thin coat of anti-rust paint is brushed onto the flap.'),
          why: q('Lớp sơn mỏng hầu như không đổi khối lượng nắp hay độ chênh nước nên ruộng thoát gần như vẫn thế.', 'A thin paint coat barely changes flap weight or water-level difference, so drainage stays about the same.')
        },
        {
          id: 'g1-2', answer: 2, scene: { fFrac: 0.34, rFrac: 0.56, deg: 14, rust: true }, tag: q('bản lề gỉ', 'rusty hinge'),
          ask: q('Giả sử bản lề treo nắp bị gỉ lâu ngày nên xoay rất rít và cứng.', 'Suppose the top hinge has rusted and turns stiffly with high friction.'),
          why: q('Bản lề rít cản nắp xoay ra nên nắp hé hẹp hơn, nước từ ruộng thoát ra chậm hơn.', 'A stiff hinge resists turning, so the flap opens narrower and the field drains slower.')
        },
        {
          id: 'g1-3', answer: 2, scene: { fFrac: 0.44, rFrac: 0.52, deg: 12 }, tag: q('chênh 5 cm', '5 cm diff'),
          ask: q('Giả sử hôm ấy nước ròng kém, mực nước ruộng chỉ còn cao hơn sông 5 cm.', 'Suppose ebb tide is weak, leaving the field only 5 cm higher than the river.'),
          why: q('Độ chênh nhỏ làm áp lực đẩy mở yếu đi nhiều nên nắp hé ít, ruộng thoát chậm hơn.', 'A smaller level difference gives a weaker opening force, so the flap barely opens and drains slower.')
        },
        {
          id: 'g1-4', answer: 0, scene: { fFrac: 0.24, rFrac: 0.70, deg: 36 }, tag: q('chênh 40 cm', '40 cm diff'),
          ask: q('Giả sử nước ròng sâu, mực nước ruộng cao hơn mực nước sông tới 40 cm.', 'Suppose ebb tide drops deep, putting the field 40 cm higher than the river.'),
          why: q('Độ chênh lớn tạo áp lực đẩy mạnh làm nắp mở rộng hơn nên nước ruộng thoát nhanh hơn.', 'A larger level difference pushes harder, opening the flap wider so the field drains faster.')
        },
        {
          id: 'g1-5', answer: 0, scene: { fFrac: 0.34, rFrac: 0.56, deg: 26, twoPipes: true }, tag: q('thêm 1 ống', 'extra pipe'),
          ask: q('Giả sử đặt thêm một ống cống cùng cỡ có nắp giống hệt nằm ngay bên cạnh.', 'Suppose a second same-size culvert with an identical flap is added beside it.'),
          why: q('Hai ống cùng mở tạo gấp đôi lối thoát nước qua bờ nên cả ruộng rút nước nhanh hơn.', 'Two open pipes double the exit path through the bank, so the field drains faster.')
        },
        {
          id: 'g1-6', answer: 1, scene: { fFrac: 0.34, rFrac: 0.56, deg: 24, cloud: true }, tag: q('trời mây', 'cloudy sky'),
          ask: q('Giả sử buổi nước ròng hôm ấy trời nhiều mây thay vì nắng gắt.', 'Suppose the sky is cloudy instead of sunny during that ebb tide.'),
          why: q('Trời mây không làm đổi độ chênh mực nước hai bên bờ nên nước thoát gần như vẫn thế.', 'Clouds do not change the water-level difference across the bank, so drainage stays about the same.')
        }
      ],
      draw: drawG1
    },
    {
      id: 'clue', task: 'p8tg-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Xem dấu hiệu quan sát quanh miệng cống rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each observation around the gate mouth, then pick Idea A, B or C that explains it best.'),
      choices: [q('Ý A', 'Idea A'), q('Ý B', 'Idea B'), q('Ý C', 'Idea C')],
      cases: [
        {
          id: 'g2-1', answer: 0, scene: { fFrac: 0.30, rFrac: 0.58, deg: 32, flowOut: true, grassRight: true },
          clueCap: q('nắp hé, cỏ ngả ra sông', 'flap ajar, grass leans out'),
          doneCap: q('nước ruộng đang thoát ra', 'field water draining out'),
          ask: q('Thấy nắp cống hơi hé và đám cỏ nước ngoài miệng ống ngả hết về phía sông.', 'The flap hangs ajar and water grass outside the pipe leans toward the river.'),
          opts: [
            q('A: Nước từ ruộng đang chảy qua ống ra sông.', 'A: Water from the field is flowing out to the river.'),
            q('B: Nước sông đang chảy ngược qua cống vào ruộng.', 'B: River water is flowing backward into the field.'),
            q('C: Mực nước hai bên đang bằng nhau, nước đứng yên.', 'C: Both water levels are equal and still.')
          ],
          why: q('Nắp hé sang phía sông và cỏ ngả ra ngoài chứng tỏ dòng nước ruộng đang chảy ra sông.', 'An outward-ajar flap and river-leaning grass show field water flowing out to the river.')
        },
        {
          id: 'g2-2', answer: 1, scene: { fFrac: 0.62, rFrac: 0.24, deg: 0, handPull: true },
          clueCap: q('nước lớn, kéo nắp không nổi', 'high tide, cannot pull open'),
          doneCap: q('nước sông ép nắp rất mạnh', 'river presses flap shut hard'),
          ask: q('Lúc nước lớn, nắp áp chặt miệng ống, tay người lớn kéo cũng không nổi.', 'At high tide the flap presses tight on the pipe, and an adult cannot pull it open.'),
          opts: [
            q('A: Bản lề trên đỉnh nắp đã tự khoá chốt bên trong.', 'A: The top hinge locked itself with an inner latch.'),
            q('B: Nước sông cao hơn đang ép lên mặt nắp rất mạnh.', 'B: Higher river water is pressing very hard on the flap.'),
            q('C: Nắp tự hút chặt vào đất sét ở bờ sông.', 'C: The flap stuck itself by suction to bank clay.')
          ],
          why: q('Mực nước sông cao hơn tạo áp lực lớn ép sát nắp vào miệng ống nên rất khó kéo ra.', 'Higher river water creates strong force pressing the flap onto the mouth, making it hard to pull.')
        },
        {
          id: 'g2-3', answer: 1, scene: { fFrac: 0.48, rFrac: 0.48, deg: 0 },
          clueCap: q('nắp buông thẳng, nước yên', 'flap straight, water still'),
          doneCap: q('hai mực nước đang bằng nhau', 'both water levels are equal'),
          ask: q('Tấm nắp buông thẳng đứng, mặt nước hai bên cống phẳng lặng ngang bằng nhau.', 'The flap hangs straight down and the calm water sits at the same height on both sides.'),
          opts: [
            q('A: Nắp đang mở hết cỡ để xả nước ruộng ra sông.', 'A: The flap is wide open draining the field.'),
            q('B: Hai mực nước bằng nhau nên không bên nào thắng để đẩy nắp.', 'B: Both water levels are equal, so neither side pushes harder.'),
            q('C: Ống cống đã bị bít kín từ phía trong ruộng.', 'C: The pipe is sealed shut from the field side.')
          ],
          why: q('Khi hai mực nước ngang nhau, áp lực hai mặt nắp cân bằng nên nắp buông thẳng theo trọng lượng.', 'With equal water levels, forces on both faces balance and the flap hangs straight by its weight.')
        },
        {
          id: 'g2-4', answer: 2, scene: { fFrac: 0.56, rFrac: 0.30, deg: 0, shinyRing: true },
          clueCap: q('vòng sáng quanh miệng ống', 'shiny ring on pipe rim'),
          doneCap: q('chỗ nắp tì vào nhiều lần', 'rim where flap seats often'),
          ask: q('Quanh vành miệng ống phía sông có một vòng sáng bóng nhẵn hơn xung quanh.', 'Around the river-side pipe rim there is a smooth, shiny ring.'),
          opts: [
            q('A: Vết cá lớn cọ vảy khi chui qua ống mỗi đêm.', 'A: Marks from big fish rubbing through each night.'),
            q('B: Nắp bị kéo trượt ngang quanh vành ống như cánh cổng trượt.', 'B: The flap slides sideways across the rim like a sliding door.'),
            q('C: Chỗ mép nắp tì vào miệng ống lặp lại nhiều con nước.', 'C: The seat where the flap presses against the rim tide after tide.')
          ],
          why: q('Mỗi con nước lớn nắp lại ép sát vào vành ống nên chỗ tiếp xúc cọ mòn và sáng bóng hơn.', 'Each high tide presses the flap against the rim, polishing that contact ring over time.')
        },
        {
          id: 'g2-5', answer: 2, scene: { fFrac: 0.62, rFrac: 0.28, deg: 8, leakIn: true },
          clueCap: q('nước lớn, dòng nhỏ vào ruộng', 'high tide, thin stream in'),
          doneCap: q('nắp cống đang bị hở mép', 'flap edge is not seated'),
          ask: q('Lúc nước lớn, đứng phía ruộng thấy một dòng nước nhỏ chảy rỉ qua miệng ống vào ruộng.', 'At high tide, a thin stream leaks from the pipe mouth into the field.'),
          opts: [
            q('A: Nắp tự mở nhỏ để lấy thêm nước ngọt cho ruộng.', 'A: The flap opened a crack on its own to water the field.'),
            q('B: Nước thấm xuyên qua giữa tấm sắt đặc của nắp.', 'B: Water is soaking straight through the solid iron plate.'),
            q('C: Mép nắp đang bị hở nên nước sông cao hơn rỉ qua khe.', 'C: The flap edge is propped open, letting higher river water leak in.')
          ],
          why: q('Nắp cống chỉ chắn nước khi ép khít vành ống; thấy dòng chảy vào lúc triều lên là dấu hiệu nắp bị hở.', 'A flap blocks backflow only when seated; an inward trickle at high tide signals a gap at the edge.')
        },
        {
          id: 'g2-6', answer: 0, scene: { fFrac: 0.30, rFrac: 0.62, deg: 0, pole: true },
          clueCap: q('ròng lâu đóng, đẩy sào bật', 'stuck at ebb, pops on tap'),
          doneCap: q('bản lề kẹt hay dính bùn', 'stuck hinge or mud seal'),
          ask: q('Nước ròng đã lâu mà nắp vẫn đóng im; đẩy nhẹ bằng sào thì nắp bật ra và nước ào chảy.', 'Long after ebb tide the flap stays shut; a light pole tap pops it open and water rushes out.'),
          opts: [
            q('A: Bản lề bị kẹt hoặc mép nắp dính bùn nên cần lực phụ để bung.', 'A: The hinge jammed or mud glued the edge, needing an extra nudge.'),
            q('B: Mực nước sông lúc ấy vẫn đang cao hơn mực nước ruộng.', 'B: The river level was still higher than the field level.'),
            q('C: Nước trong ống đã cạn khô trước khi đẩy sào.', 'C: The pipe was already completely dry before the tap.')
          ],
          why: q('Nước ruộng đã cao hơn nhưng bùn dính hoặc bản lề kẹt giữ nắp lại; chỉ cần chạm nhẹ phá lực giữ là nắp bung mở.', 'Field water was already higher, but mud or a jammed hinge held the flap until the nudge freed it.')
        }
      ],
      draw: drawG2
    }
  ];

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-tide-flap-w', '.p8tg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8tg .wk-seg{flex-wrap:wrap}.p8tg .wk-seg button{min-height:46px;min-width:48px}.p8tg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8tg'), redraw = [];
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

    var pic = KL.svg.create(400, 236, {
      alt: q('Hình cắt ngang cống ruộng của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Cross-section of the field gate for the chosen case. The result shows only after the guess.')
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
        var s = st.shown[st.game], c = now();
        var lbl = (c.opts && c.opts[i]) ? c.opts[i] : GAMES[st.game].choices[i];
        return { pressed: !!s && s.pick === i, label: lbl };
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
      pic.innerHTML = GAMES[st.game].draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, poly: poly, gateBox: gateBox }
  };
  KL.registerWidget('p8-tide-flap/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
