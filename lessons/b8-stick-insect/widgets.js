/* Widget for b8-stick-insect:
 * (1) change one thing on an assumed 20-second bird search on a bush and predict whether
 *     the bird spots the stick insect sooner, about the same, or later;
 * (2) read a clue about a stick insect and pick A, B or C.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [2, 0, 0, 1, 1, 2]. Game 2 answer sequence: [0, 1, 1, 2, 2, 0]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giây|phút|ngày|cành|con|trứng|câu|lượt|lần|tổ|que|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (s|sec|min|days|twigs|eggs|sentences|rounds|times|nests|sticks|%)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG string drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', GREY = '#64748b', SILVER = '#cbd5e1',
    STICK_COL = '#b45309', STICK_EDGE = '#78350f',
    TWIG = '#5c3317', LEAF = '#22c55e', LEAF_EDGE = '#15803d',
    BIRD = '#64748b', WIND = '#38bdf8', EGG = '#451a03', FLOOR = '#a16207',
    GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function shape(d, fill, stroke, w, more) {
    return '<path d="' + d + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, extra) {
    var sw = extra && extra.indexOf('stroke-width=') >= 0 ? '' : ' stroke-width="1.6"';
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '"' + sw : '') + (extra || '') + '/>';
  }
  function ellipse(cx, cy, rx, ry, fill, stroke, sw, extra) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }

  /** Slender light-brown stick insect: 6 thin legs, 2 short antennae, wingless. */
  function stickInsect(cx, cy, opts) {
    opts = opts || {};
    var sc = opts.scale || 1;
    var rot = opts.rot || 0;
    var fill = opts.pale ? '#cbd5e1' : STICK_COL;
    var edge = opts.pale ? '#64748b' : STICK_EDGE;
    var s = '<g class="stick-insect" transform="translate(' + r1(cx) + ',' + r1(cy) + ') rotate(' + rot + ') scale(' + sc + ')">';
    /* 6 slender legs (3 pairs) */
    s += path('M-16,-2 L-24,-14 L-32,-12 M-16,2 L-24,14 L-32,12', edge, 2, ' stroke-linecap="round" stroke-linejoin="round"');
    s += path('M0,-2 L-4,-16 L2,-20 M0,2 L-4,16 L2,20', edge, 2, ' stroke-linecap="round" stroke-linejoin="round"');
    s += path('M16,-2 L22,-15 L30,-13 M16,2 L22,15 L30,13', edge, 2, ' stroke-linecap="round" stroke-linejoin="round"');
    /* Long slender wingless body */
    s += rect(-30, -3.5, 60, 7, fill, edge, 1.6, 3.5);
    /* Head + 2 short antennae */
    s += dot(32, 0, 4, fill, edge);
    s += path('M35,-2 L44,-8 M35,2 L44,8', edge, 1.6, ' stroke-linecap="round"');
    /* Optional sway curved arrows (instruction figures only) */
    if (opts.sway) {
      s += path('M-14,-24 Q0,-32 14,-24', BLUE, 2.2, ' stroke-linecap="round"');
      s += path('M-14,24 Q0,32 14,24', BLUE, 2.2, ' stroke-linecap="round"');
    }
    s += '</g>';
    return s;
  }

  /** Dark-brown twig with small branches and optional green oval leaves. */
  function twig(x, y, w, opts) {
    opts = opts || {};
    var s = '<g class="twig">';
    s += path('M' + r1(x) + ',' + r1(y) + ' Q' + r1(x + w * 0.5) + ',' + r1(y - 6) + ' ' + r1(x + w) + ',' + r1(y + 2), TWIG, 5, ' stroke-linecap="round"');
    s += path('M' + r1(x + w * 0.35) + ',' + r1(y - 2) + ' L' + r1(x + w * 0.5) + ',' + r1(y - 22), TWIG, 3.2, ' stroke-linecap="round"');
    s += path('M' + r1(x + w * 0.7) + ',' + r1(y) + ' L' + r1(x + w * 0.85) + ',' + r1(y + 18), TWIG, 3.2, ' stroke-linecap="round"');
    if (opts.leaves !== false) {
      s += ellipse(x + w * 0.54, y - 26, 12, 6, LEAF, LEAF_EDGE, 1.5, ' transform="rotate(-22 ' + r1(x + w * 0.54) + ' ' + r1(y - 26) + ')"');
      s += ellipse(x + w * 0.88, y + 22, 12, 6, LEAF, LEAF_EDGE, 1.5, ' transform="rotate(24 ' + r1(x + w * 0.88) + ' ' + r1(y + 22) + ')"');
    }
    s += '</g>';
    return s;
  }

  /** Small grey bird with short beak. */
  function bird(cx, cy, sc) {
    sc = sc || 1;
    var s = '<g class="bird" transform="translate(' + r1(cx) + ',' + r1(cy) + ') scale(' + sc + ')">';
    s += ellipse(0, 0, 16, 11, BIRD, LINE, 1.8);
    s += dot(14, -7, 8, BIRD, LINE);
    s += shape('M21,-9 L30,-6 L21,-3 Z', '#f59e0b', LINE, 1.4);
    s += shape('M-14,0 L-26,-6 L-24,4 Z', '#475569', LINE, 1.4);
    s += dot(16, -8, 1.8, INK, null);
    s += '</g>';
    return s;
  }

  /** Three light-blue curved wind streaks. */
  function wind(x, y) {
    return '<g class="wind">' +
      path('M' + r1(x) + ',' + r1(y) + ' Q' + r1(x + 22) + ',' + r1(y - 7) + ' ' + r1(x + 44) + ',' + r1(y), WIND, 2.6, ' stroke-linecap="round"') +
      path('M' + r1(x + 4) + ',' + r1(y + 11) + ' Q' + r1(x + 26) + ',' + r1(y + 4) + ' ' + r1(x + 48) + ',' + r1(y + 11), WIND, 2.6, ' stroke-linecap="round"') +
      path('M' + r1(x - 2) + ',' + r1(y + 22) + ' Q' + r1(x + 20) + ',' + r1(y + 15) + ' ' + r1(x + 42) + ',' + r1(y + 22), WIND, 2.6, ' stroke-linecap="round"') +
      '</g>';
  }

  /** Forest floor brown strip with dry leaves and optional tiny dark-brown eggs. */
  function forestFloor(x, y, w, h, eggs) {
    var s = rect(x, y, w, h, FLOOR, TWIG, 1.6, 6);
    s += ellipse(x + w * 0.22, y + h * 0.5, 11, 4.5, '#d97706', TWIG, 1.2);
    s += ellipse(x + w * 0.72, y + h * 0.55, 11, 4.5, '#b45309', TWIG, 1.2);
    if (eggs) {
      s += ellipse(x + w * 0.42, y + h * 0.45, 4.5, 3, EGG, '#fef3c7', 0.8);
      s += ellipse(x + w * 0.52, y + h * 0.6, 4.5, 3, EGG, '#fef3c7', 0.8);
      s += ellipse(x + w * 0.6, y + h * 0.42, 4.5, 3, EGG, '#fef3c7', 0.8);
    }
    return s;
  }

  /* ---------- Game 1: Does the bird spot it sooner or later? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CHANGE_OPTS = [
    q('Mau hơn 20 giây', 'Sooner than 20 s'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Lâu hơn 20 giây', 'Later than 20 s')
  ];
  var CHANGE_RES = [
    q('mau hơn 20 giây', 'sooner than 20 s'),
    q('gần như vẫn thế', 'almost the same'),
    q('lâu hơn 20 giây', 'later than 20 s')
  ];
  var CHANGE = [
    {
      id: 's1', game: 'change', kind: 'dusk', answer: 2, opts: CHANGE_OPTS,
      tag: q('trời nhá nhem tối', 'sky turns to dusk'),
      ask: q('Giả sử ở cảnh mẫu ban ngày, con chim mất 20 giây mới tìm ra con bọ que trên bụi cây. Lúc này trời đã nhá nhem tối, mọi thứ khác y nguyên. Chim tìm ra sẽ thế nào?',
        'Assume in a daylight reference scene a bird takes 20 s to spot a stick insect on a bush. Now dusk falls while everything else stays the same. How does search time change?'),
      why: q('Trời nhá nhem tối làm chim khó nhìn rõ hình dáng con mồi hơn, nên mất lâu hơn 20 giây.',
        'Dim dusk light makes the insect harder to see by eye, so spotting it takes longer than 20 s.')
    },
    {
      id: 's2', game: 'change', kind: 'whiteRock', answer: 0, opts: CHANGE_OPTS,
      tag: q('bò qua tảng đá trắng', 'crosses a white rock'),
      ask: q('So với cảnh mẫu giả sử 20 giây trên bụi cành nâu, lần này con bọ que bò ngang một tảng đá trắng sáng, mọi thứ khác y nguyên. Chim tìm ra sẽ thế nào?',
        'Compared with the assumed 20 s bush scene, the brown stick insect walks across a bright white rock while everything else stays the same. How does search time change?'),
      why: q('Thân nâu nổi bật rõ trên nền đá trắng, nên chim tìm ra mau hơn 20 giây.',
        'A brown body stands out sharply against white stone, so the bird spots it sooner than 20 s.')
    },
    {
      id: 's3', game: 'change', kind: 'fastWalkCalm', answer: 0, opts: CHANGE_OPTS,
      tag: q('bước nhanh lúc lặng gió', 'walks fast in calm air'),
      ask: q('So với cảnh mẫu giả sử 20 giây, lần này trời lặng gió mà con bọ que bước nhanh từ cành này sang cành kia, mọi thứ khác y nguyên. Chim tìm ra sẽ thế nào?',
        'Compared with the assumed 20 s scene, the air is calm while the stick insect walks fast from twig to twig. How does search time change?'),
      why: q('Chuyển động bước nhanh giữa lúc cành lá đứng yên dễ hút mắt chim, nên tìm ra mau hơn 20 giây.',
        'Brisk walking while calm twigs stay still draws a bird’s eye, so it spots it sooner than 20 s.')
    },
    {
      id: 's4', game: 'change', kind: 'newNotebook', answer: 1, opts: CHANGE_OPTS,
      tag: q('đổi cuốn sổ ghi', 'switched field notebook'),
      ask: q('So với cảnh mẫu giả sử 20 giây, người quan sát đứng xa chỉ đổi cuốn sổ ghi từ bìa vàng sang bìa xanh, bụi cây và bọ que y nguyên. Chim tìm ra sẽ thế nào?',
        'Compared with the assumed 20 s scene, a distant observer only switches notebooks while bush and insect stay unchanged. How does search time change?'),
      why: q('Cuốn sổ của người đứng xa không đổi hình ảnh bụi cây trước mắt chim, nên vẫn gần 20 giây.',
        'A distant observer’s notebook does not change what the bird sees on the bush, so time stays near 20 s.')
    },
    {
      id: 's5', game: 'change', kind: 'paintPlaque', answer: 1, opts: CHANGE_OPTS,
      tag: q('sơn lại bảng tên cây', 'repainted tree plaque'),
      ask: q('So với cảnh mẫu giả sử 20 giây, nhân viên chỉ sơn lại cái bảng tên cây gắn sát gốc, tán cành và bọ que ở trên y nguyên. Chim tìm ra sẽ thế nào?',
        'Compared with the assumed 20 s scene, staff only repaint the tree plaque at the base while upper twigs and insect stay unchanged. How does search time change?'),
      why: q('Bảng tên dưới gốc không đổi tán cành nơi bọ que đậu, nên thời gian chim tìm vẫn gần 20 giây.',
        'The base plaque does not alter the twigs where the insect rests, so search time stays near 20 s.')
    },
    {
      id: 's6', game: 'change', kind: 'moreTwigs', answer: 2, opts: CHANGE_OPTS,
      tag: q('thêm nhiều cành cùng màu', 'more matching twigs'),
      ask: q('So với cảnh mẫu giả sử 20 giây, quanh con bọ que nay có thêm nhiều cành nhỏ cùng màu nâu đan xen, mọi thứ khác y nguyên. Chim tìm ra sẽ thế nào?',
        'Compared with the assumed 20 s scene, many extra brown twigs of the same colour surround the insect while everything else stays the same. How does search time change?'),
      why: q('Nhiều cành nhỏ cùng màu làm thân bọ que càng lẫn vào nền, nên chim tìm lâu hơn 20 giây.',
        'More matching brown twigs blend the body deeper into the background, so spotting takes longer than 20 s.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [0, 1, 1, 2, 2, 0] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'sixLegs', answer: 0,
      tag: q('có sáu chân mảnh', 'has six slender legs'),
      resTag: q('A. nó là côn trùng', 'A. it is an insect'),
      ask: q('Nhìn kỹ dọc thân con bọ que thấy nó có đúng sáu chân mảnh và hai râu ngắn ở đầu. Dấu này nói gì?',
        'Looking closely along a stick insect shows exactly six slender legs and two short antennae. What does this clue tell?'),
      opts: [
        q('A. Bọ que thuộc nhóm côn trùng sáu chân, khác với nhện tám chân', 'A. It is a six-legged insect, unlike eight-legged spiders'),
        q('B. Bọ que là một nhánh cây non mọc thêm sáu rễ phụ để bám cành', 'B. It is a young twig growing six extra roots to grip branches'),
        q('C. Bọ que là loài thằn lằn nhỏ bị rụng mất đuôi khi trốn chim', 'C. It is a tiny lizard that dropped its tail while hiding')
      ],
      why: q('Động vật có sáu chân và cặp râu ở đầu như bọ que thuộc nhóm côn trùng.',
        'Six legs and a pair of antennae identify the stick insect as an insect.')
    },
    {
      id: 'd2', game: 'clue', kind: 'chewedLeaf', answer: 1,
      tag: q('mép lá bị gặm khuyết', 'notches along leaf edge'),
      resTag: q('B. bọ que ăn lá cây', 'B. stick insects eat leaves'),
      ask: q('Trên những chiếc lá non chỗ bọ que hay đậu xuất hiện nhiều vết gặm khuyết đều dọc mép lá. Dấu này nói gì?',
        'Fresh leaves where stick insects rest show tidy chewed notches along their edges. What does this clue tell?'),
      opts: [
        q('A. Bọ que dùng răng cắn lá rơi xuống để làm tổ ấm dưới mặt đất', 'A. It cuts leaves down to build a warm nest on the ground'),
        q('B. Bọ que là sinh vật tiêu thụ dùng lá cây làm nguồn thức ăn chính', 'B. The stick insect is a consumer that feeds mainly on leaves'),
        q('C. Lá cây tự rách mép mỗi khi có gió mạnh thổi qua tán bụi', 'C. Leaves tear neatly along their edges whenever wind blows')
      ],
      why: q('Vết gặm đều dọc mép lá là dấu hiệu bọ que ăn lá cây để sống.',
        'Tidy notches along leaf edges are a classic sign that stick insects feed on leaves.')
    },
    {
      id: 'd3', game: 'clue', kind: 'forestEggs', answer: 1,
      tag: q('hạt nhỏ dưới nền rừng', 'tiny seeds on forest floor'),
      resTag: q('B. đó là trứng bọ que', 'B. those are its eggs'),
      ask: q('Dưới nền rừng lẫn trong lá khô có những hạt nâu nhỏ giống hạt cây, nhưng để yên lại nở ra con non sáu chân. Dấu này nói gì?',
        'Among dry leaves on the forest floor lie tiny brown seed-like pellets that hatch into six-legged young. What does this clue tell?'),
      opts: [
        q('A. Đó là hạt cây rừng nảy mầm thành con vật khi gặp đất ẩm', 'A. They are tree seeds that sprout into animals in damp soil'),
        q('B. Đó là trứng của bọ que có vỏ ngoài giống hạt để khó bị chú ý', 'B. They are stick insect eggs shaped like seeds to stay unnoticed'),
        q('C. Đó là những viên sỏi tròn nhỏ bị kiến tha về chất quanh gốc cây', 'C. They are small round pebbles stacked by ants near tree roots')
      ],
      why: q('Nhiều loài bọ que đẻ trứng nhỏ màu nâu giống hạt cây rải xuống nền rừng, rồi con non nở từ đó.',
        'Many stick insects drop tiny seed-like eggs onto the forest floor, from which young hatch.')
    },
    {
      id: 'd4', game: 'clue', kind: 'moltSkin', answer: 2,
      tag: q('vỏ mỏng hình bọ que', 'thin empty insect shell'),
      resTag: q('C. vừa lột xác lớn lên', 'C. just molted to grow'),
      ask: q('Dưới cành cây vướng một chiếc vỏ mỏng rỗng bên trong, có đủ hình dáng thân và sáu chân như bọ que. Dấu này nói gì?',
        'Hanging from a twig is a thin hollow shell shaped just like a stick insect with six legs. What does this clue tell?'),
      opts: [
        q('A. Con bọ que đã khô héo hẳn sau một buổi trưa nắng nóng kéo dài', 'A. The stick insect dried out completely after a hot noon'),
        q('B. Một loài nhện lớn đã đan tơ thành hình bọ que để dọa chim', 'B. A large spider wove silk into a stick insect shape'),
        q('C. Con bọ que vừa lột bỏ lớp vỏ chật cũ để cơ thể lớn thêm', 'C. The stick insect just shed its tight old skin to grow bigger')
      ],
      why: q('Côn trùng như bọ que có lớp vỏ ngoài cứng nên phải lột xác nhiều lần trong quá trình lớn lên.',
        'Insects like stick insects have a firm outer shell and must shed it several times as they grow.')
    },
    {
      id: 'd5', game: 'clue', kind: 'nightFeeder', answer: 2,
      tag: q('ban đêm bò ăn, ngày im', 'feeds at night, still by day'),
      resTag: q('C. kiếm ăn chủ yếu đêm', 'C. feeds mainly at night'),
      ask: q('Theo dõi cả ngày thấy bọ que nằm gần như bất động trên cành lúc trời sáng, tới đêm mới bò ra gặm lá. Dấu này nói gì?',
        'Watching all day shows the stick insect stays nearly motionless in daylight and crawls out to eat leaves at night. What does this clue tell?'),
      opts: [
        q('A. Ban ngày bọ que không cần ăn vì lá cây chỉ có chất dinh dưỡng ban đêm', 'A. Leaves only contain nutrients at night, so it skips daytime meals'),
        q('B. Ban ngày mắt bọ que bị chói hẳn nên chân nó không thể cử động', 'B. Bright daylight freezes its legs so it cannot move at all'),
        q('C. Bọ que kiếm ăn chủ yếu vào ban đêm để giảm nguy cơ lộ trước mắt chim', 'C. It feeds mainly at night, lowering the chance of being seen by birds')
      ],
      why: q('Kiếm ăn vào ban đêm và ít cử động ban ngày là tập tính thích nghi giúp bọ que bớt lộ trước kẻ săn mồi nhìn bằng mắt.',
        'Feeding at night and staying still by day helps reduce the risk of being spotted by visual predators.')
    },
    {
      id: 'd6', game: 'clue', kind: 'windSway', answer: 0,
      tag: q('gió thổi là thân lắc', 'body sways when wind blows'),
      resTag: q('A. tự nhún chân lắc theo', 'A. rocks on legs in wind'),
      ask: q('Gió nhẹ vừa thổi qua bụi cây, con bọ que đậu trên cành lập tức nhún chân cho thân đung đưa nhịp nhàng. Dấu này nói gì?',
        'As a light breeze sweeps the bush, the perched stick insect flexes its legs so its body sways rhythmically. What does this clue tell?'),
      opts: [
        q('A. Con bọ que tự nhún chân lắc thân tạo nhịp gần giống cành trong gió', 'A. It rocks on its legs in a rhythm close to windblown twigs'),
        q('B. Chân bọ que quá yếu nên gió nhẹ đã đẩy cả thân nó trượt ngang cành', 'B. Its legs are too weak so even light wind pushes it sideways'),
        q('C. Con bọ que đang lắc mạnh để rũ hết bụi bẩn bám trên lớp vỏ lưng', 'C. It shakes hard to brush loose dust off its back')
      ],
      why: q('Khi gặp gió, nhiều loài bọ que chủ động nhún chân tạo nhịp lắc gần giống cành cây đung đưa.',
        'In a breeze, many stick insects actively rock on their legs at a rhythm close to swaying twigs.')
    }
  ];

  var GAMES = [
    {
      id: 'change', task: 'b8bq-t1',
      name: q('Chim tìm lâu hơn hay mau hơn?', 'Does the bird spot it sooner or later?'),
      rule: q('Mỗi ca đổi đúng một thứ so với cảnh mẫu giả sử chim mất 20 giây tìm ra bọ que trên bụi cây. Con đoán thời gian tìm sẽ thế nào.',
        'Each case changes one thing from an assumed 20 s search on a bush. Predict how the bird’s search time changes.'),
      cases: CHANGE
    },
    {
      id: 'clue', task: 'b8bq-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Đọc dấu hiệu ở con bọ que rồi chọn ý A, B hay C đúng nhất.',
        'Read the clue about the stick insect and pick the best option A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function changeBadge(ans) {
    var col = ans === 0 ? RED : ans === 1 ? BLUE : GREEN;
    var bg = ans === 0 ? '#fee2e2' : ans === 1 ? '#dbeafe' : '#dcfce7';
    var s = rect(326, 84, 60, 58, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += KL.svg.arrow(356, 96, 356, 130, RED, 4.5);
    else if (ans === 1) s += path('M341,108 H371 M341,118 H371', BLUE, 4, ' stroke-linecap="round"');
    else s += KL.svg.arrow(356, 130, 356, 96, GREEN, 4.5);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'change') {
      /* Left: reference bush daylight scene */
      s += rect(16, 46, 126, 132, '#ecfdf5', LINE, 1.8, 12);
      s += twig(24, 132, 106, { leaves: true });
      s += stickInsect(78, 118, { scale: 0.72, rot: -10 });
      s += bird(52, 74, 0.72);
      s += KL.svg.arrow(148, 112, 174, 112, LINE, 3.4);

      /* Right: changed scene */
      var bg = c.kind === 'dusk' ? '#1e293b' : '#ecfdf5';
      s += rect(180, 46, 132, 132, bg, LINE, 1.8, 12);
      if (c.kind === 'dusk') {
        s += dot(288, 68, 10, '#fef08a', '#facc15');
        s += twig(192, 134, 106, { leaves: true });
        s += stickInsect(246, 120, { scale: 0.72, rot: -10 });
      } else if (c.kind === 'whiteRock') {
        s += ellipse(246, 130, 48, 30, '#ffffff', '#94a3b8', 2);
        s += stickInsect(246, 126, { scale: 0.78, rot: 4 });
      } else if (c.kind === 'fastWalkCalm') {
        s += twig(192, 136, 106, { leaves: true });
        s += stickInsect(246, 112, { scale: 0.74, rot: -6 });
        s += path('M210,92 H240 M216,100 H236', RED, 2.2, ' stroke-linecap="round"');
      } else if (c.kind === 'newNotebook') {
        s += twig(192, 136, 106, { leaves: true });
        s += stickInsect(236, 122, { scale: 0.72, rot: -10 });
        s += rect(274, 58, 26, 32, '#2563eb', '#ffffff', 1.8, 4);
      } else if (c.kind === 'paintPlaque') {
        s += twig(192, 122, 106, { leaves: true });
        s += stickInsect(236, 108, { scale: 0.72, rot: -10 });
        s += rect(264, 146, 36, 18, '#facc15', LINE, 1.5, 3);
      } else {
        /* moreTwigs */
        s += twig(190, 96, 110, { leaves: false });
        s += twig(190, 126, 110, { leaves: true });
        s += twig(190, 152, 110, { leaves: false });
        s += stickInsect(246, 124, { scale: 0.72, rot: -8 });
      }

      if (!done) {
        s += KL.svg.t(356, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
        s += '<g class="found" data-ans="' + c.answer + '">' + changeBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 218, CHANGE_RES[c.answer].vi, CHANGE_RES[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue */
    if (c.kind === 'sixLegs') {
      s += rect(28, 44, 266, 136, '#fef3c7', LINE, 1.6, 12);
      s += stickInsect(162, 112, { scale: 1.55, rot: 0 });
    } else if (c.kind === 'chewedLeaf') {
      s += rect(28, 44, 266, 136, '#ecfdf5', LINE, 1.6, 12);
      /* Leaf with chewed edge notches */
      s += shape('M84,116 Q140,56 226,112 Q186,124 176,112 Q166,132 146,120 Q132,140 84,116 Z', LEAF, LEAF_EDGE, 2.2);
      s += stickInsect(156, 86, { scale: 0.9, rot: 12 });
    } else if (c.kind === 'forestEggs') {
      s += rect(28, 44, 266, 136, '#fefce8', LINE, 1.6, 12);
      s += forestFloor(42, 116, 238, 52, true);
      s += dot(164, 140, 22, 'none', RED, ' stroke-width="2" stroke-dasharray="4 3"');
    } else if (c.kind === 'moltSkin') {
      s += rect(28, 44, 266, 136, '#f8fafc', LINE, 1.6, 12);
      s += twig(54, 90, 210, { leaves: true });
      s += stickInsect(160, 128, { scale: 1.25, rot: 4, pale: true });
    } else if (c.kind === 'nightFeeder') {
      s += rect(28, 44, 126, 136, '#fef9c3', LINE, 1.6, 10);
      s += dot(132, 66, 10, '#facc15', '#ea580c');
      s += twig(40, 134, 100, { leaves: true });
      s += stickInsect(90, 122, { scale: 0.72, rot: -10 });
      s += rect(168, 44, 126, 136, '#1e293b', LINE, 1.6, 10);
      s += dot(272, 66, 10, '#fef08a', '#facc15');
      s += twig(180, 134, 100, { leaves: true });
      s += stickInsect(232, 106, { scale: 0.78, rot: 8 });
    } else {
      /* windSway */
      s += rect(28, 44, 266, 136, '#ecfdf5', LINE, 1.6, 12);
      s += wind(44, 72);
      s += twig(80, 140, 190, { leaves: true });
      s += stickInsect(176, 118, { scale: 1.15, rot: -8 });
    }

    if (!done) {
      s += KL.svg.t(351, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(316, 80, 70, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(351, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 218, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-stick-insect-w', '.b8bq .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8bq .wk-seg{flex-wrap:wrap}.b8bq .wk-seg button{min-height:46px;min-width:48px}.b8bq .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8bq'), redraw = [];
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

    var pic = KL.svg.create(400, 256, {
      alt: q('Hình bụi cây có bọ que hoặc dấu hiệu của bọ que cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Bush scene or stick insect clue picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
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
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, CHANGE: CHANGE, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: { r1: r1, path: path, shape: shape, rect: rect, dot: dot, ellipse: ellipse, stickInsect: stickInsect, twig: twig, bird: bird, wind: wind, forestFloor: forestFloor }
  };
  KL.registerWidget('b8-stick-insect/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
