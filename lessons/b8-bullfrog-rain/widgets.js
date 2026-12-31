/* Widget: b8-bullfrog-rain/lab — Phòng thử ễnh ương sau mưa (hai trò đoán trước) */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#d97706', LINE = '#334155', SLATE = '#64748b',
    BROWN = '#92400e', STRIPE = '#f59e0b', SAC = '#fef08a',
    WATER = '#bae6fd', WATER_ST = '#0284c7', SOIL = '#a16207';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|con|lần|giờ|ngày|tuần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|frogs?|times?|h|days?|weeks?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  function lab(x, y, vi, en, fill, size) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }
  function ell(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  }
  function circ(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }

  function frog(cx, cy, sc, opts) {
    var o = opts || {};
    var rx = 18 * sc, ry = 13 * sc;
    if (o.puff) { rx *= 1.3; ry *= 1.25; }
    var s = ell(cx - rx * 0.65, cy + ry * 0.65, 6 * sc, 4 * sc, BROWN, INK, 1.2) +
      ell(cx + rx * 0.65, cy + ry * 0.65, 6 * sc, 4 * sc, BROWN, INK, 1.2) +
      ell(cx, cy, rx, ry, BROWN, INK, 1.5) +
      path('M' + (cx - rx * 0.7) + ',' + (cy - ry * 0.25) + ' Q' + cx + ',' + (cy - ry * 0.7) + ' ' + (cx + rx * 0.7) + ',' + (cy - ry * 0.25), STRIPE, 3 * sc) +
      path('M' + (cx - rx * 0.7) + ',' + (cy + ry * 0.25) + ' Q' + cx + ',' + (cy + ry * 0.55) + ' ' + (cx + rx * 0.7) + ',' + (cy + ry * 0.25), STRIPE, 2.5 * sc) +
      circ(cx - rx * 0.45, cy - ry * 0.6, 3.2 * sc, '#ffffff', INK, 1.1) +
      circ(cx + rx * 0.45, cy - ry * 0.6, 3.2 * sc, '#ffffff', INK, 1.1) +
      circ(cx - rx * 0.45, cy - ry * 0.6, 1.5 * sc, INK) +
      circ(cx + rx * 0.45, cy - ry * 0.6, 1.5 * sc, INK);
    if (o.sac) s += circ(cx, cy + ry * 0.85, 11 * sc, SAC, AMBER, 1.6);
    return s;
  }

  function rainDrops(xs, y0) {
    var s = '';
    xs.forEach(function (x) { s += path('M' + x + ',' + y0 + ' L' + (x - 4) + ',' + (y0 + 14), '#2563eb', 2.4); });
    return s;
  }

  function sceneBase(opts) {
    var o = opts || {};
    var s = rect(14, 16, 372, 118, '#f8fafc', '#cbd5e1', 1.4, 10) +
      rect(14, 96, 372, 38, SOIL, INK, 1.3, 6);
    if (o.puddle) s += ell(200, 104, o.bigPuddle ? 120 : 88, 22, WATER, WATER_ST, 1.8);
    if (o.extraPond) {
      s += ell(132, 104, 68, 18, WATER, WATER_ST, 1.8) +
        ell(274, 104, 68, 18, WATER, WATER_ST, 1.8);
    }
    if (o.rain) s += rainDrops(o.heavy ? [70, 105, 140, 175, 210, 245, 280, 315, 345] : [110, 165, 220, 275], 28);
    if (o.fence) s += rect(300, 48, 66, 48, '#38bdf8', INK, 1.4, 4);
    if (o.clipboard) {
      s += rect(308, 42, 46, 52, '#ffffff', INK, 1.5, 4) +
        path('M318,58 H344 M318,70 H344 M318,82 H338', SLATE, 2);
    }
    if (o.calendar) s += rect(302, 38, 60, 50, '#ffffff', RED, 1.5, 4) + rect(302, 38, 60, 14, RED, RED, 1);
    return s;
  }

  function drawG1(ci, revealed) {
    var s = '<rect width="400" height="206" rx="16" fill="#f1f5f9"/>';
    if (ci === 0) s += sceneBase({});
    else if (ci === 1) s += sceneBase({ puddle: true, bigPuddle: true, rain: true, heavy: true });
    else if (ci === 2) s += sceneBase({ extraPond: true, rain: true });
    else if (ci === 3) s += sceneBase({ puddle: true, rain: true, fence: true });
    else if (ci === 4) s += sceneBase({ puddle: true, rain: true, clipboard: true });
    else s += sceneBase({ puddle: true, rain: true, calendar: true });

    if (revealed) {
      var col = (ci === 1 || ci === 2) ? GREEN : (ci === 3 || ci === 4 ? BLUE : RED);
      var viLbl = (ci === 1 || ci === 2) ? 'nhiều con kêu hơn' : (ci === 3 || ci === 4 ? 'vẫn cỡ 40 con' : 'ít con kêu hơn');
      var enLbl = (ci === 1 || ci === 2) ? 'more frogs call' : (ci === 3 || ci === 4 ? 'still ~40 frogs' : 'fewer frogs call');
      if (ci === 1 || ci === 2) {
        s += frog(135, 96, 0.8, { sac: true }) + frog(200, 92, 0.85, { sac: true }) + frog(265, 96, 0.8, { sac: true });
      } else if (ci === 3 || ci === 4) {
        s += frog(172, 96, 0.8, { sac: true }) + frog(228, 96, 0.8, { sac: true });
      } else {
        s += frog(200, 114, 0.7, {});
      }
      s += '<g class="found">' +
        lab(200, 174, viLbl, enLbl, col, 22) +
        '</g>';
    } else {
      s += lab(200, 172, 'kêu nhiều, như cũ, hay ít?', 'more, same, or fewer?', INK, 22);
    }
    return s;
  }

  function drawG2(ci, revealed) {
    var s = '<rect width="400" height="206" rx="16" fill="#f1f5f9"/>' +
      rect(14, 16, 372, 118, '#f8fafc', '#cbd5e1', 1.4, 10);
    if (ci === 0) {
      s += ell(200, 108, 92, 18, WATER, WATER_ST, 1.6) + frog(200, 82, 1.15, { sac: true });
    } else if (ci === 1) {
      s += ell(200, 88, 118, 30, WATER, WATER_ST, 1.8);
      [[160, 82], [174, 88], [188, 80], [202, 86], [216, 82], [230, 88], [194, 94], [210, 94]].forEach(function (pt) {
        s += circ(pt[0], pt[1], 3.2, INK, '#94a3b8', 1.2);
      });
    } else if (ci === 2) {
      s += rect(14, 68, 372, 66, SOIL, INK, 1.3, 6) +
        ell(200, 92, 24, 14, '#451a03', INK, 1.6);
    } else if (ci === 3) {
      s += ell(200, 88, 118, 30, WATER, WATER_ST, 1.8);
      [[156, 82], [192, 92], [224, 80], [244, 94]].forEach(function (pt) {
        s += circ(pt[0], pt[1], 4, INK) + path('M' + (pt[0] + 4) + ',' + pt[1] + ' Q' + (pt[0] + 12) + ',' + (pt[1] - 4) + ' ' + (pt[0] + 18) + ',' + pt[1], INK, 1.8);
      });
    } else if (ci === 4) {
      s += rect(14, 96, 372, 38, SOIL, INK, 1.3, 6) +
        path('M110,92 L240,42 L268,54 L138,104 Z', '#78350f', 1.8, '#d6b38c') +
        frog(226, 98, 0.9, {});
    } else {
      s += rect(14, 96, 372, 38, SOIL, INK, 1.3, 6) +
        frog(212, 86, 1.05, { puff: true }) +
        path('M112,72 L176,84', '#78350f', 3.2);
    }
    if (revealed) {
      var tags = [
        q('con đực đang kêu', 'male calling'),
        q('đêm qua có đẻ trứng', 'eggs laid last night'),
        q('chỗ vùi mình trước', 'burrow from before'),
        q('trứng đã nở nòng nọc', 'eggs hatched'),
        q('tránh chỗ khô nóng', 'avoiding dry heat'),
        q('nó đang tự vệ', 'defending itself')
      ];
      s += '<g class="found">' +
        lab(200, 174, tags[ci].vi, tags[ci].en, GREEN, 22) +
        '</g>';
    } else {
      s += lab(200, 172, 'dấu này cho biết điều gì?', 'what does this clue tell?', INK, 22);
    }
    return s;
  }

  var G1_OPTS = [
    q('Nhiều con kêu hơn', 'More frogs call'),
    q('Gần như vẫn thế', 'Nearly the same'),
    q('Ít con kêu hơn', 'Fewer frogs call')
  ];

  var GAMES = [
    {
      id: 'calls',
      name: q('Đêm nay kêu nhiều hơn hay ít hơn?', 'More or fewer frogs tonight?'),
      rule: q('Mỗi ca giả sử đổi một thứ so với đêm mẫu (đầu mùa mưa, mưa 30 mm, 40 con kêu). Con đoán tiếng kêu đổi ra sao.',
        'Each case changes one thing from a supposed baseline night (early wet season, 30 mm rain, 40 frogs calling). Guess the change.'),
      task: 'b8eu-t1',
      cases: [
        {
          id: 'g1c1',
          ask: q('Ca 1 (giả sử): cả tuần liền không có giọt mưa nào, đất sau hè khô rang. Đêm nay tiếng kêu ra sao?', 'Case 1 (supposed): a whole week without rain leaves the backyard dry. How many call tonight?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Giả sử chỉ nghe vài con (ít hơn 40 con): đất khô và thiếu vũng nước nên ễnh ương nằm yên dưới chỗ núp.', 'Supposed count drops to just a few (below 40): dry ground and no puddles keep frogs hidden.')
        },
        {
          id: 'g1c2',
          ask: q('Ca 2 (giả sử): chiều nay mưa lớn 80 mm, nước đọng thành vũng khắp vườn. Đêm nay tiếng kêu ra sao?', 'Case 2 (supposed): heavy 80 mm rain leaves puddles all over the yard. How many call tonight?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Giả sử nghe khoảng 75 con (nhiều hơn 40 con): mưa lớn tạo nhiều vũng nước ẩm nên ễnh ương chui ra đông.', 'Supposed count rises to ~75 (above 40): heavy rain creates wet puddles so many frogs emerge.')
        },
        {
          id: 'g1c3',
          ask: q('Ca 3 (giả sử): vừa đào thêm một ao cạn mới giữ nước mưa ngay cạnh vườn. Đêm nay tiếng kêu ra sao?', 'Case 3 (supposed): a new shallow rain pond is dug right next to the yard. How many call tonight?'),
          opts: G1_OPTS,
          answer: 0,
          why: q('Giả sử nghe khoảng 62 con (nhiều hơn 40 con): có thêm mặt nước rộng nên nhiều con đực kéo tới kêu.', 'Supposed count rises to ~62 (above 40): extra water surface attracts more calling males.')
        },
        {
          id: 'g1c4',
          ask: q('Ca 4 (giả sử): chiều nay nhà sơn lại hàng rào sau hè màu xanh, lượng mưa vẫn 30 mm. Đêm nay ra sao?', 'Case 4 (supposed): the backyard fence is painted blue while rainfall stays 30 mm. How many call tonight?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Giả sử vẫn khoảng 40 con: màu sơn hàng rào không đổi độ ẩm đất hay lượng nước mưa trong vũng.', 'Supposed count stays ~40: fence paint does not change soil moisture or rainwater in puddles.')
        },
        {
          id: 'g1c5',
          ask: q('Ca 5 (giả sử): đổi người cầm sổ ghi nhưng điều kiện mưa, nước và thời điểm vẫn y hệt. Đêm nay ra sao?', 'Case 5 (supposed): a different person keeps notes while rain, puddles, and timing stay identical. How many call?'),
          opts: G1_OPTS,
          answer: 1,
          why: q('Giả sử vẫn khoảng 40 con: chỉ đổi người ghi mà không đổi điều kiện trời mưa thì số ễnh ương kêu không đổi.', 'Supposed count stays ~40: changing the observer without changing rain conditions leaves frog calls unchanged.')
        },
        {
          id: 'g1c6',
          ask: q('Ca 6 (giả sử): cũng mưa 30 mm nhưng rơi vào cuối mùa mưa, đã qua đợt sinh sản chính. Đêm nay ra sao?', 'Case 6 (supposed): 30 mm of rain falls late in the wet season after peak breeding. How many call tonight?'),
          opts: G1_OPTS,
          answer: 2,
          why: q('Giả sử chỉ nghe khoảng 9 con (ít hơn 40 con): đã qua đợt sinh sản chính nên ít con kéo ra gọi bạn.', 'Supposed count drops to ~9 (below 40): past peak breeding season, far fewer frogs come out to call.')
        }
      ],
      draw: drawG1
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế quanh ễnh ương sau mưa rồi chọn ý A, B hoặc C đúng nhất.',
        'Read each real-world clue around chubby frogs after rain, then pick the best explanation.'),
      task: 'b8eu-t2',
      cases: [
        {
          id: 'g2c1',
          ask: q('Ca 1: thấy con ễnh ương nổi trên vũng nước, dưới cằm phồng lên một cái túi tròn màu vàng nhạt. Dấu này nói gì?', 'Case 1: a frog floats on a puddle with a round pale-yellow sac puffed under its chin. What does this mean?'),
          opts: [
            q('A. Con đực đang kêu', 'A. Male is calling'),
            q('B. Vừa uống no nước', 'B. Just drank its fill'),
            q('C. Ngậm trứng trong miệng', 'C. Holding eggs in mouth')
          ],
          answer: 0,
          why: q('Chỉ con đực mới phồng túi kêu dưới cằm để khuếch đại tiếng kêu rền vang trên mặt nước.', 'Only males inflate the throat vocal sac to project loud calls across the puddle.')
        },
        {
          id: 'g2c2',
          ask: q('Ca 2: sáng ra thấy trên mặt vũng nước có một lớp chấm đen li ti có viền xám nổi sát nhau. Dấu này nói gì?', 'Case 2: by morning, a thin layer of tiny dark specks with grey rims floats on the puddle. What does this mean?'),
          opts: [
            q('A. Hạt cỏ rơi xuống', 'A. Fallen grass seeds'),
            q('B. Đêm qua có đẻ trứng', 'B. Eggs laid last night'),
            q('C. Bọt nước mưa đọng', 'C. Leftover rain bubbles')
          ],
          answer: 1,
          why: q('Trứng ễnh ương là các hạt đen nhỏ có lớp nhầy trong, nổi thành lớp mỏng ngay trên mặt vũng nước.', 'Chubby frog eggs are tiny dark dots in clear jelly floating as a thin layer on water.')
        },
        {
          id: 'g2c3',
          ask: q('Ca 3: trên nền đất mềm sau hè có một lỗ tròn vừa lọt thân con ễnh ương sau trận mưa. Dấu này nói gì?', 'Case 3: soft soil in the yard shows a round hole just frog-sized after rain. What does this mean?'),
          opts: [
            q('A. Hang của con cua', 'A. Burrow of a crab'),
            q('B. Chỗ vùi mình hôm trước', 'B. Burrow from before'),
            q('C. Giọt mưa xói thành', 'C. Dug by raindrops')
          ],
          answer: 1,
          why: q('Ễnh ương dùng chân sau đào đất mềm để vùi mình lúc khô; khi mưa xuống nó chui lên để lại lỗ tròn.', 'Chubby frogs dig into soft soil with hind feet while dry and leave a round hole when emerging.')
        },
        {
          id: 'g2c4',
          ask: q('Ca 4: hai hôm sau thấy vũng nước đầy những chấm đen nhỏ có đuôi ngoe nguẩy bơi lội. Dấu này nói gì?', 'Case 4: two days later the puddle is full of tiny black specks with wiggling tails swimming. What does this mean?'),
          opts: [
            q('A. Cá con mới nở', 'A. Newly hatched fish'),
            q('B. Bọ nước rất nhỏ', 'B. Tiny water bugs'),
            q('C. Trứng đã nở nòng nọc', 'C. Eggs hatched tadpoles')
          ],
          answer: 2,
          why: q('Trứng ễnh ương nở rất nhanh thành nòng nọc có đuôi, sống hoàn toàn trong nước.', 'Chubby frog eggs hatch quickly into tailed tadpoles that live in water.')
        },
        {
          id: 'g2c5',
          ask: q('Ca 5: giữa trưa nắng gắt, lật tấm ván ẩm sát vách thấy một con ễnh ương nằm im bên dưới. Dấu này nói gì?', 'Case 5: at hot midday, lifting a damp board reveals a frog resting still underneath. What does this mean?'),
          opts: [
            q('A. Nó đang bị bệnh', 'A. It is sick'),
            q('B. Đang canh ổ trứng', 'B. Guarding its eggs'),
            q('C. Tránh chỗ khô nóng', 'C. Avoiding dry heat')
          ],
          answer: 2,
          why: q('Da ễnh ương mỏng và ẩm nên ban ngày trời nắng nó phải núp chỗ râm ẩm để tránh mất nước.', 'Its thin moist skin loses water fast in hot sun, so it shelters in cool damp spots by day.')
        },
        {
          id: 'g2c6',
          ask: q('Ca 6: con mèo vừa lại gần thì ễnh ương lập tức phồng tròn bụng lên. Dấu này nói gì?', 'Case 6: a cat comes close and the frog puffs its belly round at once. What does this tell you?'),
          opts: [
            q('A. Nó đang tự vệ', 'A. Defending itself'),
            q('B. Sắp kêu gọi bạn', 'B. About to call a mate'),
            q('C. Vừa ăn quá no', 'C. Just ate too much')
          ],
          answer: 0,
          why: q('Phồng tròn bụng là phản xạ tự vệ của ễnh ương khiến kẻ săn mồi khó ngoạm và khó nuốt hơn.', 'Puffing up is a defensive response that makes the frog harder for predators to grab or swallow.')
        }
      ],
      draw: drawG2
    }
  ];

  var NEED = 4;
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-bullfrog-rain-w', '.b8eu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8eu .wk-seg{flex-wrap:wrap}.b8eu .wk-seg button{min-height:46px;min-width:48px}.b8eu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8eu'), redraw = [];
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

    var pic = KL.svg.create(400, 206, {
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
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = GAMES[st.game].draw(st.at[st.game], !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-bullfrog-rain/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
