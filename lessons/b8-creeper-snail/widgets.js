/* Widget for b8-creeper-snail: two guess-first games in one mount.
 * Game 0: Ốc dừng cao hơn hay thấp hơn? (6 cases, answers [1, 2, 2, 0, 0, 1])
 * Game 1: Dấu này nói gì? (6 cases, answers [0, 1, 1, 2, 2, 0])
 * Every baseline number and scenario height is explicitly supposed (giả sử). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', SLATE = '#64748b',
    TRUNK = '#78350f', TRUNK_ST = '#451a03',
    MUD = '#d6c7b2', MUD_ST = '#a8a29e',
    WATER = '#bae6fd', WATER_ST = '#0284c7',
    SNAIL = '#d97706', SNAIL_ST = '#92400e',
    PIPE = '#cbd5e1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|giờ|phút|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|h|min|times?)(?![a-z])/g, '$1\u00a0$2');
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

  function snail(cx, cy, opts) {
    var o = opts || {};
    var s = '<polygon points="' + (cx - 12) + ',' + (cy - 6) + ' ' + (cx + 12) + ',' + (cy - 2) + ' ' + (cx + 12) + ',' + (cy + 2) + ' ' + (cx - 12) + ',' + (cy + 6) + '" fill="' + SNAIL + '" stroke="' + SNAIL_ST + '" stroke-width="1.4"/>';
    s += '<line x1="' + (cx - 4) + '" y1="' + (cy - 4) + '" x2="' + (cx - 4) + '" y2="' + (cy + 4) + '" stroke="' + TRUNK_ST + '" stroke-width="1.1"/>';
    s += '<line x1="' + (cx + 3) + '" y1="' + (cy - 3) + '" x2="' + (cx + 3) + '" y2="' + (cy + 3) + '" stroke="' + TRUNK_ST + '" stroke-width="1.1"/>';
    if (o.dot) s += '<circle cx="' + (cx - 5) + '" cy="' + cy + '" r="3" fill="' + o.dot + '" stroke="' + INK + '" stroke-width="0.8"/>';
    if (o.chipped) s += '<polygon points="' + (cx - 12) + ',' + (cy - 4) + ' ' + (cx - 6) + ',' + cy + ' ' + (cx - 12) + ',' + (cy + 4) + '" fill="' + MUD + '"/>';
    if (o.claws) {
      s += '<path d="M' + (cx - 12) + ',' + (cy - 2) + ' Q' + (cx - 20) + ',' + (cy - 8) + ' ' + (cx - 18) + ',' + (cy - 12) + '" fill="none" stroke="' + RED + '" stroke-width="2"/>';
      s += '<path d="M' + (cx - 12) + ',' + (cy + 2) + ' Q' + (cx - 20) + ',' + (cy + 8) + ' ' + (cx - 18) + ',' + (cy + 12) + '" fill="none" stroke="' + RED + '" stroke-width="2"/>';
    }
    return s;
  }

  function trunkScene(opts) {
    var o = opts || {};
    var s = rect(24, 96, 352, 22, MUD, MUD_ST, 1.2, 4);
    var fillT = o.pipe ? PIPE : TRUNK;
    var stT = o.pipe ? SLATE : TRUNK_ST;
    if (!o.pipe) {
      s += '<path d="M188,82 Q164,90 156,104 M212,82 Q236,90 244,104" fill="none" stroke="' + TRUNK + '" stroke-width="4"/>';
    }
    s += rect(184, 14, 32, 86, fillT, stT, 1.8, 3);
    if (o.tideY) {
      s += '<line x1="36" y1="' + o.tideY + '" x2="364" y2="' + o.tideY + '" stroke="' + WATER_ST + '" stroke-width="2" stroke-dasharray="6,4"/>';
    }
    if (o.mudLineY) {
      s += '<line x1="184" y1="' + o.mudLineY + '" x2="216" y2="' + o.mudLineY + '" stroke="' + MUD_ST + '" stroke-width="5"/>';
    }
    if (o.slime) {
      s += '<path d="M200,96 L200,48" fill="none" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="4,3"/>';
    }
    if (o.snailY) s += snail(200, o.snailY, { dot: o.dot });
    return s;
  }

  function drawG1(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'dotColour') {
      s += trunkScene({ tideY: 66, snailY: 42, dot: '#fde047' });
      s += lab(200, 138, 'chấm sơn trắng -> vàng', 'white dot -> yellow', AMBER, 22);
    } else if (kind === 'low20') {
      s += trunkScene({ tideY: 84 });
      s += lab(200, 138, 'nước sắp lên chỉ 20 cm', 'tide rises only 20 cm', BLUE, 22);
    } else if (kind === 'neap5') {
      s += trunkScene({ tideY: 91 });
      s += lab(200, 138, 'nước kém: lên 5 cm', 'neap tide: 5 cm only', BLUE, 22);
    } else if (kind === 'spring80') {
      s += trunkScene({ tideY: 50 });
      s += lab(200, 138, 'nước rong: lên 80 cm', 'spring tide: 80 cm', WATER_ST, 22);
    } else if (kind === 'lowSpot75') {
      s += trunkScene({ tideY: 54 });
      s += lab(200, 138, 'chỗ trũng: nước lên 75 cm', 'low spot: 75 cm tide', WATER_ST, 22);
    } else {
      s += trunkScene({ pipe: true, tideY: 66 });
      s += lab(200, 138, 'thay thân bằng ống nhựa', 'plastic pipe same spot', SLATE, 22);
    }

    if (revealed) {
      var res = {
        dotColour: ['≈ 100 cm (như cũ)', '≈ 100 cm (same)', BLUE],
        low20: ['≈ 60 cm (thấp hơn)', '≈ 60 cm (lower)', GREEN],
        neap5: ['≈ 45 cm (thấp hơn)', '≈ 45 cm (lower)', GREEN],
        spring80: ['≈ 120 cm (cao hơn)', '≈ 120 cm (higher)', AMBER],
        lowSpot75: ['≈ 115 cm (cao hơn)', '≈ 115 cm (higher)', AMBER],
        pipe: ['≈ 100 cm (như cũ)', '≈ 100 cm (same)', BLUE]
      }[kind];
      s += '<g class="found">' +
        rect(20, 180, 360, 46, '#f8fafc', res[2], 2, 8) +
        lab(200, 200, res[0], res[1], res[2], 22) +
        '</g>';
    } else {
      s += lab(200, 200, 'so với mức 100 cm mẫu?', 'vs 100 cm baseline?', RED, 22);
    }
    return s;
  }

  function drawG2(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'slimeTrail') {
      s += trunkScene({ slime: true, snailY: 42 });
      s += lab(200, 138, 'vệt nhớt dẫn lên con ốc', 'slime trail up to snail', BLUE, 22);
    } else if (kind === 'mudTracks') {
      s += rect(24, 24, 352, 88, MUD, MUD_ST, 1.4, 8);
      s += '<path d="M64,54 Q110,38 156,64 Q202,86 254,52 Q296,34 334,70" fill="none" stroke="' + TRUNK + '" stroke-width="2.2"/>';
      s += '<path d="M88,82 Q146,66 198,86 Q256,98 312,78" fill="none" stroke="' + TRUNK + '" stroke-width="2"/>';
      s += lab(200, 138, 'bùn đầy rãnh ngoằn ngoèo', 'winding mud trails', AMBER, 22);
    } else if (kind === 'chippedShell') {
      s += rect(24, 24, 352, 88, MUD, MUD_ST, 1.4, 8);
      s += snail(200, 68, { chipped: true });
      s += lab(200, 138, 'vỏ bể miếng ở miệng', 'chipped shell lip on mud', RED, 22);
    } else if (kind === 'mudBand') {
      s += trunkScene({ mudLineY: 52 });
      s += lab(200, 138, 'ngấn bùn ngang 70 cm', 'mud band at 70 cm', SLATE, 22);
    } else if (kind === 'hermit') {
      s += rect(24, 24, 352, 88, MUD, MUD_ST, 1.4, 8);
      s += snail(206, 68, { claws: true });
      s += lab(200, 138, 'hai càng nhỏ thò ra vỏ', 'two small claws in shell', RED, 22);
    } else {
      s += trunkScene({ snailY: 48 });
      s += lab(200, 138, 'miệng khép kín, dính cứng', 'shut tight, glued firm', GREEN, 22);
    }

    if (revealed) {
      var ans = {
        slimeTrail: ['A: ốc vừa bò lên', 'A: climbed from mud', GREEN],
        mudTracks: ['B: ốc ăn lúc ròng', 'B: grazed at low tide', GREEN],
        chippedShell: ['B: bị cua kẹp vỏ', 'B: cracked by crab', GREEN],
        mudBand: ['C: nước lên 70 cm', 'C: tide hit 70 cm', GREEN],
        hermit: ['C: ốc mượn hồn', 'C: hermit crab', GREEN],
        gluedTight: ['A: dính nhớt nghỉ', 'A: glued and resting', GREEN]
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

  var G1_OPTS = [q('Cao hơn', 'Higher'), q('Gần như vẫn thế', 'Almost the same'), q('Thấp hơn', 'Lower')];
  var G2_OPTS = [q('A', 'A'), q('B', 'B'), q('C', 'C')];

  var GAMES = [
    {
      id: 'height', task: 'b8cl-t1',
      name: q('Ốc dừng cao hơn hay thấp hơn?', 'Does the snail stop higher or lower?'),
      rule: q('Lần mẫu giả sử: nước sắp lên 60 cm, ốc dừng ở 100 cm trên thân cây. Đoán mức dừng mới.',
        'Supposed baseline: tide rises to 60 cm, snail stops at 100 cm. Guess the new stop height.'),
      cases: [
        { id: 'g1-0', game: 'height', kind: 'dotColour', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử chỉ đổi chấm sơn đánh dấu trên vỏ ốc từ màu trắng sang màu vàng.', 'Suppose only the paint dot on the shell changes from white to yellow.'),
          why: q('Vẫn khoảng 100 cm: màu chấm sơn không đổi mực nước hay chỗ dừng của ốc.', 'Still about 100 cm: paint colour does not change tide or stop height.') },
        { id: 'g1-1', game: 'height', kind: 'low20', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử hôm nay con nước sắp lên chỉ cao 20 cm thay vì 60 cm.', 'Suppose today’s incoming tide rises only 20 cm instead of 60 cm.'),
          why: q('Khoảng 60 cm: nước lên thấp hơn nên ốc dừng thấp hơn mẫu.', 'About 60 cm: a lower tide means the snail stops lower.') },
        { id: 'g1-2', game: 'height', kind: 'neap5', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử ngày nước kém, thuỷ triều chỉ dâng lên gốc cây có 5 cm.', 'Suppose on a neap tide, water rises only 5 cm up the trunk.'),
          why: q('Khoảng 45 cm: mực nước dâng rất thấp nên ốc không cần leo cao tới 100 cm.', 'About 45 cm: a tiny tide needs a much shorter climb than 100 cm.') },
        { id: 'g1-3', game: 'height', kind: 'spring80', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử ngày nước rong, con nước sắp dâng lên tới 80 cm trên thân cây.', 'Suppose on a spring tide, water rises up to 80 cm on the trunk.'),
          why: q('Khoảng 120 cm: nước dâng cao hơn nên ốc dừng cao hơn mức mẫu.', 'About 120 cm: a higher tide pushes the stop height higher.') },
        { id: 'g1-4', game: 'height', kind: 'lowSpot75', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử dời ốc sang thân cây ở chỗ trũng hơn (nước lên 75 cm), sau khi ốc đã quen chỗ.', 'Suppose the snail is moved to a lower spot (75 cm tide) after getting used to it.'),
          why: q('Khoảng 115 cm: khi đã quen chỗ trũng nước lên cao hơn, ốc leo cao hơn mẫu.', 'About 115 cm: once adjusted to the deeper spot, it stops higher.') },
        { id: 'g1-5', game: 'height', kind: 'pipe', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử thay thân đước bằng một ống nhựa dựng thẳng đúng ngay chỗ đó, nước vẫn lên 60 cm.', 'Suppose a vertical plastic pipe replaces the trunk at the same 60 cm tide spot.'),
          why: q('Vẫn khoảng 100 cm: nghiên cứu cho thấy ốc leo cả ống nhựa tới mức tương tự.', 'Still about 100 cm: studies show snails climb plastic pipes to a similar height.') }
      ]
    },
    {
      id: 'clue', task: 'b8cl-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc dấu vết ở bãi đước rồi chọn cách giải thích hợp lí nhất (A, B hay C).',
        'Read the mangrove clue and pick the most reasonable explanation (A, B, or C).'),
      cases: [
        { id: 'g2-0', game: 'clue', kind: 'slimeTrail', opts: G2_OPTS, answer: 0,
          ask: q('Trên thân đước có một vệt nhớt khô kéo thẳng từ dưới lên tới con ốc. A: ốc đã bò lên từ dưới bùn. B: cây đước chảy nhựa. C: nước mưa tạo vệt.',
            'A dry slime streak runs up the trunk to a snail. A: the snail climbed up from mud. B: mangrove sap leaked. C: rainwater left a streak.'),
          why: q('A: ốc tiết chất nhầy khi bò, để lại vệt nhớt khô dọc đường đi lên.', 'A: snails secrete mucus as they crawl, leaving a dry trail behind.') },
        { id: 'g2-1', game: 'clue', kind: 'mudTracks', opts: G2_OPTS, answer: 1,
          ask: q('Mặt bùn quanh gốc đước đầy các rãnh nhỏ ngoằn ngoèo lúc nước rút. A: rễ cây tự vẽ rãnh. B: ốc vừa bò kiếm ăn lúc nước ròng. C: gió thổi thành đường tròn.',
            'Mud around roots is covered with winding tiny grooves at low tide. A: roots carved them. B: snails crawled to graze at low tide. C: wind blew circles.'),
          why: q('B: lúc nước ròng ốc xuống bùn bò tìm tảo và mùn bã, để lại nhiều rãnh nhỏ.', 'B: at low tide snails graze on mud algae and detritus, leaving winding trails.') },
        { id: 'g2-2', game: 'clue', kind: 'chippedShell', opts: G2_OPTS, answer: 1,
          ask: q('Một vỏ ốc rỗng nằm dưới bùn bị bể mẻ một miếng ngay ở miệng vỏ. A: ốc tự cắn vỡ để lớn. B: có con vật đã kẹp bể vỏ để ăn. C: nắng làm vỏ tự nứt.',
            'An empty shell on the mud has a chipped mouth edge. A: snail broke it to grow. B: a predator cracked it to eat. C: sun cracked the edge.'),
          why: q('B: cua và loài ăn thịt thường kẹp bể mép miệng vỏ để kéo thịt ốc ra.', 'B: crabs and predators often chip the shell lip to pull the snail out.') },
        { id: 'g2-3', game: 'clue', kind: 'mudBand', opts: G2_OPTS, answer: 2,
          ask: q('Quanh thân cây đước có ngấn bùn nằm ngang cao 70 cm so với mặt bãi. A: ốc bôi bùn lên thân. B: cây mọc cao từng khúc. C: nước triều từng dâng lên tới đó.',
            'A horizontal mud ring wraps the trunk 70 cm above the mudflat. A: snails smeared mud. B: tree grew in bands. C: tide water once rose that high.'),
          why: q('C: bùn phù sa theo nước triều bám vào vỏ cây ở đúng mực nước cao nhất.', 'C: silt carried by high tide sticks to bark right at the peak water level.') },
        { id: 'g2-4', game: 'clue', kind: 'hermit', opts: G2_OPTS, answer: 2,
          ask: q('Một vỏ ốc len nằm dưới bãi có hai cái càng nhỏ thò ra rồi bò đi nhanh. A: ốc len mới mọc càng. B: ốc len đang lột xác. C: ốc mượn hồn đang ở nhờ vỏ trống.',
            'A creeper shell on the mud pokes out two small claws and scuttles fast. A: snail grew claws. B: snail is moulting. C: a hermit crab is using the empty shell.'),
          why: q('C: khi vỏ ốc bỏ trống, ốc mượn hồn thường chui vào làm nhà di động.', 'C: hermit crabs frequently move into empty snail shells for shelter.') },
        { id: 'g2-5', game: 'clue', kind: 'gluedTight', opts: G2_OPTS, answer: 0,
          ask: q('Ốc bám yên trên thân cây, miệng vỏ khép kín, chạm nhẹ thấy dính cứng. A: ốc đang nghỉ, dính bằng nhớt khô. B: vỏ bị đóng băng. C: rễ cây quấn chặt vỏ.',
            'A snail sits still on bark, shell mouth shut tight and stuck firm. A: resting, glued with dry mucus. B: shell froze solid. C: tree roots gripped it.'),
          why: q('A: lên tới chỗ dừng, ốc tiết nhớt dán chặt vỏ vào thân và rút vào trong chờ nước rút.', 'A: at its stop height, the snail glues its shell with mucus and withdraws until ebb.') }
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
    KL.ui.addStyle('b8-creeper-snail-w', '.b8cl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8cl .wk-seg{flex-wrap:wrap}.b8cl .wk-seg button{min-height:46px;min-width:48px}.b8cl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8cl'), redraw = [];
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
  KL.registerWidget('b8-creeper-snail/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
