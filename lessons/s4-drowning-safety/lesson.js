/* s4-drowning-safety · Đi bơi, đi tắm sông: giữ an toàn thế nào? (Chương trình GDPT 2018 lớp 4).
 * Original Vietnamese-English lesson, inline SVGs (viewBox width 400, Rule 91 verified), 2-screen widget s4-drowning-safety/water-safety.
 * Beach flags: ILS LPS 14. Emergency numbers 112, 114, 115: Chinhphu.vn (03/09/2025, hotline 112).
 * No drowning figures (deaths, percentages, seconds) on screen: no source could be opened for them.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#0284c7', AMBER = '#b45309', SLATE = '#475569';

  function b(vi, en) { return { vi: vi, en: en }; }
  function f1(v) { return +(+v).toFixed(1); }
  function lbl(x, y, vi, en, o) {
    o = o || {};
    var fs = o.size || 21;
    var anchor = o.anchor || 'middle';
    var weight = o.weight || 800;
    var fill = o.fill || INK;
    if (String(vi) === String(en)) {
      return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + S.esc(String(vi)) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + S.esc(String(vi)) + '</text>' +
      '<text class="en" x="' + f1(x) + '" y="' + f1(y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.82">' + S.esc(String(en)) + '</text>' +
      '</g>';
  }
  function search(lang, title, q) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q) };
  }
  function vid(source, title, id) {
    return { kind: 'video', lang: 'vi', source: source, verified: '2026-12-21', title: title,
      url: 'https://www.youtube.com/watch?v=' + id };
  }
  function opt(vi, en, fbVi, fbEn, ok) {
    var r = { text: b(vi, en), feedback: b(fbVi, fbEn) };
    if (ok) r.correct = true;
    return r;
  }

  /* ---------- SVG figures (viewBox 400 wide, VI >= 21 / EN >= 18; one frame colour for every side by side pair) ---------- */
  var SKIN = '#fde68a', EDGE = '#92400e', FRAME = '#94a3b8', PAPER = '#f8fafc', WATER = '#7dd3fc', GRASS = '#bbf7d0', SKY = '#f0f9ff';

  /* A standing person: feet at (x, y), about 74 tall at scale 1. arms: '' (down) or an SVG path drawn around the shoulder at (0, -44) */
  function person(x, y, color, o) {
    o = o || {};
    return '<g class="' + (o.cls || 'obj-person') + '" transform="translate(' + x + ' ' + y + ') scale(' + (o.k || 1) + ')">' +
      '<line x1="-5" y1="-18" x2="-5" y2="-2" stroke="#334155" stroke-width="6" stroke-linecap="round"/><line x1="5" y1="-18" x2="5" y2="-2" stroke="#334155" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="' + (o.arms || 'M-9,-42 L-15,-24 M9,-42 L15,-24') + '" fill="none" stroke="' + SKIN + '" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="-11" y="-48" width="22" height="32" rx="7" fill="' + color + '"/>' +
      '<circle cx="0" cy="-61" r="12" fill="' + SKIN + '" stroke="' + EDGE + '" stroke-width="2"/>' +
      '<path d="M-12,-62 Q-10,-75 0,-75 Q10,-75 12,-62 Q0,-69 -12,-62 Z" fill="#422006"/>' +
      '<circle cx="-4" cy="-60" r="1.6" fill="#422006"/><circle cx="4" cy="-60" r="1.6" fill="#422006"/></g>';
  }
  /* Head just above the water line at (x, y) */
  function swimmer(x, y, o) {
    o = o || {};
    return '<g class="' + (o.cls || 'obj-swimmer') + '" transform="translate(' + x + ' ' + y + ') scale(' + (o.k || 1) + ')">' +
      '<circle cx="0" cy="-8" r="13" fill="' + SKIN + '" stroke="' + EDGE + '" stroke-width="2"/>' +
      '<path d="M-13,-9 Q-11,-23 0,-23 Q11,-23 13,-9 Q0,-17 -13,-9 Z" fill="#422006"/>' +
      '<circle cx="-4" cy="-8" r="1.6" fill="#422006"/><circle cx="4" cy="-8" r="1.6" fill="#422006"/>' +
      '<path d="M-20,4 Q-10,-2 0,3 Q10,8 20,2 L20,10 L-20,10 Z" fill="' + WATER + '"/>' +
      '<path d="M-20,4 Q-10,-2 0,3 Q10,8 20,2" fill="none" stroke="#0284c7" stroke-width="2"/></g>';
  }
  function ring(x, y, r) {
    return '<circle class="obj-buoy" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + RED + '" stroke-width="' + (r * 0.5) + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#fff" stroke-width="' + (r * 0.5) + '" stroke-dasharray="' + f1(r * 0.52) + ' ' + f1(r * 1.05) + '"/>';
  }
  /* A life vest: two padded halves, V collar, arm holes, two straps. open = straps hang loose. Centre (x, y), 80 x 88 at scale 1 */
  function vest(x, y, k, open) {
    var gap = open ? 9 : 1.5;
    function half(side) {
      return '<path d="M' + side * gap + ',-12 L' + side * (gap + 13) + ',-44 L' + side * (gap + 27) + ',-44 Q' + side * (gap + 23) + ',-24 ' + side * (gap + 36) + ',-14 L' + side * (gap + 36) + ',40 Q' + side * (gap + 36) + ',44 ' + side * (gap + 32) + ',44 L' + side * gap + ',44 Z" fill="#f97316" stroke="#9a3412" stroke-width="2.5" stroke-linejoin="round"/>';
    }
    function strap(y0) {
      if (!open) {
        return '<line x1="-37" y1="' + y0 + '" x2="37" y2="' + y0 + '" stroke="' + INK + '" stroke-width="7"/>' +
          '<rect class="obj-buckle" x="-10" y="' + (y0 - 7) + '" width="20" height="14" rx="3" fill="#facc15" stroke="' + INK + '" stroke-width="2"/>';
      }
      return [-1, 1].map(function (s) {
        return '<path d="M' + s * 44 + ',' + y0 + ' L' + s * 12 + ',' + y0 + ' L' + s * 7 + ',' + (y0 + 11) + '" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>' +
          '<rect class="obj-loose" x="' + (s * 6 - 5) + '" y="' + (y0 + 9) + '" width="10" height="10" rx="2" fill="#facc15" stroke="' + INK + '" stroke-width="2"/>';
      }).join('');
    }
    return '<g class="obj-vest" transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + half(-1) + half(1) + strap(0) + strap(24) + '</g>';
  }
  function flag(x, y, kind) {
    return '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + 86) + '" stroke="' + SLATE + '" stroke-width="5"/>' +
      (kind === 'ry'
        ? '<rect class="obj-flag-ry" x="' + (x + 3) + '" y="' + (y + 2) + '" width="70" height="22" fill="' + RED + '"/><rect class="obj-flag-ry" x="' + (x + 3) + '" y="' + (y + 24) + '" width="70" height="22" fill="#facc15"/>'
        : '<rect class="obj-flag-red" x="' + (x + 3) + '" y="' + (y + 2) + '" width="70" height="44" fill="' + RED + '"/>');
  }
  /* Sky, a wide grass bank on the left and water on the right; the water edge is at x = edge */
  function shore(h, top, edge) {
    return '<rect x="14" y="14" width="372" height="' + (h - 28) + '" rx="14" fill="' + SKY + '"/>' +
      '<path d="M' + edge + ',' + (top + 12) + ' Q' + (edge + 60) + ',' + (top + 4) + ' ' + (edge + 90) + ',' + (top + 11) + ' Q' + (edge + 120) + ',' + (top + 16) + ' 386,' + (top + 10) + ' L386,' + (h - 14) + ' L' + (edge - 30) + ',' + (h - 14) + ' Z" fill="' + WATER + '"/>' +
      '<path class="obj-bank" d="M14,' + top + ' L' + (edge - 16) + ',' + top + ' Q' + (edge + 10) + ',' + (top + 14) + ' ' + (edge - 6) + ',' + (h - 14) + ' L14,' + (h - 14) + ' Z" fill="' + GRASS + '" stroke="#4ade80" stroke-width="2.5"/>' +
      '<path d="M' + (edge + 40) + ',' + (h - 34) + ' q14,-8 28,0 t28,0 M' + Math.min(edge + 90, 328) + ',' + (h - 54) + ' q12,-7 24,0 t24,0" fill="none" stroke="#0284c7" stroke-width="2.5"/>';
  }

  var figHook = {
    svg: S.card(
      shore(250, 116, 232) +
      lbl(200, 44, 'Bờ ao vắng người lớn', 'Pond with no adults', { size: 21, fill: INK }) +
      person(54, 200, '#2563eb', { cls: 'obj-kid' }) + person(100, 200, '#16a34a', { cls: 'obj-kid', k: 0.88 }) +
      '<line x1="178" y1="150" x2="178" y2="212" stroke="' + SLATE + '" stroke-width="6"/>' +
      '<rect class="obj-sign" x="134" y="92" width="88" height="62" rx="8" fill="#ffffff" stroke="' + RED + '" stroke-width="3"/>' +
      lbl(178, 116, 'Sâu', 'Deep', { size: 21, fill: RED }), 250),
    alt: b('Hai bạn nhỏ đứng trên bờ cỏ, lùi xa ao có biển báo sâu, xung quanh không có người lớn.', 'Two children stand on the grass, back from a pond with a deep-water sign, and no adults around.')
  };

  var figSafePool = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="216" rx="14" fill="' + SKY + '" stroke="' + FRAME + '" stroke-width="2.5"/>' +
      '<rect x="110" y="104" width="264" height="114" rx="10" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      '<line x1="112" y1="130" x2="372" y2="130" stroke="#ffffff" stroke-width="3" stroke-dasharray="10 8"/>' +
      person(66, 186, GREEN, { cls: 'obj-adult', k: 1.5 }) + swimmer(210, 126, { k: 1.1 }) + ring(330, 58, 20) +
      lbl(242, 172, 'Có người lớn trông', 'An adult is watching', { size: 21, fill: INK }), 244),
    alt: b('Bể bơi có phao cứu hộ, một người lớn đứng cạnh bể nhìn bạn nhỏ đang bơi.', 'A swimming pool with a rescue ring; an adult stands by the pool watching a child swim.')
  };

  var figFlags = {
    svg: S.card(
      '<rect x="12" y="14" width="180" height="196" rx="12" fill="' + PAPER + '" stroke="' + FRAME + '" stroke-width="2.5"/>' + flag(68, 32, 'ry') +
      lbl(102, 158, 'Vùng cứu hộ', 'Patrol zone', { size: 21, fill: INK }) +
      '<rect x="208" y="14" width="180" height="196" rx="12" fill="' + PAPER + '" stroke="' + FRAME + '" stroke-width="2.5"/>' + flag(264, 32, 'red') +
      lbl(298, 158, 'Sóng mạnh', 'Strong waves', { size: 21, fill: INK }), 224),
    alt: b('Hai lá cờ ở bãi biển: cờ nửa đỏ nửa vàng báo vùng có cứu hộ; cờ đỏ báo sóng mạnh, nguy hiểm.', 'Two beach flags: the red-over-yellow flag marks the lifeguard zone; the red flag warns of strong, dangerous waves.')
  };

  var figVest = {
    svg: S.card(
      '<rect x="12" y="14" width="180" height="196" rx="12" fill="' + PAPER + '" stroke="' + FRAME + '" stroke-width="2.5"/>' + vest(102, 78, 1.05, false) +
      lbl(102, 158, 'Áo phao', 'Life vest', { size: 21, fill: INK }) +
      '<rect x="208" y="14" width="180" height="196" rx="12" fill="' + PAPER + '" stroke="' + FRAME + '" stroke-width="2.5"/>' +
      '<circle class="obj-toy" cx="298" cy="78" r="34" fill="none" stroke="#f472b6" stroke-width="18"/><circle cx="298" cy="78" r="34" fill="none" stroke="#fdf2f8" stroke-width="6" stroke-dasharray="6 20"/>' +
      lbl(298, 158, 'Phao đồ chơi', 'Toy ring', { size: 21, fill: INK }), 224),
    alt: b('Bên trái là áo phao có cổ và hai khoá đã cài; bên phải là phao tròn đồ chơi.', 'On the left a life vest with a collar and two closed buckles; on the right a round toy ring.')
  };

  /* Question p1: the vest is worn open, both buckles hang loose */
  var figVestOpen = {
    svg: S.card(
      '<rect x="60" y="14" width="280" height="206" rx="12" fill="' + PAPER + '" stroke="' + FRAME + '" stroke-width="2.5"/>' + vest(200, 84, 1.25, true) +
      lbl(200, 172, 'Áo của Nam', 'Nam’s vest', { size: 21, fill: INK }), 234),
    alt: b('Áo phao của Nam mở phanh ở giữa, hai khoá còn buông thõng.', 'Nam’s life vest hangs open in front with both buckles dangling.')
  };

  var figSilent = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="222" rx="14" fill="' + SKY + '"/>' +
      '<path d="M14,150 Q100,140 200,150 Q300,160 386,148 L386,236 L14,236 Z" fill="' + WATER + '"/>' +
      '<path class="obj-arm" d="M166,152 L126,148 M234,152 L274,148" fill="none" stroke="' + EDGE + '" stroke-width="9" stroke-linecap="round"/>' +
      '<path class="obj-arm" d="M166,152 L126,148 M234,152 L274,148" fill="none" stroke="' + SKIN + '" stroke-width="5" stroke-linecap="round"/>' +
      swimmer(200, 146, { k: 1.7, cls: 'obj-silent' }) +
      lbl(200, 46, 'Im lặng, không vẫy tay', 'Quiet, no waving', { size: 21, fill: INK }) +
      lbl(200, 196, 'Diễn ra rất nhanh', 'Happens very fast', { size: 21, fill: INK }), 250),
    alt: b('Một bạn nhỏ dưới nước: đầu thấp sát mặt nước, hai tay dang ngang ấn xuống, không kêu, không vẫy.', 'A child in the water: head low at the surface, arms pressing down to the sides, not shouting, not waving.')
  };

  /* Shore rescue: the child stays far back on the bank, the ring flies to the friend */
  var figRescue = {
    svg: S.card(
      shore(258, 128, 214) +
      lbl(200, 44, 'Hô to · Ném phao · Gọi cứu hộ', 'Shout · Toss float · Call help', { size: 21, fill: INK }) +
      person(74, 212, GREEN, { cls: 'obj-rescuer', k: 1.15, arms: 'M-9,-42 L-16,-24 M9,-42 L24,-54' }) +
      '<path d="M112,142 Q190,76 268,158" fill="none" stroke="' + AMBER + '" stroke-width="3.5" stroke-dasharray="7 5"/>' +
      ring(284, 176, 15) + swimmer(338, 170, { k: 1 }), 258),
    alt: b('Bạn nhỏ đứng trên bờ cỏ, cách xa mép nước, hô to và ném phao cho bạn đang ở dưới nước.', 'A child stands on the grass far from the water’s edge, shouts and tosses a ring to a friend in the water.')
  };

  function vestCard(x, k, vi, en, kg) {
    return '<rect x="' + x + '" y="14" width="118" height="206" rx="12" fill="' + PAPER + '" stroke="' + FRAME + '" stroke-width="2.5"/>' + vest(x + 59, 66, k, false) +
      lbl(x + 59, 144, vi, en, { size: 21, fill: INK }) + lbl(x + 59, 204, kg, kg, { size: 21, fill: INK });
  }
  /* Three life vests, small to large, each with its weight range */
  var figVestLabels = {
    svg: S.card(
      vestCard(12, 0.62, 'Cỡ S', 'Size S', '15–20 kg') + vestCard(141, 0.78, 'Cỡ M', 'Size M', '20–30 kg') + vestCard(270, 0.94, 'Cỡ L', 'Size L', '30–40 kg'), 234),
    alt: b('Ba áo phao: cỡ S từ 15 đến 20 kg, cỡ M từ 20 đến 30 kg, cỡ L từ 30 đến 40 kg.', 'Three life vests: size S for 15 to 20 kg, size M for 20 to 30 kg, size L for 30 to 40 kg.')
  };

  /* Question a2: a child on the bank, back from the edge, with a phone at the ear */
  var figConnect = {
    svg: S.card(
      shore(250, 116, 262) +
      lbl(200, 44, 'Con đang gọi 114', 'You are calling 114', { size: 21, fill: INK }) +
      person(96, 212, '#2563eb', { cls: 'obj-caller', k: 1.45, arms: 'M-9,-42 L-15,-24 M9,-42 L22,-46 L15,-58' }) +
      '<rect class="obj-phone" x="112" y="112" width="12" height="25" rx="3" fill="#0f172a" stroke="#ffffff" stroke-width="1.5"/>' +
      '<path d="M134,112 q8,12 0,24 M144,106 q12,18 0,36" fill="none" stroke="' + SLATE + '" stroke-width="3" stroke-linecap="round"/>', 250),
    alt: b('Bạn nhỏ đứng trên bờ cỏ, cách xa mép nước, áp điện thoại vào tai để gọi 114.', 'A child stands on the grass, away from the water’s edge, holding a phone to the ear to call 114.')
  };

  function cell(x, y, inner, vi, en) {
    return '<rect x="' + x + '" y="' + y + '" width="180" height="156" rx="12" fill="' + PAPER + '" stroke="' + FRAME + '" stroke-width="2.5"/>' + inner + lbl(x + 90, y + 118, vi, en, { size: 21, fill: INK });
  }
  /* Summary: four small pictures, 2 x 2 */
  var figSummary = {
    svg: S.card(
      cell(12, 14,
        '<rect x="84" y="66" width="96" height="40" rx="6" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="2"/>' + person(54, 108, GREEN, { cls: 'obj-adult', k: 1.05 }) + swimmer(132, 76, { k: 0.95 }),
        'Có người lớn', 'Adult nearby') +
      cell(208, 14, flag(264, 24, 'ry'), 'Xem cờ báo', 'Check the flag') +
      cell(12, 182, vest(102, 230, 0.84, false), 'Cài áo phao', 'Buckle the vest') +
      cell(208, 182,
        '<path d="M214,254 L318,254 Q328,264 322,276 L214,276 Z" fill="' + GRASS + '"/><path d="M326,262 Q350,256 382,262 L382,276 L324,276 Z" fill="' + WATER + '"/>' +
        person(240, 270, '#2563eb', { cls: 'obj-rescuer', k: 1.05 }) + '<path d="M262,200 l16,-6 M264,212 l18,0 M262,224 l16,6" stroke="' + AMBER + '" stroke-width="4" stroke-linecap="round" fill="none"/>',
        'Hô to trên bờ', 'Shout ashore'), 352),
    alt: b('Bốn hình nhỏ: người lớn đứng trông bạn bơi, cờ đỏ–vàng, áo phao đã cài khoá, bạn nhỏ đứng trên bờ hô to.', 'Four small pictures: an adult watching a swimmer, a red-yellow flag, a buckled life vest, a child on the bank shouting.')
  };

  KL.registerLesson({
    id: 's4-drowning-safety',
    version: 2,
    minutes: 22,
    summary: b(
      'Biết bơi rồi có chắc an toàn ở sông, ao không? Con chọn chỗ bơi và giúp bạn thế nào?',
      'Does knowing how to swim keep you safe in ponds and rivers? How do you pick a safe spot?'
    ),
    terms: [
      { vi: 'đuối nước', en: 'drowning', note: b('Tình trạng chìm trong nước gây khó thở, rất nguy hiểm.', 'Being submerged in water and unable to breathe.') },
      { vi: 'cứu hộ', en: 'lifeguard', note: b('Người được huấn luyện trông coi và cứu người gặp nạn dưới nước.', 'A trained person who watches swimmers and performs rescues.') },
      { vi: 'áo phao', en: 'life vest', note: b('Đồ bảo hộ nổi đúng cỡ theo cân nặng, có dây cài chắc.', 'A fitted flotation vest with secure straps matched to body weight.') },
      { vi: 'cờ bãi biển', en: 'beach flag', note: b('Cờ báo vùng bơi có cứu hộ hay vùng sóng mạnh.', 'Flags showing the lifeguard zone or strong waves.') },
      { vi: 'tổng đài 112', en: 'hotline 112', note: b('Số khẩn cấp quốc gia tiếp nhận sự cố, tìm kiếm cứu nạn tại Việt Nam.', 'Vietnam national emergency number for rescue and urgent incidents.') }
    ],
    videos: [
      vid('VTV7 KIDS', b('Kỹ năng phòng tránh đuối nước (VTV7 KIDS)', 'Drowning prevention skills (VTV7 KIDS)'), 'twdypKweTkw'),
      vid('Học trực tuyến OLM', b('Bài tập phòng tránh đuối nước (OLM)', 'Drowning prevention practice (OLM)'), 'PnXC_RhpbyI'),
      vid('Tech12h - Kênh học tập tốt nhất', b('Khoa học 4: Phòng tránh đuối nước (Tech12h)', 'Grade 4 Science: Drowning prevention (Tech12h)'), '7xm64wzY9mo'),
      vid('Trường Tiểu học Bàu Sen  - Phường Chợ Quán', b('Phòng tránh đuối nước cho học sinh tiểu học (TH Bàu Sen)', 'Grade 4 Science: Drowning prevention (TH Bau Sen)'), 'z3NO9dydpqQ'),
      search('en', b('Quy tắc an toàn nước cho trẻ em', 'Water safety rules for kids'), 'water safety rules for kids swimming pool beach'),
      search('en', b('Nhận biết cờ bãi biển và áo phao', 'Beach safety flags and life jackets for kids'), 'beach safety flags life jacket safety for kids')
    ],
    steps: {
      hook: {
        scenario: b(
          'Nghỉ hè về quê, hai anh em ra gần ao làng chơi. Anh trai đã học bơi ở bể nên rủ xuống tắm cho mát dù không có người lớn.',
          'Visiting the countryside, two siblings reach a village pond. The older brother learned pool swimming and wants to cool off with no adult around.'
        ),
        figure: figHook,
        prompt: b('Con chọn cách nào khi anh rủ xuống ao làng tắm?', 'What should you choose when invited to swim in the pond?'),
        options: [
          { text: b('Xuống tắm sát bờ vì anh đã biết bơi', 'Swim near the bank since he can swim') },
          { text: b('Từ chối, chỉ bơi nơi có người lớn', 'Say no; swim only with adults') },
          { text: b('Đeo thêm phao tay bơm hơi rồi xuống', 'Put on inflatable arm bands and jump in') }
        ],
        answer: 1,
        reveal: b(
          'Biết bơi ở bể không đảm bảo an toàn ở ao sâu, bờ trơn và vắng người lớn. Con chỉ xuống nước ở nơi được phép và có người lớn biết bơi trông.',
          'Pool swimming does not keep you safe in a deep pond with slippery banks and no adults. Only swim where allowed with a swimming adult watching.'
        )
      },
      explore: {
        widget: 's4-drowning-safety/water-safety',
        intro: b(
          'Bấm qua 2 màn: Màn 1 chọn quyết định cho 4 chỗ nước; Màn 2 xếp thứ tự việc làm khi thấy bạn chới với.',
          'Try both screens: Screen 1 decides for 4 water spots; Screen 2 orders the steps when a friend struggles.'
        ),
        tasks: [
          { id: 'check-one', auto: true, text: b('Ở Màn 1, kiểm tra đúng 1 địa điểm nước.', 'On Screen 1, judge 1 water spot correctly.') },
          { id: 'check-places', auto: true, text: b('Ở Màn 1, quyết định đúng cả 4 địa điểm.', 'On Screen 1, judge all 4 water spots right.') },
          { id: 'order-rescue', auto: true, text: b('Ở Màn 2, xếp đúng thứ tự 4 bước ứng cứu từ trên bờ.', 'On Screen 2, put all 4 shore-rescue steps in order.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: b('Chọn nơi bơi và đồ bảo hộ', 'Safe places and gear'),
            items: [
              { svg: figSafePool.svg, alt: figSafePool.alt, text: b('Chỉ bơi nơi được phép, có cứu hộ hoặc người lớn biết bơi trông.', 'Swim only where allowed with lifeguards or a swimming adult watching.') },
              { svg: figFlags.svg, alt: figFlags.alt, text: b('Bãi biển: cờ đỏ–vàng là vùng cứu hộ; cờ đỏ báo sóng mạnh.', 'Beach: red-yellow marks lifeguard zones; red warns of strong waves.') },
              { svg: figVest.svg, alt: figVest.alt, text: b('Mặc áo phao vừa cân nặng, cài chặt; tránh dùng phao đồ chơi.', 'Wear a buckled life vest for your weight; skip toy inflatables.') }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: b(
              '“Biết bơi rồi thì không đuối nước.” Sai. Người biết bơi vẫn gặp nạn khi mệt, bị chuột rút hoặc ở chỗ nước lạ.',
              '“Swimmers cannot drown.” Wrong. Swimmers still get into trouble when tired, cramped or in unfamiliar water.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's4dr-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Nước sông gần bờ êm và chỉ ngang gối. Các bạn rủ con lội ra chơi. Con trả lời sao?', 'River water near the bank is calm and knee-deep. Friends ask you to wade in. What do you say?'),
              options: [
                opt('Không, đáy có thể sụt sâu bất ngờ', 'No, the bed may drop suddenly', 'Đúng rồi. Mặt nước êm không cho biết đáy sâu bao nhiêu.', 'Right. A calm surface does not show how deep it is.', true),
                opt('Được, vì nước chỉ ngang gối thôi', 'Yes, since it is only knee-deep', 'Đó chỉ là chỗ sát bờ. Bước tiếp theo có thể sâu quá đầu.', 'That is only right by the bank. The next step may be over your head.'),
                opt('Được, nếu cả nhóm nắm tay nhau', 'Yes, if we all hold hands', 'Nắm tay không làm nước nông hơn. Cả nhóm vẫn có thể hụt chân.', 'Holding hands does not make the water shallower. The whole group can still lose its footing.')
              ],
              explain: b('Đáy sông không bằng phẳng, đứng trên bờ không nhìn thấy chỗ sâu. Con chỉ xuống nước ở nơi được phép, có người lớn trông.', 'A river bed is uneven and deep spots cannot be seen from the bank. Only enter water where it is allowed, with an adult watching.')
            }
          },
          {
            type: 'chain',
            title: b('Nhận ra đuối nước và ứng cứu từ trên bờ', 'Spot drowning and help from shore'),
            items: [
              { svg: figSilent.svg, alt: figSilent.alt, text: b('Người đuối nước thường im lặng, không la hét hay vẫy tay được.', 'A drowning person is usually silent and cannot shout or wave.') },
              { svg: figRescue.svg, alt: figRescue.alt, text: b('Đứng xa mép nước: hô to, ném vật nổi, gọi 112, 114 hoặc 115.', 'Stay back from the edge: shout, toss a float, call 112, 114 or 115.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: b(
              'Thấy bạn gặp nạn dưới nước, con không xuống cứu, kể cả khi biết bơi. Con đứng xa mép nước, hô to gọi người lớn.',
              'If a friend is in trouble in water, never go in, even if you can swim. Stand back from the edge and shout for an adult.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's4dr-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: b('An la hét té nước. Bình im lặng, miệng lúc chìm lúc nổi. Chi bơi đều. Báo cứu hộ xem ai ngay?', 'An shouts and splashes. Binh is silent, mouth dipping under. Chi swims steadily. Whom should the lifeguard check now?'),
              options: [
                opt('Bạn An', 'An', 'An còn thở được để la hét. Con vẫn nhắc cứu hộ để ý An.', 'An still has breath to shout. Do tell the lifeguard to keep an eye on An too.'),
                opt('Bạn Bình', 'Binh', 'Đúng rồi. Im lặng, miệng chìm nổi là dấu hiệu đuối nước.', 'Right. Silence with the mouth dipping under is a sign of drowning.', true),
                opt('Bạn Chi', 'Chi', 'Chi bơi đều, đang thở bình thường.', 'Chi swims steadily and breathes normally.')
              ],
              explain: b('Người đuối nước phải dồn sức để thở nên thường không kêu được.', 'A drowning person needs all their effort to breathe, so usually cannot call out.')
            }
          }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { svg: figSafePool.svg, alt: figSafePool.alt, text: b('Chỉ bơi khi có người lớn trông.', 'Swim only with adults watching.') },
          { svg: figFlags.svg, alt: figFlags.alt, text: b('Tuân thủ cờ báo và biển cấm.', 'Obey beach flags and signs.') },
          { svg: figVest.svg, alt: figVest.alt, text: b('Áo phao vừa cỡ, cài chặt dây.', 'Fitted life vest, buckled tight.') },
          { svg: figSilent.svg, alt: figSilent.alt, text: b('Nhận ra bạn đang gặp nạn.', 'Spot a friend in trouble.') }
        ],
        links: [
          { lesson: 's3-fire-safety', note: b('Bài Phòng tránh hoả hoạn: hô to gọi người lớn và gọi 114. Sự cố sông nước cũng báo người lớn và gọi 112, 114, 115.', 'Fire safety: alert adults and call 114. Water incidents also alert adults and call 112, 114 or 115.') },
          { lesson: 's3-school-safety', note: b('Bài An toàn ở trường: nhận biết chỗ trơn trượt, nguy hiểm trước khi đến gần. Gần ao hồ, sông biển cũng cần quan sát trước.', 'School safety: spot hazards before going near. Do the same near ponds, rivers and beaches.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 's4dr-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Khi lên đò qua sông, Nam khoác áo phao nhưng không cài khoá vì thấy nóng, bảo: "Có chuyện mới cài." Nam nhầm ở đâu?', 'Boarding a river boat, Nam feels hot and leaves the life vest unbuckled, saying: "I will buckle it if needed." What is the mistake?'),
            figure: figVestOpen,
            options: [
              opt('Rơi xuống nước, áo không cài dễ tuột khỏi người', 'In water, an unbuckled vest slips right off you', 'Đúng. Khi ngã xuống nước bất ngờ không kịp cài khoá, áo hở sẽ tuột qua đầu và mất tác dụng giữ nổi.', 'Right. In a sudden fall there is no time to buckle, and a loose vest can slip off.', true),
              opt('Áo phao không cài khoá sẽ thấm nước và nặng hơn', 'An unbuckled life vest soaks water and gets heavy', 'Vật liệu áo phao vẫn nổi, nhưng không cài khoá thì áo không ôm sát người để nâng đầu lên.', 'The foam still floats, yet without buckles the vest cannot stay snug around your chest.'),
              opt('Chỉ cần ôm chặt áo phao trên tay là đã đủ nổi', 'Simply holding the vest tightly keeps you afloat', 'Khi sóng mạnh hoặc hoảng loạn rất dễ tuột tay; phải mặc đúng cỡ và cài đủ khoá trước khi đò chạy.', 'Waves or panic can pull a held vest away; wear it snugly buckled before departure.')
            ],
            explain: b('Áo phao chỉ phát huy tác dụng khi chọn đúng cỡ và cài chặt tất cả khoá ngay trước khi lên thuyền, đò.', 'A life vest only protects you when sized right and fully buckled before the boat moves.')
          },
          {
            id: 's4dr-p2',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Bãi biển có khu giữa hai cờ đỏ–vàng rất đông, khu không cờ thì vắng và êm. Cả nhà nên bơi ở đâu?', 'A beach is crowded between the red-yellow flags, but quiet and calm where there are none. Where should your family swim?'),
            options: [
              opt('Khu vắng, nước đang êm hơn', 'The quiet, calmer area', 'Nước êm lúc này không có nghĩa là an toàn. Ở đó không có cứu hộ trông.', 'Calm now does not mean safe. No lifeguard watches there.'),
              opt('Khu đông giữa hai lá cờ', 'The busy area between flags', 'Đúng rồi. Giữa hai cờ đỏ–vàng có cứu hộ trông.', 'Right. Lifeguards watch between the red-yellow flags.', true),
              opt('Khu nào cũng được, có bố mẹ rồi', 'Either one, as parents are there', 'Bố mẹ vẫn cần trông con, và cả nhà vẫn nên bơi nơi có cứu hộ.', 'Parents must still watch you, and the family should still swim near lifeguards.')
            ],
            explain: b('Cờ đỏ–vàng báo vùng có cứu hộ. Đông hơn nhưng có người trông và ứng cứu.', 'Red-yellow flags mark the lifeguard zone. It is busier, but trained people are watching.')
          },
          {
            id: 's4dr-p3',
            type: 'classify',
            kind: 'explain',
            prompt: b('Phân loại các việc sau thành Nên làm hay Không nên làm khi đi chơi gần nơi có nước.', 'Sort each action into Safe to do or Do not do near water.'),
            buckets: [
              { id: 'do', label: b('Nên làm', 'Safe to do') },
              { id: 'dont', label: b('Không nên làm', 'Do not do') }
            ],
            items: [
              { text: b('Đăng ký lớp học bơi có thầy cô hướng dẫn', 'Join swimming lessons with a trained coach'), bucket: 'do', feedback: b('Học bơi bài bản cùng người lớn giúp tăng kỹ năng an toàn dưới nước.', 'Proper swimming lessons with adults build vital water safety skills.') },
              { text: b('Rủ bạn tự ra hố nước công trình tắm mát', 'Sneak with friends to swim in a construction pit'), bucket: 'dont', feedback: b('Hố công trình có bờ dốc, đáy sâu và không có cứu hộ, cực kỳ nguy hiểm.', 'Construction pits have steep banks, deep water and no rescue support.') },
              { text: b('Đậy nắp chum, bể nước sau khi dùng', 'Cover water jars and tanks after use'), bucket: 'do', feedback: b('Em bé có thể ngã vào chum, bể không đậy.', 'A small child can fall into an open jar or tank.') },
              { text: b('Với tay vớt quả bóng rơi xuống ao', 'Reach out for a ball that fell in a pond'), bucket: 'dont', feedback: b('Với tay dễ trượt ngã. Con gọi người lớn, bóng mất cũng không sao.', 'You could slip in. Call an adult; losing a ball is fine.') }
            ],
            explain: b('Việc nên làm có người lớn hướng dẫn hoặc che chỗ nước lại. Việc không nên làm đưa con tới gần chỗ dễ ngã xuống nước.', 'Safe actions have an adult guiding or keep water covered. Unsafe actions bring you close to places where you could fall in.')
          },
          {
            id: 's4dr-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Gia đình con đang bơi ở bể ngoài trời thì trời bỗng nổi gió lớn, có sấm chớp và mưa rào. Con nên làm gì?', 'Your family is at an outdoor pool when strong wind, thunder and rain suddenly start. What should you do?'),
            options: [
              opt('Bơi thêm ít phút vì nước bể không sâu lắm', 'Keep swimming briefly since the pool is shallow', 'Khi có sấm chớp, ở dưới nước ngoài trời rất nguy hiểm dù bể nông hay sâu.', 'During thunder and lightning, staying in outdoor water is dangerous at any depth.'),
              opt('Đứng sát mép nước cầm ô che mưa chờ tạnh', 'Stand right by the water holding an umbrella', 'Mép bể trơn và không che chắn được sét; cần rời hẳn khu bể vào trong nhà.', 'Pool decks get slippery and offer no lightning shelter; move indoors away from water.'),
              opt('Lên bờ ngay cùng người lớn vào nơi trú kín', 'Leave the water with adults for indoor shelter', 'Đúng. Khi có giông sét, mọi người cần rời nước ngay cùng người lớn vào nơi trú an toàn.', 'Right. During storms, leave the water immediately with adults for safe indoor shelter.', true)
            ],
            explain: b('Khi trời nổi giông, sấm chớp, phải lên bờ ngay cùng người lớn và vào nơi trú kín an toàn.', 'When thunder or storms arrive, exit the water right away with adults and move indoors.')
          },
          {
            id: 's4dr-p5',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Thấy bạn trượt chân xuống mương sâu, Hùng định nhảy ùm xuống kéo bạn lên. Hùng làm vậy sai ở đâu?', 'A friend slips into a deep canal and Hung plans to jump in to pull the friend out. What is wrong with this?'),
            options: [
              opt('Bạn hoảng loạn có thể kéo Hùng chìm theo', 'A panicking friend can pull Hung under', 'Đúng rồi. Hùng phải ở trên bờ, hô to gọi người lớn và ném vật nổi.', 'Right. Hung must stay ashore, shout for adults and toss something that floats.', true),
              opt('Hùng phải ném can nhựa rồi mới nhảy xuống', 'Hung should toss a jug before jumping in', 'Ném vật nổi là đúng, nhưng sau đó vẫn không được nhảy xuống.', 'Tossing a float is right, but jumping in afterwards is still wrong.'),
              opt('Hùng nên mặc áo phao rồi hãy nhảy xuống', 'Hung should put on a life vest, then jump', 'Có áo phao, trẻ em vẫn không xuống nước cứu người.', 'Even in a life vest, a child never enters the water to rescue.')
            ],
            explain: b('Trẻ em không xuống nước cứu người. Con đứng xa mép nước, hô to gọi người lớn, ném vật nổi và gọi 112, 114 hoặc 115.', 'Children never enter the water to rescue. Stand back from the edge, shout for an adult, toss a float and call 112, 114 or 115.')
          }
        ]
      },
      apply: {
        intro: b('Vận dụng quy tắc an toàn nước vào những tình huống con có thể gặp thật.', 'Apply water safety rules to real situations you may face.'),
        questions: [
          {
            id: 's4dr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Giả sử áo phao có ba cỡ như hình. Con nặng 34 kg, em nặng 24 kg. Chọn cặp áo nào?', 'Suppose life vests come in the three sizes shown. You weigh 34 kg and your sibling weighs 24 kg. Which pair fits?'),
            figure: figVestLabels,
            options: [
              opt('Con cỡ M, em cỡ S', 'You M, sibling S', 'Cả hai áo đều nhỏ so với cân nặng.', 'Both vests are too small for your weights.'),
              opt('Con cỡ L, em cỡ L', 'You L, sibling L', 'Cỡ L quá rộng với em 24 kg, dễ tuột.', 'Size L is too loose for 24 kg and can slip off.'),
              opt('Con cỡ L, em cỡ M', 'You L, sibling M', 'Đúng rồi. 34 kg thuộc cỡ L, 24 kg thuộc cỡ M. Nhớ cài đủ khoá.', 'Right. 34 kg is size L and 24 kg is size M. Buckle every strap.', true)
            ],
            explain: b('Áo chọn theo cân nặng: 34 kg nằm giữa 30 và 40, 24 kg nằm giữa 20 và 30.', 'Choose a vest by weight: 34 kg is between 30 and 40, and 24 kg is between 20 and 30.')
          },
          {
            id: 's4dr-a2',
            type: 'mcq',
            kind: 'connect',
            figure: figConnect,
            prompt: b('Như ở bài Phòng tránh hoả hoạn, con gọi 114, lần này báo có bạn bị đuối nước. Con nói điều gì trước tiên?', 'As in Fire Safety, you call 114, this time because a friend is drowning. What do you say first?'),
            options: [
              opt('Nơi xảy ra và có mấy người gặp nạn', 'The place and how many are in danger', 'Đúng rồi. Đội cứu nạn biết phải tới đâu và giúp mấy người.', 'Right. Rescuers then know where to go and how many people to help.', true),
              opt('Tên con, tuổi con và lớp con đang học', 'Your name, your age and your class', 'Người trực có thể hỏi tên con sau. Họ cần biết phải tới đâu trước.', 'They may ask your name later. First they need to know where to go.'),
              opt('Vì sao bạn lại ra chỗ nước sâu đó chơi', 'Why your friend went to the deep water', 'Chuyện đó kể sau. Lúc này cần người tới cứu thật nhanh.', 'That can wait. Right now help must come fast.')
            ],
            explain: b('Con hô gọi người lớn trước. Nếu con là người gọi điện, nói rõ nơi xảy ra, số người gặp nạn và nghe hướng dẫn.', 'Shout for an adult first. If you make the call, say where it is and how many need help, then follow instructions.')
          },
          {
            id: 's4dr-a3',
            type: 'open',
            kind: 'real-world',
            prompt: b('Trẻ đang bơi, người lớn trông trẻ lại cúi xem điện thoại. Vì sao như vậy chưa an toàn? Cần thay đổi điều gì?', 'Children are swimming, but the adult in charge keeps looking at a phone. Why is that unsafe? What should change?'),
            points: [
              b('Đuối nước thường lặng lẽ và rất nhanh, cúi xem điện thoại dễ không kịp thấy.', 'Drowning is often silent and very fast, so a distracted adult can miss it.'),
              b('Người trông phải ở gần, nhìn trẻ liên tục.', 'The adult must stay close and keep watching.'),
              b('Người lớn cất điện thoại, hoặc nhờ người lớn khác biết bơi trông thay.', 'The adult puts the phone away, or asks another adult who can swim to take over.')
            ],
            model: b(
              'Trông trẻ mà cúi xem điện thoại thì chưa an toàn, vì đuối nước diễn ra lặng lẽ và rất nhanh. Người lớn cần cất điện thoại, đứng gần và nhìn trẻ liên tục, hoặc nhờ người lớn khác trông thay.',
              'Watching while looking at a phone is unsafe because drowning is silent and very fast. The adult must put the phone away, stay close and keep watching, or ask another adult to take over.'
            ),
            explain: b('Ngồi gần thôi chưa đủ, mắt phải nhìn trẻ suốt lúc trẻ ở dưới nước.', 'Sitting nearby is not enough; eyes must stay on the children the whole time they are in the water.')
          }
        ],
        mission: b(
          'Cùng bố mẹ kiểm tra xem gần nhà có ao hồ, bể nước nào cần che chắn không và đọc lại 3 số 112, 114, 115.',
          'With your parents, check if any nearby ponds or water tanks need covers and review 112, 114 and 115.'
        )
      },
      review: {
        cards: [
          { id: 's4dr-r1', front: b('Khi nào con mới được xuống bơi?', 'When is it safe for you to swim?'), back: b('Ở nơi được phép bơi, có cứu hộ hoặc người lớn biết bơi trông.', 'Where swimming is allowed, with lifeguards or a swimming adult watching.') },
          { id: 's4dr-r2', front: b('Cờ nửa đỏ nửa vàng và cờ đỏ trên bãi biển báo gì?', 'What do red-over-yellow and red beach flags mean?'), back: b('Cờ đỏ–vàng: vùng bơi có cứu hộ; cờ đỏ: sóng mạnh, không xuống nước.', 'Red-yellow: lifeguard swim zone; red: strong waves, stay out of the water.') },
          { id: 's4dr-r3', front: b('Vì sao áo phao cần cài đủ khoá và phao đồ chơi không thay được áo phao?', 'Why must a life vest be buckled and why are toy floats no substitute?'), back: b('Áo phao không cài dễ tuột; phao đồ chơi dễ xì hơi, không phải đồ cứu sinh.', 'An unbuckled vest slips off; toy floats can leak and are not lifesaving gear.') },
          { id: 's4dr-r4', front: b('Người đang đuối nước trông như thế nào?', 'What does a drowning person usually look like?'), back: b('Thường im lặng, miệng chìm nổi gấp, tay ấn mặt nước, không kêu hay vẫy.', 'Usually quiet, mouth bobbing, arms pressing water, unable to shout or wave.') },
          { id: 's4dr-r5', front: b('Thấy bạn chới với dưới nước, con làm gì và không làm gì?', 'What do you do—and never do—if a friend struggles in water?'), back: b('Đứng xa mép nước, hô to gọi người lớn, ném vật nổi, gọi 112, 114 hoặc 115; không xuống nước.', 'Stand back from the edge, shout for adults, toss a float, call 112, 114 or 115; never go into the water.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
