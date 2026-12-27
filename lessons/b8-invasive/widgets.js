/* Widget for b8-invasive: (1) a species arrives from far away: does it spread, live only where people keep it, or die out;
 * (2) does an action leave more, as many or fewer strange living things in the lake. Every guess comes before its result; only the first guess of a case counts.
 * The amounts in the pictures are not real counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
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

  /* fit: can live and breed here; alone: lives without people. Value: 1 spreads, 0 only where people keep it, -1 dies out */
  var ARRIVE = [
    { id: 'n1', who: 'snail', fit: true, alone: true, opts: [1, 0, -1], answer: 0, ask: q('Ốc bươu vàng xổng ra ruộng. Nước ở đây ấm, thức ăn nhiều, mỗi ổ có tới hàng trăm trứng.', 'Golden apple snails escape into rice fields. The water is warm, there is plenty to eat, and one egg mass can hold hundreds of eggs.'), why: q('Ốc hợp chỗ ở mới và tự sinh sôi, nên lan khắp đồng ruộng nước ta.', 'The snails suit their new home and breed by themselves, so they spread through Vietnam’s rice fields.') },
    { id: 'n2', who: 'maize', fit: true, alone: false, opts: [-1, 1, 0], answer: 2, ask: q('Cây ngô quê ở Mexico. Hạt ngô dính chặt trên bắp, có lá bọc kín, khó tự rơi ra. Nhà nào cũng thích ăn ngô.', 'Maize comes from Mexico. Its grains sit tight on the cob, wrapped in leaves, and hardly fall by themselves. Everyone likes to eat it.'), why: q('Ngô cần người tách hạt đem gieo. Ruộng nào thôi trồng thì ngô cũng dần không còn.', 'Maize needs people to take off the grains and sow them. Where nobody plants it, it soon disappears.') },
    { id: 'n3', who: 'tulip', fit: false, alone: true, opts: [1, 0, -1], answer: 2, ask: q('Sau Tết, một nhà ở Cần Thơ đem củ hoa tulip ra trồng ở bờ ao rồi để mặc. Tulip cần nhiều tuần lạnh mới ra hoa lại. Ở đây nóng quanh năm.', 'After Tet, a family in Can Tho plants tulip bulbs by the pond and leaves them alone. Tulips need many cold weeks to bloom again. Here it is hot all year.'), why: q('Không có mùa lạnh, củ yếu dần, không ra hoa kết hạt được.', 'With no cold season, the bulbs grow weak and cannot flower or make seeds.') },
    { id: 'n4', who: 'mimosa', fit: true, alone: true, opts: [0, 1, -1], answer: 1, ask: q('Hạt cây mai dương theo nước lũ trôi tới một bãi ngập nước ở miền Tây. Cây có gai, trâu bò ít ăn, nở hoa kết hạt rất nhiều.', 'Mimosa seeds drift with the flood to a wetland in the Mekong Delta. The plant has thorns, cattle rarely eat it, and it makes a great many seeds.'), why: q('Cây hợp đất ướt và ít bị ăn, hạt lại theo nước đi xa.', 'It likes wet soil, few animals eat it, and water carries its seeds far away.') },
    { id: 'n5', who: 'trout', fit: false, alone: true, opts: [1, -1, 0], answer: 1, ask: q('Cá hồi vân nuôi ở vùng núi lạnh. Một xe chở cá bị đổ, cá rơi xuống con kênh nóng ở đồng bằng, giữa mùa hè.', 'Rainbow trout are farmed in the cold mountains. A truck tips over and the fish fall into a hot canal in the lowlands in midsummer.'), why: q('Cá hồi vân cần nước lạnh và nhiều oxygen. Nước kênh mùa hè quá nóng với chúng.', 'Rainbow trout need cold water with plenty of oxygen. The canal in summer is too hot for them.') },
    { id: 'n6', who: 'silk', fit: true, alone: false, opts: [0, -1, 1], answer: 0, ask: q('Con tằm được người nuôi từ hàng nghìn năm trước. Bướm tằm gần như không bay được, sâu tằm nằm trên nong chờ người rải lá dâu.', 'People have raised silkworms for thousands of years. The moths can hardly fly, and the caterpillars lie on trays waiting for mulberry leaves.'), why: q('Người nuôi đã chọn giống qua hàng nghìn năm, nên con tằm không còn tự sống ngoài tự nhiên được.', 'After thousands of years of breeding by people, silkworms can no longer survive in the wild by themselves.') }
  ];
  /* Value: more (1), as many (0) or fewer (-1) strange animals or plants in the lake afterwards */
  var LAKE = [
    { id: 'l1', act: 'free', opts: [0, 1, -1], answer: 1, ask: q('Một nhóm mua cả thùng rùa tai đỏ ở chợ, đem thả xuống hồ cho rùa được tự do. Số rùa lạ trong hồ thế nào?', 'A group buys a whole box of red-eared sliders at the market and sets them free in the lake. What happens to the number of strange turtles there?'), why: q('Lòng tốt thì có, nhưng hồ vừa nhận thêm cả thùng rùa lạ.', 'They meant well, but the lake has just received a whole box of strange turtles.') },
    { id: 'l2', act: 'give', opts: [0, -1, 1], answer: 0, ask: q('Nhà Bình chuyển đi xa, đem cho bạn mấy con cá cảnh. Bạn nuôi cá trong bể kính ở phòng khách. Số cá lạ ngoài hồ thế nào?', 'Binh’s family is moving away and gives its pet fish to a friend, who keeps them in a glass tank indoors. What happens to the number of strange fish in the lake?'), why: q('Cá đi từ bể này sang bể kia, không có con nào ra tới hồ.', 'The fish go from one tank to another. None of them reach the lake.') },
    { id: 'l3', act: 'trap', opts: [-1, 1, 0], answer: 0, ask: q('Người của thành phố đặt bẫy bắt sống rùa tai đỏ ở hồ. Trong lúc ấy không ai thả thêm rùa. Số rùa lạ trong hồ thế nào?', 'City workers set live traps for red-eared sliders in the lake. Meanwhile nobody releases any more. What happens to the number of strange turtles?'), why: q('Bắt bớt mà không ai thả thêm thì số rùa lạ giảm. Có người thả tiếp thì công sức ấy mất hết.', 'Some are taken out and none are added, so the number falls. If people kept releasing them, the work would be wasted.') },
    { id: 'l4', act: 'flood', opts: [-1, 0, 1], answer: 2, ask: q('Bể cá cảnh ngoài sân nằm sát bờ hồ, không có lưới che. Mưa rất to, nước hồ dâng lên ngập cả bể. Số cá lạ trong hồ thế nào?', 'An outdoor tank of pet fish stands right beside the lake with no net over it. In heavy rain the lake rises and floods the tank. What happens to the number of strange fish in the lake?'), why: q('Không ai cố ý thả, nhưng cá vẫn theo nước ra hồ. Bể gần nước nên có lưới che và đặt cao.', 'Nobody meant to release them, yet the fish swam out with the water. A tank near water needs a net and a high place.') },
    { id: 'l5', act: 'litter', opts: [1, -1, 0], answer: 2, ask: q('Một lớp định thả cá cảnh xuống hồ vào Ngày Môi trường, rồi đổi sang nhặt rác quanh bờ. Số cá lạ trong hồ thế nào?', 'A class planned to release pet fish in the lake on Environment Day, then chose to pick up litter along the bank instead. What happens to the number of strange fish in the lake?'), why: q('Hồ sạch hơn mà không có thêm con cá lạ nào. Cá lạ có sẵn trong hồ thì vẫn còn đó.', 'The lake is cleaner and gains no strange fish. Those already in it are still there.') },
    { id: 'l6', act: 'clear', opts: [1, -1, 0], answer: 1, ask: q('Trong hồ mới thấy vài khóm bèo tây. Người lớn vớt lên bờ xa mặt nước ngay trong tuần. Số bèo tây trong hồ thế nào?', 'A few clumps of water hyacinth have just appeared in the lake. Within the week, adults lift them out and put them far from the water. What happens to the amount of water hyacinth?'), why: q('Vớt lúc còn ít thì gần hết ngay. Vài tuần sau vẫn nên ra xem lại, vì mẩu sót có thể mọc tiếp.', 'Taken out while few, they are nearly gone at once. Check again after a few weeks, as bits left behind can regrow.') }
  ];
  var GAMES = [
    { id: 'arrive', task: 'b8iv-t1', name: q('Loài mới tới', 'New arrivals'), rule: q('Một loài từ xa tới. Con đoán xem nhiều năm sau nó ra sao. Nơi này có hợp với nó không? Nó có tự sống được không?', 'A species arrives from far away. Guess what becomes of it after many years. Does this place suit it? Can it live without people?'), names: { '1': q('Lan ra khắp vùng', 'Spreads all over'), '0': q('Chỉ còn ở chỗ có người chăm', 'Lives only where people tend it'), '-1': q('Chết dần hết', 'Dies out') }, cases: ARRIVE },
    { id: 'lake', task: 'b8iv-t2', name: q('Chuyện ở hồ', 'At the lake'), rule: q('Con đọc việc vừa xảy ra, rồi đoán số con lạ, cây lạ ở hồ sau đó. Các hồ này là giả sử, mỗi chấm thay cho nhiều con.', 'Read what has just happened, then guess how many strange animals or plants the lake has afterwards. These lakes are assumed, and each dot stands for many.'), names: { '1': q('Nhiều hơn', 'More'), '0': q('Vẫn thế', 'The same'), '-1': q('Ít đi', 'Fewer') }, cases: LAKE }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a', BLUE = '#1d4ed8';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  function at(x, y, k, s, back) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (back ? -k : k) + ' ' + k + ')">' + s + '</g>'; }
  function eye(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 2.5) + '" fill="#0f172a"/>'; }
  function turtle(red) {   // red = the red-eared slider: green shell, red patch behind the eye
    var shell = red ? '#4d7c0f' : '#a16207', edge = red ? '#1a2e05' : '#713f12';
    return '<path d="M34,8 Q46,-14 60,-2 Q64,12 40,16 Z" fill="#a3b86c" stroke="#3f6212" stroke-width="2.5"/><path d="M-26,14 L-30,30 H-16 L-12,16 Z M14,16 L18,30 H32 L28,14 Z M-36,12 L-50,20 L-34,18 Z" fill="#a3b86c" stroke="#3f6212" stroke-width="2.5"/><path d="M-38,18 Q-34,-20 0,-20 Q34,-20 38,18 Z" fill="' + shell + '" stroke="' + edge + '" stroke-width="3"/>' + path('M-14,-17 L-18,18 M14,-17 L18,18 M-34,2 H34', edge, 2.5) + (red ? '<ellipse class="ear" cx="43" cy="2" rx="6" ry="3.6" fill="#dc2626"/>' : '') + eye(54, -1, 2.4);
  }
  function snail(c) { return '<path d="M-44,30 Q-40,16 -10,18 H28 Q34,-2 46,-2 Q56,2 52,16 Q48,30 34,30 Z" fill="#fcd34d" stroke="#92400e" stroke-width="2.5"/>' + path('M44,-2 L40,-14 M50,0 L54,-12', '#92400e', 3) + '<circle cx="-6" cy="0" r="25" fill="' + (c || '#ca8a04') + '" stroke="#713f12" stroke-width="3"/>' + path('M-6,0 Q2,-10 10,0 Q8,16 -8,14 Q-24,8 -18,-8 Q-8,-20 8,-14', '#fde68a', 3); }
  function fish(c) { return '<path d="M-26,4 L-50,-12 V20 Z" fill="' + c + '" stroke="' + LINE + '" stroke-width="2.5"/><ellipse cx="6" cy="4" rx="38" ry="18" fill="' + c + '" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M16,-6 Q10,4 16,14', LINE, 2.5) + eye(30, 0, 3); }
  function hyacinth() { return '<ellipse cx="-22" cy="12" rx="18" ry="11" fill="#4ade80" stroke="#166534" stroke-width="2.5"/><ellipse cx="22" cy="12" rx="18" ry="11" fill="#4ade80" stroke="#166534" stroke-width="2.5"/><ellipse cx="0" cy="18" rx="17" ry="11" fill="#86efac" stroke="#166534" stroke-width="2.5"/>' + path('M0,10 V-14', '#166534', 3.5) + '<circle cx="-6" cy="-16" r="7" fill="#c084fc"/><circle cx="6" cy="-16" r="7" fill="#c084fc"/><circle cx="0" cy="-25" r="7" fill="#a855f7"/>'; }
  function mimosa() { return path('M0,30 V-8 M0,14 L-26,-14 M0,8 L26,-18 M0,-4 L-10,-34 M0,-4 L12,-36', '#78350f', 4) + path('M-8,10 l-6,2 M-18,-2 l-7,1 M10,2 l6,4 M20,-8 l7,3', '#78350f', 2.5) + '<ellipse cx="-30" cy="-18" rx="16" ry="9" fill="#65a30d"/><ellipse cx="30" cy="-22" rx="16" ry="9" fill="#65a30d"/><ellipse cx="0" cy="-20" rx="16" ry="9" fill="#65a30d"/><circle cx="-12" cy="-38" r="8" fill="#f9a8d4" stroke="#be185d" stroke-width="2"/><circle cx="14" cy="-40" r="8" fill="#f9a8d4" stroke="#be185d" stroke-width="2"/>'; }
  function tree(x, y, k) { return at(x, y, k || 1, '<rect x="-5" y="-6" width="10" height="36" fill="#92400e"/><circle cx="0" cy="-26" r="24" fill="#4d9f5b" stroke="#166534" stroke-width="2.5"/>'); }
  function person(x, y, k, c) { return at(x, y, k, '<circle cx="0" cy="-34" r="13" fill="#fcd9b6" stroke="#334155" stroke-width="2.5"/><path d="M-18,30 V-4 Q-16,-18 0,-18 Q16,-18 18,-4 V30 Z" fill="' + c + '" stroke="#334155" stroke-width="2.5"/>'); }
  function tank(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#e0f2fe" stroke="#475569" stroke-width="4"/>' + path('M' + (x + 4) + ',' + (y + 14) + ' H' + (x + w - 4), '#38bdf8', 3); }
  function maize() { return path('M0,30 V-40 M0,10 Q-26,2 -32,-18 M0,0 Q26,-8 32,-28 M0,-12 Q-20,-20 -24,-38', '#16a34a', 5) + '<ellipse cx="10" cy="4" rx="8" ry="16" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>' + path('M0,-40 l-7,-10 M0,-40 v-13 M0,-40 l7,-10', '#a16207', 3); }
  function tulip() { return path('M0,30 V-14 M0,26 Q-20,14 -20,-8 M0,26 Q20,14 20,-8', '#16a34a', 5) + '<path d="M-14,-14 V-40 L-6,-30 L0,-44 L6,-30 L14,-40 V-14 Q0,-2 -14,-14 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="2.5"/>'; }
  function trout() { return fish('#cbd5e1') + path('M-20,4 H28', '#f472b6', 5) + '<circle cx="-8" cy="-5" r="2" fill="#0f172a"/><circle cx="4" cy="-8" r="2" fill="#0f172a"/><circle cx="-2" cy="12" r="2" fill="#0f172a"/>'; }
  function silk() { return '<path d="M-40,22 Q-20,2 6,14 Q26,22 40,8" fill="none" stroke="#57534e" stroke-width="17" stroke-linecap="round"/><path d="M-40,22 Q-20,2 6,14 Q26,22 40,8" fill="none" stroke="#f5f5f4" stroke-width="12" stroke-linecap="round"/>' + eye(43, 5, 2.5) + '<path d="M-20,30 Q0,20 24,32 Q0,42 -20,30 Z" fill="#4ade80" stroke="#166534" stroke-width="2"/>'; }
  var WHO = { snail: snail, maize: maize, tulip: tulip, mimosa: mimosa, trout: trout, silk: silk };
  function lab(x, y, vi, en) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: INK }); }
  function ask(x, y) { return KL.svg.t(x, y, '?', '?', { size: 40, weight: 700, fill: BLUE }); }
  /** The newcomer on top; below, with the result only, the same place many years on. */
  function drawArrive(c, open) {
    var v = c.opts[c.answer], s = '<rect width="400" height="270" rx="16" fill="#f8fafc"/>' + at(200, 58, 0.95, WHO[c.who]()) + '<rect x="20" y="98" width="360" height="112" rx="12" fill="' + (c.who === 'snail' || c.who === 'trout' ? '#e0f2fe' : '#ecfccb') + '" stroke="' + BLUE + '" stroke-width="3"/>';
    if (!open) s += ask(200, 168);
    else {
      s += '<g class="move" data-v="' + v + '">';
      if (v > 0) for (var i = 0; i < 14; i++) s += '<g class="later">' + at(50 + 50 * (i % 7), 134 + 48 * Math.floor(i / 7), 0.42, WHO[c.who]()) + '</g>';
      else if (!v) { s += '<rect x="110" y="112" width="130" height="84" fill="#fef9c3" stroke="#92400e" stroke-width="4"/>'; for (var k = 0; k < 2; k++) s += '<g class="later">' + at(146 + 58 * k, 156, 0.55, WHO[c.who]()) + '</g>'; s += person(280, 168, 0.95, '#93c5fd'); }
      else s += path('M150,190 q8,-10 18,0 M232,190 q8,-10 18,0', '#a8a29e', 5) + path('M182,136 L218,172 M218,136 L182,172', '#b91c1c', 7);
      s += '</g>';
    }
    return s + lab(200, 236, 'nhiều năm sau', 'many years later');
  }
  function dots(x, n, name) { var s = ''; for (var i = 0; i < n; i++) s += '<circle class="' + name + '" cx="' + (x + 35 + 30 * (i % 4)) + '" cy="' + (150 + 28 * Math.floor(i / 4)) + '" r="9" fill="#f97316" stroke="' + LINE + '" stroke-width="2"/>'; return s; }
  var ACT = {
    free: function () { return person(120, 74, 1.1, '#93c5fd') + '<rect x="146" y="64" width="58" height="38" fill="#d6b38a" stroke="#78350f" stroke-width="3"/>' + at(174, 56, 0.4, turtle(true)) + KL.svg.arrow(212, 80, 244, 80, LINE) + at(282, 76, 0.6, turtle(true)); },
    give: function () { return tank(56, 28, 96, 70) + at(104, 70, 0.55, fish('#fb923c')) + KL.svg.arrow(164, 64, 230, 64, LINE) + tank(244, 28, 96, 70) + at(292, 70, 0.55, fish('#fb923c')); },
    trap: function () { var s = ''; for (var i = 0; i < 7; i++) s += 'M' + (156 + 16 * i) + ',32 V98 '; return at(204, 70, 0.8, turtle(true)) + '<rect x="140" y="32" width="128" height="66" fill="none" stroke="#475569" stroke-width="4"/>' + path(s, '#475569', 2); },
    flood: function () { return path('M60,12 l-6,14 M110,10 l-6,14 M160,12 l-6,14 M210,10 l-6,14 M260,12 l-6,14 M310,10 l-6,14', '#0284c7', 4) + tank(110, 42, 96, 58) + at(158, 78, 0.5, fish('#fb923c')) + path('M50,70 q12,-10 24,0 q12,10 24,0 q12,-10 24,0 q12,10 24,0 q12,-10 24,0 q12,10 24,0 q12,-10 24,0 q12,10 24,0 q12,-10 24,0 q12,10 24,0 q12,-10 24,0 q12,10 24,0', '#0ea5e9', 6); },
    litter: function () { return person(120, 74, 1, '#fdba74') + person(176, 74, 1, '#86efac') + '<path d="M236,52 h44 l-6,48 h-32 Z" fill="#cbd5e1" stroke="#475569" stroke-width="3"/><rect x="246" y="34" width="12" height="20" rx="3" fill="#7dd3fc" stroke="' + LINE + '" stroke-width="2"/>'; },
    clear: function () { return person(120, 74, 1.1, '#93c5fd') + path('M138,66 L212,50', '#92400e', 5) + at(236, 52, 0.6, hyacinth()) + at(296, 82, 0.6, hyacinth()); }
  };
  /** What happened on top; the lake before; with the result only, the lake after. */
  function drawLake(c, open) {
    var v = c.opts[c.answer], s = '<rect width="400" height="270" rx="16" fill="#f8fafc"/>' + ACT[c.act]();
    [20, 220].forEach(function (x, i) { s += '<rect x="' + x + '" y="118" width="160" height="92" rx="30" fill="#bae6fd" stroke="' + (i ? BLUE : '#0284c7') + '" stroke-width="3"/>'; });
    s += dots(20, 4, 'was') + (open ? '<g class="move" data-v="' + v + '">' + dots(220, v > 0 ? 8 : v < 0 ? 1 : 4, 'later') + '</g>' : ask(300, 178));
    return s + lab(100, 236, 'hồ lúc trước', 'lake before') + lab(300, 236, 'hồ sau đó', 'lake after');
  }
  function draw(c, open) { return c.who ? drawArrive(c, open) : drawLake(c, open); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-invasive-w', '.b8ivw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ivw .wk-seg{flex-wrap:wrap}.b8ivw .wk-seg button{min-height:46px;min-width:48px}.b8ivw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ivw'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 270, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      return { pressed: !!s && s.pick === i, label: GAMES[st.game].names[now().opts[i]] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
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
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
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

  mount.model = { marks: marks, ARRIVE: ARRIVE, LAKE: LAKE, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-invasive/newcomers', mount);
})(typeof window !== 'undefined' ? window : globalThis);
