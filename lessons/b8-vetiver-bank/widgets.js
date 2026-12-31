/* Widget for b8-vetiver-bank: two guess-first games on soil loss and bank clues. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', SOIL = '#a16207', SOIL_D = '#713f12', WATER = '#38bdf8', LEAF = '#22c55e',
    ROOT = '#fef3c7', STRAW = '#eab308';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|m|kg|câu|hàng)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|m|kg|cases?|rows?)(?![a-z²])/g, '$1\u00a0$2');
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
  function clump(x, y, leafH, rootD, dry) {
    var lc = dry ? '#ca8a04' : LEAF;
    var s = path('M' + x + ',' + y + ' L' + (x - 8) + ',' + (y - leafH) + ' M' + x + ',' + y + ' L' + (x - 3) + ',' + (y - leafH - 4) +
      ' M' + x + ',' + y + ' L' + (x + 3) + ',' + (y - leafH - 3) + ' M' + x + ',' + y + ' L' + (x + 8) + ',' + (y - leafH), lc, 2.4);
    s += path('M' + x + ',' + y + ' L' + (x - 5) + ',' + (y + rootD) + ' M' + x + ',' + y + ' L' + x + ',' + (y + rootD + 5) +
      ' M' + x + ',' + y + ' L' + (x + 5) + ',' + (y + rootD), ROOT, 1.8);
    return s;
  }
  function rain(n) {
    var s = '', i;
    for (i = 0; i < n; i++) {
      var rx = 56 + (i * 38) % 280;
      var ry = 18 + (i % 2) * 16;
      s += path('M' + rx + ',' + ry + ' L' + (rx - 4) + ',' + (ry + 11), BLUE, 1.8);
    }
    return s;
  }
  function bankBase(opts) {
    opts = opts || {};
    var s = path('M40,136 L40,56 L176,56 L264,116 L360,116 L360,136 Z', SOIL_D, 1.8, SOIL) +
      path('M246,104 L360,104 L360,136 L264,136 Z', BLUE, 1.4, WATER) +
      path('M276,112 Q286,108 296,112 M314,116 Q324,112 334,116', '#ffffff', 1.6);
    if (!opts.broken) s += clump(202, 74, 24, 38, !!opts.dry);
    if (opts.extraRows) s += clump(172, 56, 22, 36, false) + clump(230, 92, 22, 34, false);
    if (opts.straw) s += path('M82,54 H164 M92,50 H156', STRAW, 3);
    if (opts.rainN) s += rain(opts.rainN);
    if (opts.stake) s += rect(114, 32, 8, 24, '#ec4899', LINE, 1.2, 1);
    if (opts.sign) s += rect(104, 26, 36, 18, '#ffffff', LINE, 1.4, 3) + path('M122,44 V56', LINE, 2);
    if (opts.mud) s += '<circle cx="278" cy="122" r="3" fill="' + SOIL_D + '"/><circle cx="302" cy="126" r="2.6" fill="' + SOIL_D + '"/>';
    return s;
  }

  function badge(ans, vi, en, col) {
    return '<g class="found"><g class="badge" data-ans="' + ans + '">' +
      lab(200, 218, vi, en, col, 22) + '</g></g>';
  }

  function clueMark(letter, col) {
    return '<g class="found">' + same(366, 42, letter, col, 26) + '</g>';
  }

  var G1_OPTS = [
    q('Nhiều hơn', 'More'),
    q('Gần như vẫn thế', 'About the same'),
    q('Ít hơn', 'Less')
  ];

  var GAMES = [
    {
      id: 'loss',
      name: q('Đất trôi nhiều hơn hay ít hơn?', 'Does more soil wash away or less?'),
      intro: q('So với khúc bờ mẫu giả sử (dốc vừa, một hàng vetiver một tuổi, mưa 50 mm một ngày): đoán trước rồi xem.', 'Compared with supposed baseline (medium slope, one 1-year vetiver row, 50 mm rain/day): guess first.'),
      cases: [
        {
          id: 'g1-rows',
          label: q('1. Thêm hai hàng song song', '1. Add two parallel rows'),
          prompt: q('Giả sử trồng thêm hai hàng vetiver song song cùng trên mặt dốc mẫu. Lượng đất trôi ra sao?', 'Suppose you plant two extra parallel vetiver rows on the baseline slope. More or less soil lost?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(bankBase({ extraRows: true, rainN: 4 }) + lab(200, 168, 'thêm hai hàng cỏ song song', 'two extra parallel rows', GREEN, 22), 256); },
          after: function () { return badge(2, 'ít hơn', 'less', GREEN); },
          why: q('Nhiều hàng cỏ cản dòng chảy thành nhiều bậc nên đất trôi giảm rõ (giả sử còn 4 kg).', 'Extra rows slow runoff in steps, cutting soil loss sharply (supposed 4 kg).')
        },
        {
          id: 'g1-storm',
          label: q('2. Mưa lớn gấp ba', '2. Triple the rainfall'),
          prompt: q('Giả sử trận mưa đổ xuống gấp ba lần mức 50 mm của bờ mẫu. Lượng đất trôi nhiều hơn hay ít hơn?', 'Suppose rainfall is triple the baseline 50 mm day. Does more or less soil wash away?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(bankBase({ rainN: 12, mud: true }) + lab(200, 168, 'mưa lớn gấp ba lần mẫu', 'triple the baseline rain', RED, 22), 256); },
          after: function () { return badge(0, 'nhiều hơn', 'more', RED); },
          why: q('Nước chảy xiết và đập mạnh hơn nên cuốn theo nhiều hạt đất hơn (giả sử lên 28 kg).', 'Heavier rain and faster runoff carry away more soil grains (supposed 28 kg).')
        },
        {
          id: 'g1-gap',
          label: q('3. Trâu giẫm nát một khúc', '3. Gap trampled in row'),
          prompt: q('Giả sử đàn trâu giẫm nát hở mất một khúc giữa hàng cỏ trên bờ mẫu. Lượng đất trôi ra sao?', 'Suppose cattle trample an open gap in the baseline grass row. More or less soil lost?'),
          opts: G1_OPTS,
          answer: 0,
          before: function () { return card(bankBase({ broken: true, rainN: 5, mud: true }) + lab(200, 168, 'hàng cỏ bị giẫm hở khúc', 'gap trampled in grass row', RED, 22), 256); },
          after: function () { return badge(0, 'nhiều hơn', 'more', RED); },
          why: q('Nước dồn vào chỗ hở chảy xiết và khoét đất nhanh hơn (giả sử lên 25 kg).', 'Runoff funnels through the gap and washes soil out faster (supposed 25 kg).')
        },
        {
          id: 'g1-stake',
          label: q('4. Đổi màu cọc mốc', '4. Repaint marker stake'),
          prompt: q('Giả sử sơn lại cọc mốc cắm trên bờ mẫu từ màu trắng sang màu hồng. Lượng đất trôi ra sao?', 'Suppose you repaint the marker stake on the baseline bank from white to pink. More or less soil lost?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(bankBase({ stake: true, rainN: 4 }) + lab(200, 168, 'đổi màu cọc mốc trên bờ', 'repaint marker stake', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Màu cọc mốc không đổi lượng mưa hay hàng cỏ nên đất trôi vẫn khoảng 12 kg (giả sử).', 'Stake colour changes neither rain nor grass, leaving loss near 12 kg (supposed).')
        },
        {
          id: 'g1-sign',
          label: q('5. Treo thêm biển tên', '5. Add canal name sign'),
          prompt: q('Giả sử cắm thêm một tấm biển ghi tên con kênh ở mép trên bờ mẫu. Lượng đất trôi ra sao?', 'Suppose you add a small canal name sign near the top of the baseline bank. More or less soil lost?'),
          opts: G1_OPTS,
          answer: 1,
          before: function () { return card(bankBase({ sign: true, rainN: 4 }) + lab(200, 168, 'treo thêm biển tên kênh', 'add canal name sign', SLATE, 22), 256); },
          after: function () { return badge(1, 'gần như vẫn thế', 'about the same', SLATE); },
          why: q('Tấm biển nhỏ không che mặt dốc hay giữ rễ nên đất trôi vẫn khoảng 12 kg (giả sử).', 'A small sign does not shield the slope or hold roots, staying near 12 kg (supposed).')
        },
        {
          id: 'g1-straw',
          label: q('6. Phủ rơm chỗ đất trống', '6. Mulch bare soil'),
          prompt: q('Giả sử rải thêm lớp rơm rạ phủ kín phần đất trống phía trên hàng cỏ mẫu. Lượng đất trôi ra sao?', 'Suppose you spread straw mulch over the bare soil above the baseline row. More or less soil lost?'),
          opts: G1_OPTS,
          answer: 2,
          before: function () { return card(bankBase({ straw: true, rainN: 4 }) + lab(200, 168, 'phủ rơm phần đất còn trống', 'straw mulch on bare soil', GREEN, 22), 256); },
          after: function () { return badge(2, 'ít hơn', 'less', GREEN); },
          why: q('Lớp rơm đỡ lực rơi của hạt mưa nên đất ít bị bắn rời (giả sử còn 6 kg).', 'Straw cushions raindrops so fewer soil grains break loose (supposed 6 kg).')
        }
      ]
    },
    {
      id: 'clue',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      intro: q('Đọc một dấu hiệu thật ở bờ kênh trồng cỏ vetiver, đoán xem nó chứng tỏ điều gì.', 'Read one real observation on a vetiver canal bank and guess what it shows.'),
      cases: [
        {
          id: 'g2-terrace',
          label: q('1. Đất dồn thành bậc nhỏ', '1. Soil builds a terrace'),
          prompt: q('Sau vài mùa mưa, phía trên hàng cỏ vetiver có lớp đất mịn dồn lại cao hơn thành một bậc nhỏ. Dấu này nói gì?', 'After several rainy seasons, fine soil piles up above the vetiver row into a small step. What does this show?'),
          opts: [
            q('A. Hàng cỏ dày đã chặn giữ lại phần đất trôi từ trên dốc xuống', 'A. The dense grass hedge trapped soil washing down from upslope'),
            q('B. Rễ cỏ tự đẩy đá ngầm từ dưới đáy kênh trồi lên mặt bờ', 'B. Grass roots pushed underground rocks up from the canal bed'),
            q('C. Sóng ghe máy ném đất từ dưới kênh lên đúng sau hàng cỏ', 'C. Boat waves threw canal mud upward right behind the grass row')
          ],
          answer: 0,
          before: function () { return card(path('M56,134 L56,64 L196,64 L196,84 L290,118 L344,118 L344,134 Z', SOIL_D, 1.8, SOIL) + clump(202, 74, 24, 36, false) + lab(200, 168, 'đất dồn bậc trên hàng cỏ', 'soil piles into a step', SOIL_D, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Hàng cỏ dày chặn hạt đất theo nước mưa trôi xuống, giữ chúng lại thành bậc.', 'The dense hedge traps soil carried by rain runoff, forming a terrace.')
        },
        {
          id: 'g2-clump',
          label: q('2. Đất dính đầy sợi rễ', '2. Soil clings to roots'),
          prompt: q('Khi nhổ thử một khóm cỏ vetiver, đất không rụng sạch mà dính thành từng tảng chặt giữa các sợi rễ. Dấu này nói gì?', 'When a vetiver clump is lifted, soil clings tightly among the many fine roots instead of falling away. What does this show?'),
          opts: [
            q('A. Bờ kênh đó bị trộn xi măng nên đất hoá cứng quanh khóm cỏ', 'A. The bank had cement mixed in so the soil hardened into concrete'),
            q('B. Chùm rễ mảnh dày đặc đan xen ôm giữ chặt các hạt đất lại', 'B. The dense fibrous roots weave around and hold soil grains together'),
            q('C. Rễ cỏ chỉ hút nước nên không chạm tới các hạt đất xung quanh', 'C. Roots only absorb water and never hold onto surrounding soil grains')
          ],
          answer: 1,
          before: function () { return card(clump(200, 62, 26, 52, false) + '<circle cx="194" cy="86" r="6" fill="' + SOIL + '"/><circle cx="206" cy="96" r="7" fill="' + SOIL + '"/><circle cx="198" cy="108" r="5" fill="' + SOIL + '"/>' + lab(200, 168, 'đất dính chặt giữa sợi rễ', 'soil clings among roots', SOIL_D, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Bộ rễ chùm gồm nhiều sợi mảnh đan kín giúp bó chặt các hạt đất thành khối bền.', 'Dense fibrous roots bind loose soil grains together into a firmer mass.')
        },
        {
          id: 'g2-slow',
          label: q('3. Nước qua cỏ chậm lại', '3. Runoff slows and spreads'),
          prompt: q('Mưa to, dòng nước chảy xuống dốc khi đụng hàng cỏ vetiver thì chậm hẳn lại và tản đều ra hai bên. Dấu này nói gì?', 'During heavy rain, downhill runoff slows sharply and spreads sideways when hitting a vetiver row. What does this show?'),
          opts: [
            q('A. Lá cỏ hút sạch cả trận mưa ngay trong vài giây đầu tiên', 'A. Grass leaves drink the entire rainstorm within the first few seconds'),
            q('B. Gốc cỏ mọc sát nhau cản dòng chảy, giảm sức cuốn trôi đất', 'B. Tightly packed grass stems slow runoff, weakening its soil-carrying power'),
            q('C. Nước mưa tự đổi hướng chảy ngược lên đỉnh dốc khi gặp cỏ', 'C. Rainwater reverses and flows uphill as soon as it touches grass')
          ],
          answer: 1,
          before: function () { return card(S.arrow(92, 68, 164, 84, BLUE, 3.4) + clump(184, 88, 26, 30, false) + S.arrow(212, 92, 256, 98, WATER, 2) + S.arrow(212, 100, 254, 114, WATER, 2) + lab(200, 168, 'nước qua cỏ chậm và tản', 'flow slows and spreads', BLUE, 22), 214); },
          after: function () { return clueMark('B', GREEN); },
          why: q('Bụi cỏ sát nhau hoạt động như rào cản mềm làm nước chậm lại và bớt xói đất.', 'Packed clumps act as a flexible barrier that slows runoff and cuts scouring.')
        },
        {
          id: 'g2-flood',
          label: q('4. Sau mùa ngập lại xanh', '4. Sprouts after flood'),
          prompt: q('Mùa nước nổi dâng ngập khóm cỏ hàng tháng trời; nước rút xong, khóm cỏ lại đâm lá xanh mới. Dấu này nói gì?', 'After being submerged for weeks during high-water season, the clumps sprout fresh green leaves once water drops. What does this show?'),
          opts: [
            q('A. Cỏ cũ đã chết hết, chỉ là rêu xanh bám trên cành khô cũ', 'A. The old grass died completely and only green moss coats dead stems'),
            q('B. Cỏ vetiver chỉ sống được khi ngập sâu dưới nước quanh năm', 'B. Vetiver can only survive if kept deep underwater all year round'),
            q('C. Loài cỏ này thích nghi và chịu được ngập nước dài ngày', 'C. This grass is adapted to survive prolonged seasonal flooding')
          ],
          answer: 2,
          before: function () { return card(rect(64, 52, 116, 66, WATER, BLUE, 1.4, 8) + clump(122, 104, 24, 14, false) + S.arrow(190, 86, 226, 86, LINE, 2.8) + rect(238, 92, 100, 26, SOIL, SOIL_D, 1.4, 6) + clump(288, 92, 28, 22, false) + lab(200, 168, 'nước rút: cỏ đâm lá mới', 'flood gone: fresh leaves', GREEN, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Khả năng chịu ngập dài ngày giúp vetiver sống sót ở bờ kênh có mùa nước nổi.', 'Flood tolerance lets vetiver survive on canal banks through high-water season.')
        },
        {
          id: 'g2-lean',
          label: q('5. Cây to nghiêng lòi rễ', '5. Big tree leans, roots bare'),
          prompt: q('Ở khúc bờ đất trống không có cỏ, một cây to nghiêng dần ra kênh và chùm rễ lớn lòi hẳn ra ngoài. Dấu này nói gì?', 'On a bare bank without grass, a large tree leans toward the canal with its thick roots exposed in air. What does this show?'),
          opts: [
            q('A. Cây to cố tình mọc rễ ra ngoài không khí để đón gió mát', 'A. The big tree purposely grew roots into open air to catch cool breeze'),
            q('B. Cây to làm đất bờ kênh tự phồng cao thêm quanh gốc mỗi năm', 'B. The big tree makes bank soil swell higher around its trunk each year'),
            q('C. Đất quanh gốc đã bị nước cuốn mất dần làm cây mất chỗ bám', 'C. Soil around the roots washed away, leaving the tree with poor support')
          ],
          answer: 2,
          before: function () { return card(path('M56,134 L56,64 L196,64 L176,120 L344,120 L344,134 Z', SOIL_D, 1.8, SOIL) + path('M186,68 L224,26', SOIL_D, 6) + '<circle cx="232" cy="24" r="18" fill="' + LEAF + '"/>' + path('M186,68 L206,86 M186,68 L198,96', ROOT, 2.2) + lab(200, 168, 'cây to nghiêng, rễ lòi ra', 'tree leans, roots exposed', RED, 22), 214); },
          after: function () { return clueMark('C', GREEN); },
          why: q('Mặt đất trống bị xói mất đất quanh rễ, khiến cả cây lớn cũng có thể nghiêng đổ.', 'Erosion strips soil from bare ground around roots, undermining even large trees.')
        },
        {
          id: 'g2-dry',
          label: q('6. Mùa khô úa, mưa xanh lại', '6. Dry brown, rains green'),
          prompt: q('Giữa mùa khô nắng gắt, phần lá vetiver phía trên úa vàng, nhưng sang đầu mùa mưa khóm lại bật xanh nhanh. Dấu này nói gì?', 'In harsh dry season, upper leaves turn brown, yet the clump turns green again right when rains return. What does this show?'),
          opts: [
            q('A. Phần gốc và bộ rễ sâu dưới đất vẫn còn sống qua mùa khô', 'A. The crown and deep underground roots stayed alive through drought'),
            q('B. Hạt cỏ từ nơi khác bay tới mọc thành bụi lớn chỉ sau một đêm', 'B. Windblown seeds grew into full-sized clumps overnight after rain'),
            q('C. Nước mưa nhuộm xanh lại những chiếc lá đã chết khô hoàn toàn', 'C. Rainwater dyed completely dead dry leaves back to bright green')
          ],
          answer: 0,
          before: function () { return card(rect(64, 86, 108, 36, SOIL, SOIL_D, 1.4, 6) + clump(118, 86, 22, 26, true) + S.arrow(182, 84, 218, 84, LINE, 2.8) + rect(228, 86, 108, 36, SOIL, SOIL_D, 1.4, 6) + clump(282, 86, 26, 26, false) + lab(200, 168, 'mùa khô úa -> mưa xanh lại', 'dry brown -> green in rain', GREEN, 22), 214); },
          after: function () { return clueMark('A', GREEN); },
          why: q('Bộ rễ sâu lấy được ẩm dưới tầng đất sâu nên gốc cỏ vẫn sống chờ mùa mưa.', 'Deep roots reach subsoil moisture so the clump survives dry spells.')
        }
      ]
    }
  ];

  var NEED = 4, TASKS = ['b8gd-t1', 'b8gd-t2'];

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
  KL.registerWidget('b8-vetiver-bank/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
