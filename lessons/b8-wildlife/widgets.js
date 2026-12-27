/* Widget for b8-wildlife: (1) ten years on, is a group back, still small or smaller; (2) does something in town mean more or fewer animals caught.
 * Every guess comes before its result; only the first guess of a case counts. The groups are assumed and the dots are not a real count. */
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

  /* fast: breeds fast; safe: the cause of the loss has stopped. Value: 1 back as before, 0 a little more but still few, -1 fewer still */
  var LATER = [
    { id: 'w1', who: 'elephant', fast: false, safe: true, opts: [1, -1, 0], answer: 2, ask: q('Một đàn voi bị săn, chỉ còn ít con. Từ đó không ai săn nữa, rừng còn nguyên. 10 năm sau đàn voi thế nào?', 'Hunters left only a few elephants in a herd. Then all hunting stopped, and the forest is intact. What is the herd like 10 years later?'), why: q('Voi mẹ nhiều năm mới sinh một con, nên 10 năm chỉ thêm được ít voi con.', 'A mother has one calf every several years, so 10 years add only a few calves.') },
    { id: 'w2', who: 'rat', fast: true, safe: true, opts: [1, 0, -1], answer: 0, ask: q('Lũ cuốn mất gần hết chuột ở một cánh đồng. Nước rút, lúa lại tốt. 10 năm sau đàn chuột thế nào?', 'A flood sweeps away most of the rats in some fields. The water drains and the rice grows well again. What about the rats 10 years later?'), why: q('Chuột đẻ nhiều lứa mỗi năm, vài con còn lại cũng đủ làm đàn đông lên rất nhanh.', 'Rats have many litters a year, so even a few survivors soon become many.') },
    { id: 'w3', who: 'turtle', fast: false, safe: false, opts: [-1, 1, 0], answer: 0, ask: q('Một loài rùa rừng lớn rất chậm, chỉ còn ít con. Năm nào cũng có người vào rừng bắt rùa. 10 năm sau đàn rùa thế nào?', 'Few are left of a forest turtle that grows very slowly. People still come to catch some every year. What about the turtles 10 years later?'), why: q('Rùa lớn chậm, chưa kịp có con thay thì lại bị bắt tiếp.', 'They grow slowly, and more are caught before any can be replaced.') },
    { id: 'w4', who: 'snail', fast: true, safe: true, opts: [0, 1, -1], answer: 1, ask: q('Cả xóm bắt gần hết ốc bươu vàng ở một ruộng lúa, rồi thôi không bắt nữa. 10 năm sau đàn ốc thế nào?', 'A village picks nearly all the golden apple snails from a rice field, then stops picking. What about the snails 10 years later?'), why: q('Ốc bươu vàng đẻ rất nhiều trứng, mỗi năm được vài lứa, nên mau đông lại.', 'These snails lay a great many eggs and have several generations a year, so they soon return.') },
    { id: 'w5', who: 'fish', fast: true, safe: false, opts: [1, -1, 0], answer: 1, ask: q('Một loài cá nhỏ đẻ rất nhiều trứng, chỉ sống ở một con suối. Suối bị lấp dần, mỗi năm một ngắn đi. 10 năm sau đàn cá thế nào?', 'A small fish lays a great many eggs but lives in only one stream. The stream is being filled in, a bit more each year. What about the fish 10 years later?'), why: q('Đẻ nhiều cũng vô ích khi chỗ ở mất dần, cá con không có nơi để sống.', 'Many eggs do not help when the home is vanishing and the young have nowhere to live.') },
    { id: 'w6', who: 'whale', fast: false, safe: true, opts: [-1, 1, 0], answer: 2, ask: q('Cá voi xanh ở một vùng biển bị săn gần hết. Rồi các nước cấm săn, biển vẫn đủ thức ăn. 10 năm sau đàn cá voi thế nào?', 'Blue whales in one part of the sea were nearly all hunted. Then hunting was banned, and there is still enough food. What about the whales 10 years later?'), why: q('Cá voi xanh mẹ 2 tới 3 năm mới sinh một con, nên đàn có tăng nhưng rất từ từ.', 'A mother has one calf every 2 to 3 years, so the group grows, but very slowly.') }
  ];
  /* Value: more (1), as many (0) or fewer (-1) forest animals caught afterwards */
  var MARKET = [
    { id: 's1', act: 'menu', opts: [0, -1, 1], answer: 1, ask: q('Một quán đông khách bỏ hẳn các món thú rừng, chỉ nấu gà và cá nuôi. Số thú rừng bị bắt để bán cho quán thế nào?', 'A busy restaurant drops all its wild-animal dishes and cooks only farmed chicken and fish. What happens to the number of wild animals caught for it?'), why: q('Quán không mua nữa thì người đi bắt mất một chỗ bán.', 'The restaurant no longer buys, so hunters lose a customer.') },
    { id: 's2', act: 'zoo', opts: [1, 0, -1], answer: 1, ask: q('Vườn thú xây chuồng rộng và đẹp hơn cho mấy con gấu đang có, không nhận thêm con nào. Số thú bị bắt trong rừng thế nào?', 'A zoo builds a bigger, nicer home for the bears it already has and takes in no more. What happens to the number of animals caught in the forest?'), why: q('Gấu trong vườn thú đỡ khổ hơn, còn việc săn bắt trong rừng không thay đổi.', 'Life is better for the zoo bears, but nothing changes for hunting in the forest.') },
    { id: 's3', act: 'clip', opts: [1, 0, -1], answer: 0, ask: q('Clip một con khỉ con mặc áo được chia sẻ khắp nơi. Rất nhiều người nhắn hỏi mua khỉ con. Số khỉ con bị bắt trong rừng thế nào?', 'A clip of a baby monkey in clothes is shared everywhere. Many people write to ask where to buy one. What happens to the number of baby monkeys caught in the forest?'), why: q('Nhiều người hỏi mua thì bán được giá, thế là có thêm người đi bắt.', 'With so many buyers the price is good, so more people go out to catch them.') },
    { id: 's4', act: 'sign', opts: [0, 1, -1], answer: 0, ask: q('Một quán đổi tên món thịt thú rừng thành “đặc sản núi” trên bảng. Khách vẫn gọi nhiều như trước. Số thú rừng bị bắt cho quán thế nào?', 'A restaurant renames its wild-animal dish “mountain special” on the board. Guests order as much as before. What happens to the number of wild animals caught for it?'), why: q('Chỉ cái tên thay đổi, quán vẫn mua nhiều thú như trước.', 'Only the name is new. The restaurant buys as many animals as before.') },
    { id: 's5', act: 'shop', opts: [-1, 0, 1], answer: 2, ask: q('Cửa hàng quà lưu niệm bán hết thú nhồi bông làm từ thú rừng thật, liền đặt thêm gấp đôi. Số thú rừng bị bắt thế nào?', 'A gift shop sells out of stuffed animals made from real wild ones and orders twice as many. What happens to the number of wild animals caught?'), why: q('Mỗi món quà ấy từng là một con thú sống. Đặt thêm hàng là phải bắt thêm thú.', 'Each of those gifts was once a living animal. A bigger order means catching more.') },
    { id: 's6', act: 'ranger', opts: [0, 1, -1], answer: 2, ask: q('Tuần nào đội tuần rừng cũng đi gỡ bẫy dây, trước kia thì không ai gỡ. Số thú rừng mắc bẫy thế nào?', 'Rangers now remove wire snares every week. Before, nobody did. What happens to the number of animals caught in snares?'), why: q('Bẫy bị gỡ sớm thì ít con giẫm phải hơn. Người ta còn đặt bẫy thì vẫn phải gỡ tiếp.', 'Snares removed early catch fewer animals. As long as people set them, the work must go on.') }
  ];
  var GAMES = [
    { id: 'later', task: 'b8wl-t1', name: q('Mười năm sau', 'Ten years later'), rule: q('Các đàn này đều là giả sử, mỗi chấm thay cho nhiều con. Con xem loài ấy sinh sản nhanh hay chậm, và mối nguy đã hết chưa.', 'These groups are all assumed, and each dot stands for many animals. Think about how fast the species breeds and whether the danger is over.'), names: { '1': q('Đông lại như cũ', 'As many as before'), '0': q('Tăng chút, vẫn ít', 'A few more, still rare'), '-1': q('Còn ít hơn nữa', 'Even fewer') }, cases: LATER },
    { id: 'market', task: 'b8wl-t2', name: q('Từ chợ tới rừng', 'From market to forest'), rule: q('Một việc ở phố có thể làm thay đổi chuyện trong rừng. Con đoán thú rừng bị bắt nhiều hơn, ít hơn hay vẫn thế.', 'Something done in town can change what happens in the forest. Guess whether more, fewer or just as many wild animals are caught.'), names: { '1': q('Nhiều hơn', 'More'), '0': q('Vẫn như cũ', 'The same'), '-1': q('Ít hơn', 'Fewer') }, cases: MARKET }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a', BLUE = '#1d4ed8';
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  function at(x, y, k, s, back) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (back ? -k : k) + ' ' + k + ')">' + s + '</g>'; }
  function eye(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 2.5) + '" fill="#0f172a"/>'; }
  function elephant() {
    return path('M-42,-6 q-8,8 -5,20', '#64748b', 4) + '<path d="M-30,8 V30 H-16 V12 H10 V30 H24 V4 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/><ellipse cx="-4" cy="-6" rx="40" ry="25" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>' +
      '<path d="M44,-20 Q66,-14 62,8 Q60,22 68,24 L66,30 Q50,30 51,10 Q50,0 40,0 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/><circle cx="38" cy="-16" r="17" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/><ellipse cx="26" cy="-13" rx="12" ry="17" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>' + eye(46, -19);
  }
  function rat() {
    return path('M-32,22 Q-60,30 -66,8', '#a8a29e', 4) + '<path d="M-36,28 Q-42,-6 -8,-8 Q18,-10 30,6 L48,20 Q40,30 24,28 Z" fill="#78716c" stroke="#44403c" stroke-width="2.5"/><circle cx="16" cy="-4" r="9" fill="#d6b8a8" stroke="#44403c" stroke-width="2.5"/>' + eye(32, 12) + path('M-14,29 h10 M14,29 h10', '#d6b8a8', 4);
  }
  function turtle() {
    return '<path d="M34,8 Q46,-12 58,0 Q60,12 40,16 Z" fill="#86a95a" stroke="#3f6212" stroke-width="2.5"/><path d="M-26,14 L-30,30 H-16 L-12,16 Z M14,16 L18,30 H32 L28,14 Z M-36,12 L-50,20 L-34,18 Z" fill="#86a95a" stroke="#3f6212" stroke-width="2.5"/><path d="M-38,18 Q-34,-20 0,-20 Q34,-20 38,18 Z" fill="#a16207" stroke="#713f12" stroke-width="3"/>' + path('M-14,-17 L-18,18 M14,-17 L18,18 M-34,2 H34', '#713f12', 2.5) + eye(50, 1, 2.2);
  }
  function civet() {
    return path('M-34,2 Q-60,4 -66,-14', '#57534e', 8) + '<path d="M-36,28 V0 Q-34,-12 -10,-10 H20 Q32,-24 42,-14 L56,-4 Q50,6 34,6 L30,28 H22 L20,12 H-22 L-26,28 Z" fill="#a8a29e" stroke="#44403c" stroke-width="2.5"/><path d="M28,-14 L30,-26 L38,-16 Z" fill="#a8a29e" stroke="#44403c" stroke-width="2.5"/>' + path('M-24,-4 v8 M-10,-5 v9 M4,-5 v9', '#44403c', 4) + eye(42, -8);
  }
  function tree(x, y, k) { return at(x, y, k || 1, '<rect x="-5" y="-6" width="10" height="36" fill="#92400e"/><circle cx="0" cy="-26" r="24" fill="#4d9f5b" stroke="#166534" stroke-width="2.5"/>'); }
  function snare(x, y, k) { return at(x, y, k || 1, path('M-22,30 Q-26,-22 8,-20', '#92400e', 5) + path('M8,-20 V-4', '#334155', 2.5) + '<ellipse cx="8" cy="11" rx="12" ry="15" fill="none" stroke="#334155" stroke-width="3"/>'); }
  function cage(x, y, w, h) { var s = ''; for (var i = 1; i * 16 < w; i++) s += 'M' + (x + 16 * i) + ',' + y + ' V' + (y + h) + ' '; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="#475569" stroke-width="4"/>' + path(s, '#475569', 2.5); }
  function person(x, y, k, c) { return at(x, y, k, '<circle cx="0" cy="-34" r="13" fill="#fcd9b6" stroke="#334155" stroke-width="2.5"/><path d="M-18,30 V-4 Q-16,-18 0,-18 Q16,-18 18,-4 V30 Z" fill="' + c + '" stroke="#334155" stroke-width="2.5"/>'); }
  function snail() { return '<path d="M-44,30 Q-40,16 -10,18 H28 Q34,-2 46,-2 Q56,2 52,16 Q48,30 34,30 Z" fill="#fcd34d" stroke="#92400e" stroke-width="2.5"/>' + path('M44,-2 L40,-14 M50,0 L54,-12', '#92400e', 3) + '<circle cx="-6" cy="0" r="25" fill="#a16207" stroke="#713f12" stroke-width="3"/>' + path('M-6,0 Q2,-10 10,0 Q8,16 -8,14 Q-24,8 -18,-8 Q-8,-20 8,-14', '#fde68a', 3); }
  function fish() { return '<path d="M-26,4 L-50,-12 V20 Z" fill="#38bdf8" stroke="' + LINE + '" stroke-width="2.5"/><ellipse cx="6" cy="4" rx="38" ry="18" fill="#7dd3fc" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M16,-6 Q10,4 16,14', LINE, 2.5) + eye(30, 0, 3); }
  function whale() { return '<path d="M-44,2 Q-62,-4 -68,-18 Q-54,-20 -48,-10 Q-46,-22 -34,-24 Q-32,-10 -36,0 Z" fill="#3b82a6" stroke="#1e3a5f" stroke-width="2.5"/><path d="M-46,0 Q-20,-18 24,-14 Q58,-10 62,8 Q50,28 14,28 Q-24,26 -46,0 Z" fill="#3b82a6" stroke="#1e3a5f" stroke-width="2.5"/>' + path('M60,12 Q40,16 26,12 M20,26 Q30,20 28,16', '#e0f2fe', 2.5) + eye(38, 4, 2.5); }
  var WHO = { elephant: elephant, rat: rat, turtle: turtle, snail: snail, fish: fish, whale: whale }, COUNT = { '1': 20, '0': 7, '-1': 1 };
  function dots(x, n, name) { var s = ''; for (var i = 0; i < n; i++) s += '<circle class="' + name + '" cx="' + (x + 18 + 21 * (i % 5)) + '" cy="' + (100 + 21 * Math.floor(i / 5)) + '" r="7.5" fill="#f59e0b" stroke="' + LINE + '" stroke-width="2"/>'; return s; }
  function lab(x, y, vi, en) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: INK }); }
  function drawLater(c, open) {
    var s = '<rect width="400" height="250" rx="16" fill="#f8fafc"/>' + at(200, 44, 0.95, WHO[c.who]());
    [8, 140, 272].forEach(function (x, i) { s += '<rect x="' + x + '" y="84" width="120" height="100" rx="10" fill="#ffffff" stroke="' + (i === 2 ? BLUE : '#94a3b8') + '" stroke-width="3"/>'; });
    s += dots(8, 20, 'was') + dots(140, 4, 'left');
    if (open) s += '<g class="move" data-v="' + c.opts[c.answer] + '">' + dots(272, COUNT[c.opts[c.answer]], 'later') + '</g>';
    else s += KL.svg.t(332, 148, '?', '?', { size: 40, weight: 700, fill: BLUE });
    return s + lab(68, 212, 'trước', 'before') + lab(200, 212, 'còn lại', 'left') + lab(324, 212, '10 năm sau', '10 years on');
  }
  function plate(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="34" ry="11" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><path d="M' + (x - 18) + ',' + (y - 3) + ' Q' + x + ',' + (y - 26) + ' ' + (x + 18) + ',' + (y - 3) + ' Z" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>'; }
  function house(roof) { return '<rect x="22" y="78" width="150" height="112" fill="#fef3c7" stroke="' + LINE + '" stroke-width="3"/><path d="M12,80 L97,30 L182,80 Z" fill="' + roof + '" stroke="' + LINE + '" stroke-width="3"/>'; }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), '#b91c1c', 6); }
  var ACT = {
    menu: function () { return house('#f87171') + '<rect x="40" y="92" width="114" height="44" rx="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + at(97, 116, 0.55, civet()) + cross(97, 114, 17) + plate(97, 172); },
    zoo: function () { return '<rect x="14" y="60" width="172" height="130" rx="12" fill="#d9f0c8"/>' + tree(44, 112, 0.9) + '<g transform="translate(112 140)"><ellipse cx="0" cy="12" rx="32" ry="22" fill="#57534e" stroke="' + INK + '" stroke-width="2.5"/><circle cx="34" cy="-8" r="15" fill="#57534e" stroke="' + INK + '" stroke-width="2.5"/><circle cx="26" cy="-22" r="5" fill="#57534e" stroke="' + INK + '" stroke-width="2.5"/><circle cx="42" cy="-22" r="5" fill="#57534e" stroke="' + INK + '" stroke-width="2.5"/><circle cx="39" cy="-10" r="2.5" fill="#ffffff"/><path d="M-22,28 V44 M20,28 V44" stroke="' + INK + '" stroke-width="10"/></g>' + cage(14, 60, 172, 130); },
    clip: function () { return '<rect x="52" y="24" width="98" height="168" rx="14" fill="#0f172a"/><rect x="60" y="38" width="82" height="138" rx="4" fill="#fef9c3"/><path d="M78,150 Q80,112 101,112 Q122,112 124,150 Z" fill="#f472b6" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="79" cy="88" r="9" fill="#d6a77a" stroke="#78350f" stroke-width="2.5"/><circle cx="123" cy="88" r="9" fill="#d6a77a" stroke="#78350f" stroke-width="2.5"/><circle cx="101" cy="88" r="23" fill="#92400e" stroke="#78350f" stroke-width="2.5"/><ellipse cx="101" cy="93" rx="16" ry="14" fill="#fcd9b6"/>' + eye(95, 89, 3) + eye(107, 89, 3) + path('M96,100 q5,3 10,0', '#78350f', 2.5) + [[24, 60], [24, 112], [178, 60], [178, 112]].map(function (p) { return '<path d="M' + p[0] + ',' + (p[1] + 14) + ' Q' + (p[0] - 22) + ',' + (p[1] - 4) + ' ' + (p[0] - 9) + ',' + (p[1] - 10) + ' Q' + (p[0] - 2) + ',' + (p[1] - 11) + ' ' + p[0] + ',' + (p[1] - 3) + ' Q' + (p[0] + 2) + ',' + (p[1] - 11) + ' ' + (p[0] + 9) + ',' + (p[1] - 10) + ' Q' + (p[0] + 22) + ',' + (p[1] - 4) + ' ' + p[0] + ',' + (p[1] + 14) + ' Z" fill="#ef4444"/>'; }).join(''); },
    sign: function () { return house('#fb923c') + '<rect x="40" y="90" width="114" height="46" rx="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M56,104 H138 M56,120 H116', '#64748b', 5) + plate(62, 174) + plate(134, 174); },
    shop: function () { return house('#a78bfa') + '<path d="M34,146 H160" stroke="#92400e" stroke-width="6"/>' + at(64, 128, 0.5, civet()) + at(130, 128, 0.5, turtle()) + '<rect x="50" y="156" width="40" height="30" fill="#d6b38a" stroke="#78350f" stroke-width="2.5"/><rect x="100" y="156" width="40" height="30" fill="#d6b38a" stroke="#78350f" stroke-width="2.5"/>'; },
    ranger: function () { return '<rect x="8" y="150" width="180" height="42" rx="10" fill="#d9f0c8"/>' + tree(32, 124) + person(98, 142, 1.3, '#4d7c0f') + path('M118,140 L146,118', '#fcd9b6', 7) + '<ellipse cx="158" cy="110" rx="13" ry="16" fill="none" stroke="' + LINE + '" stroke-width="3.5"/>'; }
  };
  /** The forest on the right and, with the result only, an arrow up, an arrow down or a level line. */
  function drawMarket(c, open) {
    var s = '<rect width="400" height="250" rx="16" fill="#f8fafc"/>' + ACT[c.act]() + '<rect x="206" y="24" width="124" height="168" rx="12" fill="#d9f0c8" stroke="#65a30d" stroke-width="2.5"/>' + tree(236, 82, 0.8) + tree(300, 82, 0.8) + tree(268, 74, 0.8) + snare(236, 146, 0.95) + snare(296, 146, 0.95);
    if (!open) return s;
    var v = c.opts[c.answer];
    return s + '<rect x="340" y="62" width="52" height="92" rx="10" fill="#ffffff" stroke="' + BLUE + '" stroke-width="3"/><path class="move" data-v="' + v + '" d="' + (v > 0 ? 'M366,142 V78 M352,94 L366,78 L380,94' : v < 0 ? 'M366,76 V140 M352,124 L366,140 L380,124' : 'M350,102 H382 M350,116 H382') + '" fill="none" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>';
  }
  function draw(c, open) { return c.who ? drawLater(c, open) : drawMarket(c, open); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-wildlife-w', '.b8wlw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8wlw .wk-seg{flex-wrap:wrap}.b8wlw .wk-seg button{min-height:46px;min-width:48px}.b8wlw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8wlw'), redraw = [];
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
    var pic = KL.svg.create(400, 250, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, LATER: LATER, MARKET: MARKET, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-wildlife/forest-watch', mount);
})(typeof window !== 'undefined' ? window : globalThis);
