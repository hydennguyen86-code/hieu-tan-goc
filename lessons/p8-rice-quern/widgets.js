/* Interactive widget for p8-rice-quern: two predict-first games (easier/harder to turn & mill clues).
 * Game 1 changes one detail on an assumed sample rice mill; Game 2 reads six real mill clues. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    WOOD = '#b45309', WOOD_LIGHT = '#fcd34d', BAMBOO = '#d97706', CLAY = '#d6b38c',
    LINE = '#334155', SKY = '#e0f2fe', SURF = '#0284c7', SLATE = '#64748b', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|N|hạt|câu|vòng|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|N|grains?|cases?|turns?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.6"' : '') + '/>';
  }
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function lab(x, y, vi, en, fill) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    return KL.svg.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return KL.svg.arrow(x1, y1, x2, y2, c || SURF, w || 4); }

  /* Top-down rice mill: round bamboo-clay stone, centre wood axle, sticking-out ear lug, hook dot */
  function millTop(cx, cy, r, lugLen, hookDist) {
    var lx = cx + r + (lugLen || 18);
    var hx = cx + (hookDist || (r + 12));
    return dot(cx, cy, r, CLAY, BAMBOO) +
      dot(cx, cy, r * 0.72, '#fef3c7', BAMBOO) +
      rect(cx + r - 4, cy - 6, (lugLen || 18) + 4, 12, WOOD, LINE, 1.5, 3) +
      dot(cx, cy, 5, LINE) +
      dot(hx, cy, 4.5, RED, INK);
  }
  /* Side view rice mill: fixed lower stone on cross legs, upper stone on centre axle, ear lug, hanging pole */
  function millSide(cx, baseY, w, opts) {
    opts = opts || {};
    var lx = cx - w / 2;
    var s = path('M' + r1(lx + 6) + ',' + r1(baseY) + ' L' + r1(lx + 14) + ',' + r1(baseY - 14) +
      ' M' + r1(lx + w - 6) + ',' + r1(baseY) + ' L' + r1(lx + w - 14) + ',' + r1(baseY - 14), WOOD, 3) +
      rect(lx, baseY - 38, w, 24, CLAY, BAMBOO, 1.8, 4) +
      rect(lx, baseY - 64 + (opts.tilt ? 3 : 0), w, 24, '#e7c9a0', BAMBOO, 1.8, 4) +
      rect(cx - 4, baseY - 72, 8, 44, WOOD, LINE, 1.2, 2);
    if (opts.lug) {
      s += rect(lx + w - 2, baseY - 56, opts.lug, 8, WOOD, LINE, 1.4, 2);
    }
    return s;
  }

  function resBox(ans) {
    var s = '<g class="found">' + rect(222, 26, 158, 134, '#f8fafc', SURF, 2.2, 10);
    if (ans === 0) {
      s += millTop(294, 114, 24, 20, 38) + go(332, 114, 332, 84, GREEN, 4) +
        lab(301, 50, 'nhẹ hơn', 'easier', GREEN);
    } else if (ans === 1) {
      s += millTop(294, 114, 24, 14, 33) +
        lab(301, 50, 'như cũ', 'same', BLUE);
    } else {
      s += millTop(294, 114, 24, 10, 26) + go(320, 114, 320, 84, RED, 4) +
        lab(301, 50, 'nặng hơn', 'harder', RED);
    }
    return s + '</g>';
  }

  /* Game 1: "Xay nhẹ tay hơn hay nặng tay hơn?" — [2, 0, 0, 1, 1, 2] */
  function drawG1(i, done) {
    var left = rect(22, 26, 158, 134, SKY, SLATE, 2, 10);
    if (i === 0) {
      left += millTop(92, 96, 30, 16, 24);
    } else if (i === 1) {
      left += millTop(76, 96, 28, 36, 56);
    } else if (i === 2) {
      left += millSide(100, 144, 72, { lug: 16 }) +
        path('M90,74 L100,64 L110,74', GREEN, 2.5);
    } else if (i === 3) {
      left += millSide(92, 144, 68, { lug: 22 }) +
        path('M140,94 Q152,108 144,122', RED, 4, ' stroke-linecap="round"');
    } else if (i === 4) {
      left += millSide(100, 132, 66, { lug: 14 }) +
        ellipse(100, 144, 54, 10, WOOD_LIGHT, BAMBOO, 2);
    } else {
      left += millSide(100, 144, 72, { lug: 16 }) +
        dot(96, 92, 5, '#78350f') + dot(106, 96, 5, '#78350f') + dot(94, 102, 4, '#78350f');
    }
    var right = done ? resBox(GAMES[0].cases[i].answer) :
      rect(226, 26, 152, 134, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') + same(302, 104, '?', RED, 38);
    var foot = [
      lab(200, 198, 'móc gần trục hơn', 'hook closer', RED),
      lab(200, 198, 'tai cối dài hơn', 'longer ear lug', GREEN),
      lab(200, 198, 'gọt trục cho trơn', 'smoothed axle', GREEN),
      lab(200, 198, 'buộc dải vải đỏ', 'red ribbon tied', INK),
      lab(200, 198, 'đổi nia hứng mới', 'new tray below', INK),
      lab(200, 198, 'đất sét kẹt trục', 'clay jams axle', RED)
    ][i];
    return '<rect width="400" height="240" rx="16" fill="#f1f5f9"/>' + left + go(186, 94, 218, 94, SURF, 4) + right + foot;
  }

  /* Game 2: "Dấu này nói gì?" — [1, 2, 2, 0, 0, 1] */
  function drawG2(i, done) {
    var s = '<rect width="400" height="240" rx="16" fill="#f1f5f9"/>' +
      rect(24, 24, 352, 138, SKY, SLATE, 2, 10);
    if (i === 0) {
      /* Smooth worn wood around hole at tip of ear lug */
      s += rect(80, 96, 210, 26, WOOD, LINE, 2, 6) +
        dot(256, 109, 10, '#fef3c7', AMBER) + dot(256, 109, 5, '#ffffff', LINE);
    } else if (i === 1) {
      /* Unhulled paddy grains falling into tray */
      s += millSide(130, 146, 76, { lug: 16 }) +
        ellipse(250, 126, 9, 4, AMBER, WOOD, 1.5) + ellipse(280, 132, 9, 4, AMBER, WOOD, 1.5) +
        ellipse(264, 142, 9, 4, AMBER, WOOD, 1.5) + ellipse(304, 136, 9, 4, AMBER, WOOD, 1.5);
    } else if (i === 2) {
      /* Broken rice grains on tray */
      s += millSide(130, 146, 76, { lug: 16 }) +
        rect(240, 128, 7, 4, '#ffffff', SLATE, 1.2, 1) + rect(256, 138, 6, 4, '#ffffff', SLATE, 1.2, 1) +
        rect(274, 126, 6, 4, '#ffffff', SLATE, 1.2, 1) + rect(290, 136, 7, 4, '#ffffff', SLATE, 1.2, 1) +
        rect(264, 144, 6, 4, '#ffffff', SLATE, 1.2, 1);
    } else if (i === 3) {
      /* Wobbling upper stone, one side grinding, one side loose */
      s += millSide(200, 148, 92, { tilt: true, lug: 18 }) +
        path('M138,94 L126,88 M264,98 L276,104', RED, 2.5);
    } else if (i === 4) {
      /* Taut ceiling rope holding horizontal pole */
      s += path('M280,28 V116', RED, 3.2) +
        path('M140,116 H310', WOOD, 5, ' stroke-linecap="round"') +
        path('M310,104 V128', WOOD, 4, ' stroke-linecap="round"') +
        millSide(112, 150, 62, { lug: 14 });
    } else {
      /* Hands let go, heavy upper stone keeps coasting a bit */
      s += millTop(196, 110, 32, 18, 42) +
        path('M162,74 Q196,58 230,74', BLUE, 3.2) +
        go(226, 70, 236, 80, BLUE, 3.5);
    }
    var badge = done ? '<g class="found">' + rect(62, 32, 276, 56, '#ffffff', GREEN, 2.2, 8) + [
      lab(200, 56, 'giằng móc kéo ở đó', 'pole pulls here', GREEN),
      lab(200, 56, 'hai mặt răng hở', 'teeth too gapped', RED),
      lab(200, 56, 'răng quá khít', 'teeth too tight', RED),
      lab(200, 56, 'trục mòn, lỗ rộng', 'worn loose axle', AMBER),
      lab(200, 56, 'dây đỡ sức giằng', 'rope holds weight', BLUE),
      lab(200, 56, 'thớt nặng đi tiếp', 'heavy stone coasts', BLUE)
    ][i] + '</g>' : '';
    var cap = [
      lab(200, 198, 'lỗ tai cối mòn bóng', 'worn hole in ear lug', INK),
      lab(200, 198, 'nhiều hạt nguyên vỏ', 'many unhulled grains', INK),
      lab(200, 198, 'nhiều hạt gạo gãy', 'many broken grains', INK),
      lab(200, 198, 'thớt trên lắc lư', 'upper stone wobbles', INK),
      lab(200, 198, 'dây treo luôn căng', 'hanging rope stays taut', INK),
      lab(200, 198, 'buông tay vẫn đi thêm', 'coasts after let go', INK)
    ][i];
    return s + badge + cap;
  }

  var G1_OPTS = [
    q('Nhẹ tay hơn', 'Easier to turn'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nặng tay hơn', 'Harder to turn')
  ];

  var GAMES = [
    {
      name: q('Xay nhẹ tay hơn hay nặng tay hơn?', 'Easier or harder to turn?'),
      rule: q('Mỗi câu giả sử đổi đúng một thứ so với cối mẫu (tai cối vừa, giằng treo dây, thóc khô vừa, trục trơn). Con đoán lực tay đổi ra sao.',
        'Each case changes one feature on an assumed sample mill (medium lug, hanging pole, dry paddy, smooth axle). Guess how effort changes.'),
      task: 'p8cx-t1',
      cases: [
        { id: 'm1', answer: 2, opts: G1_OPTS,
          ask: q('Giả sử dời chỗ móc giằng trên cối mẫu vào gần trục quay hơn.', 'Suppose the pole hook on the sample mill is moved closer to the pivot.'),
          why: q('Khoảng cách tới trục nhỏ đi nên cần lực đẩy lớn hơn để tạo cùng tác dụng làm quay.', 'Shorter distance to the pivot requires a bigger push for the same turning effect.') },
        { id: 'm2', answer: 0, opts: G1_OPTS,
          ask: q('Giả sử lắp thanh tai cối dài hơn cho cối mẫu để chỗ móc xa trục hơn.', 'Suppose a longer ear lug is fitted so the hook sits farther from the pivot.'),
          why: q('Khoảng cách tới trục lớn hơn nên chỉ cần lực đẩy nhỏ hơn để quay thớt cối.', 'Greater distance from the pivot means less hand force is needed to turn the stone.') },
        { id: 'm3', answer: 0, opts: G1_OPTS,
          ask: q('Giả sử người thợ gọt lại trục gỗ của cối mẫu cho thật trơn, hết cạ.', 'Suppose the craftsperson smooths the wooden axle so it stops rubbing.'),
          why: q('Giảm ma sát ở trục quay giúp lực cản nhỏ lại nên đẩy kéo nhẹ tay hơn.', 'Less friction at the axle reduces resistance so pushing and pulling feels lighter.') },
        { id: 'm4', answer: 1, opts: G1_OPTS,
          ask: q('Giả sử buộc thêm một dải vải đỏ thật nhẹ lên thanh tai cối để trang trí.', 'Suppose a light red cloth ribbon is tied onto the ear lug for decoration.'),
          why: q('Dải vải nhẹ không đổi khoảng cách móc hay ma sát ở trục nên lực tay gần như vẫn thế.', 'A light ribbon changes neither lever distance nor friction, so effort stays about the same.') },
        { id: 'm5', answer: 1, opts: G1_OPTS,
          ask: q('Giả sử đổi chiếc nia hứng gạo đặt dưới chân cối sang một chiếc nia mới.', 'Suppose the woven tray catching rice underneath the mill is swapped for a new one.'),
          why: q('Chiếc nia nằm rời dưới đất không chạm vào thớt quay nên không đổi sức xay.', 'The tray sits on the floor untouched by the turning stone, so effort does not change.') },
        { id: 'm6', answer: 2, opts: G1_OPTS,
          ask: q('Giả sử vụn đất sét khô bong ra rơi kẹt vào khe quanh trục gỗ.', 'Suppose dry clay crumbs flake off and jam around the wooden pivot axle.'),
          why: q('Đất sét kẹt quanh trục làm tăng mạnh ma sát cản quay nên tay đẩy kéo nặng hẳn lên.', 'Clay jammed around the axle increases friction sharply, making the mill much harder to turn.') }
      ]
    },
    {
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế quanh chiếc cối xay thóc rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world rice mill clue, then pick Choice A, B or C that explains it best.'),
      task: 'p8cx-t2',
      cases: [
        { id: 'c1', answer: 1,
          ask: q('Chỗ gỗ quanh lỗ ở đầu thanh tai cối bị mài mòn và bóng loáng.', 'Wood around the hole at the tip of the ear lug is worn smooth and shiny.'),
          opts: [
            q('A. Hạt thóc rơi vào lỗ rồi chà bóng thanh gỗ', 'A. Paddy grains fell in and polished the wood'),
            q('B. Đầu móc của giằng xay cắm và kéo xoay tại đó', 'B. The pole hook sits and pulls right there'),
            q('C. Dây treo buộc thẳng vào lỗ tai cối', 'C. The ceiling rope ties right to that hole')
          ],
          why: q('Giằng xay móc vào lỗ đầu tai cối và truyền lực đẩy kéo suốt buổi nên gỗ quanh lỗ mòn bóng.', 'The pole hook pivots and pulls inside that hole all day, polishing the wood smooth.') },
        { id: 'c2', answer: 2,
          ask: q('Xay xong thấy rất nhiều hạt lọt ra vẫn còn nguyên lớp vỏ trấu bên ngoài.', 'After milling, far too many grains come out still wearing their full husks.'),
          opts: [
            q('A. Thớt dưới đang quay ngược chiều thớt trên', 'A. The lower stone is spinning the wrong way'),
            q('B. Cây giằng xay quá dài so với thớt cối', 'B. The push pole is too long for the stone'),
            q('C. Hai mặt răng cối còn hở hoặc răng thưa quá', 'C. The toothed faces sit too wide apart or sparse')
          ],
          why: q('Răng cao và thưa hay khe hai thớt quá hở khiến hạt lọt qua mà không bị chà đủ để bung vỏ.', 'Wide gaps or sparse tall teeth let grains slip through without enough rubbing to shed husks.') },
        { id: 'c3', answer: 2,
          ask: q('Gạo rơi xuống nia có rất nhiều hạt bị gãy vụn thành mảnh nhỏ.', 'Rice falling into the tray contains far too many crushed and broken grains.'),
          opts: [
            q('A. Dây treo giằng trên xà nhà bị chùng quá', 'A. The rope from the beam hangs too slack'),
            q('B. Lỗ ở giữa thớt trên quá rộng nên thóc rơi nhanh', 'B. The top hopper hole is too wide'),
            q('C. Hai mặt răng quá khít và thấp nên chà ép quá mạnh', 'C. Low tight teeth press and grind the rice too hard')
          ],
          why: q('Răng thấp và khít quá ép chặt hạt giữa hai mặt cối nên gạo dễ bị gãy nát.', 'Low tightly packed teeth squeeze grains too hard between the stones, snapping them.') },
        { id: 'c4', answer: 0,
          ask: q('Khi quay, thớt trên cứ lắc lư nghiêng ngả; một bên kêu cọ mạnh, một bên im.', 'While spinning, the upper stone wobbles; one side scrapes loudly while the other stays quiet.'),
          opts: [
            q('A. Trục gỗ đã mòn hoặc lỗ tâm rộng nên thớt bị chênh', 'A. The axle wore down or its hole widened so it tilts'),
            q('B. Người xay kéo về mạnh hơn lúc đẩy ra', 'B. The miller pulls harder than they push'),
            q('C. Hạt thóc tự dồn hết sang một nửa thớt', 'C. Paddy grains gather on one half by themselves')
          ],
          why: q('Trục không vừa khít lỗ ở giữa làm thớt trên bị chênh nghiêng, chỗ cạ sát chỗ hở.', 'A loose axle lets the upper stone tilt so one side rubs hard while the opposite side lifts.') },
        { id: 'c5', answer: 0,
          ask: q('Suốt buổi xay, sợi dây thừng nối từ xà nhà xuống đầu giằng luôn căng thẳng.', 'Throughout milling, the rope from the ceiling beam down to the pole stays pulled taut.'),
          opts: [
            q('A. Sợi dây đang đỡ lấy trọng lượng của cây giằng', 'A. The rope is supporting the pole’s weight'),
            q('B. Sợi dây đang kéo thớt cối quay tròn thay người', 'B. The rope spins the stone instead of the miller'),
            q('C. Sợi dây giữ cho thớt trên không bay lên trần', 'C. The rope stops the upper stone lifting off')
          ],
          why: q('Dây treo chịu sức nặng của cây giằng dài gần 2 m để tay người chỉ cần tập trung đẩy kéo ngang.', 'The rope bears the weight of the long pole so the miller only pushes and pulls sideways.') },
        { id: 'c6', answer: 1,
          ask: q('Thớt cối đang quay đều mà người xay buông tay, thớt vẫn đi thêm một đoạn rồi mới dừng.', 'When the miller lets go of a spinning mill, the upper stone still turns a bit before stopping.'),
          opts: [
            q('A. Dây treo vẫn tiếp tục đẩy thớt quay thêm', 'A. The ceiling rope keeps pushing it around'),
            q('B. Thớt nặng đang quay sẵn nên chưa dừng lại ngay', 'B. The heavy spinning stone keeps moving briefly'),
            q('C. Hạt thóc bên trong tự đẩy thớt quay tiếp', 'C. Paddy grains inside keep pushing the stone')
          ],
          why: q('Thớt cối nặng đang quay sẵn không dừng tức thì khi hết lực đẩy; nhờ đó cối đi qua hai điểm thẳng trục.', 'A heavy moving stone does not stop instantly, which helps carry it past the two aligned spots.') }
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
    KL.ui.addStyle('p8-rice-quern-w', '.p8cx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8cx .wk-seg{flex-wrap:wrap}.p8cx .wk-seg button{min-height:46px;min-width:48px}.p8cx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8cx'), redraw = [];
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

    var pic = KL.svg.create(400, 240, {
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
      pic.innerHTML = st.game === 0 ? drawG1(st.at[0], !!st.shown[0]) : drawG2(st.at[1], !!st.shown[1]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('p8-rice-quern/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
