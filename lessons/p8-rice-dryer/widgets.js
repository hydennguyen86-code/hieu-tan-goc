/* Widget for p8-rice-dryer: two guess-first games in one mount.
 * Game 0: Mẻ lúa khô mau hơn hay lâu hơn? (6 cases, answers [0, 2, 2, 1, 1, 0])
 * Game 1: Dấu này nói gì? (6 cases, answers [1, 0, 0, 2, 2, 1])
 * Every baseline number and scenario result in Game 0 is explicitly supposed (giả sử). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    PADDY = '#fde68a', GRAIN = '#b45309', BRICK = '#9a3412', FAN = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|kg|giờ|°C|phút)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|kg|hours?|h|°C|min)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function dryerBox(x, y, w, paddyH, opts) {
    var o = opts || {}, s = rect(x, y, w, 84, o.shell || '#e2e8f0', LINE, 2.2, 6);
    var floorY = y + 58;
    s += rect(x + 4, floorY - paddyH, w - 8, paddyH, PADDY, GRAIN, 1.4, 2);
    for (var gx = x + 18; gx < x + w - 12; gx += 22) {
      s += '<ellipse cx="' + gx + '" cy="' + (floorY - Math.round(paddyH / 2)) + '" rx="4" ry="2.2" fill="' + GRAIN + '"/>';
    }
    for (var px = x + 12; px < x + w - 8; px += 14) {
      s += '<circle cx="' + px + '" cy="' + floorY + '" r="2.2" fill="' + INK + '"/>';
    }
    if (!o.noWarm) {
      s += KL.svg.arrow(x + Math.round(w * 0.35), y + 80, x + Math.round(w * 0.35), floorY - paddyH - 6, AMBER, o.strong ? 4 : 2.6);
      s += KL.svg.arrow(x + Math.round(w * 0.65), y + 80, x + Math.round(w * 0.65), floorY - paddyH - 6, AMBER, o.strong ? 4 : 2.6);
    } else {
      s += KL.svg.arrow(x + Math.round(w * 0.5), y + 80, x + Math.round(w * 0.5), floorY - paddyH - 6, BLUE, 2.6);
    }
    return s;
  }
  function fanIcon(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + FAN + '" stroke="' + LINE + '" stroke-width="2"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - r + 4) + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + r - 5) + '" y2="' + (cy + r - 8) + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx - r + 5) + '" y2="' + (cy + r - 8) + '" stroke="' + INK + '" stroke-width="3"/>';
  }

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

  function drawG1(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'thinLayer') {
      s += dryerBox(126, 26, 148, 16);
      s += lab(200, 144, 'lớp lúa mỏng còn 15 cm', 'paddy layer thinned to 15 cm', GREEN, 22);
    } else if (kind === 'wetRain') {
      s += dryerBox(126, 26, 148, 32) +
        '<circle cx="152" cy="20" r="3.5" fill="' + BLUE + '"/><circle cx="200" cy="18" r="3.5" fill="' + BLUE + '"/><circle cx="248" cy="20" r="3.5" fill="' + BLUE + '"/>';
      s += lab(200, 144, 'lúa mắc mưa: 28 kg nước', 'rain-soaked: 28 kg water', BLUE, 22);
    } else if (kind === 'noFire') {
      s += dryerBox(126, 26, 148, 30, { noWarm: true });
      s += lab(200, 144, 'đêm mưa, tắt lửa, gió trời', 'rainy night, fire off', BLUE, 22);
    } else if (kind === 'paintWhite') {
      s += dryerBox(62, 26, 118, 30, { shell: '#bfdbfe' }) +
        dryerBox(220, 26, 118, 30, { shell: '#ffffff' });
      s += lab(200, 144, 'sơn vỏ lò xanh sang trắng', 'outer wall painted white', SLATE, 22);
    } else if (kind === 'otherGuard') {
      s += dryerBox(126, 26, 148, 30);
      s += lab(200, 144, 'đổi người trực, giữ y gió', 'new operator, same airflow', SLATE, 22);
    } else {
      s += fanIcon(94, 68, 24) + dryerBox(146, 26, 152, 30, { strong: true });
      s += lab(200, 144, 'quạt mạnh gấp đôi, vẫn 42 °C', 'double airflow, still 42 °C', AMBER, 22);
    }

    if (revealed) {
      var res = {
        thinLayer: ['≈ 5 giờ (mau hơn)', '≈ 5 hours (faster)', GREEN],
        wetRain: ['≈ 11 giờ (lâu hơn)', '≈ 11 hours (slower)', RED],
        noFire: ['≈ 18 giờ (lâu hơn nhiều)', '≈ 18 hours (much slower)', RED],
        paintWhite: ['≈ 8 giờ (gần như vẫn thế)', '≈ 8 hours (about the same)', BLUE],
        otherGuard: ['≈ 8 giờ (gần như vẫn thế)', '≈ 8 hours (about the same)', BLUE],
        strongFan: ['≈ 6 giờ (mau hơn)', '≈ 6 hours (faster)', GREEN]
      }[kind];
      s += '<g class="found">' +
        rect(14, 180, 372, 46, '#f8fafc', res[2], 2, 8) +
        lab(200, 200, res[0], res[1], res[2], 22) +
        '</g>';
    } else {
      s += lab(200, 200, 'so với mẻ mẫu 8 giờ?', 'vs 8-hour baseline?', RED, 22);
    }
    return s;
  }

  function drawG2(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'paperFloat') {
      s += dryerBox(126, 30, 148, 28) +
        rect(176, 14, 48, 16, '#ffffff', INK, 2, 2);
      s += lab(200, 144, 'tờ giấy trên lúa lơ lửng', 'paper floats above paddy', AMBER, 22);
    } else if (kind === 'crispSnap') {
      s += '<ellipse cx="174" cy="68" rx="22" ry="12" fill="' + PADDY + '" stroke="' + GRAIN + '" stroke-width="2"/>' +
        '<ellipse cx="226" cy="68" rx="22" ry="12" fill="' + PADDY + '" stroke="' + GRAIN + '" stroke-width="2"/>' +
        '<line x1="200" y1="48" x2="200" y2="88" stroke="' + AMBER + '" stroke-width="2.5" stroke-dasharray="4,3"/>';
      s += lab(200, 144, 'bẻ đôi hạt nghe giòn tách', 'grain snaps crisply', GRAIN, 22);
    } else if (kind === 'lighterBag') {
      s += rect(88, 34, 86, 72, PADDY, GRAIN, 2, 8) +
        KL.svg.arrow(184, 70, 220, 70, AMBER, 3) +
        rect(232, 44, 76, 62, '#fef9c3', GRAIN, 2, 8);
      s += lab(200, 144, 'bao lúa sấy xong nhẹ hơn', 'dried bag weighs less', BLUE, 22);
    } else if (kind === 'glassDrops') {
      s += rect(126, 26, 148, 82, '#dbeafe', BLUE, 2, 6) +
        '<circle cx="158" cy="52" r="5" fill="' + BLUE + '"/><circle cx="196" cy="72" r="5" fill="' + BLUE + '"/>' +
        '<circle cx="236" cy="48" r="5" fill="' + BLUE + '"/><circle cx="224" cy="84" r="5" fill="' + BLUE + '"/>';
      s += lab(200, 144, 'kính nhà sấy đọng giọt', 'drops on dryer window', BLUE, 22);
    } else if (kind === 'mixAir') {
      s += rect(66, 40, 68, 66, '#fee2e2', BRICK, 2, 6) +
        '<polygon points="100,48 118,92 82,92" fill="' + RED + '"/>' +
        fanIcon(184, 72, 22) +
        KL.svg.arrow(214, 72, 250, 72, AMBER, 3) +
        rect(258, 42, 86, 60, '#ffffff', AMBER, 2, 8) +
        KL.svg.t(301, 68, '42 °C', '42 °C', { size: 22, weight: 800, fill: AMBER });
      s += lab(200, 144, 'lửa đỏ mà họng gió 42 °C', 'red fire yet 42 °C duct', AMBER, 22);
    } else {
      s += rect(74, 78, 252, 28, PADDY, GRAIN, 1.8, 4) +
        '<line x1="126" y1="78" x2="146" y2="54" stroke="' + GRAIN + '" stroke-width="3"/>' +
        '<line x1="186" y1="78" x2="206" y2="54" stroke="' + GRAIN + '" stroke-width="3"/>' +
        '<line x1="246" y1="78" x2="266" y2="54" stroke="' + GRAIN + '" stroke-width="3"/>';
      s += lab(200, 144, 'cô Tư cào lúa từng luống', 'Aunt Tu rakes rows', GRAIN, 22);
    }

    if (revealed) {
      var ans = {
        paperFloat: ['B: gió đang qua chỗ này', 'B: airflow passes here', GREEN],
        crispSnap: ['A: hạt lúa đã khô', 'A: the grain is dry', GREEN],
        lighterBag: ['A: nước đã bay ra ngoài', 'A: water evaporated out', GREEN],
        glassDrops: ['C: hơi nước ngưng tụ', 'C: vapor condensed', GREEN],
        mixAir: ['C: quạt trộn gió ngoài', 'C: fan mixes outside air', GREEN],
        rakeRows: ['B: đưa hạt dưới lên mặt', 'B: lifts lower grains up', GREEN]
      }[kind];
      s += '<g class="found">' +
        rect(10, 180, 380, 46, '#f0fdf4', ans[2], 2, 8) +
        lab(200, 200, ans[0], ans[1], ans[2], 22) +
        '</g>';
    } else {
      s += lab(200, 200, 'chọn A, B hay C?', 'pick A, B, or C?', RED, 22);
    }
    return s;
  }

  var G1_OPTS = [q('Mau hơn', 'Faster'), q('Gần như vẫn thế', 'About the same'), q('Lâu hơn', 'Slower')];
  var G2_OPTS = [q('A', 'A'), q('B', 'B'), q('C', 'C')];

  var GAMES = [
    {
      id: 'time', task: 'p8sl-t1',
      name: q('Mẻ lúa khô mau hơn hay lâu hơn?', 'Does the paddy batch dry faster or slower?'),
      rule: q('Mẻ mẫu giả sử: lớp lúa dày 30 cm, gió 42 °C, 100 kg lúa có 24 kg nước, sấy khô mất 8 giờ. Đoán thời gian sấy.',
        'Supposed baseline: 30 cm paddy layer, 42 °C air, 24 kg water per 100 kg paddy, dries in 8 hours. Guess the time.'),
      cases: [
        { id: 'g1-0', game: 'time', kind: 'thinLayer', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử trải lớp lúa mỏng còn 15 cm, quạt và gió 42 °C giữ nguyên.', 'Suppose the paddy layer is thinned to 15 cm with the same fan and 42 °C air.'),
          why: q('Khoảng 5 giờ, mau hơn 8 giờ: lớp lúa mỏng hơn nên gió đi qua dễ và chở hơi nước đi nhanh hơn.', 'About 5 hours, faster than 8: a thinner layer lets air pass and carry vapor away faster.') },
        { id: 'g1-1', game: 'time', kind: 'wetRain', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử lúa bị mắc mưa trước khi sấy, 100 kg lúa có tới 28 kg nước.', 'Suppose rain soaked the paddy first, so 100 kg of paddy holds 28 kg of water.'),
          why: q('Khoảng 11 giờ, lâu hơn 8 giờ: lượng nước cần làm bay hơi nhiều hơn nên tốn thêm thời gian.', 'About 11 hours, slower than 8: more water must evaporate before the batch is dry.') },
        { id: 'g1-2', game: 'time', kind: 'noFire', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử đêm mưa ẩm, lò tắt lửa, quạt chỉ thổi gió trời không làm ấm.', 'Suppose on a rainy night the fire is off and the fan only blows unheated air.'),
          why: q('Khoảng 18 giờ, lâu hơn nhiều: gió nguội và ẩm cung cấp ít nhiệt nên nước bay hơi rất chậm.', 'About 18 hours, much slower: cool damp air supplies little heat so evaporation slows way down.') },
        { id: 'g1-3', game: 'time', kind: 'paintWhite', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử sơn lại vỏ ngoài lò sấy từ màu xanh sang màu trắng, mọi thứ khác giữ nguyên.', 'Suppose the dryer’s outer wall is painted from blue to white while everything else stays the same.'),
          why: q('Vẫn khoảng 8 giờ: màu sơn bên ngoài không đổi lượng gió ấm đi qua lớp lúa bên trong.', 'Still about 8 hours: outside paint color does not change the warm airflow through the paddy.') },
        { id: 'g1-4', game: 'time', kind: 'otherGuard', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử đổi người trực lò nhưng giữ nguyên tốc độ quạt, nhiệt độ gió và độ dày lúa.', 'Suppose another person runs the dryer with identical fan speed, air temperature, and layer depth.'),
          why: q('Vẫn khoảng 8 giờ: nhiệt độ gió, lưu lượng gió và lớp lúa y hệt nên thời gian sấy như nhau.', 'Still about 8 hours: identical airflow, air temperature, and layer depth give the same drying time.') },
        { id: 'g1-5', game: 'time', kind: 'strongFan', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử quạt thổi mạnh gần gấp đôi mà gió vào lúa vẫn giữ đúng 42 °C.', 'Suppose the fan blows nearly twice as fast while keeping the air at 42 °C.'),
          why: q('Khoảng 6 giờ, mau hơn 8 giờ: gió mạnh đưa thêm nhiệt và cuốn hơi nước thoát nhanh hơn.', 'About 6 hours, faster than 8: stronger airflow delivers more heat and sweeps vapor away faster.') }
      ]
    },
    {
      id: 'clue', task: 'p8sl-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc dấu hiệu ở lò sấy hay sân phơi rồi chọn nhận định hợp lí nhất (A, B hay C).',
        'Read the clue at the dryer or drying yard and pick the best takeaway (A, B, or C).'),
      cases: [
        { id: 'g2-0', game: 'clue', kind: 'paperFloat', opts: G2_OPTS, answer: 1,
          ask: q('Đặt tờ giấy mỏng lên mặt lớp lúa, giấy rung rung và hơi lơ lửng. A: lúa đã khô hết. B: gió đang đi qua chỗ lúa này. C: lò sắp hết trấu.',
            'A thin paper on top of the paddy flutters and lifts slightly. A: paddy is fully dry. B: air is flowing through this spot. C: husk fuel is gone.'),
          why: q('B: giấy rung và lơ lửng chứng tỏ dòng khí từ dưới sàn đang thổi xuyên qua lớp lúa chỗ đó.', 'B: fluttering paper proves airflow from under the floor is passing up through that spot.') },
        { id: 'g2-1', game: 'clue', kind: 'crispSnap', opts: G2_OPTS, answer: 0,
          ask: q('Bẻ đôi hạt lúa thấy cứng và nghe tiếng giòn tách. A: hạt lúa đã khô tới mức cất được. B: hạt còn nhiều nước. C: hạt vừa bị dính khói.',
            'Snapping a grain in half feels firm with a crisp click. A: the grain is dry enough to store. B: it is still very wet. C: smoke coated it.'),
          why: q('A: hạt còn ướt sẽ dẻo mềm; khi nước đã bay đi đủ, hạt cứng và gãy giòn gọn.', 'A: wet grains bend softly; once enough water leaves, they snap cleanly.') },
        { id: 'g2-2', game: 'clue', kind: 'lighterBag', opts: G2_OPTS, answer: 0,
          ask: q('Cùng một mẻ lúa nhưng sau khi sấy xong, các bao cân nhẹ hơn lúc mới gặt. A: nước trong hạt đã bay hơi đi. B: vỏ trấu bị gió thổi mất. C: hạt bị rỗng ruột.',
            'After drying, the sacks of paddy weigh less than right after harvest. A: water evaporated from the grains. B: husks blew away. C: kernels turned hollow.'),
          why: q('A: hàng chục kilôgam nước đã chuyển thành hơi theo gió bay ra ngoài nên khối lượng bao giảm.', 'A: kilograms of water left as vapor in the exhaust air, reducing the bag’s mass.') },
        { id: 'g2-3', game: 'clue', kind: 'glassDrops', opts: G2_OPTS, answer: 2,
          ask: q('Sáng sớm, cửa kính nhà sấy đọng đầy giọt nước nhỏ. A: mưa tạt xuyên qua kính. B: kính tự tiết ra nước. C: hơi nước từ lúa gặp kính lạnh ngưng lại.',
            'At dawn, the dryer room window is covered in water droplets. A: rain passed through glass. B: glass makes water. C: vapor from paddy condensed on cold glass.'),
          why: q('C: gió ấm mang nhiều hơi nước từ lớp lúa bay lên, chạm mặt kính lạnh hơn thì ngưng thành giọt.', 'C: warm moist exhaust from the paddy hits the cooler glass and condenses into droplets.') },
        { id: 'g2-4', game: 'clue', kind: 'mixAir', opts: G2_OPTS, answer: 2,
          ask: q('Lửa trấu trong ô gạch đỏ rực nhưng nhiệt kế ở họng gió chỉ 42 °C. A: nhiệt kế bị hỏng. B: lửa trấu không hề nóng. C: quạt hút nhiều không khí ngoài trời trộn vô.',
            'The husk fire glows red, yet the duct thermometer reads 42 °C. A: broken thermometer. B: husk fire is cold. C: fan mixes in lots of outside air.'),
          why: q('C: quạt kéo lượng lớn không khí ngoài trời trộn với khí nóng từ lò để đưa gió về mức ấm dịu.', 'C: the fan draws in plenty of cool outside air to blend the furnace heat down to a gentle 42 °C.') },
        { id: 'g2-5', game: 'clue', kind: 'rakeRows', opts: G2_OPTS, answer: 1,
          ask: q('Cô Tư phơi lúa trên sân, chốc chốc lại cào thành từng luống. A: làm cho sân nhìn đẹp mắt. B: đưa hạt nằm dưới lên mặt hứng nắng gió. C: giấu hạt khỏi bị gió thổi.',
            'Aunt Tu rakes sun-drying paddy into ridges every so often. A: to make neat patterns. B: to bring lower grains up to sun and breeze. C: to hide grains from wind.'),
          why: q('B: đảo và cào luống giúp hạt ở lớp dưới lên tiếp xúc nắng gió nên cả sân lúa khô đều hơn.', 'B: raking brings damper lower grains up to sun and wind so the whole yard dries evenly.') }
      ]
    }
  ];

  var NEED = 4;
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-rice-dryer-w', '.p8sl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8sl .wk-seg{flex-wrap:wrap}.p8sl .wk-seg button{min-height:46px;min-width:48px}.p8sl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8sl'), redraw = [];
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

    var pic = KL.svg.create(400, 244, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      pic.innerHTML = st.game === 0 ? drawG1(now().kind, !!st.shown[st.game]) : drawG2(now().kind, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('p8-rice-dryer/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
