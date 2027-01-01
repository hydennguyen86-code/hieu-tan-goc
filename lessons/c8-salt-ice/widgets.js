/* Widget for c8-salt-ice: (1) whether a made-up change to a baseline salt-ice bucket
 * (5 kg ice, 1 kg salt, -10 °C after 5 min) makes the bucket colder, about the same, or less cold;
 * (2) what six observations on an ice-pop bucket tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|g|°C|%|phút|giờ|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|g|°C|%|min|minutes?|hours?|cases?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', WOOD = '#92400e', WOOD_LT = '#b45309',
    ICE = '#dbeafe', ICE_B = '#38bdf8', BRINE = '#60a5fa', TUBE = '#cbd5e1',
    BEAN = '#86efac', STICK = '#d97706', HEAT = '#ea580c';

  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }
  function iceCube(x, y, sz) {
    return rect(x, y, sz, sz, ICE, ICE_B, 1.4, 4);
  }
  function saltDot(x, y) {
    return dot(x, y, 3, '#ffffff', SLATE);
  }
  function thermo(x, y, h, redH) {
    var s = rect(x - 4, y, 8, h, '#ffffff', LINE, 1.4, 4) +
      rect(x - 2, y + h - redH, 4, redH, RED, null, 0, 2) +
      dot(x, y + h + 4, 6, RED, LINE);
    return s;
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  function bucketPic(kind) {
    var wall = kind === 'paintBucket' ? '#2563eb' : WOOD;
    var stickCol = kind === 'plasticStick' ? '#ec4899' : STICK;
    var s = rect(28, 38, 144, 120, wall, INK, 1.8, 10) +
      rect(40, 46, 120, 102, '#eff6ff', LINE, 1.2, 6) +
      rect(40, 114, 120, 34, BRINE, null, 0, 4);
    if (kind === 'crushIce') {
      s += iceCube(46, 62, 12) + iceCube(60, 66, 12) + iceCube(48, 80, 12) + iceCube(62, 84, 12) +
        iceCube(124, 62, 12) + iceCube(138, 66, 12) + iceCube(126, 80, 12) + iceCube(140, 84, 12) +
        saltDot(58, 78) + saltDot(70, 74) + saltDot(134, 78) + saltDot(148, 74);
    } else {
      s += iceCube(46, 60, 22) + iceCube(48, 86, 22) +
        iceCube(130, 60, 22) + iceCube(128, 86, 22);
    }
    if (kind === 'addSalt') {
      s += saltDot(52, 54) + saltDot(62, 50) + saltDot(72, 56) + saltDot(128, 52) +
        saltDot(138, 56) + saltDot(148, 50) + saltDot(66, 82) + saltDot(132, 82) +
        saltDot(56, 106) + saltDot(142, 106);
    } else if (kind === 'tinySalt') {
      s += saltDot(64, 56) + saltDot(136, 56);
    } else {
      s += saltDot(56, 54) + saltDot(70, 82) + saltDot(136, 54) + saltDot(130, 82);
    }
    if (kind === 'addWater') {
      s += rect(40, 78, 120, 70, '#93c5fd', null, 0, 4) +
        path('M58,24 Q64,34 62,48 M142,24 Q136,34 138,48', '#0284c7', 3);
    }
    /* Central ice-pop tube */
    s += rect(84, 52, 32, 86, TUBE, LINE, 1.6, 5) +
      rect(88, 60, 24, 72, BEAN, null, 0, 3) +
      rect(97, 24, 6, 48, stickCol, INK, 1.1, 2);
    return s;
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'frost') return rect(cx - 11, cy - 10, 22, 20, '#e2e8f0', LINE, 1.4, 3) + dot(cx - 4, cy - 2, 2.5, '#ffffff', ICE_B) + dot(cx + 4, cy + 3, 2.5, '#ffffff', ICE_B);
    if (kind === 'thermo') return rect(cx - 3, cy - 11, 6, 18, '#ffffff', LINE, 1.2, 3) + dot(cx, cy + 8, 4.5, RED, LINE);
    if (kind === 'pit') return rect(cx - 12, cy - 4, 24, 14, ICE, ICE_B, 1.3, 3) + path('M' + (cx - 6) + ',' + (cy - 4) + ' Q' + cx + ',' + (cy + 4) + ' ' + (cx + 6) + ',' + (cy - 4), BLUE, 1.6);
    if (kind === 'tap') return rect(cx - 11, cy - 6, 16, 12, WOOD_LT, INK, 1.2, 2) + path('M' + (cx + 5) + ',' + cy + ' H' + (cx + 11) + ' V' + (cy + 8), '#0284c7', 2.4);
    if (kind === 'tube') return rect(cx - 7, cy - 11, 14, 22, TUBE, LINE, 1.4, 3) + rect(cx - 4, cy - 8, 8, 16, BEAN, null, 0, 2);
    if (kind === 'brine') return rect(cx - 11, cy - 6, 22, 14, BRINE, BLUE, 1.3, 3);
    return dot(cx, cy, 8, '#cbd5e1', LINE);
  }

  /* ---------- Game 1: Colder or less cold? Answer places: [0, 1, 1, 2, 2, 0] ---------- */
  var BUCKET_OPTS = [
    q('Lạnh hơn', 'Colder'),
    q('Gần như vẫn thế', 'About the same'),
    q('Bớt lạnh', 'Less cold')
  ];
  var BUCKET_SHORT = [
    q('Lạnh hơn', 'Colder'),
    q('Vẫn thế', 'Same'),
    q('Bớt lạnh', 'Less cold')
  ];
  function g1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'bucket', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: BUCKET_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var BUCKET_CASES = [
    g1Case('g1', 'addSalt', 'Thêm muối', 'Add salt', 0,
      q('Giả sử rải thêm 0,5 kg muối vào thùng mẫu (5 kg đá, 1 kg muối). Sau 5 phút thùng lạnh hơn hay bớt lạnh?',
        'Suppose you sprinkle 0.5 kg more salt into the baseline bucket (5 kg ice, 1 kg salt). After 5 min: colder or less cold?'),
      q('Giả sử xuống khoảng −13 °C: thêm muối vào đá giúp hạ nhiệt độ hỗn hợp sâu hơn.',
        'Supposed: drops near −13 °C—adding more salt to the ice lowers the mixture temperature further.')),
    g1Case('g2', 'paintBucket', 'Sơn vỏ thùng', 'Paint bucket', 1,
      q('Giả sử sơn lại vỏ gỗ ngoài thùng từ màu nâu sang màu xanh dương, đá và muối giữ nguyên. Sau 5 phút thùng thế nào?',
        'Suppose you paint the wooden outer bucket blue while ice and salt stay equal. After 5 min: colder or less cold?'),
      q('Giả sử vẫn quanh −10 °C: màu sơn ngoài vỏ thùng không đổi cách đá và muối trộn bên trong.',
        'Supposed: stays near −10 °C—outer paint colour does not change how ice and salt mix inside.')),
    g1Case('g3', 'plasticStick', 'Đổi que kem', 'Swap stick', 1,
      q('Giả sử đổi que tre cắm trong ống kem sang que nhựa cùng cỡ, đá và muối ngoài thùng y hệt. Sau 5 phút thùng thế nào?',
        'Suppose you swap the bamboo pop stick for a plastic stick of the same size, keeping ice and salt equal. After 5 min?'),
      q('Giả sử vẫn quanh −10 °C: đổi chất liệu que cắm trong ống không đổi hỗn hợp đá muối bên ngoài.',
        'Supposed: stays near −10 °C—changing the stick material does not alter the salt-ice mixture outside.')),
    g1Case('g4', 'addWater', 'Đổ nước lã', 'Add tap water', 2,
      q('Giả sử đổ thêm hai ca nước lã vào thùng mẫu ngay từ đầu. Sau 5 phút thùng lạnh hơn hay bớt lạnh?',
        'Suppose you pour two mugs of plain tap water into the baseline bucket at the start. After 5 min: colder or less cold?'),
      q('Giả sử chỉ còn khoảng −4 °C: nước lã làm loãng nước muối và mang thêm nhiệt vào thùng.',
        'Supposed: only about −4 °C—plain water dilutes the brine and adds extra heat to the bucket.')),
    g1Case('g5', 'tinySalt', 'Rải ít muối', 'Pinch of salt', 2,
      q('Giả sử chỉ rải một nắm muối rất nhỏ thay vì 1 kg muối vào 5 kg đá. Sau 5 phút thùng lạnh hơn hay bớt lạnh?',
        'Suppose you sprinkle only a tiny pinch of salt instead of 1 kg onto the 5 kg of ice. After 5 min: colder or less cold?'),
      q('Giả sử chỉ khoảng −3 °C: quá ít muối nên nhiệt độ hỗn hợp không hạ sâu bằng thùng mẫu.',
        'Supposed: only near −3 °C—too little salt cannot drop the mixture temperature as far as baseline.')),
    g1Case('g6', 'crushIce', 'Đập đá nhỏ', 'Crush ice', 0,
      q('Giả sử đập 5 kg đá thật nhỏ vụn trước khi trộn với 1 kg muối. Sau 5 phút thùng lạnh hơn hay bớt lạnh?',
        'Suppose you crush the 5 kg of ice much finer before mixing with 1 kg of salt. After 5 min: colder or less cold?'),
      q('Giả sử xuống khoảng −12 °C: đá đập vụn trộn đều muối giúp thùng hạ nhiệt nhanh hơn trong 5 phút đầu.',
        'Supposed: drops near −12 °C—finely crushed ice mixed with salt cools the bucket faster in the first 5 min.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function g2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    g2Case('s1', [
      ['brine', 'Muối thấm qua vỏ', 'Salt leaked out'],
      ['frost', 'Hơi nước đông lại', 'Air vapour froze'],
      ['tap', 'Nước thùng rò ra', 'Tub water leaked']
    ], 1,
      q('Vỏ ngoài thùng kim loại đọng một lớp trắng mỏng như sương muối. Dấu này nói gì?',
        'A thin white frosty layer forms on the outside of a metal bucket. What does this clue say?'),
      q('Vách thùng lạnh dưới 0 °C làm hơi nước trong không khí bên ngoài bám vào và đông lại.',
        'The sub-zero wall cools water vapour from the outside air until it freezes on the surface.')),
    g2Case('s2', [
      ['thermo', 'Đá tan giữ 0 °C', 'Ice melts at 0 °C'],
      ['pit', 'Đá đã tan hết', 'All ice has melted'],
      ['brine', 'Đá chưa đủ lạnh', 'Ice is too warm']
    ], 0,
      q('Nhiệt kế cắm trong thùng chỉ có đá thường cứ đứng yên ở vạch 0 °C hoài. Dấu này nói gì?',
        'A thermometer in a plain-ice bucket stays stuck right at 0 °C. What does this clue say?'),
      q('Đá tinh khiết đang nóng chảy giữ nguyên mức 0 °C chứ không tự lạnh sâu hơn.',
        'Plain melting ice holds steady at 0 °C and cannot cool below that on its own.')),
    g2Case('s3', [
      ['pit', 'Muối làm tan nhanh', 'Salt melts it fast'],
      ['frost', 'Hạt muối đè lõm', 'Salt pressed it in'],
      ['tap', 'Chỗ ấy đá mỏng sẵn', 'Ice was thin there']
    ], 0,
      q('Chỗ rải muối trên mặt tảng đá nhanh chóng lõm thành hố trước các chỗ khác. Dấu này nói gì?',
        'Spots where salt sits on an ice block sink into pits first. What does this clue say?'),
      q('Muối làm phần đá ngay chỗ tiếp xúc nóng chảy nhanh hơn những chỗ không rắc muối.',
        'Salt speeds up melting right where grains touch the ice compared with unsalted spots.')),
    g2Case('s4', [
      ['tap', 'Đá vốn có muối', 'Ice had salt in it'],
      ['tube', 'Nước đậu rò ra', 'Bean drink leaked'],
      ['brine', 'Muối tan vào nước', 'Salt went in water']
    ], 2,
      q('Hứng nước chảy ra từ vòi đáy thùng, máy đo báo nước rất mặn. Dấu này nói gì?',
        'Water draining from the bottom tap tests very salty on a meter. What does this clue say?'),
      q('Muối đã tan vào nước do đá chảy ra tạo thành dung dịch nước muối ở đáy thùng.',
        'Salt dissolved into the meltwater to form a salty brine solution at the bottom.')),
    g2Case('s5', [
      ['pit', 'Đường dồn vô giữa', 'Sugar went inward'],
      ['thermo', 'Que tre giữ ấm', 'Stick keeps warm'],
      ['tube', 'Nhiệt đi qua vách', 'Heat exits at wall']
    ], 2,
      q('Rút thử ống kem sớm thấy lớp nước đậu sát thành ống cứng trước, giữa lõi còn lỏng. Dấu này nói gì?',
        'Checking a pop tube early shows the mix freezes at the wall first while the core stays liquid. What does this say?'),
      q('Nhiệt từ nước đậu truyền qua thành ống ra hỗn hợp đá muối lạnh bên ngoài nên sát vách đông trước.',
        'Heat flows from the drink through the tube wall to the cold salt-ice outside, freezing the rim first.')),
    g2Case('s6', [
      ['frost', 'Nước bớt mặn đi', 'Brine got weaker'],
      ['brine', 'Hết đá nóng chảy', 'No ice to melt'],
      ['tap', 'Muối toả nhiệt ra', 'Salt gave off heat']
    ], 1,
      q('Vớt bỏ hết cục đá vụn, chỉ giữ lại nước muối lạnh trong thùng thì thùng ấm dần lên. Dấu này nói gì?',
        'Scoop out every ice chunk and leave only cold brine, and the bucket steadily warms up. What does this say?'),
      q('Không còn cục đá để nóng chảy nên thùng không lấy thêm nhiệt được mà nhận nhiệt từ ngoài vào.',
        'With no ice left to melt, the bucket cannot absorb extra heat and warms from the room air.'))
  ];

  var GAMES = [
    {
      id: 'bucket', task: 'c8dk-t1',
      name: q('Thùng lạnh hơn hay bớt lạnh?', 'Colder or less cold?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với thùng mẫu (5 kg đá, 1 kg muối, sau 5 phút đo −10 °C). Con đoán thùng lạnh hơn hay bớt lạnh.',
        'All cases are supposed, changing one thing from baseline (5 kg ice, 1 kg salt, −10 °C after 5 min). Predict colder or less cold.'),
      cases: BUCKET_CASES
    },
    {
      id: 'sign', task: 'c8dk-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng dấu hiệu quan sát trên thùng cà rem rồi chọn một trong ba ý A, B, C.',
        'Read each observation on the ice-pop bucket, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawBucket(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += bucketPic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'colder' : c.answer === 1 ? 'same' : 'warmer';
      var redH = c.answer === 0 ? 22 : c.answer === 1 ? 46 : 74;
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 82 : 36;
      var barCol = c.answer === 0 ? BLUE : c.answer === 1 ? GREEN : HEAT;
      s += '<g class="found" data-state="' + st + '">' +
        thermo(300, 26, 86, redH) +
        rect(226, 134, 148, 24, '#ffffff', SLATE, 2, 6) +
        rect(226, 134, barW, 24, barCol, null, 0, 6, ' class="dk-bar"') +
        '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Lạnh / bớt?', 'Colder?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = BUCKET_SHORT[c.answer];
      var rCol = c.answer === 0 ? BLUE : c.answer === 1 ? GREEN : HEAT;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawSign(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(62, yc, row[0]) +
        KL.svg.t(219, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'bucket' ? drawBucket(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-salt-ice-w', '.c8dk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8dk .wk-seg{flex-wrap:wrap}.c8dk .wk-seg button{min-height:46px;min-width:48px}.c8dk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8dk'), redraw = [];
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

    var pic = KL.svg.create(400, 280, {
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
        var t = ['I', 'II', 'III', 'IV', 'V', 'VI'][i] + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      var c = now();
      pic.setAttribute('viewBox', c.game === 'bucket' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, BUCKET_CASES: BUCKET_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED
  };
  KL.registerWidget('c8-salt-ice/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
