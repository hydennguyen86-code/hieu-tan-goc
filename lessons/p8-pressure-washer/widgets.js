/* Widget: p8-pressure-washer/lab — Phòng thử Máy rửa xe áp lực / Pressure washer lab
 * Hai trò đoán trước:
 *  - Trò 0 "Mảng bùn sạch mau hơn hay lâu hơn?" (6 ca × 3 chọn, cần 4): [0, 2, 2, 1, 1, 0]
 *  - Trò 1 "Dấu này nói gì?" (6 ca × 3 chọn, cần 4): [1, 0, 0, 2, 2, 1]
 * Thời gian mẫu 20 giây và 6 ca ở trò 0 đều là mô hình giả sử.
 * Toàn bộ hình SVG tự vẽ, không dùng lại tài sản bên ngoài. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', WATER = '#38bdf8', RED = '#dc2626',
    GREEN = '#15803d', AMBER = '#d97706', VALVE = '#f97316', SLATE = '#64748b',
    LINE = '#334155', PISTON = '#475569', HOSE = '#1e293b', NOZZLE = '#facc15',
    MUD = '#92400e', BG = '#f8fafc', PAPER = '#ffffff';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm²|cm|m²|m|kPa|Pa|N|L|lít|giây|phút|độ|lần|viên|gang)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm²|cm|m²|m|kPa|Pa|N|L|litres?|s|sec|seconds?|min|minutes?|deg|times?|tiles?|spans?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function bi(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function t(x, y, vi, en, opts) { return S.t(x, y, nbVi(vi), nbEn(en), opts); }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function lab(x, y, vi, en, fill) {
    return t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK });
  }

  /* ---------- reusable SVG drawing primitives (only M L H V Q C A Z) ---------- */
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2.4) + '"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw, extra) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || LINE) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + (fill || NOZZLE) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }

  /* Pump cylinder + piston + water + orange one-way valves */
  function pumpUnit(x, y, opts) {
    var o = opts || {};
    var s = rect(x, y, 86, 48, '#e2e8f0', SLATE, 2, 4);
    var pX = o.push ? x + 30 : x + 10;
    s += rect(pX, y + 6, 22, 36, PISTON, INK, 1.8, 2);
    s += rect(x - 16, y + 20, pX - x + 16, 8, SLATE, LINE, 1.4, 2);
    if (o.water !== false) {
      s += rect(pX + 24, y + 4, (x + 84) - (pX + 24), 40, WATER, '#0284c7', 1.4, 2);
    }
    if (o.valves !== false) {
      s += poly((x + 56) + ',' + (y + 48) + ' ' + (x + 68) + ',' + (y + 48) + ' ' + (x + 62) + ',' + (y + 38), VALVE, LINE, 1.2);
      s += poly((x + 56) + ',' + y + ' ' + (x + 68) + ',' + y + ' ' + (x + 62) + ',' + (y - 10), VALVE, LINE, 1.2);
    }
    return s;
  }

  function nozzleJet(x, y, opts) {
    var o = opts || {};
    var s = rect(x, y - 6, 36, 12, HOSE, INK, 1.6, 2) +
      poly((x + 36) + ',' + (y - 9) + ' ' + (x + 54) + ',' + (y - 4) + ' ' + (x + 54) + ',' + (y + 4) + ' ' + (x + 36) + ',' + (y + 9), NOZZLE, '#a16207', 1.6);
    if (o.jet !== false) {
      var spread = o.spread || 10;
      s += path('M' + (x + 56) + ',' + y + ' L' + (x + 104) + ',' + (y - spread), WATER, 2.4) +
        path('M' + (x + 56) + ',' + y + ' L' + (x + 104) + ',' + y, '#0284c7', 3) +
        path('M' + (x + 56) + ',' + y + ' L' + (x + 104) + ',' + (y + spread), WATER, 2.4);
    }
    return s;
  }

  function mudPatch(x, y, w, h, wet) {
    var s = rect(x, y, w, h, MUD, '#451a03', 1.8, 8);
    if (wet) {
      s += dot(x + w * 0.3, y + h * 0.35, 4, WATER, '#0284c7', 1.1) +
        dot(x + w * 0.7, y + h * 0.65, 4, WATER, '#0284c7', 1.1);
    }
    return s;
  }

  /* ---------- Game 1 (mode 0): Faster or slower than 20 s? [0, 2, 2, 1, 1, 0] ---------- */
  var OPTS_G1 = [
    bi('Mau hơn 20 giây', 'Faster than 20 s'),
    bi('Gần như vẫn thế', 'About the same'),
    bi('Lâu hơn 20 giây', 'Slower than 20 s')
  ];

  function drawG1(c, revealed) {
    var s = rect(14, 16, 174, 148, BG, SLATE, 1.8, 10) +
      rect(212, 16, 174, 148, revealed ? '#eff6ff' : BG, revealed ? BLUE : SLATE, 1.8, 10);
    s += nozzleJet(24, 90, { spread: 8 }) +
      mudPatch(134, 62, 34, 56, false);
    if (c.id === 'motor') {
      s += pumpUnit(242, 66, { push: true }) +
        S.arrow(224, 90, 250, 90, BLUE, 4);
    } else if (c.id === 'half') {
      s += dot(299, 88, 34, PAPER, LINE, 2.2) +
        path('M299,88 L278,74', RED, 3) +
        same(299, 142, '1/2', BLUE, 22);
    } else if (c.id === 'thickmud') {
      s += nozzleJet(222, 90, { spread: 8 }) +
        mudPatch(326, 48, 46, 84, false);
    } else if (c.id === 'paint') {
      s += rect(248, 56, 102, 68, '#10b981', LINE, 2, 10) +
        rect(264, 72, 70, 14, '#e2e8f0', SLATE, 1.4, 3);
    } else if (c.id === 'timer') {
      s += dot(268, 74, 14, '#fde68a', LINE, 1.6) +
        path('M250,122 Q268,94 286,122', LINE, 2.2) +
        dot(334, 88, 22, PAPER, LINE, 2) +
        path('M334,74 V88 L344,94', BLUE, 2.2);
    } else if (c.id === 'soak') {
      s += nozzleJet(222, 90, { spread: 8 }) +
        mudPatch(332, 62, 34, 56, true);
    }
    if (revealed) {
      var col = c.answer === 0 ? GREEN : (c.answer === 2 ? RED : AMBER);
      s += '<g class="found"><g class="badge" data-ans="' + c.answer + '">' +
        rect(220, 174, 160, 58, '#ffffff', col, 2.2, 8) +
        lab(300, 198, c.badge.vi, c.badge.en, col) +
        '</g></g>';
    } else {
      s += lab(300, 198, c.label.vi, c.label.en, BLUE);
    }
    s += lab(101, 198, 'mẫu: 20 giây', 'base: 20 s', SLATE);
    return s;
  }

  var CASES_G1 = [
    {
      id: 'motor', answer: 0, opts: OPTS_G1,
      title: bi('Động cơ đẩy mạnh hơn', 'Stronger pump motor'),
      label: bi('đẩy mạnh hơn', 'stronger push'),
      badge: bi('~12 giây', '~12 s'),
      ask: bi('Giả sử máy mẫu xịt sạch mảng bùn khô trong 20 giây. Đổi sang động cơ đẩy piston mạnh hơn thì sao?', 'Base model cleans a dry mud patch in 20 s. What if a stronger motor pushes the piston harder?'),
      why: bi('Giả sử còn khoảng 12 giây: áp lực lên piston lớn hơn làm áp suất nước cao hơn, đẩy bùn bật mau hơn.', 'Model drops to about 12 s: greater piston force raises water pressure so mud lifts sooner.')
    },
    {
      id: 'half', answer: 2, opts: OPTS_G1,
      title: bi('Giảm áp suất còn một nửa', 'Pressure cut in half'),
      label: bi('giảm nửa áp', 'half pressure'),
      badge: bi('~38 giây', '~38 s'),
      ask: bi('Vẫn máy và mảng bùn ấy, nhưng vặn núm chỉnh cho áp suất giảm còn một nửa. Thời gian làm sạch ra sao?', 'Same washer and mud patch, but the dial cuts water pressure in half. How long does cleaning take?'),
      why: bi('Giả sử tăng lên khoảng 38 giây: áp suất giảm còn nửa nên tia nước đẩy bùn yếu đi, phải xịt lâu hơn.', 'Model rises to about 38 s: halved pressure weakens the jet, so stripping mud takes longer.')
    },
    {
      id: 'thickmud', answer: 2, opts: OPTS_G1,
      title: bi('Mảng bùn dày gấp đôi', 'Mud twice as thick'),
      label: bi('bùn dày gấp 2', '2x thick mud'),
      badge: bi('~42 giây', '~42 s'),
      ask: bi('Giữ nguyên máy và cách xịt, nhưng mảng bùn khô trên mặt xe dày gấp đôi bình thường. Thời gian sạch ra sao?', 'Keep the same machine and jet, but the dry mud patch is twice as thick. How long now?'),
      why: bi('Giả sử lên khoảng 42 giây: lớp bùn dày gấp đôi cần tia nước đánh bật nhiều lớp hơn nên mất lâu hơn.', 'Model rises to about 42 s: twice as much dried mud takes longer for the jet to strip away.')
    },
    {
      id: 'paint', answer: 1, opts: OPTS_G1,
      title: bi('Sơn vỏ máy màu khác', 'Repainted outer shell'),
      label: bi('đổi màu vỏ', 'new paint'),
      badge: bi('~20 giây', '~20 s'),
      ask: bi('Giữ nguyên động cơ, piston và đầu béc, chỉ sơn lại lớp vỏ nhựa bên ngoài máy sang màu khác. Thời gian sạch ra sao?', 'Keep the same motor, piston and nozzle, only painting the outer plastic casing another colour. What happens?'),
      why: bi('Giả sử vẫn khoảng 20 giây: màu vỏ ngoài không làm đổi áp suất nước hay tốc độ tia xịt.', 'Model stays near 20 s: outer paint changes neither pump pressure nor jet speed.')
    },
    {
      id: 'timer', answer: 1, opts: OPTS_G1,
      title: bi('Đổi người bấm đồng hồ', 'Different person times'),
      label: bi('đổi người đo', 'new timer'),
      badge: bi('~20 giây', '~20 s'),
      ask: bi('Vẫn máy rửa và mảng bùn đó, chỉ nhờ bạn khác đứng bên cạnh bấm đồng hồ đo giờ. Thời gian sạch ra sao?', 'Same washer and mud patch, only a different friend clicks the stopwatch beside you. What happens?'),
      why: bi('Giả sử vẫn khoảng 20 giây: người bấm đồng hồ không tác động gì tới lực ép của máy hay mảng bùn.', 'Model stays near 20 s: who clicks the stopwatch does not affect the jet or the mud.')
    },
    {
      id: 'soak', answer: 0, opts: OPTS_G1,
      title: bi('Xối mềm bùn trước 10 phút', 'Pre-soaked 10 min'),
      label: bi('làm mềm bùn', 'pre-soaked'),
      badge: bi('~9 giây', '~9 s'),
      ask: bi('Trước khi xịt, xối nước thường cho mảng bùn khô mềm ra trong mười phút rồi mới bật máy. Thời gian sạch ra sao?', 'Before spraying, you soak the dry mud with plain water for ten minutes so it softens. How long now?'),
      why: bi('Giả sử chỉ còn khoảng 9 giây: bùn mềm bám kém hơn bùn khô cứng nên tia nước đẩy bay nhanh hơn.', 'Model drops to about 9 s: softened mud grips less tightly than hard dry mud, so it strips faster.')
    }
  ];

  /* ---------- Game 2 (mode 1): What does this clue say? [1, 0, 0, 2, 2, 1] ---------- */
  function drawG2(c, revealed) {
    var s = rect(14, 16, 224, 148, BG, SLATE, 1.8, 10) +
      rect(252, 16, 134, 148, revealed ? '#f0fdf4' : BG, revealed ? GREEN : SLATE, 1.8, 10, revealed ? '' : ' stroke-dasharray="6 4"');
    if (c.id === 'kick') {
      s += nozzleJet(58, 86, { spread: 8 }) +
        S.arrow(102, 124, 52, 124, RED, 4);
    } else if (c.id === 'mesh') {
      s += rect(36, 62, 180, 56, HOSE, INK, 2, 12) +
        rect(48, 72, 156, 36, '#475569', '#94a3b8', 1.6, 6) +
        path('M58,72 L78,108 M88,72 L108,108 M118,72 L138,108 M148,72 L168,108 M178,72 L198,108', '#cbd5e1', 1.6);
    } else if (c.id === 'filter') {
      s += rect(38, 70, 62, 38, WATER, '#0284c7', 1.8, 4) +
        rect(100, 64, 24, 50, '#e2e8f0', LINE, 2, 3) +
        path('M108,68 V110 M116,68 V110 M102,80 H122 M102,96 H122', SLATE, 1.4) +
        rect(124, 70, 84, 38, '#e2e8f0', SLATE, 1.8, 4);
    } else if (c.id === 'stop') {
      s += rect(52, 54, 148, 72, '#e2e8f0', LINE, 2, 10) +
        rect(94, 74, 64, 32, '#cbd5e1', SLATE, 1.8, 6) +
        dot(112, 90, 8, RED, LINE, 1.4);
    } else if (c.id === 'angles') {
      s += poly('48,82 72,88 72,96 48,102', NOZZLE, '#a16207', 1.6) +
        path('M76,92 L196,52 M76,92 L196,92 M76,92 L196,132', WATER, 2.8);
    } else if (c.id === 'stripe') {
      s += rect(36, 46, 180, 92, '#64748b', LINE, 2, 6) +
        rect(98, 46, 36, 92, '#f1f5f9', SLATE, 1.4, 2);
    }
    if (revealed) {
      s += '<g class="found">' +
        same(319, 104, 'ABC'[c.answer], GREEN, 42) +
        '</g>';
    } else {
      s += same(319, 104, '?', RED, 40);
    }
    s += lab(200, 198, c.label.vi, c.label.en, BLUE);
    return s;
  }

  var CASES_G2 = [
    {
      id: 'kick', answer: 1,
      title: bi('Tay cầm bị đẩy lùi lại', 'Handle kicks backward'),
      label: bi('tay cầm giật lùi', 'handle pushes back'),
      ask: bi('Khi người lớn bóp cò súng rửa xe, tay cầm bị đẩy lùi về phía sau. Dấu này nói gì?', 'When an adult squeezes the washer trigger, the handle pushes backward. What does this show?'),
      opts: [
        bi('A. Ống cao áp bị co ngắn lại khi gặp nước lạnh', 'A. The hose shrinks shorter in cold water'),
        bi('B. Tia nước phóng mạnh tới trước nên đẩy súng ngược lại', 'B. The fast forward jet pushes the gun backward'),
        bi('C. Động cơ bên trong súng tự rung kéo tay lùi lại', 'C. A motor inside the handle pulls it backward')
      ],
      why: bi('Đáp án B: tia nước phóng mạnh về phía trước tác dụng lực đẩy ngược trở lại làm tay cầm giật lùi.', 'Answer B: water shooting fast forward pushes back in the opposite direction on the handle.')
    },
    {
      id: 'mesh', answer: 0,
      title: bi('Ống dày có lưới thép', 'Thick steel-braided hose'),
      label: bi('ống có lưới thép', 'steel-mesh hose'),
      ask: bi('Ống cao áp của máy rửa xe dày cứng, bên trong có lớp lưới thép đan chặt. Để làm gì?', 'A pressure-washer hose is thick and has woven steel mesh inside. Why is it built that way?'),
      opts: [
        bi('A. Để ống chịu được áp suất nước rất lớn khỏi nứt vỡ', 'A. To hold very high water pressure without bursting'),
        bi('B. Để dẫn điện từ máy ra tới tận đầu béc phía trước', 'B. To carry electricity out to the front nozzle'),
        bi('C. Để làm nước nóng lên trước khi ra tới đầu béc', 'C. To heat the water before it reaches the nozzle')
      ],
      why: bi('Đáp án A: nước trong ống bị ép dưới áp suất rất lớn nên ống cần thành dày và lưới thép gia cường.', 'Answer A: water inside is under huge pressure, so the hose needs thick walls and steel braid.')
    },
    {
      id: 'filter', answer: 0,
      title: bi('Miếng lưới đầu ống vô', 'Small screen at inlet'),
      label: bi('lưới lọc đầu vào', 'inlet mesh screen'),
      ask: bi('Ngay chỗ nối vòi nước vô máy có một miếng lưới nhỏ li ti. Miếng lưới này dùng làm gì?', 'Right where the garden hose joins the pump sits a tiny mesh screen. What is it for?'),
      opts: [
        bi('A. Chặn sạn rác nhỏ không cho lọt vào làm hỏng bơm', 'A. Keeps tiny grit and bits out of the pump'),
        bi('B. Ép nước qua lưới để tăng áp suất ngay đầu vào', 'B. Squeezes water to raise pressure at the inlet'),
        bi('C. Hoà thêm xà bông từ miếng lưới vào dòng nước', 'C. Mixes soap from the mesh into the water')
      ],
      why: bi('Đáp án A: miếng lưới lọc chặn sạn nhỏ từ nguồn nước cấp để bảo vệ các chi tiết bên trong bơm.', 'Answer A: the inlet screen blocks small grit from entering and damaging the pump parts.')
    },
    {
      id: 'stop', answer: 2,
      title: bi('Nhả cò máy tự ngưng', 'Motor stops off trigger'),
      label: bi('nhả cò tự ngưng', 'stops off trigger'),
      ask: bi('Đang xịt mà nhả cò súng ra thì vài giây sau động cơ máy tự ngưng êm. Vì sao?', 'Letting go of the trigger makes the washer motor stop quietly a moment later. Why?'),
      opts: [
        bi('A. Máy vừa xịt hết toàn bộ nước trong vòi cấp', 'A. The tap water supply just ran dry'),
        bi('B. Điện nhà tự ngắt cầu dao ngay khi nhả cò', 'B. The house breaker trips off every time'),
        bi('C. Áp suất trong ống lên đủ mức nên công tắc ngắt máy', 'C. Hose pressure reaches the limit so a switch cuts it')
      ],
      why: bi('Đáp án C: khi nhả cò, nước không thoát ra được nên áp suất trong ống tăng tới ngưỡng làm công tắc ngắt động cơ.', 'Answer C: closing the trigger raises hose pressure to a preset level that switches the motor off.')
    },
    {
      id: 'angles', answer: 2,
      title: bi('Trên béc ghi 15, 25, 40 độ', 'Nozzles marked 15, 25, 40°'),
      label: bi('béc ghi 15, 25, 40°', '15, 25, 40° tips'),
      ask: bi('Trên bộ đầu béc đi kèm máy có ghi các số 15, 25, 40 độ. Những con số này chỉ gì?', 'The nozzle tips that come with a washer are marked 15, 25 and 40 degrees. What do those show?'),
      opts: [
        bi('A. Nhiệt độ nước nóng nhất mà đầu béc chịu được', 'A. The hottest water temperature each tip allows'),
        bi('B. Độ nghiêng phải giữ thân máy khi đặt trên sân', 'B. The tilt angle to park the machine on the yard'),
        bi('C. Góc tia nước xoè rộng ra khi phóng khỏi béc', 'C. How wide the water fan spreads from the nozzle')
      ],
      why: bi('Đáp án C: các số 15, 25, 40 độ cho biết góc tia nước xoè ra; góc càng nhỏ tia càng gom hẹp.', 'Answer C: 15, 25 and 40 degrees mark the spray fan angle; smaller angles concentrate the jet tighter.')
    },
    {
      id: 'stripe', answer: 1,
      title: bi('Vệt sáng hẹp trên sân', 'Narrow bright strip'),
      label: bi('vệt sáng hẹp', 'narrow bright band'),
      ask: bi('Xịt một đường ngang qua sân xi măng cũ bám rêu thấy hiện lên một vệt sáng rất hẹp. Vì sao?', 'Spraying across a mossy concrete yard leaves one very narrow bright clean band. Why?'),
      opts: [
        bi('A. Nước biến đổi hoá học làm xi măng hoá trắng hẳn', 'A. Water chemically bleaches the concrete white'),
        bi('B. Tia nước gom vào dải nhỏ nên đánh bật lớp bám chỗ đó', 'B. The narrow jet concentrates force to strip that band'),
        bi('C. Nước đọng lại trên rêu phản chiếu ánh nắng sáng hơn', 'C. Puddled water on moss reflects brighter sunlight')
      ],
      why: bi('Đáp án B: tia nước dồn lực vào một dải tiếp xúc nhỏ nên đẩy bật lớp rêu bụi ngay chỗ đó trước.', 'Answer B: concentrating the jet onto a narrow band strips grime off that exact line first.')
    }
  ];

  var GAMES = [
    { id: 'mud', name: bi('Mảng bùn sạch mau hơn hay lâu hơn?', 'Mud cleaned faster or slower?'), task: 'p8kn-t1', cases: CASES_G1, draw: drawG1 },
    { id: 'clue', name: bi('Dấu này nói gì?', 'What does this clue say?'), task: 'p8kn-t2', cases: CASES_G2, draw: drawG2 }
  ];
  var NEED = 4;

  var model = {
    GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      pumpUnit: pumpUnit, nozzleJet: nozzleJet, mudPatch: mudPatch
    }
  };

  function mount(el, ctx) {
    var h = KL.ui.h;
    var mode = 0, idx = 0;
    var done = {}, lock = {}, picked = {};

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' });
    var caseRow = h('div.wk-seg', { 'data-role': 'case' });
    var picBox = S.el('svg', { 'data-role': 'picture', viewBox: '0 0 400 244', class: 'wk-svg' });
    var askEl = h('p.wk-ask');
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' });
    var msgEl = h('div.wk-msg', { 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, gi) {
      var b = h('button.wk-btn', { type: 'button', 'data-value': String(gi) });
      setBi(b, g.name);
      b.addEventListener('click', function () { mode = gi; idx = 0; render(); });
      modeRow.appendChild(b);
      return b;
    });
    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (ci) {
      var b = h('button.wk-btn', { type: 'button', 'data-value': String(ci) });
      b.addEventListener('click', function () { idx = ci; render(); });
      caseRow.appendChild(b);
      return b;
    });
    var pickBtns = [0, 1, 2].map(function (pi) {
      var b = h('button.wk-btn', { type: 'button', 'data-value': String(pi) });
      b.addEventListener('click', function () { onPick(pi); });
      pickRow.appendChild(b);
      return b;
    });

    el.appendChild(modeRow);
    el.appendChild(caseRow);
    el.appendChild(picBox);
    el.appendChild(askEl);
    el.appendChild(pickRow);
    el.appendChild(msgEl);

    function key(g, i) { return g + ':' + i; }
    function countDone(g) {
      var n = 0;
      GAMES[g].cases.forEach(function (_, i) { if (done[key(g, i)]) n++; });
      return n;
    }
    function unlockLocked(g, exceptKey) {
      var unlocked = false;
      GAMES[g].cases.forEach(function (_, i) {
        var k = key(g, i);
        if (k !== exceptKey && lock[k]) {
          delete lock[k];
          delete picked[k];
          unlocked = true;
        }
      });
      return unlocked;
    }

    var lastNotice = null;

    function onPick(pi) {
      var g = GAMES[mode], c = g.cases[idx], id = key(mode, idx);
      if (done[id] || lock[id]) {
        lastNotice = bi('Câu này đã hiện kết quả rồi. Con chọn câu khác nhé.', 'This case already showed its result. Try another case.');
        render();
        return;
      }
      picked[id] = pi;
      if (pi === c.answer) {
        done[id] = true;
        var reopened = unlockLocked(mode, id);
        var n = countDone(mode);
        if (n >= NEED && ctx && ctx.done) ctx.done(g.task);
        lastNotice = bi(
          c.why.vi + (reopened ? ' Câu sai trước đó đã mở lại rồi.' : '') + ' (' + n + '/' + NEED + ')',
          c.why.en + (reopened ? ' Your earlier locked case is open again.' : '') + ' (' + n + '/' + NEED + ')'
        );
      } else {
        lock[id] = true;
        var allLocked = g.cases.every(function (_, i) { var ki = key(mode, i); return done[ki] || lock[ki]; });
        if (allLocked) {
          unlockLocked(mode, null);
          lastNotice = bi(
            c.why.vi + ' Các câu đã mở lại, con bấm thử lại một câu nhé.',
            c.why.en + ' Cases are open again—pick one to try again.'
          );
        } else {
          lastNotice = bi(
            c.why.vi + ' Đoán đúng một câu khác để mở lại câu này.',
            c.why.en + ' Get another case right to unlock this one.'
          );
        }
      }
      render();
    }

    function setBi(node, obj) {
      node.innerHTML = '';
      node.appendChild(h('span', { class: 'vi' }, obj.vi));
      node.appendChild(h('span', { class: 'en' }, obj.en));
    }

    function render() {
      var g = GAMES[mode], c = g.cases[idx], k = key(mode, idx);
      var revealed = !!(done[k] || lock[k]);
      modeBtns.forEach(function (b, gi) {
        b.setAttribute('aria-pressed', gi === mode ? 'true' : 'false');
      });
      caseBtns.forEach(function (b, ci) {
        var ki = key(mode, ci);
        b.setAttribute('aria-pressed', ci === idx ? 'true' : 'false');
        b.setAttribute('data-mark', done[ki] ? 'ok' : (lock[ki] ? 'lock' : ''));
        setBi(b, g.cases[ci].title);
      });
      pickBtns.forEach(function (b, pi) {
        setBi(b, c.opts[pi]);
        b.setAttribute('aria-pressed', picked[k] === pi ? 'true' : 'false');
      });
      picBox.innerHTML = g.draw(c, revealed);
      setBi(askEl, c.ask);
      if (lastNotice) {
        setBi(msgEl, lastNotice);
        lastNotice = null;
      } else if (revealed) {
        setBi(msgEl, c.why);
      } else {
        setBi(msgEl, bi('Con đoán trước rồi bấm chọn nhé.', 'Make your guess first, then press an option.'));
      }
    }

    render();
  }
  mount.model = model;
  KL.widgets['p8-pressure-washer/lab'] = mount;
})(typeof window !== 'undefined' ? window : globalThis);
