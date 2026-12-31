/* Widget for b8-hopper-lamp: two guess-first games in one mount.
 * Game 0: Đèn đếm được nhiều rầy hơn hay ít hơn? (6 cases, answers [0, 2, 2, 1, 1, 0])
 * Game 1: Dấu này nói gì? (6 cases, answers [1, 2, 2, 0, 0, 1])
 * Every baseline number and scenario result in Game 0 is explicitly supposed (giả sử). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', SLATE = '#64748b', POLE = '#92400e',
    BULB = '#facc15', GLOW = '#fef9c3', BASIN = '#cbd5e1',
    HOPPER = '#78350f', FIELD = '#e7cfa6';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giờ|đêm|con|ngày|tuần|phút|m)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (pm|am|nights?|days?|weeks?|min|m)(?![a-z])/g, '$1\u00a0$2');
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
  function lampTrap(cx, yTop, poleColor) {
    var pc = poleColor || POLE;
    return '<line x1="' + cx + '" y1="' + yTop + '" x2="' + cx + '" y2="' + (yTop + 88) + '" stroke="' + pc + '" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="' + cx + '" y1="' + (yTop + 6) + '" x2="' + (cx + 28) + '" y2="' + (yTop + 6) + '" stroke="' + pc + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="' + (cx + 28) + '" cy="' + (yTop + 20) + '" r="18" fill="' + GLOW + '"/>' +
      '<circle cx="' + (cx + 28) + '" cy="' + (yTop + 20) + '" r="8" fill="' + BULB + '" stroke="' + AMBER + '" stroke-width="1.5"/>' +
      '<polygon points="' + (cx + 4) + ',' + (yTop + 68) + ' ' + (cx + 52) + ',' + (yTop + 68) + ' ' +
      (cx + 44) + ',' + (yTop + 88) + ' ' + (cx + 12) + ',' + (yTop + 88) + '" fill="' + BASIN + '" stroke="' + SLATE + '" stroke-width="2"/>';
  }
  function hopperDot(cx, cy) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="5" ry="3" fill="' + HOPPER + '"/>';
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
    if (kind === 'peakNight') {
      s += lampTrap(172, 22) +
        hopperDot(164, 34) + hopperDot(234, 36) + hopperDot(156, 54) +
        hopperDot(242, 56) + hopperDot(182, 64) + hopperDot(224, 66) +
        hopperDot(194, 48) + hopperDot(214, 30);
      s += lab(200, 144, 'đúng đêm rầy mọc cánh rộ', 'peak winged flight night', AMBER, 22);
    } else if (kind === 'heavyRain') {
      s += lampTrap(172, 22) +
        '<line x1="118" y1="24" x2="108" y2="62" stroke="' + BLUE + '" stroke-width="2.4"/>' +
        '<line x1="146" y1="28" x2="136" y2="66" stroke="' + BLUE + '" stroke-width="2.4"/>' +
        '<line x1="258" y1="24" x2="248" y2="62" stroke="' + BLUE + '" stroke-width="2.4"/>' +
        '<line x1="286" y1="28" x2="276" y2="66" stroke="' + BLUE + '" stroke-width="2.4"/>';
      s += lab(200, 144, 'mưa to suốt 19 tới 22 giờ', 'heavy rain 7 to 10 pm', BLUE, 22);
    } else if (kind === 'fullMoon') {
      s += lampTrap(148, 22) +
        '<circle cx="282" cy="48" r="22" fill="' + BULB + '" stroke="' + AMBER + '" stroke-width="2"/>';
      s += lab(200, 144, 'đêm trăng rằm sáng tỏ', 'bright full moon night', AMBER, 22);
    } else if (kind === 'ironPole') {
      s += lampTrap(116, 22, POLE) + lampTrap(236, 22, SLATE);
      s += lab(200, 144, 'đổi cọc tre sang cọc sắt', 'bamboo pole to iron pole', SLATE, 22);
    } else if (kind === 'otherCounter') {
      s += lampTrap(144, 22) +
        rect(226, 36, 68, 56, '#ffffff', SLATE, 2, 6) +
        '<line x1="238" y1="54" x2="282" y2="54" stroke="' + SLATE + '" stroke-width="2"/>' +
        '<line x1="238" y1="70" x2="276" y2="70" stroke="' + SLATE + '" stroke-width="2"/>';
      s += lab(200, 144, 'người khác đếm đúng cách', 'another person counts same', BLUE, 22);
    } else {
      s += lampTrap(148, 22) +
        '<circle cx="278" cy="60" r="26" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
        '<line x1="278" y1="60" x2="278" y2="42" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<line x1="278" y1="60" x2="294" y2="68" stroke="' + AMBER + '" stroke-width="2.4"/>';
      s += lab(200, 144, 'thắp đèn tới 5 giờ sáng', 'lamp left on until 5 am', AMBER, 22);
    }

    if (revealed) {
      var res = {
        peakNight: ['Nhiều hơn 2 000 con', 'More than 2,000 hoppers', AMBER],
        heavyRain: ['Ít hơn 2 000 con', 'Fewer than 2,000 hoppers', BLUE],
        fullMoon: ['Ít hơn 2 000 con', 'Fewer than 2,000 hoppers', BLUE],
        ironPole: ['Gần như vẫn 2 000 con', 'Still about 2,000 hoppers', GREEN],
        otherCounter: ['Gần như vẫn 2 000 con', 'Still about 2,000 hoppers', GREEN],
        stayDawn: ['Nhiều hơn 2 000 con', 'More than 2,000 hoppers', AMBER]
      }[kind];
      s += '<g class="found">' +
        rect(14, 180, 372, 46, '#f8fafc', res[2], 2, 8) +
        lab(200, 200, res[0], res[1], res[2], 22) +
        '</g>';
    } else {
      s += lab(200, 200, 'so với đêm mẫu 2 000 con?', 'vs 2,000-hopper baseline?', RED, 22);
    }
    return s;
  }

  function drawG2(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'peakFall') {
      var hs = [22, 34, 52, 70, 86, 62, 40];
      hs.forEach(function (h0, i) {
        s += rect(88 + i * 32, 112 - h0, 24, h0, i === 4 ? AMBER : BLUE, null, 0, 3);
      });
      s += lab(200, 144, 'tăng 5 đêm rồi giảm 2 đêm', 'up 5 nights, down 2 nights', AMBER, 22);
    } else if (kind === 'riceBase') {
      s += rect(108, 86, 184, 24, FIELD, POLE, 1.6, 4) +
        '<line x1="168" y1="86" x2="156" y2="28" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="200" y1="86" x2="200" y2="24" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="232" y1="86" x2="244" y2="28" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round"/>' +
        hopperDot(188, 76) + hopperDot(212, 70) + hopperDot(202, 80);
      s += lab(200, 144, 'chấm nâu nhảy ngang gốc lúa', 'brown specks jump at base', HOPPER, 22);
    } else if (kind === 'hopperBurn') {
      s += rect(78, 30, 244, 80, GREEN, '#166534', 1.6, 8) +
        '<circle cx="200" cy="70" r="28" fill="' + BULB + '" stroke="' + AMBER + '" stroke-width="2.5"/>';
      s += lab(200, 144, 'lúa cháy vàng loang tròn', 'yellow patch spreads wide', AMBER, 22);
    } else if (kind === 'spider') {
      s += '<line x1="104" y1="92" x2="296" y2="48" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round"/>' +
        '<circle cx="192" cy="64" r="10" fill="' + INK + '"/>' +
        '<circle cx="204" cy="62" r="6" fill="' + INK + '"/>' +
        hopperDot(222, 60);
      s += lab(200, 144, 'nhện nhỏ ôm con rầy trên lá', 'small spider holding hopper', GREEN, 22);
    } else if (kind === 'mothInBasin') {
      s += '<polygon points="122,44 278,44 260,104 140,104" fill="' + BASIN + '" stroke="' + SLATE + '" stroke-width="2"/>' +
        hopperDot(174, 72) + hopperDot(192, 82) +
        '<polygon points="218,74 236,60 236,88" fill="#fef3c7" stroke="' + POLE + '" stroke-width="1.5"/>' +
        '<polygon points="244,74 226,60 226,88" fill="#fef3c7" stroke="' + POLE + '" stroke-width="1.5"/>';
      s += lab(200, 144, 'chậu đèn lẫn nhiều ngài khác', 'basin also holds moths', SLATE, 22);
    } else {
      s += rect(176, 26, 48, 84, '#bbf7d0', GREEN, 2, 6) +
        '<line x1="194" y1="42" x2="206" y2="42" stroke="' + HOPPER + '" stroke-width="3"/>' +
        '<line x1="194" y1="58" x2="206" y2="58" stroke="' + HOPPER + '" stroke-width="3"/>' +
        '<line x1="194" y1="74" x2="206" y2="74" stroke="' + HOPPER + '" stroke-width="3"/>' +
        '<line x1="194" y1="90" x2="206" y2="90" stroke="' + HOPPER + '" stroke-width="3"/>';
      s += lab(200, 144, 'bẹ lúa có vệt rạch thẳng', 'lined slits on rice sheath', HOPPER, 22);
    }

    if (revealed) {
      var ans = {
        peakFall: ['B: đợt bay vừa qua đỉnh', 'B: flight wave passed peak', GREEN],
        riceBase: ['C: rầy nâu bám gốc lúa', 'C: hoppers at rice base', GREEN],
        hopperBurn: ['C: rầy chích quá dày ở đó', 'C: dense hoppers suck there', GREEN],
        spider: ['A: thiên địch ăn rầy', 'A: natural enemy eats it', GREEN],
        mothInBasin: ['A: phải phân loại khi đếm', 'A: sort before counting', GREEN],
        eggSlits: ['B: rầy đẻ trứng trong bẹ', 'B: eggs laid inside sheath', GREEN]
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

  var G1_OPTS = [q('Nhiều hơn', 'More'), q('Gần như vẫn thế', 'About the same'), q('Ít hơn', 'Fewer')];
  var G2_OPTS = [q('A', 'A'), q('B', 'B'), q('C', 'C')];

  var GAMES = [
    {
      id: 'count', task: 'b8dr-t1',
      name: q('Đèn đếm được nhiều rầy hơn hay ít hơn?', 'More or fewer planthoppers at the lamp?'),
      rule: q('Đêm mẫu giả sử: đèn thắp 19 tới 22 giờ giữa đồng trống, êm gió, không trăng, đếm 2 000 con rầy. Đoán số rầy vào đèn.',
        'Supposed baseline: lamp on 7 to 10 pm in an open field, calm, moonless, 2,000 planthoppers. Guess the count.'),
      cases: [
        { id: 'g1-0', game: 'count', kind: 'peakNight', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử đúng đêm cao điểm, rầy khắp vùng mọc cánh bay lên tìm ruộng mới.', 'Suppose it is the peak night when hoppers across the area grow wings and fly.'),
          why: q('Nhiều hơn 2 000 con: lượng rầy có cánh bay trong không khí tăng vọt nên số sa vào đèn tăng mạnh.', 'More than 2,000: far more winged hoppers are airborne, so many more reach the lamp.') },
        { id: 'g1-1', game: 'count', kind: 'heavyRain', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử tối ấy mưa to nặng hạt suốt từ 19 tới 22 giờ.', 'Suppose heavy rain falls nonstop from 7 to 10 pm that night.'),
          why: q('Ít hơn 2 000 con: mưa nặng hạt cản đường bay nên côn trùng ít bay ra đèn.', 'Fewer than 2,000: heavy rain hinders flight, so far fewer insects reach the lamp.') },
        { id: 'g1-2', game: 'count', kind: 'fullMoon', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử tối ấy trời quang, trăng rằm sáng tỏ khắp cánh đồng.', 'Suppose the sky is clear with a bright full moon over the field.'),
          why: q('Ít hơn 2 000 con: ánh trăng sáng làm bóng đèn bớt nổi bật nên ít rầy tụ về hơn.', 'Fewer than 2,000: bright moonlight makes the lamp stand out less, drawing fewer hoppers.') },
        { id: 'g1-3', game: 'count', kind: 'ironPole', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử đổi cọc tre treo đèn sang cọc sắt nhưng giữ nguyên chiều cao và bóng đèn.', 'Suppose the bamboo pole is swapped for an iron pole at the same height with the same bulb.'),
          why: q('Gần như vẫn 2 000 con: chất liệu cọc không đổi ánh sáng đèn hay lượng rầy bay tới.', 'Still about 2,000: the pole material does not change the light or flight activity.') },
        { id: 'g1-4', game: 'count', kind: 'otherCounter', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử tối ấy người khác đứng đếm nhưng dùng đúng đèn, đúng giờ và đúng cách đếm.', 'Suppose another person counts using the same lamp, hours, and sorting method.'),
          why: q('Gần như vẫn 2 000 con: giữ nguyên đèn, giờ và cách đếm thì số rầy ghi được tương đương.', 'Still about 2,000: with identical lamp, hours, and method, the count stays comparable.') },
        { id: 'g1-5', game: 'count', kind: 'stayDawn', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử đêm êm gió ấy để đèn sáng suốt tới 5 giờ sáng thay vì tắt lúc 22 giờ.', 'Suppose on that calm night the lamp stays on until 5 am instead of shutting off at 10 pm.'),
          why: q('Nhiều hơn 2 000 con: thời gian thắp đèn dài hơn nhiều nên gom thêm rầy bay suốt đêm.', 'More than 2,000: running the lamp much longer collects hoppers throughout the night.') }
      ]
    },
    {
      id: 'clue', task: 'b8dr-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc dấu hiệu ở bẫy đèn hay ngoài ruộng lúa rồi chọn nhận định hợp lí nhất (A, B hay C).',
        'Read the clue from the light trap or rice field and pick the best takeaway (A, B, or C).'),
      cases: [
        { id: 'g2-0', game: 'clue', kind: 'peakFall', opts: G2_OPTS, answer: 1,
          ask: q('Sổ ghi số rầy vào đèn tăng 5 đêm liền rồi giảm 2 đêm tiếp theo. A: rầy đã biến mất hẳn. B: đợt rầy bay vừa qua đỉnh. C: bóng đèn chắc chắn đã cháy.',
            'Log shows lamp counts rose 5 nights straight then fell 2 nights. A: hoppers vanished for good. B: the flight wave just passed its peak. C: the bulb definitely burned out.'),
          why: q('B: số rầy tăng tới đỉnh rồi hạ dần cho thấy đợt bay chính vừa đi qua.', 'B: rising to a peak then dropping signals the main migration wave just passed.') },
        { id: 'g2-1', game: 'clue', kind: 'riceBase', opts: G2_OPTS, answer: 2,
          ask: q('Vạch gốc khóm lúa thấy nhiều chấm nâu nhỏ hơn hạt lúa, động tới là nhảy ngang. A: hạt phân rơi. B: trứng ốc bươu. C: rầy nâu đang bám gốc lúa.',
            'Parting rice bases reveals tiny brown specks smaller than rice grains jumping sideways. A: fertilizer grains. B: snail eggs. C: brown planthoppers at the base.'),
          why: q('C: rầy nâu nhỏ hơn hạt lúa, hay bám sát gốc và nhảy ngang khi bị động.', 'C: brown planthoppers are smaller than rice grains, cling near bases, and hop sideways.') },
        { id: 'g2-2', game: 'clue', kind: 'hopperBurn', opts: G2_OPTS, answer: 2,
          ask: q('Giữa ruộng có khoảng lúa cháy vàng, ngày càng loang rộng thành vòng tròn. A: ruộng bị dư phân đạm. B: lá bị gió thổi khô. C: rầy chích hút quá dày ở đó.',
            'A rice patch turns burnt yellow in an expanding circle. A: excess nitrogen fertilizer. B: wind dried the tips. C: planthoppers are sucking too densely there.'),
          why: q('C: khi rầy nâu tập trung quá dày, chúng hút cạn nhựa làm lúa cháy vàng thành từng chòm.', 'C: dense planthoppers drain sap until rice dries in expanding yellow patches.') },
        { id: 'g2-3', game: 'clue', kind: 'spider', opts: G2_OPTS, answer: 0,
          ask: q('Trên lá lúa thấy con nhện nhỏ đang ôm con rầy nâu. A: thiên địch đang ăn rầy giúp ruộng. B: nhện đang giúp rầy đẻ trứng. C: nhện là con non của rầy nâu.',
            'A small spider on a rice leaf holds a brown planthopper. A: a natural enemy eating the pest. B: spider helping it lay eggs. C: young stage of the hopper.'),
          why: q('A: nhện là thiên địch trong quần xã ruộng lúa, góp phần giữ mật độ rầy thấp.', 'A: spiders are natural enemies in the rice community that help keep hopper density down.') },
        { id: 'g2-4', game: 'clue', kind: 'mothInBasin', opts: G2_OPTS, answer: 0,
          ask: q('Trong chậu nước dưới đèn có rầy nâu lẫn nhiều con ngài cuốn lá. A: đèn thu nhiều loài, đếm phải tách riêng. B: ngài là rầy nâu già. C: đếm gộp tất cả thành rầy nâu.',
            'The trap basin holds brown planthoppers mixed with leaf-folder moths. A: lamps catch many species, sort before counting. B: moths are old hoppers. C: count all together.'),
          why: q('A: bẫy đèn hút nhiều loài côn trùng khác nhau nên cán bộ phải tách riêng rầy nâu mới đúng số.', 'A: light traps catch many insects, so officers must sort brown planthoppers out first.') },
        { id: 'g2-5', game: 'clue', kind: 'eggSlits', opts: G2_OPTS, answer: 1,
          ask: q('Trên bẹ lúa gần gốc có những vệt rạch nhỏ xếp thẳng hàng. A: vết lá lúa tự nứt khi lớn. B: dấu rầy cái đã đẻ trứng vào trong bẹ. C: dấu kiến tha đất.',
            'The lower rice sheath shows tiny lined slits. A: normal growth cracks. B: signs a female planthopper laid eggs inside the sheath. C: ant soil marks.'),
          why: q('B: rầy cái rạch bẹ lá gần gốc để đẻ trứng vào bên trong, báo hiệu lứa rầy non sắp nở.', 'B: females slit the sheath to lay eggs inside, signaling a new nymph batch ahead.') }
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
    KL.ui.addStyle('b8-hopper-lamp-w', '.b8dr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8dr .wk-seg{flex-wrap:wrap}.b8dr .wk-seg button{min-height:46px;min-width:48px}.b8dr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8dr'), redraw = [];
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
  KL.registerWidget('b8-hopper-lamp/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
