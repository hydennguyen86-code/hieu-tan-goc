/* Widget for b8-cattle-egret: two guess-first games on cattle egret foraging and real clues. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', BUFFALO = '#475569', GRASS = '#22c55e', BEAK = '#eab308', HOPPER = '#16a34a';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (con|phút|bước|câu)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (prey|min|steps?|cases?)(?![a-z²])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }

  /* Grass row: tall or cut short */
  function grassRow(y, tall) {
    var h = tall ? 24 : 7;
    var s = rect(24, y, 352, 8, '#bbf7d0', GREEN, 1, 3);
    for (var x = 36; x <= 364; x += 16) {
      s += path('M' + x + ',' + y + ' L' + (x - 2) + ',' + (y - h), GRASS, 2);
    }
    return s;
  }

  /* Side-view dark-grey buffalo, head lowered grazing */
  function buffalo(cx, cy, ropeCol) {
    var s = rect(cx - 48, cy - 28, 86, 44, BUFFALO, LINE, 1.8, 12) +
      /* Head lowered right */
      rect(cx + 32, cy - 10, 26, 20, BUFFALO, LINE, 1.6, 6) +
      /* Curved horn */
      path('M' + (cx + 40) + ',' + (cy - 10) + ' Q' + (cx + 50) + ',' + (cy - 24) + ' ' + (cx + 34) + ',' + (cy - 22), '#cbd5e1', 3) +
      /* Four legs */
      path('M' + (cx - 34) + ',' + (cy + 16) + ' L' + (cx - 34) + ',' + (cy + 38) +
        ' M' + (cx - 18) + ',' + (cy + 16) + ' L' + (cx - 18) + ',' + (cy + 38) +
        ' M' + (cx + 12) + ',' + (cy + 16) + ' L' + (cx + 12) + ',' + (cy + 38) +
        ' M' + (cx + 26) + ',' + (cy + 16) + ' L' + (cx + 26) + ',' + (cy + 38), BUFFALO, 4);
    if (ropeCol) {
      s += path('M' + (cx + 54) + ',' + (cy + 2) + ' Q' + (cx + 70) + ',' + (cy + 18) + ' ' + (cx + 82) + ',' + (cy + 10), ropeCol, 3);
    }
    return s;
  }

  /* Small white cattle egret: short neck, yellow beak, tall legs */
  function egret(cx, cy, flip) {
    var dir = flip ? -1 : 1;
    return path('M' + (cx - 4) + ',' + (cy + 6) + ' L' + (cx - 4) + ',' + (cy + 28) +
      ' M' + (cx + 4) + ',' + (cy + 6) + ' L' + (cx + 4) + ',' + (cy + 28), SLATE, 2) +
      path('M' + (cx - 14 * dir) + ',' + (cy + 4) + ' Q' + cx + ',' + (cy - 10) + ' ' + (cx + 14 * dir) + ',' + (cy + 2) +
        ' Q' + cx + ',' + (cy + 14) + ' ' + (cx - 14 * dir) + ',' + (cy + 4) + ' Z', LINE, 1.5, '#ffffff') +
      path('M' + (cx + 8 * dir) + ',' + (cy - 2) + ' L' + (cx + 12 * dir) + ',' + (cy - 14), LINE, 3) +
      '<circle cx="' + (cx + 12 * dir) + '" cy="' + (cy - 16) + '" r="5" fill="#ffffff" stroke="' + LINE + '" stroke-width="1.4"/>' +
      path('M' + (cx + 16 * dir) + ',' + (cy - 17) + ' L' + (cx + 26 * dir) + ',' + (cy - 15) + ' L' + (cx + 16 * dir) + ',' + (cy - 13) + ' Z', BEAK, 1.2, BEAK);
  }

  /* Tiny green diamond grasshopper with jump arc */
  function hopper(cx, cy) {
    return path('M' + cx + ',' + (cy - 5) + ' L' + (cx + 8) + ',' + cy + ' L' + cx + ',' + (cy + 5) + ' L' + (cx - 8) + ',' + cy + ' Z', GREEN, 1.2, HOPPER) +
      path('M' + (cx - 10) + ',' + (cy + 12) + ' Q' + (cx - 4) + ',' + (cy - 2) + ' ' + (cx - 2) + ',' + (cy + 2), GREEN, 1.6);
  }

  function badge(ans, vi, en, col) {
    return '<g class="found"><g class="badge" data-ans="' + ans + '">' +
      lab(200, 218, vi, en, col, 22) + '</g></g>';
  }

  function clueMark(letter, col) {
    return '<g class="found">' + same(354, 42, letter, col, 26) + '</g>';
  }

  var G1_OPTS = [
    q('Nhiều hơn', 'More'),
    q('Gần như vẫn thế', 'About the same'),
    q('Ít hơn', 'Fewer')
  ];

  var GAMES = [
    {
      id: 'catch',
      name: q('Cò bắt được nhiều hơn hay ít hơn?', 'Does the egret catch more or fewer?'),
      intro: q('So với cảnh mẫu giả sử (1 cò đi riêng với 1 trâu đang gặm ở bãi cỏ vừa): đoán trước rồi xem.', 'Compared with the supposed baseline (1 egret solo with 1 grazing buffalo on medium grass): guess first.'),
      cases: [
        {
          id: 'g1-boom',
          label: q('1. Châu chấu nở rộ', '1. Locust boom'),
          prompt: q('Giả sử vào mùa châu chấu nở rộ trên cùng bãi cỏ ấy. Cò bắt được nhiều hơn hay ít hơn mẫu?', 'Suppose it is peak grasshopper season on the same meadow. Does the egret catch more or fewer?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(grassRow(124, true) + buffalo(144, 86) + egret(266, 94, true) + hopper(226, 74) + hopper(242, 62) + hopper(298, 70) + lab(200, 168, 'mùa châu chấu nở rộ', 'peak grasshopper season', GREEN, 22), 256); },
          after: function () { return badge(0, 'nhiều hơn', 'more', GREEN); },
          why: q('Mồi trong cỏ dày đặc hơn nên mỗi bước trâu khuấy bật nhiều mồi hơn (giả sử 2,7 con mỗi phút).', 'Denser prey means each step flushes more insects (supposed 2.7 prey per min).')
        },
        {
          id: 'g1-rope',
          label: q('2. Đổi màu dây trâu', '2. New rope color'),
          prompt: q('Giả sử người chăn đổi dây buộc mũi trâu từ màu nâu sang màu đỏ. Cò bắt được ra sao?', 'Suppose the herder swaps the buffalo’s nose rope from brown to red. How does the catch change?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(grassRow(124, true) + buffalo(144, 86, RED) + egret(278, 94, true) + lab(200, 168, 'đổi màu dây buộc trâu', 'change buffalo rope color', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Màu dây buộc không đổi lượng côn trùng hay cách trâu gặm nên số mồi (giả sử 1,8 con/phút) vẫn thế.', 'Rope color changes neither insects nor grazing, so the catch (supposed 1.8 prey/min) stays the same.')
        },
        {
          id: 'g1-hat',
          label: q('3. Nón mới người chăn', '3. Herder’s new hat'),
          prompt: q('Giả sử người chăn trâu ngồi nghỉ xa phía bờ đê đội một chiếc nón mới. Cò bắt được ra sao?', 'Suppose the herder resting far on the bank wears a new hat. How does the egret’s catch change?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(grassRow(124, true) + buffalo(136, 86) + egret(244, 94, true) + path('M324,84 L344,64 L364,84 Z', '#b45309', 1.8, '#fde68a') + lab(200, 168, 'người chăn đội nón mới', 'herder wears a new hat', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Chiếc nón của người ngồi xa không ảnh hưởng đàn côn trùng quanh mõm trâu (giả sử vẫn 1,8 con/phút).', 'A distant herder’s hat does not affect insects near the buffalo (supposed still 1.8 prey/min).')
        },
        {
          id: 'g1-cut',
          label: q('4. Cỏ cắt trụi', '4. Grass cut bare'),
          prompt: q('Giả sử bãi cỏ vừa bị cắt sát trụi, côn trùng bỏ đi gần hết. Cò đi theo trâu bắt được ra sao?', 'Suppose the grass was just mowed bare and most insects left. How does the catch change?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(grassRow(124, false) + buffalo(150, 86) + egret(264, 94, true) + lab(200, 168, 'cỏ cắt trụi, ít mồi', 'bare grass, few insects', RED, 22), 256); },
          after: function () { return badge(2, 'ít hơn', 'fewer', RED); },
          why: q('Bãi trơ ít côn trùng trú ẩn nên dù trâu đi qua cũng ít mồi bật ra (giả sử chỉ 0,4 con/phút).', 'Bare grass holds few insects so grazing flushes little prey (supposed just 0.4 prey/min).')
        },
        {
          id: 'g1-share',
          label: q('5. Thêm cò giành chung', '5. Second egret joins'),
          prompt: q('Giả sử có thêm một con cò ruồi nữa tới giành kiếm ăn chung quanh đúng con trâu đó. Mỗi con bắt được ra sao?', 'Suppose a second egret comes to share the exact same buffalo. How much does each egret catch?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(grassRow(124, true) + buffalo(136, 86) + egret(238, 94, true) + egret(286, 94, true) + lab(200, 168, 'hai cò giành chung 1 trâu', 'two egrets share 1 buffalo', RED, 22), 256); },
          after: function () { return badge(2, 'ít hơn', 'fewer', RED); },
          why: q('Hai con phải chia nhau số mồi trâu khuấy lên nên mỗi con bắt ít đi (giả sử còn 0,8 con/phút).', 'Sharing the flushed prey cuts each bird’s catch (supposed down to 0.8 prey/min).')
        },
        {
          id: 'g1-dense',
          label: q('6. Vào cỏ rậm nhiều dế', '6. Thick cricket grass'),
          prompt: q('Giả sử con trâu bước vào đám cỏ rậm có rất nhiều dế ẩn nấp. Cò bắt được ra sao?', 'Suppose the buffalo walks into thick grass full of hiding crickets. How does the catch change?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(grassRow(124, true) + buffalo(144, 86) + egret(266, 94, true) + hopper(232, 80) + hopper(254, 68) + lab(200, 168, 'cỏ rậm có nhiều dế', 'thick grass with crickets', GREEN, 22), 256); },
          after: function () { return badge(0, 'nhiều hơn', 'more', GREEN); },
          why: q('Cỏ rậm nhiều dế làm mỗi bước trâu khuấy bật nhiều mồi hơn mẫu (giả sử 2,5 con/phút).', 'Thick cricket-rich grass flushes more prey per step (supposed 2.5 prey/min).')
        }
      ]
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      intro: q('Đọc một dấu hiệu thật quan sát ngoài bãi cỏ, đoán xem nó chứng tỏ điều gì.', 'Read one real field observation and guess what it shows.'),
      cases: [
        {
          id: 'g2-head',
          label: q('1. Tám phần mười gần đầu', '1. Most near head'),
          prompt: q('Cứ 10 con cò đi theo trâu thì có 8 con đứng sát gần đầu trâu, ít con đứng sau đuôi. Dấu này nói gì?', 'Out of 10 egrets following buffalo, 8 stand near the head and few near the tail. What does this show?'),
          opts: [
            q('A. Cò đứng gần đầu để nghe tiếng trâu gọi đàn từ xa', 'A. Egrets stand near the head to hear distant buffalo calls'),
            q('B. Chỗ mõm trâu gặm và bước tới làm mồi bật lộ ra trước nhất', 'B. Grazing near the head flushes hidden insects out first'),
            q('C. Cò sợ bị cỏ phía sau đuôi trâu quệt rụng hết lông trắng', 'C. Egrets fear grass behind the tail will ruin their feathers')
          ],
          answer: 1,
          before: function () { return card(grassRow(124, true) + buffalo(144, 86) + egret(238, 94, true) + egret(280, 94, true) + lab(200, 168, '8/10 cò đứng gần đầu trâu', '8/10 egrets near head', BLUE, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Côn trùng bật lên ngay chỗ mõm và chân trước trâu rẽ cỏ, nên đứng gần đầu dễ mổ kịp nhất.', 'Insects jump right where the mouth and front hooves part the grass, making the head the best spot.')
        },
        {
          id: 'g2-chase',
          label: q('2. Xua cò khác đi', '2. Chases rival away'),
          prompt: q('Một con cò đang theo trâu liền xù cổ xua con cò khác lại gần con trâu ấy. Dấu này nói gì?', 'An egret following a buffalo ruffles up to chase another egret away. What does this show?'),
          opts: [
            q('A. Vị trí cạnh con trâu đang gặm đáng giá vì giúp nó bắt được nhiều mồi', 'A. That spot beside a grazing buffalo is valuable for catching prey'),
            q('B. Con cò muốn bảo vệ không cho con cò kia làm đau lưng trâu', 'B. The egret wants to protect the buffalo’s back from harm'),
            q('C. Hai con cò đang cùng chơi trò đuổi bắt cho vui trên bãi cỏ', 'C. Both egrets are simply playing a friendly chasing game')
          ],
          answer: 0,
          before: function () { return card(grassRow(124, true) + buffalo(126, 86) + egret(228, 94, false) + S.arrow(258, 86, 290, 86, RED, 2.8) + egret(316, 94, false) + lab(200, 168, 'cò xua cò khác ra xa', 'egret chases rival off', RED, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Giữ riêng một con trâu giúp cò đỡ bị chia mồi, nên nó sẵn sàng đuổi con khác.', 'Holding a buffalo alone avoids sharing flushed prey, so the egret defends that spot.')
        },
        {
          id: 'g2-follow',
          label: q('3. Bước theo từng nhịp', '3. Follows each step'),
          prompt: q('Trâu bước sang bụi cỏ nào, con cò lập tức bước theo sang đúng chỗ đó. Dấu này nói gì?', 'Whenever the buffalo steps to a new grass clump, the egret steps right along. What does this show?'),
          opts: [
            q('A. Cò bám sát chỗ cỏ đang rung động vì mồi chỉ lộ khi cỏ bị khuấy', 'A. The egret tracks disturbed grass because prey shows up there'),
            q('B. Cò bị lạc đường nên phải bám theo trâu để tìm lối về chuồng', 'B. The egret is lost and follows the buffalo to find the barn'),
            q('C. Trâu đi đâu cũng để rơi lại hạt lúa làm thức ăn cho đàn cò', 'C. The buffalo drops rice grains wherever it walks for the egret')
          ],
          answer: 0,
          before: function () { return card(grassRow(124, true) + buffalo(144, 86) + S.arrow(204, 72, 238, 72, BLUE, 2.8) + egret(272, 94, false) + lab(200, 168, 'trâu bước đâu, cò theo đó', 'buffalo steps, egret follows', BLUE, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Cò bám theo đúng chỗ cỏ vừa rung để đón những con côn trùng giật mình bật lên.', 'The egret stays right beside freshly shaken grass to catch startled insects.')
        },
        {
          id: 'g2-calm',
          label: q('4. Trâu gặm như thường', '4. Buffalo grazes on'),
          prompt: q('Quan sát cho thấy trâu vẫn gặm cỏ bình thường, tốc độ ăn không đổi dù có hay không có cò cạnh bên. Dấu này nói gì?', 'Observations show the buffalo grazes at the exact same pace whether egrets are nearby or not. What does this show?'),
          opts: [
            q('A. Trâu không thể ăn cỏ nếu thiếu một con cò đứng ngay bên cạnh', 'A. The buffalo cannot eat grass without an egret beside it'),
            q('B. Con cò đang gây hại nặng làm trâu bỏ ăn và chạy trốn khỏi bãi', 'B. The egret harms the buffalo and drives it off the pasture'),
            q('C. Hoạt động của trâu gần như không bị ảnh hưởng bởi sự có mặt của cò', 'C. The buffalo’s grazing is nearly unaffected by the egret’s presence')
          ],
          answer: 2,
          before: function () { return card(grassRow(124, true) + buffalo(164, 86) + egret(274, 94, true) + lab(200, 168, 'trâu vẫn gặm cỏ bình thường', 'buffalo grazes as usual', SLATE, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Trâu đi gặm cỏ như thường cho thấy trong mối quan hệ này, trâu gần như không lợi cũng không hại gì đáng kể.', 'Normal grazing shows the buffalo is almost unaffected—neither notably helped nor harmed.')
        },
        {
          id: 'g2-steps',
          label: q('5. Đi ít bước vẫn no', '5. Fewer steps, full'),
          prompt: q('Cò đi theo gia súc chỉ bước 28 bước mỗi phút mà bắt được nhiều mồi hơn cò đi một mình bước 44 bước. Dấu này nói gì?', 'An egret with cattle takes 28 steps per min yet catches more than a lone bird taking 44 steps. What does this show?'),
          opts: [
            q('A. Cò đi theo gia súc tốn nhiều sức hơn vì phải bước nhanh hơn hẳn', 'A. Following cattle wastes more energy by walking much faster'),
            q('B. Cò đi một mình bước nhiều hơn để tập thể dục cho chân khỏe', 'B. The lone egret walks extra steps just to exercise its legs'),
            q('C. Cò đi theo gia súc đỡ tốn năng lượng đi lại mà vẫn kiếm đủ thức ăn', 'C. Following cattle saves walking energy while getting plenty of food')
          ],
          answer: 2,
          before: function () { return card(grassRow(124, true) + egret(136, 94, false) + egret(264, 94, false) + lab(200, 168, '28 bước/phút vs 44 bước', '28 steps/min vs 44 steps', GREEN, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Bước ít hơn mà bắt được nhiều mồi hơn giúp cò tiết kiệm rõ rệt năng lượng khi kiếm ăn.', 'Fewer steps for more prey clearly saves the egret energy while foraging.')
        },
        {
          id: 'g2-roost',
          label: q('6. Tối bay về rặng cây', '6. Roosts in trees'),
          prompt: q('Chiều tối khi trâu về chuồng, đàn cò bay lên rặng cây ngủ chứ không ngủ cạnh trâu. Dấu này nói gì?', 'At dusk when buffalo return to the barn, egrets fly to trees instead of sleeping beside them. What does this show?'),
          opts: [
            q('A. Cò chỉ đi theo trâu vào ban đêm để sưởi ấm chung trong chuồng', 'A. Egrets only follow buffalo at night to share warmth indoors'),
            q('B. Cò chủ yếu gắn với trâu vào lúc kiếm ăn ban ngày ngoài đồng cỏ', 'B. Egrets mainly stay with buffalo during daytime foraging on grass'),
            q('C. Đàn cò bị người chăn xua đuổi nên không bao giờ quay lại bãi cỏ', 'C. Herders chase the egrets away so they never return to grass')
          ],
          answer: 1,
          before: function () { return card(grassRow(124, true) + rect(296, 74, 14, 50, '#78350f', LINE, 1.2) + '<circle cx="303" cy="58" r="24" fill="#22c55e" stroke="' + LINE + '" stroke-width="1.4"/>' + egret(128, 94, false) + S.arrow(168, 72, 248, 62, BLUE, 2.6) + lab(200, 168, 'chiều tối bay về rặng cây', 'dusk: flies to roost trees', BLUE, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Khi trâu không còn gặm cỏ làm lộ mồi nữa, cò bay về rặng cây nghỉ qua đêm.', 'Once grazing stops flushing insects, the egrets leave to roost safely in trees.')
        }
      ]
    }
  ];

  var NEED = 4, TASKS = ['b8cz-t1', 'b8cz-t2'];

  function mount(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var mode = 0, ci = [0, 0], solved = [{}, {}], lock = [{}, {}], picked = [{}, {}];

    var modeBar = h('div', { 'class': 'wk-seg', role: 'group', 'data-role': 'mode' });
    var caseBar = h('div', { 'class': 'wk-seg', role: 'group', 'data-role': 'case' });
    var intro = h('p', { 'class': 'kl-note' });
    var promptEl = h('p', { 'class': 'kl-prompt' });
    var pic = h('div', { 'class': 'kl-fig', 'data-role': 'picture' });
    var pickBar = h('div', { 'class': 'wk-seg', role: 'group', 'data-role': 'pick' });
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) }, bi(g.name));
      b.addEventListener('click', function () { mode = i; render(); });
      modeBar.appendChild(b);
      return b;
    });
    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', function () { ci[mode] = i; render(); });
      caseBar.appendChild(b);
      return b;
    });
    var pickBtns = [0, 1, 2].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', function () { onPick(i); });
      pickBar.appendChild(b);
      return b;
    });

    function onPick(p) {
      var g = GAMES[mode], idx = ci[mode], c = g.cases[idx], id = c.id;
      if (picked[mode][id] !== undefined) {
        msg.innerHTML = '';
        msg.appendChild(bi(q(
          'Ca này đã hiện kết quả rồi; con chuyển sang ca khác để đoán tiếp nhé.',
          'This case already showed its result; pick another case to guess next.'
        )));
        return;
      }
      if (lock[mode][id]) {
        msg.innerHTML = '';
        msg.appendChild(bi(q(
          'Ca này đang khoá sau lần đoán sai; con giải một ca khác rồi quay lại ca này.',
          'This case is locked after a miss; try another case first to unlock it.'
        )));
        return;
      }
      picked[mode][id] = p;
      if (p === c.answer) {
        var unlocked = [];
        Object.keys(lock[mode]).forEach(function (k) {
          if (k !== id && lock[mode][k]) {
            delete lock[mode][k];
            delete picked[mode][k];
            unlocked.push(k);
          }
        });
        solved[mode][id] = true;
        var count = Object.keys(solved[mode]).length;
        if (count >= NEED && ctx && ctx.done) ctx.done(TASKS[mode]);
        var extra = unlocked.length
          ? q(' Ca trước đã mở lại rồi đó.', ' Earlier locked cases are unlocked now.')
          : q('', '');
        msg.innerHTML = '';
        msg.appendChild(bi(q(
          'Chuẩn! ' + c.why.vi + ' (' + count + '/' + NEED + ' câu đúng lần đầu).' + extra.vi,
          'Spot on! ' + c.why.en + ' (' + count + '/' + NEED + ' right on first try).' + extra.en
        )));
      } else {
        lock[mode][id] = true;
        var allLocked = g.cases.every(function (x) { return solved[mode][x.id] || lock[mode][x.id]; });
        if (allLocked) {
          g.cases.forEach(function (x) {
            if (lock[mode][x.id]) { delete lock[mode][x.id]; delete picked[mode][x.id]; }
          });
          msg.innerHTML = '';
          msg.appendChild(bi(q(
            'Chưa trúng: ' + c.why.vi + ' Các ca chưa đúng đã mở lại, con bấm thử lại nhé.',
            'Not quite: ' + c.why.en + ' Missed cases are unlocked again—try another.'
          )));
        } else {
          msg.innerHTML = '';
          msg.appendChild(bi(q(
            'Chưa trúng: ' + c.why.vi + ' Thử một ca khác rồi quay lại ca này.',
            'Not quite: ' + c.why.en + ' Try another case, then come back to this one.'
          )));
        }
      }
      render(true);
    }

    function render(keepMsg) {
      var g = GAMES[mode], idx = ci[mode], c = g.cases[idx], id = c.id;
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === mode)); });
      intro.innerHTML = ''; intro.appendChild(bi(g.intro));
      caseBtns.forEach(function (b, i) {
        var cc = g.cases[i];
        b.innerHTML = ''; b.appendChild(bi(cc.label));
        b.setAttribute('aria-pressed', String(i === idx));
        b.setAttribute('data-mark', solved[mode][cc.id] ? 'ok' : (lock[mode][cc.id] ? 'lock' : ''));
      });
      promptEl.innerHTML = ''; promptEl.appendChild(bi(c.prompt));
      pickBtns.forEach(function (b, i) {
        b.innerHTML = ''; b.appendChild(bi(c.opts[i]));
        b.setAttribute('aria-pressed', String(picked[mode][id] === i));
      });
      var svg = c.before();
      if (picked[mode][id] !== undefined) {
        svg = svg.replace('</svg>', c.after() + '</svg>');
      }
      pic.innerHTML = svg;
      if (!keepMsg) {
        msg.innerHTML = '';
        if (lock[mode][id]) {
          msg.appendChild(bi(q('Ca này đang khoá; con thử một ca khác để mở lại.', 'This case is locked; try another case to unlock it.')));
        } else if (picked[mode][id] !== undefined) {
          msg.appendChild(bi(c.why));
        } else {
          msg.appendChild(bi(q('Chọn một phương án trước khi xem kết quả.', 'Pick an option before seeing the result.')));
        }
      }
    }

    container.appendChild(modeBar);
    container.appendChild(intro);
    container.appendChild(caseBar);
    container.appendChild(promptEl);
    container.appendChild(pic);
    container.appendChild(pickBar);
    container.appendChild(msg);
    render();
  }

  mount.model = { GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-cattle-egret/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
