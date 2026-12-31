/* Widget for b8-fig-wasp: two guess-first games in one mount.
 * Game 0: Ong vào trái nhiều hơn hay ít hơn? (6 cases, answers [2, 0, 0, 1, 1, 2])
 * Game 1: Dấu này nói gì? (6 cases, answers [0, 2, 2, 1, 1, 0])
 * Every baseline number and scenario count is explicitly supposed (giả sử). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', SLATE = '#64748b',
    PEEL = '#22c55e', PEEL_ST = '#15803d',
    FLESH = '#fbcfe8', HOLLOW = '#fff1f2', FLOWER = '#db2777',
    TRUNK = '#92400e', SEED = '#78350f', POLLEN = '#facc15',
    WING = '#cbd5e1', RAIN = '#38bdf8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cây|con|trái|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (trees?|wasps?|figs?|times?)(?![a-z])/g, '$1\u00a0$2');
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

  function figCut(cx, cy, r, opts) {
    var o = opts || {};
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + PEEL + '" stroke="' + PEEL_ST + '" stroke-width="2"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 6) + '" fill="' + FLESH + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 14) + '" fill="' + HOLLOW + '"/>';
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      var x1 = (cx + Math.cos(a) * (r - 14)).toFixed(1), y1 = (cy + Math.sin(a) * (r - 14)).toFixed(1);
      var x2 = (cx + Math.cos(a) * (r - 20)).toFixed(1), y2 = (cy + Math.sin(a) * (r - 20)).toFixed(1);
      s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + FLOWER + '" stroke-width="2"/>';
    }
    if (o.closed) {
      s += '<line x1="' + (cx - 6) + '" y1="' + (cy + r - 2) + '" x2="' + (cx + 6) + '" y2="' + (cy + r - 2) + '" stroke="' + PEEL_ST + '" stroke-width="4"/>';
    } else {
      s += '<rect x="' + (cx - 4) + '" y="' + (cy + r - 12) + '" width="8" height="14" fill="' + HOLLOW + '"/>';
    }
    if (o.seeds) {
      s += '<circle cx="' + (cx - 8) + '" cy="' + (cy - 6) + '" r="3" fill="' + SEED + '"/>' +
        '<circle cx="' + (cx + 9) + '" cy="' + (cy - 4) + '" r="3" fill="' + SEED + '"/>' +
        '<circle cx="' + cx + '" cy="' + (cy + 8) + '" r="3" fill="' + SEED + '"/>' +
        '<circle cx="' + (cx - 6) + '" cy="' + (cy + 7) + '" r="3" fill="' + SEED + '"/>';
    }
    return s;
  }

  function wasp(cx, cy, wings) {
    var s = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="5.5" ry="3.2" fill="' + INK + '"/>';
    if (wings !== false) {
      s += '<ellipse cx="' + (cx - 2) + '" cy="' + (cy - 4) + '" rx="4" ry="2" fill="' + WING + '" stroke="' + SLATE + '" stroke-width="0.8"/>' +
        '<ellipse cx="' + (cx + 2) + '" cy="' + (cy - 4) + '" rx="4" ry="2" fill="' + WING + '" stroke="' + SLATE + '" stroke-width="0.8"/>';
    }
    return s;
  }

  function miniTree(cx, cy) {
    return rect(cx - 4, cy, 8, 22, TRUNK) +
      '<circle cx="' + cx + '" cy="' + (cy - 8) + '" r="16" fill="' + PEEL + '" stroke="' + PEEL_ST + '" stroke-width="1.4"/>';
  }

  function drawG1(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'storm') {
      s += figCut(200, 68, 38) +
        '<path d="M110,24 L98,46 M140,22 L128,44 M270,22 L258,44 M300,26 L288,48 M124,62 L112,84 M284,60 L272,82" stroke="' + RAIN + '" stroke-width="2.6"/>';
      s += lab(200, 144, 'mưa to gió lớn mấy ngày', 'heavy rain and wind', BLUE, 22);
    } else if (kind === 'nearbyHatch') {
      s += miniTree(112, 74) + figCut(278, 68, 36) +
        wasp(166, 56) + wasp(188, 66) + wasp(210, 52) + wasp(226, 72);
      s += lab(200, 144, 'cây kế bên vừa nở lứa ong', 'neighbour fig releases wasps', GREEN, 22);
    } else if (kind === 'thirtyTrees') {
      s += miniTree(92, 74) + miniTree(146, 68) + miniTree(200, 74) + miniTree(254, 68) + miniTree(308, 74);
      s += lab(200, 144, 'quanh đó có 30 cây sung', '30 fig trees nearby', GREEN, 22);
    } else if (kind === 'nameTag') {
      s += rect(178, 28, 44, 86, TRUNK, '#78350f', 1.6, 4) +
        rect(182, 54, 36, 22, '#ffffff', SLATE, 1.4, 3) +
        '<circle cx="166" cy="48" r="9" fill="' + PEEL + '" stroke="' + PEEL_ST + '" stroke-width="1.4"/>' +
        '<circle cx="234" cy="64" r="9" fill="' + PEEL + '" stroke="' + PEEL_ST + '" stroke-width="1.4"/>';
      s += lab(200, 144, 'treo bảng tên lên thân cây', 'small name tag on trunk', SLATE, 22);
    } else if (kind === 'otherCounter') {
      s += figCut(154, 68, 34) +
        '<circle cx="258" cy="48" r="14" fill="#fed7aa" stroke="' + SLATE + '" stroke-width="1.5"/>' +
        '<path d="M236,98 Q258,72 280,98" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="1.5"/>';
      s += lab(200, 144, 'đổi người đếm, cùng cách', 'different counter, same way', BLUE, 22);
    } else {
      s += figCut(200, 68, 38, { closed: true }) + wasp(200, 118);
      s += lab(200, 144, 'lỗ đáy đã khép mới đếm', 'count after slit closed', AMBER, 22);
    }

    if (revealed) {
      var res = {
        storm: ['≈ 4 con (ít hơn)', '≈ 4 wasps (fewer)', AMBER],
        nearbyHatch: ['≈ 22 con (nhiều hơn)', '≈ 22 wasps (more)', GREEN],
        thirtyTrees: ['≈ 20 con (nhiều hơn)', '≈ 20 wasps (more)', GREEN],
        nameTag: ['≈ 12 con (như cũ)', '≈ 12 wasps (same)', BLUE],
        otherCounter: ['≈ 12 con (như cũ)', '≈ 12 wasps (same)', BLUE],
        closedSlit: ['0 con vào thêm (ít hơn)', '0 more enter (fewer)', AMBER]
      }[kind];
      s += '<g class="found">' +
        rect(14, 180, 372, 46, '#f8fafc', res[2], 2, 8) +
        lab(200, 200, res[0], res[1], res[2], 22) +
        '</g>';
    } else {
      s += lab(200, 200, 'so với 12 con mẫu?', 'vs 12-wasp baseline?', RED, 22);
    }
    return s;
  }

  function drawG2(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'exitHole') {
      s += '<circle cx="200" cy="68" r="38" fill="#fb7185" stroke="#be123c" stroke-width="2"/>' +
        '<circle cx="214" cy="62" r="6" fill="' + INK + '"/>';
      s += lab(200, 144, 'trái chín có lỗ tròn trên vỏ', 'small round hole in skin', RED, 22);
    } else if (kind === 'shedWings') {
      s += figCut(200, 62, 36) +
        '<ellipse cx="192" cy="108" rx="6" ry="2.6" fill="' + WING + '" stroke="' + SLATE + '" stroke-width="1"/>' +
        '<ellipse cx="208" cy="110" rx="6" ry="2.6" fill="' + WING + '" stroke="' + SLATE + '" stroke-width="1"/>';
      s += lab(200, 144, 'mấy cánh tí hon ngay lỗ đáy', 'tiny wings at bottom slit', BLUE, 22);
    } else if (kind === 'pinkThreads') {
      s += figCut(200, 68, 40);
      s += lab(200, 144, 'ngàn sợi hồng quay vào giữa', 'tiny threads face inside', FLOWER, 22);
    } else if (kind === 'crunchy') {
      s += figCut(200, 68, 40, { seeds: true });
      s += lab(200, 144, 'ăn trái chín thấy lạo xạo', 'ripe fig feels crunchy', SEED, 22);
    } else if (kind === 'parasite') {
      s += '<circle cx="186" cy="70" r="36" fill="' + PEEL + '" stroke="' + PEEL_ST + '" stroke-width="2"/>' +
        '<ellipse cx="236" cy="50" rx="7" ry="4" fill="#d97706" stroke="' + INK + '" stroke-width="1"/>' +
        '<line x1="230" y1="54" x2="198" y2="70" stroke="' + INK + '" stroke-width="2"/>';
      s += lab(200, 144, 'ong ngoài chọc ống xuyên vỏ', 'wasp pokes tube from outside', AMBER, 22);
    } else {
      s += rect(80, 86, 240, 26, '#cbd5e1', SLATE, 1.5, 4) +
        '<line x1="200" y1="86" x2="200" y2="48" stroke="' + GREEN + '" stroke-width="3"/>' +
        '<ellipse cx="188" cy="56" rx="12" ry="6" fill="' + PEEL + '"/>' +
        '<ellipse cx="212" cy="56" rx="12" ry="6" fill="' + PEEL + '"/>';
      s += lab(200, 144, 'phân chim trên tường mọc cây', 'fig sprout on wall', GREEN, 22);
    }

    if (revealed) {
      var ans = {
        exitHole: ['A: ong đục đường bay ra', 'A: wasps chewed exit hole', GREEN],
        shedWings: ['C: ong cái vừa chen vào', 'C: female squeezed inside', GREEN],
        pinkThreads: ['C: đó là hoa sung', 'C: those are fig flowers', GREEN],
        crunchy: ['B: nhiều hoa thành hạt', 'B: flowers became seeds', GREEN],
        parasite: ['B: đẻ ké, không thụ phấn', 'B: lays eggs, no pollen', GREEN],
        birdWall: ['A: chim đem hạt tới', 'A: birds carried seeds', GREEN]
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

  var G1_OPTS = [q('Nhiều hơn', 'More'), q('Gần như vẫn thế', 'Almost the same'), q('Ít hơn', 'Fewer')];
  var G2_OPTS = [q('A', 'A'), q('B', 'B'), q('C', 'C')];

  var GAMES = [
    {
      id: 'wasps', task: 'b8sg-t1',
      name: q('Ong vào trái nhiều hơn hay ít hơn?', 'Do more or fewer wasps enter the fig?'),
      rule: q('Cây mẫu giả sử: trái non mở lỗ, trời mát gió nhẹ, quanh đó có 10 cây sung, trung bình 12 ong cái vào mỗi trái. Đoán mức mới.',
        'Supposed baseline: young figs opening slits, mild breeze, 10 nearby fig trees, 12 female wasps per fig on average. Guess the new count.'),
      cases: [
        { id: 'g1-0', game: 'wasps', kind: 'storm', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử đúng mấy ngày trái non mở lỗ thì mưa to gió lớn suốt.', 'Suppose heavy rain and strong wind last all through the days the slit opens.'),
          why: q('Khoảng 4 con: ong sung rất bé nên mưa gió lớn làm ít con bay tới được.', 'About 4 wasps: tiny fig wasps struggle to fly in storms, so fewer arrive.') },
        { id: 'g1-1', game: 'wasps', kind: 'nearbyHatch', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử đúng lúc trái mở lỗ thì cây sung kế bên có lứa ong vừa bay ra.', 'Suppose a neighbouring fig tree releases a fresh wave of wasps right then.'),
          why: q('Khoảng 22 con: có sẵn nhiều ong cái mới bay ra ở rất gần nên vào nhiều hơn.', 'About 22 wasps: many newly emerged females nearby reach the opening figs.') },
        { id: 'g1-2', game: 'wasps', kind: 'thirtyTrees', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử quanh khu đó có 30 cây sung thay vì chỉ có 10 cây.', 'Suppose there are 30 fig trees in the area instead of 10.'),
          why: q('Khoảng 20 con: nhiều cây sung hơn nuôi được đông ong sung hơn quanh vùng.', 'About 20 wasps: more fig trees support a larger wasp population nearby.') },
        { id: 'g1-3', game: 'wasps', kind: 'nameTag', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử người ta treo một tấm bảng tên nhỏ lên thân cây sung.', 'Suppose someone hangs a small name sign on the fig tree trunk.'),
          why: q('Vẫn khoảng 12 con: tấm bảng nhỏ trên thân không làm đổi lượng ong vào trái.', 'Still about 12 wasps: a small sign on the trunk does not change wasp entry.') },
        { id: 'g1-4', game: 'wasps', kind: 'otherCounter', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử đổi sang một người khác đếm nhưng vẫn giữ đúng cách đếm cũ.', 'Suppose another person counts the wasps using the exact same method.'),
          why: q('Vẫn khoảng 12 con: đổi người đếm cùng cách không làm đổi số ong trong trái.', 'Still about 12 wasps: changing who counts the same way leaves the count unchanged.') },
        { id: 'g1-5', game: 'wasps', kind: 'closedSlit', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử đợi tới lúc lỗ ở đáy trái đã khép kín mới bắt đầu đếm ong vào thêm.', 'Suppose we wait until the bottom slit has closed before counting new arrivals.'),
          why: q('0 con vào thêm: lỗ đáy đã khép kín nên ong cái bên ngoài không chen vào được.', '0 more enter: once the bottom slit closes, outside females cannot squeeze in.') }
      ]
    },
    {
      id: 'clue', task: 'b8sg-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc dấu hiệu trên trái sung hoặc bờ tường rồi chọn cách giải thích hợp lí nhất (A, B hay C).',
        'Read the clue on a fig or wall and pick the most reasonable explanation (A, B, or C).'),
      cases: [
        { id: 'g2-0', game: 'clue', kind: 'exitHole', opts: G2_OPTS, answer: 0,
          ask: q('Vỏ trái sung chín có một lỗ tròn nhỏ xuyên ra ngoài. A: ong bên trong đã đục đường bay ra. B: trái bị nắng làm nứt. C: nước mưa nhỏ thủng vỏ.',
            'A ripe fig skin has a neat small round hole. A: wasps inside chewed an exit tunnel. B: sunlight cracked it. C: raindrops punched the skin.'),
          why: q('A: ong đực không cánh đục lỗ xuyên vỏ để lứa ong cái mới chui ra bay đi.', 'A: wingless male wasps chew a tunnel through the skin so new females can fly out.') },
        { id: 'g2-1', game: 'clue', kind: 'shedWings', opts: G2_OPTS, answer: 2,
          ask: q('Ngay miệng lỗ ở đáy trái non có mấy cái cánh tí hon rơi lại. A: trái mọc lông trắng. B: bụi hoa gió thổi tới. C: ong cái vừa chen qua lỗ vào trong.',
            'Tiny wings sit right at the bottom slit of a young fig. A: the fig grew white hairs. B: windblown dust. C: a female wasp just squeezed inside.'),
          why: q('C: khe ở đáy trái rất hẹp nên ong cái thường rụng luôn cánh khi chen vào.', 'C: the bottom slit is so tight that female wasps often lose their wings squeezing in.') },
        { id: 'g2-2', game: 'clue', kind: 'pinkThreads', opts: G2_OPTS, answer: 2,
          ask: q('Bổ đôi trái sung thấy cả ngàn sợi li ti xếp dày quay vào lòng rỗng. A: rễ mọc ngược vào ruột. B: tơ nhện giăng kín. C: đó chính là các bông hoa sung.',
            'Cutting a fig shows thousands of tiny threads facing the hollow centre. A: inward roots. B: spider silk. C: those are the fig flowers.'),
          why: q('C: trái sung là cái túi kín chứa cả ngàn bông hoa tí hon mọc quay vào trong.', 'C: a fig is a closed pouch lined inside with thousands of tiny flowers.') },
        { id: 'g2-3', game: 'clue', kind: 'crunchy', opts: G2_OPTS, answer: 1,
          ask: q('Ăn trái sung chín thấy lạo xạo trong miệng. A: cát bám từ mặt đất. B: nhiều bông hoa bên trong đã thành hạt. C: vỏ trái hoá thành sạn.',
            'Eating a ripe fig feels crunchy. A: soil sand inside. B: many inner flowers turned into seeds. C: skin turned to grit.'),
          why: q('B: những hoa nhận phấn mà không có trứng ong lớn lên thành rất nhiều hạt nhỏ.', 'B: pollinated flowers without wasp eggs develop into many crunchy little seeds.') },
        { id: 'g2-4', game: 'clue', kind: 'parasite', opts: G2_OPTS, answer: 1,
          ask: q('Một con ong khác đậu ngoài vỏ, chọc cái ống dài xuyên vào trong. A: nó giúp mở lỗ đáy. B: loài ong khác đẻ ké, không đem phấn cho hoa. C: nó hút nhựa cho cây lớn.',
            'Another wasp sits outside and pokes a long tube through the skin. A: it opens the slit. B: another species lays eggs without bringing pollen. C: it helps the tree grow.'),
          why: q('B: loài ong khác không chui qua lỗ mà đẻ ké từ ngoài vỏ nên không thụ phấn cho hoa.', 'B: that outsider lays eggs through the skin without entering or bringing pollen.') },
        { id: 'g2-5', game: 'clue', kind: 'birdWall', opts: G2_OPTS, answer: 0,
          ask: q('Trên kẽ bờ tường cũ chỗ có phân chim mọc lên cây sung con. A: chim ăn trái sung đã đem hạt tới đây. B: gió thổi cả trái sung lên tường. C: gạch tường tự mọc cây.',
            'A tiny fig sapling sprouts from bird droppings on an old wall. A: a bird ate figs and carried seeds here. B: wind blew a whole fig up. C: bricks grew it.'),
          why: q('A: chim ăn trái sung chín, hạt nhỏ đi qua ruột vẫn nảy mầm ở chỗ có phân chim.', 'A: birds eat ripe figs and drop intact seeds that sprout on walls.') }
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
    KL.ui.addStyle('b8-fig-wasp-w', '.b8sg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8sg .wk-seg{flex-wrap:wrap}.b8sg .wk-seg button{min-height:46px;min-width:48px}.b8sg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8sg'), redraw = [];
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
  KL.registerWidget('b8-fig-wasp/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
