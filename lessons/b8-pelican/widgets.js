/* Widget: b8-pelican/lab — Phòng thử con bồ nông và vùng đất ngập nước / Pelican & wetland lab
 * Hai trò chơi đoán trước:
 * 1. "Chim ghé nhiều hay ít?" (6 ca, 3 chọn: 0 ít hơn 20 con, 1 gần như vẫn thế, 2 nhiều hơn 20 con, dãy [1, 0, 0, 2, 2, 1])
 * 2. "Dấu này nói gì?" (6 ca, 3 chọn A/B/C, dãy [0, 1, 1, 2, 2, 0])
 * NEED = 4. Helpers exposed on mount.model.draw and reused by lesson.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    BODY = '#e2e8f0', BILL = '#fdba74', POUCH = '#f472b6',
    WATER = '#dbeafe', WATER_DK = '#2563eb', FISH = '#38bdf8', GRASS = '#16a34a';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (con|g|kg|ngày|phút|giây|lượt|năm|câu|lần|tổ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (birds?|g|kg|days?|min|s|trips?|years?|cases?|times?|nests?)(?![a-z²³])/g, '$1\u00a0$2');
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

  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) +
      '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, hh, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="' + (rx || 0) +
      '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill +
      '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill +
      '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }

  function fish(x, y, sc) {
    var k = sc || 1;
    var d = 'M' + (x - 10 * k) + ',' + y + ' L' + x + ',' + (y - 5 * k) + ' L' + (x + 9 * k) + ',' + y +
      ' L' + x + ',' + (y + 5 * k) + ' Z M' + (x - 10 * k) + ',' + y + ' L' + (x - 15 * k) + ',' + (y - 4 * k) +
      ' L' + (x - 15 * k) + ',' + (y + 4 * k) + ' Z';
    return path(d, '#0284c7', 1.4, FISH);
  }

  function reeds(x, y, h) {
    var hh = h || 24;
    return path('M' + x + ',' + y + ' L' + (x - 4) + ',' + (y - hh) +
      ' M' + (x + 6) + ',' + y + ' L' + (x + 6) + ',' + (y - hh - 4) +
      ' M' + (x + 12) + ',' + y + ' L' + (x + 16) + ',' + (y - hh + 2), GRASS, 2.2);
  }

  function pelican(x, y, sc, opts) {
    var k = sc || 1, o = opts || {};
    var s = '';
    /* legs & webbed feet */
    s += path('M' + (x - 6 * k) + ',' + (y + 14 * k) + ' L' + (x - 8 * k) + ',' + (y + 30 * k) +
      ' L' + (x - 16 * k) + ',' + (y + 32 * k) + ' L' + (x - 2 * k) + ',' + (y + 32 * k) + ' Z', SLATE, 1.8, '#94a3b8');
    s += path('M' + (x + 8 * k) + ',' + (y + 14 * k) + ' L' + (x + 10 * k) + ',' + (y + 30 * k) +
      ' L' + (x + 2 * k) + ',' + (y + 32 * k) + ' L' + (x + 18 * k) + ',' + (y + 32 * k) + ' Z', SLATE, 1.8, '#94a3b8');
    /* body */
    s += oval(x, y, 26 * k, 16 * k, BODY, LINE, 2);
    /* neck & head */
    s += path('M' + (x + 14 * k) + ',' + (y - 6 * k) + ' L' + (x + 20 * k) + ',' + (y - 26 * k) +
      ' L' + (x + 30 * k) + ',' + (y - 26 * k) + ' L' + (x + 24 * k) + ',' + (y - 2 * k) + ' Z', LINE, 1.8, BODY);
    s += dot(x + 25 * k, y - 28 * k, 9 * k, BODY, LINE, 1.8);
    s += dot(x + 28 * k, y - 30 * k, 2 * k, INK);
    /* bill & pouch */
    var bx = x + 33 * k, by = y - 28 * k;
    var bl = 34 * k;
    var openY = o.open ? -8 * k : 0;
    s += path('M' + bx + ',' + (by - 4 * k) + ' L' + (bx + bl) + ',' + (by - 2 * k + openY) +
      ' L' + bx + ',' + (by + 2 * k) + ' Z', LINE, 1.6, BILL);
    var pd = o.full ? 20 * k : o.open ? 13 * k : 11 * k;
    s += path('M' + bx + ',' + (by + 2 * k) + ' L' + (bx + bl) + ',' + (by + 2 * k) +
      ' Q' + (bx + bl * 0.45) + ',' + (by + pd) + ' ' + bx + ',' + (by + 8 * k) + ' Z', '#be185d', 1.6, POUCH);
    if (o.drops) {
      s += dot(bx + bl * 0.55, by + pd + 4 * k, 2.5 * k, WATER_DK) +
        dot(bx + bl * 0.72, by + pd + 9 * k, 2.5 * k, WATER_DK) +
        dot(bx + bl * 0.85, by + pd + 4 * k, 2.5 * k, WATER_DK);
    }
    return s;
  }

  var VISIT_OPTS = [
    q('Ít hơn 20 con', 'Fewer than 20'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 20 con', 'More than 20')
  ];
  var VISIT_RES = [
    q('ít hơn 20 con', 'fewer than 20'),
    q('gần như vẫn thế', 'about the same'),
    q('nhiều hơn 20 con', 'more than 20')
  ];

  var VISIT_CASES = [
    { id: 'sign', game: 'visit', answer: 1, opts: VISIT_OPTS,
      tag: q('sơn lại bảng tên vườn', 'repaint park sign'),
      ask: q('Giả sử đầm mẫu mỗi sáng đếm được 20 con chim nước. Nếu sơn lại bảng tên vườn thì số chim ghé ra sao?',
        'Suppose the model marsh counts 20 waterbirds each morning. If the park sign is repainted, what happens?'),
      why: q('Vẫn khoảng 20 con: màu bảng tên không đổi lượng cá hay chỗ nghỉ của chim.',
        'Still about 20 birds: sign paint does not change fish supply or resting spots.') },
    { id: 'lessfish', game: 'visit', answer: 0, opts: VISIT_OPTS,
      tag: q('cá giảm còn một nửa', 'fish cut in half'),
      ask: q('Giả sử đầm mẫu mỗi sáng có 20 con chim nước. Nếu lượng cá trong đầm giảm còn một nửa thì sao?',
        'Suppose the model marsh has 20 waterbirds each morning. If fish in the marsh drop by half, what happens?'),
      why: q('Giả sử giảm dưới 20 con: nguồn thức ăn ít đi nên ít chim ghé kiếm ăn hơn.',
        'Suppose it drops under 20 birds: less food means fewer birds visit to feed.') },
    { id: 'boats', game: 'visit', answer: 0, opts: VISIT_OPTS,
      tag: q('thuyền máy chạy suốt ngày', 'motorboats all day'),
      ask: q('Giả sử đầm mẫu mỗi sáng có 20 con chim nước. Nếu thuyền máy chạy qua lại suốt ngày thì sao?',
        'Suppose the model marsh has 20 waterbirds each morning. If motorboats pass all day, what happens?'),
      why: q('Giả sử giảm dưới 20 con: tiếng ồn và sóng làm chim bị quấy nhiễu, khó nghỉ và bắt cá.',
        'Suppose it drops under 20 birds: noise and waves disturb birds and disrupt feeding.') },
    { id: 'ponds', game: 'visit', answer: 2, opts: VISIT_OPTS,
      tag: q('thêm ao bờ thoải nhiều cá', 'add gentle fish ponds'),
      ask: q('Giả sử đầm mẫu mỗi sáng có 20 con chim nước. Nếu làm thêm ao bờ thoải nhiều tôm cá thì sao?',
        'Suppose the model marsh has 20 waterbirds each morning. If gentle-bank ponds full of fish are added, what happens?'),
      why: q('Giả sử tăng trên 20 con: có thêm chỗ nông nhiều tôm cá nên nhiều chim về kiếm ăn.',
        'Suppose it rises above 20 birds: more shallow ponds rich in fish attract more birds.') },
    { id: 'mounds', game: 'visit', answer: 2, opts: VISIT_OPTS,
      tag: q('đắp thêm gò cạn nghỉ', 'add dry rest mounds'),
      ask: q('Giả sử đầm mẫu mỗi sáng có 20 con chim nước. Nếu đắp thêm gò đất cạn yên tĩnh cho chim nghỉ thì sao?',
        'Suppose the model marsh has 20 waterbirds each morning. If quiet dry mounds are built for resting, what happens?'),
      why: q('Giả sử tăng trên 20 con: có thêm chỗ đứng nghỉ thoáng và an toàn giúp chim ở lại lâu hơn.',
        'Suppose it rises above 20 birds: extra open resting mounds help more birds stay.') },
    { id: 'notebook', game: 'visit', answer: 1, opts: VISIT_OPTS,
      tag: q('đổi cuốn sổ ghi', 'swap tally notebook'),
      ask: q('Giả sử đầm mẫu mỗi sáng có 20 con chim nước. Nếu người canh đổi sang cuốn sổ ghi màu khác thì sao?',
        'Suppose the model marsh has 20 waterbirds each morning. If the ranger swaps to a different notebook, what happens?'),
      why: q('Vẫn khoảng 20 con: đổi cuốn sổ ghi không làm thay đổi môi trường sống ngoài đầm.',
        'Still about 20 birds: changing a notebook does not alter the marsh habitat.') }
  ];

  var SIGN_CASES = [
    { id: 'webbed', game: 'signs', answer: 0,
      tag: q('chân xám có màng', 'webbed grey feet'),
      resTag: q('A. giúp bơi trên nước', 'A. helps swim'),
      ask: q('Bàn chân bồ nông có màng nối giữa các ngón cho thấy điều gì?',
        'What do the webbed toes on a pelican’s grey feet show?'),
      opts: [
        q('A. Thích nghi để đẩy nước bơi nhẹ trên mặt đầm', 'A. Adapted to push water and swim smoothly'),
        q('B. Giúp móc chặt vào cành cây cao ngủ qua đêm', 'B. Helps grip thin high branches overnight'),
        q('C. Giúp đào hang sâu dưới đất khô tìm giun', 'C. Helps dig deep burrows in dry soil')
      ],
      why: q('Màng giữa các ngón tạo bản rộng như mái chèo, giúp bồ nông bơi dễ trên đầm hồ.',
        'Webbing turns the foot into a paddle so pelicans swim easily across wetlands.') },
    { id: 'drain', game: 'signs', answer: 1,
      tag: q('nước chảy ở mép mỏ', 'water at bill edge'),
      resTag: q('B. đang ép nước ra', 'B. draining water'),
      ask: q('Thấy nước chảy thành dòng nhỏ ở mép mỏ bồ nông đang khép. Nó đang làm gì?',
        'Water trickles from the edges of a closed pelican bill. What is it doing?'),
      opts: [
        q('A. Đang phun nước ra để tưới ướt đám cỏ bờ', 'A. Spraying water to wet the shore grass'),
        q('B. Đang ép nước ra khỏi túi để giữ lại cá', 'B. Squeezing water out while keeping fish'),
        q('C. Đang dự trữ thêm nước ngọt mang về tổ', 'C. Storing fresh water to carry to the nest')
      ],
      why: q('Bồ nông khép mỏ ép phần nước thoát qua mép mỏ, giữ cá lại trong túi trước khi nuốt.',
        'Closing the bill drains water out the sides while trapping fish inside to swallow.') },
    { id: 'flutter', game: 'signs', answer: 1,
      tag: q('há mỏ, rung túi trưa nắng', 'open bill, pouch flutter'),
      resTag: q('B. đang làm mát thân', 'B. cooling down'),
      ask: q('Giữa trưa nắng, một con bồ nông há mỏ và rung rung túi da. Dấu này nói gì?',
        'At sunny noon, a pelican opens its bill and flutters its pouch. What does this show?'),
      opts: [
        q('A. Nó đang gõ nhịp để dụ cá bơi sát bờ', 'A. Tapping a beat to lure fish closer'),
        q('B. Nó đang cho hơi nước bay bớt để mát thân', 'B. Letting moisture evaporate to cool down'),
        q('C. Nó đang làm khô túi trước khi lặn sâu', 'C. Drying the pouch before a deep dive')
      ],
      why: q('Há mỏ và rung túi giúp hơi nước bay nhanh hơn, mang bớt nhiệt ra khỏi cơ thể.',
        'Opening the bill and fluttering the pouch speeds evaporation to cool the body.') },
    { id: 'stay', game: 'signs', answer: 2,
      tag: q('cả đàn đậu nhiều ngày', 'flock stays for days'),
      resTag: q('C. đầm còn nhiều cá', 'C. plenty of fish'),
      ask: q('Cả đàn bồ nông ở lại kiếm ăn nhiều ngày liền tại một đầm. Dấu này nói gì về đầm đó?',
        'A whole pelican flock stays and feeds at one marsh for days. What does that say about the marsh?'),
      opts: [
        q('A. Đầm đó sắp cạn khô không còn tảo và cá', 'A. The marsh is drying out with no fish left'),
        q('B. Đầm đó có nhiều thuyền máy qua lại suốt ngày', 'B. Many motorboats cross that marsh all day'),
        q('C. Đầm đó còn nhiều cá và môi trường yên ổn', 'C. That marsh still has plenty of fish and calm'),
      ],
      why: q('Mỗi con cần lượng cá lớn mỗi ngày nên cả đàn chỉ ở lâu tại đầm còn giàu thức ăn.',
        'Each bird needs lots of fish daily, so a flock stays only where food is plentiful.') },
    { id: 'nests', game: 'signs', answer: 2,
      tag: q('tổ tăng ở khu canh giữ', 'more nests in guarded zone'),
      resTag: q('C. quần thể đang tăng', 'C. population growing'),
      ask: q('Mỗi năm đếm được nhiều tổ bồ nông hơn ở khu có người canh giữ. Điều đó cho thấy gì?',
        'More pelican nests are counted each year in a guarded zone. What does that show?'),
      opts: [
        q('A. Mỗi con chim đang tự xây bốn cái tổ rỗng', 'A. Each bird is building four empty nests'),
        q('B. Bồ nông không còn cần cá để nuôi con non', 'B. Pelicans no longer need fish for chicks'),
        q('C. Quần thể bồ nông ở khu đó đang tăng dần', 'C. The pelican population there is growing')
      ],
      why: q('Số tổ tăng đều qua các năm ở khu được bảo vệ cho thấy quần thể đang phục hồi.',
        'Rising nest counts over the years in a protected area show the population recovering.') },
    { id: 'scoop', game: 'signs', answer: 0,
      tag: q('túi phồng dưới mặt nước', 'pouch swells underwater'),
      resTag: q('A. đang múc cá và nước', 'A. scooping fish & water'),
      ask: q('Thấy túi da dưới mỏ bồ nông phồng to lúc nó thò mỏ xuống nước. Nó đang làm gì?',
        'A pelican’s pouch swells wide while its bill dips underwater. What is it doing?'),
      opts: [
        q('A. Đang múc cả cá lẫn nước vào trong túi', 'A. Scooping both fish and water into the pouch'),
        q('B. Đang bơm không khí vào để nổi như phao', 'B. Pumping air in to float like a buoy'),
        q('C. Đang xúc bùn đáy lên để đắp gò trên bờ', 'C. Scooping mud up to build shore mounds')
      ],
      why: q('Túi da co giãn phồng rộng dưới nước như cái vợt để gom cá cùng nước vào trong.',
        'The stretchy pouch expands underwater like a scoop net to gather fish and water.') }
  ];

  var GAMES = [
    {
      id: 'visit', task: 'b8xg-t1',
      name: q('Chim ghé nhiều hay ít?', 'More birds visiting or fewer?'),
      rule: q('Mỗi ca đổi đúng một thứ so với đầm mẫu giả sử có 20 con chim nước mỗi sáng. Đoán số chim ghé đổi thế nào.',
        'Each case changes one thing from a supposed marsh with 20 waterbirds each morning. Predict how visits change.'),
      cases: VISIT_CASES
    },
    {
      id: 'signs', task: 'b8xg-t2',
      name: q('Dấu này nói gì?', 'What does this sign tell us?'),
      rule: q('Nhìn dấu hiệu trên thân hoặc hành vi bồ nông rồi chọn ý A, B hay C đúng nhất.',
        'Look at the bird’s body feature or behaviour and choose A, B or C.'),
      cases: SIGN_CASES
    }
  ];

  var NEED = 4;

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'visit') {
      s += rect(18, 126, 286, 56, WATER, WATER_DK, 1.8, 8);
      if (c.id === 'sign') {
        s += reeds(32, 134, 22) + fish(102, 156, 1) + fish(166, 152, 1) + fish(230, 158, 1);
        s += rect(220, 44, 62, 34, '#fef08a', INK, 2, 4) + path('M251,78 V126', INK, 3);
      } else if (c.id === 'lessfish') {
        s += reeds(32, 134, 22) + fish(120, 156, 1) + path('M200,148 L224,166 M224,148 L200,166', RED, 2.5);
      } else if (c.id === 'boats') {
        s += path('M90,126 L186,126 L172,144 L104,144 Z', INK, 2, '#94a3b8') +
          rect(118, 108, 38, 18, '#e2e8f0', INK, 1.8, 3) +
          path('M56,144 L78,136 L78,144 M56,154 L78,148', WATER_DK, 2.2);
      } else if (c.id === 'ponds') {
        s += path('M18,126 L78,154 L244,154 L304,126', '#ca8a04', 2.4) +
          fish(96, 146, 0.9) + fish(142, 158, 0.9) + fish(188, 146, 0.9) + fish(232, 158, 0.9) + reeds(30, 132, 20);
      } else if (c.id === 'mounds') {
        s += path('M72,134 Q146,84 220,134 Z', '#a16207', 2, '#fde68a') +
          pelican(132, 92, 0.65, {}) + reeds(32, 134, 20);
      } else {
        s += reeds(32, 134, 22) + fish(106, 156, 1) + fish(190, 154, 1);
        s += rect(224, 46, 46, 56, '#bfdbfe', BLUE, 2, 4) + path('M234,62 H260 M234,74 H260 M234,86 H254', LINE, 1.8);
      }
      if (!done) {
        s += KL.svg.t(352, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 222, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var col = c.answer === 2 ? GREEN : c.answer === 1 ? BLUE : RED;
        var bg = c.answer === 2 ? '#dcfce7' : c.answer === 1 ? '#dbeafe' : '#fee2e2';
        s += '<g class="found" data-ans="' + c.answer + '">' +
          rect(322, 84, 60, 58, bg, col, 2.5, 10) +
          (c.answer === 2 ? KL.svg.arrow(352, 130, 352, 96, GREEN, 4.5) :
            c.answer === 1 ? path('M337,108 H367 M337,118 H367', BLUE, 4) :
            KL.svg.arrow(352, 96, 352, 130, RED, 4.5)) +
          '</g>';
        s += KL.svg.t(200, 222, VISIT_RES[c.answer].vi, VISIT_RES[c.answer].en, { size: 22, weight: 800, fill: col });
      }
      return s;
    }

    if (c.id === 'webbed') {
      s += rect(24, 138, 276, 42, WATER, WATER_DK, 1.6, 8) +
        path('M154,60 L154,126 M154,126 L112,162 L154,154 L196,162 Z', SLATE, 2.5, '#cbd5e1') +
        path('M154,126 L154,154', SLATE, 2.2) + dot(154, 146, 38, 'none', AMBER, 2.5);
    } else if (c.id === 'drain') {
      s += rect(24, 144, 276, 36, WATER, WATER_DK, 1.6, 8) + pelican(116, 114, 1.1, { drops: true });
    } else if (c.id === 'flutter') {
      s += dot(64, 54, 16, '#fde047', AMBER, 2) + pelican(116, 126, 1.1, { open: true }) +
        path('M196,104 L212,96 M198,118 L214,118 M196,130 L212,138', '#be185d', 2.2);
    } else if (c.id === 'stay') {
      s += rect(24, 132, 276, 48, WATER, WATER_DK, 1.6, 8) +
        pelican(82, 108, 0.72, {}) + pelican(152, 112, 0.72, {}) + pelican(222, 108, 0.72, {}) +
        fish(108, 160, 0.8) + fish(198, 162, 0.8);
    } else if (c.id === 'nests') {
      s += rect(24, 146, 276, 34, '#dcfce7', GREEN, 1.6, 8) +
        oval(84, 136, 24, 12, '#d97706', '#78350f', 2) +
        oval(160, 136, 24, 12, '#d97706', '#78350f', 2) +
        oval(236, 136, 24, 12, '#d97706', '#78350f', 2) +
        KL.svg.arrow(66, 94, 254, 62, GREEN, 3.5);
    } else {
      s += rect(24, 120, 276, 60, WATER, WATER_DK, 1.6, 8) +
        pelican(102, 118, 1.1, { full: true }) + fish(190, 134, 0.8) + fish(218, 146, 0.8);
    }

    if (!done) {
      s += KL.svg.t(351, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 222, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(316, 80, 70, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(351, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 222, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-pelican-w', '.b8xg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8xg .wk-seg{flex-wrap:wrap}.b8xg .wk-seg button{min-height:46px;min-width:48px}.b8xg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8xg'), redraw = [];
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
      alt: q('Hình đầm nước giả sử hoặc dấu hiệu trên con bồ nông cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed marsh or pelican feature picture for the chosen case. The result shows only after the guess.')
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
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, oval: oval, fish: fish, reeds: reeds, pelican: pelican }
  };
  KL.registerWidget('b8-pelican/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
