/* Widget for b8-bird-chilli:
 * Two guess-first games (6 cases x 3 picks each, need 4 first-try right per game):
 *   1. "Chim ăn nhiều hơn hay ít hơn?" (fewer / about the same / more than 20 chillies/week;
 *      answers [1, 0, 0, 2, 2, 1])
 *   2. "Dấu này nói gì?" (match real observation to right inference;
 *      answers [0, 1, 1, 2, 2, 0])
 * All Game 1 numbers are made-up models (labelled "giả sử" on screen).
 * Palette: brown/cream small bird with short toothless beak, slender red bird's-eye chilli with
 * green stem, pale-yellow oval seed, grey mouse with round ears, green chilli bush, orange spice
 * dots (teaching only), brown soil. No fire in any animal's mouth. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', SLATE = '#64748b', BIRD = '#92400e', CREAM = '#fef3c7',
    BEAK = '#f59e0b', CHILLI = '#dc2626', CHILLI_D = '#991b1b', STEM = '#15803d',
    LEAF = '#22c55e', SEED = '#fde047', SEED_S = '#ca8a04', MOUSE = '#94a3b8',
    SPICE = '#f97316', SOIL = '#a16207', BLUE = '#1d4ed8', GREEN = '#15803d',
    RED = '#dc2626', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|km|m|phút|giờ|ngày|tuần|tháng|năm|trái|hạt|cây|con|lần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|km|m|min|minutes?|h|hours?|days?|weeks?|months?|yr|years?|chillies|seeds?|plants?|birds?|times?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || INK) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function rect(x, y, w, hh, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(hh) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw, extra) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + (extra || '') + '/>';
  }
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '" stroke-linejoin="round"' : '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7),
      GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }
  function lab(x, y, vi, en, fill, size) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return KL.svg.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }

  /* Reusable shapes following the lesson palette */
  function smallBird(x, y, scale, flip) {
    var s = scale || 1, f = flip ? -1 : 1;
    var tail = poly(r1(x - 16 * s * f) + ',' + r1(y + 2 * s) + ' ' + r1(x - 32 * s * f) + ',' + r1(y - 6 * s) + ' ' + r1(x - 28 * s * f) + ',' + r1(y + 8 * s), BIRD, INK, 1.5);
    var body = ellipse(x, y + 4 * s, 20 * s, 14 * s, BIRD, INK, 1.8);
    var belly = ellipse(x + 4 * s * f, y + 9 * s, 13 * s, 8 * s, CREAM);
    var head = dot(x + 16 * s * f, y - 9 * s, 11 * s, BIRD, INK, 1.8);
    var eye = dot(x + 20 * s * f, y - 11 * s, 2.3 * s, INK);
    var beak = poly(r1(x + 26 * s * f) + ',' + r1(y - 12 * s) + ' ' + r1(x + 36 * s * f) + ',' + r1(y - 8 * s) + ' ' + r1(x + 26 * s * f) + ',' + r1(y - 5 * s), BEAK, INK, 1.3);
    var legs = path('M' + r1(x - 3 * s * f) + ',' + r1(y + 17 * s) + ' V' + r1(y + 26 * s) +
      ' M' + r1(x + 5 * s * f) + ',' + r1(y + 17 * s) + ' V' + r1(y + 26 * s), INK, 1.8);
    return tail + body + belly + head + eye + beak + legs;
  }

  function chilliPod(x, y, scale, colour) {
    var s = scale || 1, c = colour || CHILLI, cs = colour === LEAF ? STEM : CHILLI_D;
    var stem = path('M' + r1(x) + ',' + r1(y - 18 * s) + ' Q' + r1(x - 3 * s) + ',' + r1(y - 26 * s) + ' ' + r1(x + 4 * s) + ',' + r1(y - 29 * s), STEM, 2.6 * s, ' stroke-linecap="round"');
    var cap = ellipse(x, y - 16 * s, 5.5 * s, 3 * s, STEM, INK, 1.1);
    var pod = '<path d="M' + r1(x - 5.5 * s) + ',' + r1(y - 15 * s) +
      ' C' + r1(x - 7 * s) + ',' + r1(y + 2 * s) + ' ' + r1(x - 3 * s) + ',' + r1(y + 14 * s) + ' ' + r1(x + 4 * s) + ',' + r1(y + 21 * s) +
      ' C' + r1(x + 6 * s) + ',' + r1(y + 11 * s) + ' ' + r1(x + 7 * s) + ',' + r1(y - 3 * s) + ' ' + r1(x + 5.5 * s) + ',' + r1(y - 15 * s) + ' Z" fill="' + c + '" stroke="' + cs + '" stroke-width="1.6"/>';
    return pod + cap + stem;
  }

  function chilliSeed(x, y, rx, ry) {
    return ellipse(x, y, rx || 6, ry || 4.2, SEED, SEED_S, 1.5);
  }

  function greyMouse(x, y, scale) {
    var s = scale || 1;
    var tail = path('M' + r1(x - 20 * s) + ',' + r1(y + 8 * s) + ' Q' + r1(x - 34 * s) + ',' + r1(y + 2 * s) + ' ' + r1(x - 32 * s) + ',' + r1(y - 8 * s), SLATE, 2.2 * s, ' stroke-linecap="round"');
    var body = ellipse(x, y + 6 * s, 21 * s, 13 * s, MOUSE, INK, 1.8);
    var ear1 = dot(x + 10 * s, y - 10 * s, 7 * s, MOUSE, INK, 1.6) + dot(x + 10 * s, y - 10 * s, 3.5 * s, '#fbcfe8');
    var ear2 = dot(x + 21 * s, y - 8 * s, 6.5 * s, MOUSE, INK, 1.6) + dot(x + 21 * s, y - 8 * s, 3 * s, '#fbcfe8');
    var head = ellipse(x + 19 * s, y + 4 * s, 11 * s, 8 * s, MOUSE, INK, 1.8);
    var eye = dot(x + 23 * s, y + 2 * s, 2 * s, INK);
    var nose = dot(x + 30 * s, y + 5 * s, 2.2 * s, '#ec4899');
    return tail + body + ear1 + head + ear2 + eye + nose;
  }

  function chilliBush(x, y, scale, nPods) {
    var s = scale || 1, n = nPods == null ? 4 : nPods;
    var soil = rect(x - 38 * s, y + 28 * s, 76 * s, 10 * s, SOIL, '#78350f', 1.4, 4);
    var trunk = path('M' + r1(x) + ',' + r1(y + 28 * s) + ' V' + r1(y + 6 * s), '#78350f', 4 * s);
    var crown = dot(x - 16 * s, y, 18 * s, LEAF, STEM, 1.6) +
      dot(x + 16 * s, y, 18 * s, LEAF, STEM, 1.6) +
      dot(x, y - 12 * s, 20 * s, LEAF, STEM, 1.6);
    var pos = [[-16, -4], [14, -6], [-4, -18], [4, 2], [-22, 6], [22, 6]];
    var pods = '';
    for (var i = 0; i < Math.min(n, pos.length); i++) {
      pods += chilliPod(x + pos[i][0] * s, y + pos[i][1] * s, 0.38 * s);
    }
    return soil + trunk + crown + pods;
  }

  function spiceDots(cx, cy) {
    return dot(cx - 10, cy - 6, 4.5, SPICE, '#c2410c', 1.2) +
      dot(cx + 6, cy - 10, 4, SPICE, '#c2410c', 1.2) +
      dot(cx + 12, cy + 4, 4.5, SPICE, '#c2410c', 1.2) +
      dot(cx - 4, cy + 8, 4, SPICE, '#c2410c', 1.2);
  }

  /* ---------- Game 1: answers [1, 0, 0, 2, 2, 1] ---------- */
  var G1_OPTS = [q('Ít hơn 20 trái', 'Fewer than 20'), q('Gần như vẫn thế', 'About the same'), q('Nhiều hơn 20 trái', 'More than 20')];
  var G1_CASES = [
    {
      id: 'b1', game: 'eat', icon: 'book', answer: 1, cnt: '~20', opts: G1_OPTS,
      tag: q('Đổi cuốn sổ', 'New notebook'),
      ask: q('Mô hình giả sử: trong 1 tuần chim ăn 20 trái ớt. Nếu chỉ đổi cuốn sổ ghi số trái thì sao?',
        'Made-up model: birds eat 20 chillies in 1 week. What if you only switch notebooks?'),
      why: q('Mô hình giả sử vẫn khoảng 20 trái: cuốn sổ ghi chép không đổi số lượt chim tới ăn.',
        'Made-up model stays about 20 chillies: the notebook does not change bird visits.')
    },
    {
      id: 'b2', game: 'eat', icon: 'net', answer: 0, cnt: '~10', opts: G1_OPTS,
      tag: q('Lưới nửa cây', 'Net half'),
      ask: q('Mô hình giả sử: bình thường chim ăn 20 trái mỗi tuần. Nếu trùm lưới kín phân nửa cây thì sao?',
        'Made-up model: normally birds eat 20 chillies a week. What if half the bush is netted?'),
      why: q('Mô hình giả sử còn khoảng 10 trái: lưới che kín khiến chim không với tới nửa số trái.',
        'Made-up model drops to about 10 chillies: netting blocks birds from reaching half the pods.')
    },
    {
      id: 'b3', game: 'eat', icon: 'rain', answer: 0, cnt: '~12', opts: G1_OPTS,
      tag: q('Mưa to dài', 'Heavy rain'),
      ask: q('Mô hình giả sử: tuần đó mưa to suốt mấy ngày nên chim ít ra kiếm ăn. Số trái chim ăn ra sao?',
        'Made-up model: heavy rain pours for days so birds forage less. What happens to pods eaten?'),
      why: q('Mô hình giả sử còn khoảng 12 trái: trời mưa lớn làm giảm số lượt chim bay tới cây.',
        'Made-up model drops to about 12 chillies: heavy rain cuts down bird visits to the bush.')
    },
    {
      id: 'b4', game: 'eat', icon: 'ripe', answer: 2, cnt: '~28', opts: G1_OPTS,
      tag: q('Thêm trái đỏ', 'More pods'),
      ask: q('Mô hình giả sử: tuần đó cây có thêm nhiều trái chín đỏ cùng lúc. Số trái chim ăn ra sao?',
        'Made-up model: that week many more red pods ripen at once. What happens to pods eaten?'),
      why: q('Mô hình giả sử lên khoảng 28 trái: nhiều trái chín đỏ dễ thấy nên chim tới mổ nhiều hơn.',
        'Made-up model rises to about 28 chillies: more bright red pods draw more feeding visits.')
    },
    {
      id: 'b5', game: 'eat', icon: 'perch', answer: 2, cnt: '~26', opts: G1_OPTS,
      tag: q('Thêm bụi đậu', 'Perch bush'),
      ask: q('Mô hình giả sử: ngoại trồng thêm bụi cây rậm bên cạnh cho chim đậu nghỉ. Số trái ăn ra sao?',
        'Made-up model: a leafy perch bush is planted right beside it for birds. What happens?'),
      why: q('Mô hình giả sử lên khoảng 26 trái: có chỗ đậu gần an toàn nên chim ghé ăn thường hơn.',
        'Made-up model rises to about 26 chillies: a safe perch nearby encourages more visits.')
    },
    {
      id: 'b6', game: 'eat', icon: 'tag', answer: 1, cnt: '~20', opts: G1_OPTS,
      tag: q('Bảng tên nhỏ', 'Small tag'),
      ask: q('Mô hình giả sử: chỉ cột lại cái bảng tên cây nhỏ dưới gốc, mọi thứ khác y nguyên thì sao?',
        'Made-up model: only re-tie the small plant name tag at the base, nothing else changes. Result?'),
      why: q('Mô hình giả sử vẫn khoảng 20 trái: bảng tên nhỏ dưới gốc không ảnh hưởng việc chim ăn.',
        'Made-up model stays about 20 chillies: a tiny tag at the base does not affect feeding.')
    }
  ];

  /* ---------- Game 2: answers [0, 1, 1, 2, 2, 0] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  var G2_CASES = [
    {
      id: 's1', game: 'sign', answer: 0, opts: OPT_ABC,
      rows: [
        ['bird', 'Chim không thấy rát', 'Birds feel no burn'],
        ['cold', 'Ớt đó hết chất cay', 'Pods lost all spice'],
        ['fast', 'Chim nuốt nhanh quá', 'Swallowed too fast']
      ],
      ask: q('Chim mổ ăn một trái ớt hiểm chín đỏ rồi thản nhiên mổ tiếp trái khác liền. Dấu này nói gì?',
        'A bird eats a ripe red chilli and calmly pecks the next pod right away. What does this show?'),
      why: q('Chim ăn liền nhiều trái mà không lắc đầu hay bỏ đi cho thấy chất cay không làm nó thấy rát.',
        'Pecking pod after pod calmly shows the spicy compound does not burn the bird.')
    },
    {
      id: 's2', game: 'sign', answer: 1, opts: OPT_ABC,
      rows: [
        ['therm', 'Nhiệt kế bị hỏng', 'Thermometer broke'],
        ['cool', 'Ớt không hề nóng', 'Chilli is not hot'],
        ['air', 'Gió thổi nguội ớt', 'Air cooled the pod']
      ],
      ask: q('Đặt nhiệt kế áp vô trái ớt chín đỏ thì số đo bằng đúng nhiệt độ trong phòng. Dấu này nói gì?',
        'A thermometer touching a red chilli reads the exact same as room air. What does this show?'),
      why: q('Trái ớt có nhiệt độ bằng môi trường xung quanh; cảm giác nóng rát chỉ do chất cay gây ra.',
        'Chillies sit at room temperature; the burning feeling comes from the spicy substance alone.')
    },
    {
      id: 's3', game: 'sign', answer: 1, opts: OPT_ABC,
      rows: [
        ['full', 'Chuột đang no bụng', 'Mouse is full'],
        ['mouse', 'Chất cay làm khó chịu', 'Spice bothers mice'],
        ['hard', 'Vỏ ớt quá cứng', 'Pod skin too hard']
      ],
      ask: q('Một con chuột chạy tới ngửi trái ớt cay rồi quay đầu bỏ đi không ăn. Dấu này nói gì?',
        'A mouse sniffs a hot chilli pod and quickly turns away without eating. What does this show?'),
      why: q('Giống người, bộ phận báo nóng ở chuột bị chất cay kích hoạt nên nó thấy khó chịu và tránh.',
        'Like humans, mice feel the burn from capsaicin, so the hot pod drives them away.')
    },
    {
      id: 's4', game: 'sign', answer: 2, opts: OPT_ABC,
      rows: [
        ['sweet', 'Màu đỏ làm trái ngọt', 'Red makes it sweet'],
        ['heavy', 'Trái đỏ nặng hơn lá', 'Red pod is heavier'],
        ['red', 'Dễ thấy giữa đám lá', 'Stands out in leaves']
      ],
      ask: q('Khi chín, trái ớt đổi từ màu xanh sang màu đỏ tươi nổi bật trên tán lá xanh. Dấu này nói gì?',
        'When ripe, chillies turn from green to bright red against green leaves. What does this mean?'),
      why: q('Màu đỏ tương phản mạnh với lá xanh giúp chim đang bay dễ nhận ra trái đã chín.',
        'Bright red contrasts sharply with green leaves so passing birds spot ripe pods easily.')
    },
    {
      id: 's5', game: 'sign', answer: 2, opts: OPT_ABC,
      rows: [
        ['soft', 'Hạt ớt rất mềm', 'Chilli seeds soft'],
        ['big', 'Chim chỉ ăn vỏ trái', 'Birds eat skin only'],
        ['seed', 'Hạt ít bị nghiền', 'Seeds stay whole']
      ],
      ask: q('Quan sát kĩ thấy mỏ chim nhỏ trơn láng, không có răng nên chim nuốt gọn trái ớt. Dấu này nói gì?',
        'Small birds have smooth toothless beaks and swallow chilli pods whole. What does this mean?'),
      why: q('Không có răng nhai nên hạt ớt nhỏ đi qua mỏ chim mà hầu như không bị nghiền nát.',
        'Without chewing teeth, tiny chilli seeds pass through the beak mostly intact.')
    },
    {
      id: 's6', game: 'sign', answer: 0, opts: OPT_ABC,
      rows: [
        ['hot', 'Như gặp vật nóng', 'Like touching heat'],
        ['cold', 'Miệng bị lạnh buốt', 'Mouth feels icy'],
        ['sick', 'Cơ thể bị cảm lạnh', 'Body caught a cold']
      ],
      ask: q('Khi con lỡ cắn miếng ớt cay thì mặt nóng bừng, đổ mồ hôi và chảy nước mắt. Dấu này nói gì?',
        'After biting a hot chilli, your face flushes, sweats and your eyes water. What does this show?'),
      why: q('Chất cay bật bộ phận báo nóng nên não hiểu nhầm miệng bị nóng và phản ứng như gặp vật nóng.',
        'Capsaicin triggers heat sensors, making the brain react as if your mouth touched something hot.')
    }
  ];

  var GAMES = [
    {
      id: 'eat', task: 'b8ch-t1',
      name: q('Chim ăn nhiều hơn hay ít hơn?', 'Do birds eat more or fewer?'),
      rule: q('Mọi ca đều giả sử, đổi đúng 1 thứ so với cây mẫu: trong 1 tuần chim ăn 20 trái. Con đoán số trái.',
        'All cases are made up, changing 1 thing from the baseline bush: birds eat 20 chillies in 1 week.'),
      cases: G1_CASES
    },
    {
      id: 'sign', task: 'b8ch-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng dấu hiệu thực tế quanh cây ớt rồi chọn một trong ba ý A, B, C.',
        'Read each real observation around the chilli bush, then pick Option A, B, or C.'),
      cases: G2_CASES
    }
  ];

  var NEED = 4;

  function drawEat(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    var left = '';
    if (c.icon === 'book') {
      left = chilliBush(84, 102, 0.9, 4) + rect(138, 44, 34, 42, '#fef3c7', AMBER, 1.8, 4) +
        path('M144,56 H166 M144,64 H166 M144,72 H160', INK, 1.6);
    } else if (c.icon === 'net') {
      left = chilliBush(100, 102, 0.95, 4) +
        rect(100, 62, 46, 66, 'rgba(148,163,184,0.35)', SLATE, 1.8, 4, ' stroke-dasharray="4 3"');
    } else if (c.icon === 'rain') {
      left = chilliBush(100, 112, 0.85, 4) +
        path('M64,34 L56,52 M88,30 L80,48 M112,34 L104,52 M136,30 L128,48', BLUE, 2.2, ' stroke-linecap="round"');
    } else if (c.icon === 'ripe') {
      left = chilliBush(100, 102, 0.98, 6);
    } else if (c.icon === 'perch') {
      left = chilliBush(74, 106, 0.82, 4) +
        dot(148, 102, 22, '#86efac', STEM, 1.6) + smallBird(148, 72, 0.65, true);
    } else {
      left = chilliBush(100, 100, 0.92, 4) + rect(120, 126, 26, 14, '#ffffff', SLATE, 1.5, 2);
    }
    s += left + path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        same(300, 108, '?', RED, 36);
    } else {
      var col = c.answer === 0 ? AMBER : (c.answer === 1 ? BLUE : GREEN);
      var pods = c.answer === 0 ? 2 : (c.answer === 1 ? 4 : 6);
      var row = '';
      for (var i = 0; i < pods; i++) {
        row += chilliPod(248 + (i % 3) * 52, 62 + Math.floor(i / 3) * 34, 0.6);
      }
      s += '<g class="found">' + row + same(300, 148, c.cnt, col, 24) + '</g>';
    }
    s += lab(100, 204, c.tag.vi, c.tag.en, INK);
    if (!done) {
      s += lab(300, 204, 'Chim ăn?', 'Eaten?', BLUE);
    } else {
      var rCol = c.answer === 0 ? AMBER : (c.answer === 1 ? BLUE : GREEN);
      var rLbl = c.answer === 0 ? q('Ít hơn 20', 'Under 20') : c.answer === 1 ? q('Như cũ', 'Same') : q('Hơn 20', 'Over 20');
      s += '<g class="found">' + lab(300, 204, rLbl.vi, rLbl.en, rCol) + '</g>';
    }
    return s;
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'bird' || kind === 'fast' || kind === 'big') return smallBird(cx - 2, cy, 0.42);
    if (kind === 'mouse' || kind === 'full') return greyMouse(cx - 3, cy, 0.42);
    if (kind === 'seed' || kind === 'soft') return chilliSeed(cx, cy, 7, 5);
    if (kind === 'therm' || kind === 'cool' || kind === 'hot' || kind === 'cold') return rect(cx - 4, cy - 10, 8, 20, '#ffffff', SLATE, 1.5, 4) + dot(cx, cy + 7, 4, RED);
    if (kind === 'red' || kind === 'sweet' || kind === 'heavy') return chilliPod(cx, cy, 0.42);
    return dot(cx, cy, 7, SPICE, '#c2410c', 1.4);
  }

  function drawSign(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(20, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(54, yc, row[0]) +
        KL.svg.t(214, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(376, yc) : crossMark(376, yc, 7);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'eat' ? drawEat(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-bird-chilli-w', '.b8ch .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ch .wk-seg{flex-wrap:wrap}.b8ch .wk-seg button{min-height:46px;min-width:48px}.b8ch .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ch'), redraw = [];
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
      var c = now();
      pic.setAttribute('viewBox', c.game === 'eat' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, G1_CASES: G1_CASES, G2_CASES: G2_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      smallBird: smallBird, chilliPod: chilliPod, chilliSeed: chilliSeed,
      greyMouse: greyMouse, chilliBush: chilliBush, spiceDots: spiceDots,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-bird-chilli/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
