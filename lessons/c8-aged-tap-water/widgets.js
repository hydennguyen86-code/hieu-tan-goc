/* Widget for c8-aged-tap-water: two guess-first games in one mount.
 * Game 0: Chlorine còn nhiều hơn hay ít hơn? (6 cases, answers [0, 1, 1, 2, 2, 0])
 * Game 1: Dấu này nói gì? (6 cases, answers [1, 0, 0, 2, 2, 1])
 * Every baseline number and scenario level is explicitly supposed (giả sử). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', SLATE = '#64748b',
    BUCKET = '#cbd5e1', BUCKET_ST = '#475569',
    WATER = '#bae6fd', WATER_ST = '#0284c7',
    CL = '#86efac', CL_ST = '#15803d',
    FISH = '#f97316', FISH_ST = '#c2410c',
    PINK_DARK = '#ec4899', PINK_PALE = '#fce7f3';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg\/L|lít|giờ|tuần|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg\/L|L|h|weeks?|times?)(?![a-z])/g, '$1\u00a0$2');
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

  function clDot(cx, cy) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="' + CL + '" stroke="' + CL_ST + '" stroke-width="1.3"/>';
  }

  function fish(cx, cy) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="14" ry="7" fill="' + FISH + '" stroke="' + FISH_ST + '" stroke-width="1.3"/>' +
      '<polygon points="' + (cx - 12) + ',' + cy + ' ' + (cx - 21) + ',' + (cy - 6) + ' ' + (cx - 21) + ',' + (cy + 6) + '" fill="' + FISH + '" stroke="' + FISH_ST + '" stroke-width="1.2"/>';
  }

  function strip(x, y, dark) {
    return rect(x, y, 16, 48, '#ffffff', SLATE, 1.4, 3) +
      rect(x + 2, y + 32, 12, 12, dark ? PINK_DARK : PINK_PALE, SLATE, 1, 2);
  }

  function bucketScene(opts) {
    var o = opts || {};
    var fillB = o.red ? '#fca5a5' : BUCKET;
    var stB = o.red ? '#b91c1c' : BUCKET_ST;
    var s = '<polygon points="132,38 268,38 254,114 146,114" fill="' + fillB + '" stroke="' + stB + '" stroke-width="2"/>' +
      '<polygon points="138,54 262,54 250,110 150,110" fill="' + WATER + '" stroke="' + WATER_ST + '" stroke-width="1.2"/>';
    if (o.lid) {
      s += rect(126, 28, 148, 10, '#64748b', INK, 1.4, 4);
    }
    if (o.bubbles) {
      s += '<line x1="200" y1="106" x2="200" y2="26" stroke="' + SLATE + '" stroke-width="2"/>' +
        '<circle cx="192" cy="92" r="3.5" fill="#ffffff" stroke="' + WATER_ST + '" stroke-width="1"/>' +
        '<circle cx="206" cy="78" r="4" fill="#ffffff" stroke="' + WATER_ST + '" stroke-width="1"/>' +
        '<circle cx="196" cy="64" r="3.5" fill="#ffffff" stroke="' + WATER_ST + '" stroke-width="1"/>';
    }
    if (o.dots === 'many') {
      s += clDot(164, 72) + clDot(188, 88) + clDot(214, 70) + clDot(236, 92) + clDot(176, 98) + clDot(226, 82);
    } else if (o.dots === 'mid') {
      s += clDot(174, 78) + clDot(206, 92) + clDot(228, 74);
    } else if (o.dots === 'few') {
      s += clDot(200, 86);
    }
    if (o.escape) {
      s += '<path d="M174,50 Q168,36 176,22 M224,50 Q230,36 222,22" fill="none" stroke="' + CL_ST + '" stroke-width="2.2" stroke-dasharray="4,3"/>';
    }
    if (o.slime) {
      s += '<path d="M140,60 L150,108 M260,60 L250,108" fill="none" stroke="' + GREEN + '" stroke-width="5"/>';
    }
    if (o.strip) {
      s += strip(286, 48, o.strip === 'dark');
    }
    return s;
  }

  function drawG1(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'closedLid') {
      s += bucketScene({ lid: true, dots: revealed ? 'many' : 'mid' });
      s += lab(200, 144, 'đậy nắp kín suốt 12 giờ', 'lid sealed for 12 h', RED, 22);
    } else if (kind === 'redBucket') {
      s += bucketScene({ red: true, dots: 'mid', escape: true });
      s += lab(200, 144, 'đổi sang thùng nhựa đỏ', 'swap to red bucket', SLATE, 22);
    } else if (kind === 'otherFriend') {
      s += bucketScene({ dots: 'mid', strip: 'pale' });
      s += lab(200, 144, 'bạn khác thử cùng que', 'friend tests same strip', BLUE, 22);
    } else if (kind === 'airPump') {
      s += bucketScene({ bubbles: true, dots: revealed ? 'few' : 'mid', escape: true });
      s += lab(200, 144, 'bật máy sục khí 12 giờ', 'air pump on for 12 h', WATER_ST, 22);
    } else if (kind === 'wait24h') {
      s += bucketScene({ dots: revealed ? 'few' : 'mid', escape: true });
      s += lab(200, 144, 'để thoáng 1 ngày đêm', 'stand 1 full day', GREEN, 22);
    } else {
      s += bucketScene({ dots: revealed ? 'many' : 'mid', escape: true });
      s += lab(200, 144, 'mới để có 4 giờ đã thử', 'tested after only 4 h', AMBER, 22);
    }

    if (revealed) {
      var res = {
        closedLid: ['≈ 0,7 mg/L (nhiều hơn)', '≈ 0.7 mg/L (more)', AMBER],
        redBucket: ['≈ 0,4 mg/L (như cũ)', '≈ 0.4 mg/L (same)', BLUE],
        otherFriend: ['≈ 0,4 mg/L (như cũ)', '≈ 0.4 mg/L (same)', BLUE],
        airPump: ['≈ 0,15 mg/L (ít hơn)', '≈ 0.15 mg/L (less)', GREEN],
        wait24h: ['≈ 0,2 mg/L (ít hơn)', '≈ 0.2 mg/L (less)', GREEN],
        only4h: ['≈ 0,65 mg/L (nhiều hơn)', '≈ 0.65 mg/L (more)', AMBER]
      }[kind];
      s += '<g class="found">' +
        rect(14, 180, 372, 46, '#f8fafc', res[2], 2, 8) +
        lab(200, 200, res[0], res[1], res[2], 22) +
        '</g>';
    } else {
      s += lab(200, 200, 'so với 0,4 mg/L mẫu?', 'vs 0.4 mg/L baseline?', RED, 22);
    }
    return s;
  }

  function drawG2(kind, revealed) {
    var s = '<rect width="400" height="244" rx="16" fill="#f1f5f9"/>';
    if (kind === 'poolSmell') {
      s += bucketScene({ dots: 'many', escape: true });
      s += lab(200, 144, 'mở vòi có mùi hồ bơi', 'strong pool smell at tap', BLUE, 22);
    } else if (kind === 'cloudyGlass') {
      s += rect(154, 32, 92, 82, WATER, WATER_ST, 1.8, 6) +
        '<circle cx="176" cy="96" r="3" fill="#ffffff"/><circle cx="198" cy="88" r="3.5" fill="#ffffff"/>' +
        '<circle cx="220" cy="92" r="3" fill="#ffffff"/><circle cx="188" cy="68" r="3.5" fill="#ffffff"/>' +
        '<circle cx="212" cy="60" r="3" fill="#ffffff"/><circle cx="200" cy="48" r="3" fill="#ffffff"/>';
      s += lab(200, 144, 'đục rồi trong từ đáy lên', 'cloudy, clears bottom up', SLATE, 22);
    } else if (kind === 'paleStrip') {
      s += strip(142, 44, true) + strip(242, 44, false) +
        KL.svg.arrow(172, 68, 228, 68, AMBER, 3);
      s += lab(200, 144, 'hôm qua hồng -> nay trắng', 'pink yesterday -> pale', AMBER, 22);
    } else if (kind === 'totalVsFree') {
      s += strip(142, 44, false) + strip(242, 44, true);
      s += lab(200, 144, 'tự do trắng · tổng hồng', 'free pale · total pink', RED, 22);
    } else if (kind === 'greenSlime') {
      s += bucketScene({ slime: true });
      s += lab(200, 144, 'để 2 tuần có nhớt xanh', 'green slime after 2 wk', GREEN, 22);
    } else {
      s += rect(116, 36, 168, 76, WATER, BUCKET_ST, 2, 6) +
        fish(176, 54) + fish(232, 56) +
        '<circle cx="194" cy="44" r="3" fill="#ffffff"/><circle cx="250" cy="46" r="3" fill="#ffffff"/>';
      s += lab(200, 144, 'châm nước mới: cá ngoi', 'new water: fish at top', RED, 22);
    }

    if (revealed) {
      var ans = {
        poolSmell: ['B: chlorine đang bay ra', 'B: chlorine escaping', GREEN],
        cloudyGlass: ['A: bọt khí đang nổi lên', 'A: tiny air bubbles rise', GREEN],
        paleStrip: ['A: chlorine đã giảm nhiều', 'A: chlorine dropped a lot', GREEN],
        totalVsFree: ['C: nước có chloramine', 'C: water has chloramine', GREEN],
        greenSlime: ['C: hết chlorine, rêu mọc', 'C: no chlorine, algae grew', GREEN],
        fishGasp: ['B: nước mới hại mang cá', 'B: new water hurts gills', GREEN]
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

  var G1_OPTS = [q('Còn nhiều hơn', 'More left'), q('Gần như vẫn thế', 'Almost the same'), q('Còn ít hơn', 'Less left')];
  var G2_OPTS = [q('A', 'A'), q('B', 'B'), q('C', 'C')];

  var GAMES = [
    {
      id: 'level', task: 'c8nq-t1',
      name: q('Chlorine còn nhiều hơn hay ít hơn?', 'Is more or less chlorine left?'),
      rule: q('Thùng mẫu giả sử: 40 lít nước máy có 0,8 mg/L, mở nắp để yên trong nhà 12 giờ thì còn 0,4 mg/L. Đoán mức mới.',
        'Supposed baseline: 40 L tap water at 0.8 mg/L, open bucket indoors 12 h leaves 0.4 mg/L. Guess the new level.'),
      cases: [
        { id: 'g1-0', game: 'level', kind: 'closedLid', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử đậy nắp thùng thật kín suốt 12 giờ thay vì mở nắp.', 'Suppose the bucket lid is sealed tight for all 12 h instead of open.'),
          why: q('Khoảng 0,7 mg/L, cao hơn hẳn mức 0,4 mg/L mẫu.', 'About 0.7 mg/L, well above the 0.4 mg/L baseline.') },
        { id: 'g1-1', game: 'level', kind: 'redBucket', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử đổi từ thùng nhựa xanh sang thùng nhựa đỏ cùng kích cỡ.', 'Suppose we swap the blue plastic bucket for an identical red one.'),
          why: q('Vẫn khoảng 0,4 mg/L: màu vỏ thùng không làm đổi tốc độ thoát chlorine.', 'Still about 0.4 mg/L: bucket colour does not change chlorine loss.') },
        { id: 'g1-2', game: 'level', kind: 'otherFriend', opts: G1_OPTS, answer: 1,
          ask: q('Giả sử nhờ một bạn khác nhúng cùng loại que thử vào đúng giờ thứ 12.', 'Suppose another friend dips the same brand of test strip at hour 12.'),
          why: q('Vẫn khoảng 0,4 mg/L: người cầm que khác nhau nhưng nước và giờ đo không đổi.', 'Still about 0.4 mg/L: a different person dipping does not change the water.') },
        { id: 'g1-3', game: 'level', kind: 'airPump', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử bật máy sục khí cho nước cuộn đều suốt 12 giờ.', 'Suppose an air pump bubbles and stirs the water for all 12 h.'),
          why: q('Khoảng 0,15 mg/L, thấp hơn mức 0,4 mg/L mẫu.', 'About 0.15 mg/L, lower than the 0.4 mg/L model.') },
        { id: 'g1-4', game: 'level', kind: 'wait24h', opts: G1_OPTS, answer: 2,
          ask: q('Giả sử để thùng mở nắp yên một ngày đêm mới nhúng que thử.', 'Suppose the open bucket stands a full day before testing.'),
          why: q('Khoảng 0,2 mg/L: thời gian để thoáng dài gấp đôi nên chlorine giảm sâu hơn.', 'About 0.2 mg/L: twice as much open standing time lowers chlorine further.') },
        { id: 'g1-5', game: 'level', kind: 'only4h', opts: G1_OPTS, answer: 0,
          ask: q('Giả sử mới để thùng mở nắp có 4 giờ đã đem que ra thử.', 'Suppose we test the open bucket after only 4 h.'),
          why: q('Khoảng 0,65 mg/L: thời gian chờ ngắn nên chlorine mới kịp giảm một ít.', 'About 0.65 mg/L: a short wait leaves most of the chlorine still in water.') }
      ]
    },
    {
      id: 'clue', task: 'c8nq-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc dấu hiệu ở thùng nước hoặc hồ cá rồi chọn cách giải thích hợp lí nhất (A, B hay C).',
        'Read the bucket or aquarium clue and pick the most reasonable explanation (A, B, or C).'),
      cases: [
        { id: 'g2-0', game: 'clue', kind: 'poolSmell', opts: G2_OPTS, answer: 1,
          ask: q('Vừa mở vòi nước máy chảy mạnh đã nghe mùi hắc như ở hồ bơi. A: đường ống bị rỉ sét. B: chlorine đang thoát ra khỏi nước. C: nước có nhiều đất cát.',
            'Opening the tap hard gives a sharp swimming-pool smell. A: rusty pipes. B: chlorine is escaping from the water. C: muddy sand in water.'),
          why: q('B: dòng chảy mạnh khuấy nước làm chlorine tan trong nước thoát nhanh ra không khí.', 'B: strong flow stirs the water and frees dissolved chlorine into the air.') },
        { id: 'g2-1', game: 'clue', kind: 'cloudyGlass', opts: G2_OPTS, answer: 0,
          ask: q('Li nước máy mới rót đục như sữa rồi trong dần từ đáy lên sau vài chục giây. A: bọt khí li ti đang nổi lên. B: bột vôi chìm xuống đáy. C: chlorine kết tủa trắng.',
            'A freshly poured glass looks milky then clears from the bottom up. A: tiny air bubbles rising. B: lime powder sinking. C: white chlorine crystals.'),
          why: q('A: nước trong ống chịu áp suất cao chứa nhiều khí hoà tan, rót ra tạo bọt khí nổi lên.', 'A: pressurised tap water releases tiny air bubbles that float upward and clear.') },
        { id: 'g2-2', game: 'clue', kind: 'paleStrip', opts: G2_OPTS, answer: 0,
          ask: q('Que thử hôm qua lên hồng đậm, hôm nay nhúng vào thùng đó gần như trắng. A: chlorine đã giảm nhiều. B: nước trở nên mặn hơn. C: que thử bị ướt mưa.',
            'Yesterday’s strip turned dark pink; today’s strip in that bucket stays nearly white. A: chlorine dropped a lot. B: water got salty. C: strip got rained on.'),
          why: q('A: màu hồng trên que nhạt đi chứng tỏ nồng độ chlorine trong thùng đã giảm mạnh.', 'A: a much paler pink pad shows the chlorine level has fallen sharply.') },
        { id: 'g2-3', game: 'clue', kind: 'totalVsFree', opts: G2_OPTS, answer: 2,
          ask: q('Que chlorine tự do không lên màu, nhưng que chlorine tổng vẫn lên hồng đậm. A: nước hoàn toàn sạch hoá chất. B: nước thiếu muối khoáng. C: nước có chloramine.',
            'Free-chlorine strip stays white, yet total-chlorine strip turns dark pink. A: water has zero chemicals. B: water lacks minerals. C: water contains chloramine.'),
          why: q('C: chloramine không hiện trên que tự do mà chỉ lộ rõ khi đo bằng que chlorine tổng.', 'C: chloramine shows up on total-chlorine tests even when free chlorine reads zero.') },
        { id: 'g2-4', game: 'clue', kind: 'greenSlime', opts: G2_OPTS, answer: 2,
          ask: q('Thùng nước máy để hở hai tuần có lớp nhớt xanh bám quanh thành. A: nhựa thùng phai màu xanh. B: chlorine biến thành tảo. C: hết chlorine nên rong rêu mọc được.',
            'An open tap-water bucket left two weeks grows green slime on walls. A: bucket dye leaked. B: chlorine turned into algae. C: chlorine is gone so algae grew.'),
          why: q('C: khi không còn chlorine diệt khuẩn, vi sinh vật và rong rêu dễ phát triển trong nước.', 'C: once disinfecting chlorine is gone, microbes and algae grow easily.') },
        { id: 'g2-5', game: 'clue', kind: 'fishGasp', opts: G2_OPTS, answer: 1,
          ask: q('Vừa châm nước mới vào hồ thì đàn cá đồng loạt ngoi lên mặt thở gấp. A: cá vui mừng vì nước mới. B: trong nước mới có thứ làm hại mang cá. C: cá đòi ăn thêm cám.',
            'Right after adding new water, fish rush to the surface gasping. A: fish are happy with fresh water. B: something in the new water harms their gills. C: fish want food.'),
          why: q('B: chlorine hay chloramine làm tổn thương mang mỏng khiến cá khó lấy oxygen.', 'B: chlorine or chloramine irritates delicate gills so fish struggle to breathe.') }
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
    KL.ui.addStyle('c8-aged-tap-water-w', '.c8nq .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8nq .wk-seg{flex-wrap:wrap}.c8nq .wk-seg button{min-height:46px;min-width:48px}.c8nq .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8nq'), redraw = [];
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
  KL.registerWidget('c8-aged-tap-water/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
