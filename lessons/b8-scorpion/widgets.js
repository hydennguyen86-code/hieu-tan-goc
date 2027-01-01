/* Widget for b8-scorpion:
 * (1) change one thing on an assumed rocky patch of 20 scorpions out tonight and predict whether
 *     fewer, about the same, or more come out;
 * (2) read a clue about a scorpion and pick A, B or C.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [1, 0, 0, 2, 2, 1]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (nm|m²|m|lux|con|phút|tối|đêm|câu|lần|ô)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (nm|m²|m|lux|scorpions|min|nights|sentences|times)(?![a-z²³])/g, '$1\u00a0$2');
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
    SCORP_BROWN = '#78350f', SCORP_BROWN_EDGE = '#451a03',
    SCORP_GLOW = '#4ade80', SCORP_GLOW_EDGE = '#15803d',
    UV_BEAM = '#d8b4fe', WHITE_BEAM = '#fef08a',
    ROCK = '#94a3b8', ROCK_DARK = '#64748b',
    SOIL = '#fef3c7', NIGHT = '#1e293b',
    CRICKET = '#92400e',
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
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }

  /** Top-down scorpion: 2 front pincers, 8 legs (4 per side), segmented curved tail with stinger. */
  function scorpion(cx, cy, opts) {
    opts = opts || {};
    var sc = opts.scale || 1;
    var glow = !!opts.glow;
    var faint = !!opts.faint;
    var fill = glow ? SCORP_GLOW : (faint ? '#a8a29e' : SCORP_BROWN);
    var edge = glow ? SCORP_GLOW_EDGE : (faint ? '#57534e' : SCORP_BROWN_EDGE);
    var s = '<g class="scorpion" data-glow="' + (glow ? '1' : '0') + '" transform="translate(' + r1(cx) + ',' + r1(cy) + ') scale(' + sc + ')">';
    if (glow) {
      s += ellipse(0, 0, 44, 34, '#86efac', null, 0).replace('/>', ' opacity="0.28"/>');
    }
    /* 8 walking legs (4 left, 4 right) */
    var ys = [-14, -4, 6, 16];
    for (var i = 0; i < 4; i++) {
      var y = ys[i];
      s += path('M-10,' + y + ' L-22,' + (y - 3) + ' L-30,' + (y + 3), edge, 2.4, ' stroke-linecap="round" stroke-linejoin="round"');
      s += path('M10,' + y + ' L22,' + (y - 3) + ' L30,' + (y + 3), edge, 2.4, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    /* 2 front pincers (pedipalps) */
    s += path('M-8,-18 L-18,-28 L-14,-40', edge, 3.2, ' stroke-linecap="round" stroke-linejoin="round"');
    s += shape('M-14,-40 C-22,-46 -18,-55 -10,-50 C-14,-47 -13,-43 -10,-42 Z', fill, edge, 1.8);
    s += path('M8,-18 L18,-28 L14,-40', edge, 3.2, ' stroke-linecap="round" stroke-linejoin="round"');
    s += shape('M14,-40 C22,-46 18,-55 10,-50 C14,-47 13,-43 10,-42 Z', fill, edge, 1.8);
    /* Body oval */
    s += ellipse(0, 0, 12, 22, fill, edge, 2);
    /* Segmented curved tail + stinger */
    s += dot(0, 24, 5.2, fill, edge);
    s += dot(2, 33, 4.6, fill, edge);
    s += dot(7, 41, 4.2, fill, edge);
    s += dot(14, 46, 3.8, fill, edge);
    s += shape('M17,46 C23,46 25,40 21,36 C21,41 18,43 15,44 Z', edge, edge, 1.2);
    s += '</g>';
    return s;
  }

  /** Grey flashlight tube with either light-purple UV beam or pale-yellow white beam. */
  function lamp(x, y, opts) {
    opts = opts || {};
    var uv = opts.uv !== false;
    var dir = opts.dir || 'down';
    var s = '<g class="lamp" data-uv="' + (uv ? '1' : '0') + '" transform="translate(' + r1(x) + ',' + r1(y) + ')">';
    if (dir === 'right') {
      if (opts.on !== false) {
        s += shape('M34,-9 L116,-36 L116,36 L34,9 Z', uv ? UV_BEAM : WHITE_BEAM, null, 0, ' opacity="0.52"');
      }
      s += rect(-14, -9, 44, 18, GREY, INK, 1.8, 4);
      s += rect(26, -12, 10, 24, SILVER, INK, 1.8, 3);
    } else {
      if (opts.on !== false) {
        s += shape('M-11,26 L-48,108 L48,108 L11,26 Z', uv ? UV_BEAM : WHITE_BEAM, null, 0, ' opacity="0.52"');
      }
      s += rect(-9, -16, 18, 38, GREY, INK, 1.8, 4);
      s += rect(-12, 18, 24, 10, SILVER, INK, 1.8, 3);
    }
    s += '</g>';
    return s;
  }

  /** Rounded grey rock chunk. */
  function rock(x, y, w, h) {
    return shape('M' + r1(x) + ',' + r1(y + h * 0.7) +
      ' Q' + r1(x + w * 0.12) + ',' + r1(y + h * 0.1) + ' ' + r1(x + w * 0.5) + ',' + r1(y) +
      ' Q' + r1(x + w * 0.9) + ',' + r1(y + h * 0.12) + ' ' + r1(x + w) + ',' + r1(y + h * 0.75) +
      ' Q' + r1(x + w * 0.5) + ',' + r1(y + h) + ' ' + r1(x) + ',' + r1(y + h * 0.7) + ' Z',
      ROCK, ROCK_DARK, 2);
  }

  /** Small brown oval cricket. */
  function cricket(cx, cy) {
    var s = '<g class="cricket" transform="translate(' + r1(cx) + ',' + r1(cy) + ')">';
    s += ellipse(0, 0, 10, 5.5, CRICKET, '#451a03', 1.5);
    s += path('M-10,-2 L-17,-7 M-10,2 L-17,7', '#451a03', 1.4, ' stroke-linecap="round"');
    s += path('M4,-4 L9,-10 L13,-4 M4,4 L9,10 L13,4', '#451a03', 1.5, ' stroke-linecap="round"');
    s += '</g>';
    return s;
  }

  /* ---------- Game 1: More or fewer out tonight? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var CHANGE_OPTS = [
    q('Ít hơn 20 con', 'Fewer than 20'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Nhiều hơn 20 con', 'More than 20')
  ];
  var CHANGE_RES = [
    q('ít hơn 20 con', 'fewer than 20'),
    q('gần như vẫn thế', 'almost the same'),
    q('nhiều hơn 20 con', 'more than 20')
  ];
  var CHANGE = [
    {
      id: 's1', game: 'change', kind: 'coldNight', answer: 0, opts: CHANGE_OPTS,
      tag: q('đêm lạnh hẳn đi', 'much colder night'),
      ask: q('Giả sử đêm mẫu ấm và khô, nhóm khảo sát đếm được 20 con bọ cạp ra mặt đất trên bãi đá. Đêm nay trời lạnh hẳn đi, mọi thứ khác y nguyên. Số con ra ngoài sẽ thế nào?',
        'Assume on a warm dry reference night surveyors count 20 scorpions out on a rocky patch. Tonight turns much colder while everything else stays the same. How does the count change?'),
      why: q('Trời lạnh hẳn đi khiến bọ cạp ít ra khỏi khe đá hơn, nên số con đếm được ít hơn 20 con.',
        'A much colder night keeps more scorpions sheltered in rock crevices, so fewer than 20 come out.')
    },
    {
      id: 's2', game: 'change', kind: 'warmDryNight', answer: 2, opts: CHANGE_OPTS,
      tag: q('đêm ấm và khô ráo hơn', 'warmer, drier night'),
      ask: q('So với đêm mẫu giả sử 20 con, đêm nay trời ấm và khô ráo hơn, mọi thứ khác y nguyên. Số con ra ngoài trên bãi đá sẽ thế nào?',
        'Compared with the assumed 20-scorpion reference night, tonight is warmer and drier while everything else stays the same. How does the count change?'),
      why: q('Đêm ấm và khô ráo thuận lợi cho bọ cạp ra kiếm mồi hơn, nên số con đếm được nhiều hơn 20 con.',
        'A warmer, drier night suits foraging better, so more than 20 scorpions come out.')
    },
    {
      id: 's3', game: 'change', kind: 'moreCrevices', answer: 2, opts: CHANGE_OPTS,
      tag: q('bãi có thêm khe đá', 'more rock crevices added'),
      ask: q('So với bãi mẫu giả sử 20 con, bãi đá nay có thêm nhiều khe đá trú ẩn nên có thêm bọ cạp tới ở, thời tiết y nguyên. Số con ra ngoài sẽ thế nào?',
        'Compared with the assumed 20-scorpion patch, more rock crevices are added so more scorpions settle there under the same weather. How does the count change?'),
      why: q('Thêm nơi trú ban ngày giúp quần thể bọ cạp ở bãi đông hơn, nên đêm có nhiều hơn 20 con ra ngoài.',
        'Extra daytime shelter supports a larger population on the patch, so more than 20 come out at night.')
    },
    {
      id: 's4', game: 'change', kind: 'newNotebook', answer: 1, opts: CHANGE_OPTS,
      tag: q('đổi cuốn sổ ghi', 'switched field notebook'),
      ask: q('So với đêm mẫu giả sử 20 con, người khảo sát chỉ đổi cuốn sổ ghi từ bìa xanh sang bìa đỏ, còn thời tiết và bãi đá y nguyên. Số con ra ngoài sẽ thế nào?',
        'Compared with the assumed 20-scorpion night, the surveyor only switches from a blue notebook to a red one while weather and patch stay unchanged. How does the count change?'),
      why: q('Màu cuốn sổ ghi không ảnh hưởng tới môi trường của bọ cạp, nên số con ra ngoài vẫn gần 20 con.',
        'Notebook colour does not affect the scorpions’ environment, so the count stays near 20.')
    },
    {
      id: 's5', game: 'change', kind: 'paintSign', answer: 1, opts: CHANGE_OPTS,
      tag: q('sơn lại bảng tên đường', 'repainted trail sign'),
      ask: q('So với đêm mẫu giả sử 20 con, nhân viên chỉ sơn lại tấm bảng tên ở đầu đường vào bãi, mọi thứ trên bãi đá và thời tiết y nguyên. Số con ra ngoài sẽ thế nào?',
        'Compared with the assumed 20-scorpion night, staff only repaint the trailhead sign while the rocky patch and weather stay unchanged. How does the count change?'),
      why: q('Sơn lại bảng tên ở đầu đường không đổi điều kiện sống trên bãi đá, nên số con ra ngoài vẫn gần 20 con.',
        'Repainting a trailhead sign does not alter conditions on the rocky patch, so the count stays near 20.')
    },
    {
      id: 's6', game: 'change', kind: 'heavyRain', answer: 0, opts: CHANGE_OPTS,
      tag: q('mưa to suốt đêm', 'heavy rain all night'),
      ask: q('So với đêm mẫu giả sử 20 con, đêm nay trời đổ mưa to suốt đêm trên bãi đá, mọi thứ khác y nguyên. Số con ra ngoài sẽ thế nào?',
        'Compared with the assumed 20-scorpion night, heavy rain pours over the rocky patch all night while everything else stays the same. How does the count change?'),
      why: q('Mưa to suốt đêm khiến bọ cạp ẩn sâu trong khe đá ít ra mặt đất, nên số con đếm được ít hơn 20 con.',
        'Heavy rain all night keeps scorpions tucked inside crevices, so fewer than 20 come out.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [1, 0, 0, 2, 2, 1] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'uvVsWhite', answer: 1,
      tag: q('đèn thường nâu, đèn tím xanh', 'brown vs green glow'),
      resTag: q('B. vỏ nhận tia phát xanh', 'B. shell glows under UV'),
      ask: q('Soi đèn thường thấy bọ cạp nâu đen, còn soi đèn tia cực tím thì cả thân nó sáng xanh lục. Dấu này nói gì?',
        'Under a normal torch a scorpion looks dark brown, yet under a UV lamp its whole body glows green. What does this clue tell?'),
      opts: [
        q('A. Ánh đèn tím nhuộm tạm màu xanh lên đá và đất xung quanh nó', 'A. Purple light temporarily dyes the nearby stones and soil green'),
        q('B. Lớp vỏ ngoài nhận tia cực tím rồi phát ra ánh sáng xanh lục', 'B. Its outer shell absorbs ultraviolet rays and emits green light'),
        q('C. Con bọ cạp tự đổi màu da thật nhanh để hoà lẫn với lá cây', 'C. The scorpion rapidly changes skin colour to blend with leaves')
      ],
      why: q('Chất nằm sẵn trong lớp vỏ ngoài của bọ cạp nhận tia cực tím rồi phát lại ánh sáng xanh lục.',
        'A substance in the scorpion’s outer shell absorbs ultraviolet rays and emits green light.')
    },
    {
      id: 'd2', game: 'clue', kind: 'eightLegs', answer: 0,
      tag: q('có tám chân bước', 'has eight walking legs'),
      resTag: q('A. nhóm hình nhện', 'A. arachnid, not insect'),
      ask: q('Đếm kỹ hai bên thân bọ cạp thấy nó có tất cả tám chân bước, khác hẳn bọ cánh cứng hay kiến. Dấu này nói gì?',
        'Counting carefully along both sides shows eight walking legs, unlike beetles or ants. What does this clue tell?'),
      opts: [
        q('A. Bọ cạp thuộc nhóm hình nhện, không phải nhóm côn trùng sáu chân', 'A. Scorpions are arachnids, not six-legged insects'),
        q('B. Bọ cạp là một loài côn trùng lớn có thêm hai chân dự phòng', 'B. Scorpions are large insects carrying two spare legs'),
        q('C. Hai chân sau của bọ cạp thật ra chỉ là râu mềm mọc dài ra', 'C. The back two legs are actually long soft antennae')
      ],
      why: q('Động vật có tám chân bước như nhện và bọ cạp thuộc lớp hình nhện, không phải côn trùng.',
        'Eight-legged animals like spiders and scorpions belong to arachnids, not insects.')
    },
    {
      id: 'd3', game: 'clue', kind: 'twoPincers', answer: 0,
      tag: q('hai càng to phía trước', 'two big front pincers'),
      resTag: q('A. kẹp giữ con mồi', 'A. grip prey firmly'),
      ask: q('Phía trước đầu bọ cạp có hai chiếc càng to và khoẻ luôn vươn ra trước khi nó đi kiếm ăn. Dấu này nói gì?',
        'At the front sit two sturdy pincers held forward whenever the scorpion hunts. What does this clue tell?'),
      opts: [
        q('A. Hai càng giúp bọ cạp kẹp giữ con mồi nhỏ như dế hay bọ', 'A. The pincers help grip small prey such as crickets or beetles'),
        q('B. Hai càng dùng để phát ra ánh sáng xanh chiếu đường ban đêm', 'B. The pincers emit green light to light the path at night'),
        q('C. Hai càng giúp bọ cạp bay ngắn qua những khe đá hẹp trên bãi', 'C. The pincers help the scorpion glide across narrow rock gaps')
      ],
      why: q('Hai càng trước là công cụ chính để bọ cạp tóm và giữ chặt con mồi nhỏ.',
        'The front pincers are the scorpion’s main tools for grabbing and holding small prey.')
    },
    {
      id: 'd4', game: 'clue', kind: 'tailStinger', answer: 2,
      tag: q('ngòi nhọn cuối đuôi', 'stinger at tail tip'),
      resTag: q('C. chích nọc săn mồi, tự vệ', 'C. injects venom to hunt/defend'),
      ask: q('Cuối chiếc đuôi chia đốt cong vút của bọ cạp có một cái ngòi nhọn nhỏ. Dấu này nói gì?',
        'At the tip of the scorpion’s curved segmented tail sits a sharp stinger. What does this clue tell?'),
      opts: [
        q('A. Ngòi đuôi chỉ là chiếc gai khô giúp bọ cạp gãi sạch cát trên lưng', 'A. The tip is just a dry spine for brushing sand off its back'),
        q('B. Ngòi đuôi là chỗ duy nhất trên thân bọ cạp phát ra ánh sáng xanh', 'B. The tail tip is the only body part that glows green'),
        q('C. Ngòi đuôi dùng để chích nọc khi bắt mồi lớn hoặc khi tự vệ', 'C. The stinger injects venom to subdue prey or defend itself')
      ],
      why: q('Ngòi cuối đuôi nối với tuyến nọc, giúp bọ cạp khuất phục con mồi và tự vệ khi bị đe dọa.',
        'The tail stinger delivers venom to subdue prey and defend the scorpion when threatened.')
    },
    {
      id: 'd5', game: 'clue', kind: 'underRockDay', answer: 2,
      tag: q('ban ngày nằm dưới đá', 'rests under rock by day'),
      resTag: q('C. chỗ mát và giữ hơi ẩm', 'C. cooler and less dry'),
      ask: q('Ban ngày trời nắng gắt, bọ cạp nằm im dưới hòn đá phẳng trên bãi thay vì bò ngoài mặt đất. Dấu này nói gì?',
        'During hot sunny hours, a scorpion lies still beneath a flat stone instead of crossing open ground. What does this clue tell?'),
      opts: [
        q('A. Hòn đá truyền năng lượng cho vỏ bọ cạp tích sẵn ánh sáng xanh', 'A. The stone charges the scorpion’s shell with green light'),
        q('B. Bọ cạp ngủ đông suốt cả mùa hè dưới đá và không bao giờ ra ngoài', 'B. Scorpions hibernate all summer and never come out at all'),
        q('C. Gầm đá mát hơn và ít khô rát hơn ngoài nắng, giúp nó đỡ mất nước', 'C. Under the rock is cooler and less dry, reducing water loss')
      ],
      why: q('Gầm đá mát và giữ hơi ẩm tốt hơn ngoài nắng gắt, nên bọ cạp núp ban ngày rồi mới ra ban đêm.',
        'Beneath a rock is cooler and holds moisture better than open sun, so scorpions shelter by day and emerge at night.')
    },
    {
      id: 'd6', game: 'clue', kind: 'cricketVibe', answer: 1,
      tag: q('dế tới gần đã quay càng', 'turns toward nearby cricket'),
      resTag: q('B. cảm nhận rung động nhỏ', 'B. senses tiny ground vibrations'),
      ask: q('Con dế bước ngang trên cát chưa hề chạm vô thân mà bọ cạp đã quay ngay hai càng về đúng phía con dế. Dấu này nói gì?',
        'A cricket walks across nearby sand without touching it, yet the scorpion turns both pincers right toward the cricket. What does this clue tell?'),
      opts: [
        q('A. Con dế phát ra tiếng kêu cực to khiến mặt đất rung bần bật', 'A. The cricket makes a loud call that shakes the whole ground'),
        q('B. Bọ cạp cảm nhận được rung động nhỏ từ bước chân con dế qua mặt cát', 'B. The scorpion senses tiny vibrations from the cricket’s steps in sand'),
        q('C. Bọ cạp dùng ánh sáng xanh trên lưng để rọi đường tìm con dế', 'C. The scorpion shines green light from its back to spot the cricket')
      ],
      why: q('Bọ cạp có cơ quan nhạy với rung động nhỏ trên mặt đất nên định hướng được con mồi trong bóng tối.',
        'Scorpions have sensitive vibration receptors that let them locate prey across sand in the dark.')
    }
  ];

  var GAMES = [
    {
      id: 'change', task: 'b8bc-t1',
      name: q('Ra ngoài nhiều hơn hay ít hơn?', 'More or fewer out tonight?'),
      rule: q('Mỗi ca đổi đúng một thứ so với đêm mẫu giả sử đếm được 20 con trên bãi đá. Con đoán số con ra ngoài sẽ thế nào.',
        'Each case changes one thing from an assumed 20-scorpion reference night. Predict how many come out.'),
      cases: CHANGE
    },
    {
      id: 'clue', task: 'b8bc-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Đọc dấu hiệu ở con bọ cạp rồi chọn ý A, B hay C đúng nhất.',
        'Read the clue about the scorpion and pick the best option A, B or C.'),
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
      /* Left: reference rocky patch at night */
      s += rect(16, 46, 126, 132, NIGHT, LINE, 1.8, 12);
      s += rock(28, 134, 42, 26);
      s += rock(86, 138, 44, 24);
      s += scorpion(78, 104, { scale: 0.72, glow: true });
      s += KL.svg.arrow(148, 112, 174, 112, LINE, 3.4);

      /* Right: changed night */
      s += rect(180, 46, 132, 132, NIGHT, LINE, 1.8, 12);
      s += rock(192, 134, 42, 26);
      s += rock(254, 138, 44, 24);
      if (c.kind === 'coldNight') {
        /* Snowflake symbol */
        s += path('M246,66 V90 M234,78 H258 M238,70 L254,86 M254,70 L238,86', '#93c5fd', 2.4, ' stroke-linecap="round"');
        if (done) s += scorpion(246, 124, { scale: 0.52, glow: true });
      } else if (c.kind === 'warmDryNight') {
        /* Warm crescent thermometer dot */
        s += dot(292, 66, 9, '#fb923c', '#fed7aa');
        s += scorpion(226, 104, { scale: 0.65, glow: true });
        if (done) s += scorpion(274, 108, { scale: 0.65, glow: true });
      } else if (c.kind === 'moreCrevices') {
        s += rock(218, 104, 44, 24);
        s += rock(258, 96, 40, 22);
        s += scorpion(214, 82, { scale: 0.58, glow: true });
        if (done) s += scorpion(276, 78, { scale: 0.58, glow: true });
      } else if (c.kind === 'newNotebook') {
        s += rect(272, 58, 28, 34, '#ef4444', '#ffffff', 1.8, 4);
        s += path('M278,68 H294 M278,76 H294', '#ffffff', 1.6);
        s += scorpion(232, 106, { scale: 0.72, glow: true });
      } else if (c.kind === 'paintSign') {
        s += rect(266, 62, 34, 20, '#facc15', '#ffffff', 1.6, 3);
        s += path('M283,82 V102', '#cbd5e1', 2.5);
        s += scorpion(230, 106, { scale: 0.72, glow: true });
      } else {
        /* heavyRain */
        s += path('M198,58 L192,76 M220,58 L214,76 M242,58 L236,76 M264,58 L258,76 M286,58 L280,76', '#38bdf8', 2.4, ' stroke-linecap="round"');
        if (done) s += scorpion(246, 126, { scale: 0.52, glow: true });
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
    if (c.kind === 'uvVsWhite') {
      s += rect(18, 44, 134, 136, SOIL, LINE, 1.6, 10);
      s += lamp(85, 58, { uv: false, dir: 'down' });
      s += scorpion(85, 136, { scale: 0.78, glow: false });
      s += rect(166, 44, 134, 136, NIGHT, LINE, 1.6, 10);
      s += lamp(233, 58, { uv: true, dir: 'down' });
      s += scorpion(233, 136, { scale: 0.78, glow: true });
    } else if (c.kind === 'eightLegs') {
      s += rect(28, 44, 266, 136, SOIL, LINE, 1.6, 12);
      s += scorpion(162, 114, { scale: 1.05, glow: false });
      s += dot(126, 104, 18, 'none', RED, ' stroke-width="2.2" stroke-dasharray="4 3"');
      s += dot(198, 104, 18, 'none', RED, ' stroke-width="2.2" stroke-dasharray="4 3"');
    } else if (c.kind === 'twoPincers') {
      s += rect(28, 44, 266, 136, SOIL, LINE, 1.6, 12);
      s += scorpion(162, 122, { scale: 1.02, glow: false });
      s += dot(162, 76, 26, 'none', RED, ' stroke-width="2.2" stroke-dasharray="4 3"');
    } else if (c.kind === 'tailStinger') {
      s += rect(28, 44, 266, 136, SOIL, LINE, 1.6, 12);
      s += scorpion(156, 100, { scale: 1.02, glow: false });
      s += dot(178, 146, 20, 'none', RED, ' stroke-width="2.2" stroke-dasharray="4 3"');
    } else if (c.kind === 'underRockDay') {
      s += rect(28, 44, 266, 136, SOIL, LINE, 1.6, 12);
      /* Bright sun above */
      s += dot(264, 68, 14, '#facc15', '#ea580c');
      /* Flat rock sheltering scorpion */
      s += rock(74, 72, 136, 46);
      s += scorpion(142, 138, { scale: 0.8, glow: false });
    } else {
      /* cricketVibe */
      s += rect(28, 44, 266, 136, NIGHT, LINE, 1.6, 12);
      s += scorpion(118, 118, { scale: 0.88, glow: false });
      s += cricket(236, 94);
      s += path('M210,94 Q202,102 210,110 M196,88 Q186,102 196,116', '#facc15', 2.2, ' stroke-linecap="round"');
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
    KL.ui.addStyle('b8-scorpion-w', '.b8bc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8bc .wk-seg{flex-wrap:wrap}.b8bc .wk-seg button{min-height:46px;min-width:48px}.b8bc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8bc'), redraw = [];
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
      alt: q('Hình bãi đá có bọ cạp hoặc dấu hiệu cơ thể bọ cạp cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Rocky patch or scorpion clue picture for the chosen case. The result shows only after the guess.')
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
    draw: { r1: r1, path: path, shape: shape, rect: rect, dot: dot, ellipse: ellipse, scorpion: scorpion, lamp: lamp, rock: rock, cricket: cricket }
  };
  KL.registerWidget('b8-scorpion/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
