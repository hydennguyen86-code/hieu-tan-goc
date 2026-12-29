/* [GPT] KNTT KHTN 8, Bài 18–19. Moment and ideal lever balance.
 * Version 10 (26/12/2026): three guess-first games; short why lines with one picture each. Sources opened 2026-12-26:
 *  - Moment = force × perpendicular distance, zero when the line of the force passes through the pivot, door pushed far from the hinges, N·m,
 *    seesaw: OpenStax, College Physics 2e, 9.2, https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium
 *  - Load or effort nearer the pivot: OpenStax, 9.5, https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines
 *  - Seesaw, nutcracker, tweezers as levers; points farther from the pivot move faster: Wikipedia, https://en.wikipedia.org/wiki/Lever */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, m = KL.widgets['p8-lever/lever-lab'].model;
  var BLUE = '#0369a1', RED = '#b91c1c', INK = '#1e293b', GOLD = '#92400e';
  /** Vietnamese numbers stay on one line with their unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:N·m|N|m)(?![\p{L}\d]))/gu, '$1\u00a0'), en: en }; }
  function label(x, y, vi, en, c, size) { return S.t(x, y, vi, en || vi, { size: size || 23, fill: c || INK, weight: 800 }); }
  function plot(svg, vi, en) { return { svg: svg, alt: q(vi, en) }; }
  function tile(svg, a, b, vi, en) { return { svg: svg, alt: q(a, b), text: q(vi, en) }; }
  function o(vi, en, fbVi, fbEn, correct) { return { text: q(vi, en), feedback: q(fbVi, fbEn), correct: !!correct }; }
  function mcq(id, kind, vi, en, options, eVi, eEn, figure) {
    var obj = { id: id, type: 'mcq', kind: kind, prompt: q(vi, en), options: options, explain: q(eVi, eEn) };
    if (figure) obj.figure = figure;
    return obj;
  }

  /* Real wrench turning a hex bolt — used in hook so hook and a-door test different objects/decisions */
  function wrench(x, forceX, name, en) {
    return '' +
      /* Wrench handle & jaw */
      '<rect x="' + (x + 8) + '" y="94" width="136" height="14" rx="6" fill="#cbd5e1" stroke="#334155" stroke-width="2.2"/>' +
      '<circle cx="' + x + '" cy="101" r="15" fill="#94a3b8" stroke="#334155" stroke-width="2.2"/>' +
      /* Hex nut at pivot O */
      '<polygon points="' + (x - 7) + ',97 ' + x + ',93 ' + (x + 7) + ',97 ' + (x + 7) + ',105 ' + x + ',109 ' + (x - 7) + ',105" fill="#f59e0b" stroke="#92400e" stroke-width="1.8"/>' +
      label(x, 138, 'O') +
      S.arrow(forceX, 41, forceX, 90, BLUE, 4) +
      label(x + 74, 170, name, en);
  }
  var figWrench = S.card(wrench(42, 82, 'Cầm gần ốc', 'Hold near bolt') + wrench(224, 356, 'Cầm đầu xa', 'Hold far end'));

  function door(x, forceX, name, en) {
    return '<rect x="' + x + '" y="92" width="154" height="15" rx="5" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>' +
      '<circle cx="' + x + '" cy="99" r="7" fill="#f59e0b"/>' +
      label(x, 132, 'O') + S.arrow(forceX, 41, forceX, 89, BLUE, 4) + label(x + 75, 164, name, en);
  }
  var figDoor = S.card(door(35, 77, 'Ấn gần', 'Push close') + door(213, 355, 'Ấn xa', 'Push far'));

  var figArm = S.card(
    '<path d="M71,142H329" stroke="#334155" stroke-width="12" stroke-linecap="round"/>' +
    '<circle cx="102" cy="142" r="7" fill="#f59e0b"/>' + label(102, 177, 'O') +
    '<path d="M143,8L277,142" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/><path d="M181,63l9,9l9,-9" fill="none" stroke="#64748b" stroke-width="2"/>' +
    '<path d="M102,142L189.5,54.5" stroke="' + GOLD + '" stroke-width="4"/>' +
    S.arrow(322, 187, 277, 142, BLUE, 4) +
    label(322, 212, 'F', 'F', BLUE) + label(145, 74, 'd', 'd', GOLD),
    225
  );

  /* c-arm: O(90, 60), force at P(300, 60), its line of action at 30 degrees to the bar. a = perpendicular from O to that line (its foot is
   * below the bar), b = O to P along the bar, c = straight down from O to the line. All three in one neutral colour. */
  var figArmCheck = (function () {
    var C = '#475569', ox = 90, oy = 60, px = 300, rad = Math.PI / 6, sin = Math.sin(rad), cos = Math.cos(rad), a = (px - ox) * sin;
    var fx = ox + a * sin, fy = oy + a * cos, vy = oy + (px - ox) * Math.tan(rad);
    function n(v) { return +v.toFixed(1); }
    function seg(cls, x1, y1, x2, y2, extra) {
      return '<line class="' + cls + '" x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '" ' + (extra || 'stroke="' + C + '" stroke-width="3.5"') + '/>';
    }
    function corner(along, up) { return n(fx + along * cos - up * sin) + ',' + n(fy - along * sin - up * cos); }
    return S.card(
      seg('bar', 60, oy, 350, oy, 'stroke="#334155" stroke-width="10" stroke-linecap="round"') +
      seg('seg-b', ox, 34, px, 34) + '<path d="M' + ox + ',28V40M' + px + ',28V40" fill="none" stroke="' + C + '" stroke-width="3"/>' +
      seg('force-line', px, oy, 56, oy + (px - 56) * Math.tan(rad), 'stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 5"') +
      seg('seg-a', ox, oy, fx, fy) + seg('seg-c', ox, oy, ox, vy) +
      '<path class="right-angle" d="M' + corner(12, 0) + 'L' + corner(12, 12) + 'L' + corner(0, 12) + '" fill="none" stroke="' + C + '" stroke-width="2"/>' +
      S.arrow(px, oy, n(px - 90 * cos), n(oy + 90 * sin), BLUE, 5) + '<circle cx="' + ox + '" cy="' + oy + '" r="7" fill="#f59e0b"/>' +
      label(38, 68, 'O', 'O', INK, 24) + label(195, 25, 'b', 'b', INK, 24) + label(141, 112, 'a', 'a', INK, 24) + label(70, 134, 'c', 'c', INK, 24) + label(278, 120, 'F', 'F', BLUE, 24), 214);
  })();

  /* Why: 15 N at 0.5 m. 500 px for 1 m, 3 px for 1 N */
  var figMoment = S.card(
    '<rect x="62" y="94" width="262" height="14" rx="6" fill="#cbd5e1" stroke="#334155" stroke-width="2.2"/>' +
    '<circle cx="60" cy="101" r="17" fill="#94a3b8" stroke="#334155" stroke-width="2.2"/>' +
    '<polygon points="52,96.5 60,92 68,96.5 68,105.5 60,110 52,105.5" fill="#f59e0b" stroke="#92400e" stroke-width="1.8"/>' +
    S.arrow(310, 45, 310, 90, BLUE, 5) + label(238, 60, 'F = 15 N', 'F = 15 N', BLUE) + label(26, 140, 'O') +
    '<path class="dist" d="M60,126v12 M60,132H310 M310,126v12" fill="none" stroke="' + GOLD + '" stroke-width="3"/>' + label(185, 162, 'd = 0,5 m', 'd = 0.5 m', GOLD) +
    label(200, 214, 'M = 15 · 0,5 = 7,5 N·m', 'M = 15 × 0.5 = 7.5 N·m'), 252);

  // A force along the bar has a line of action through O, so the arm is zero.
  var figZero = S.card('<path d="M49,102H337" stroke="#475569" stroke-width="10" stroke-linecap="round"/>' +
    '<circle cx="97" cy="102" r="7" fill="#f59e0b"/>' + label(97, 133, 'O') +
    S.arrow(339, 102, 236, 102, BLUE, 5) + label(287, 83, 'F', 'F', BLUE) + label(200, 173, 'd = 0'));

  /* Changed from 6×0.2 & 4×0.3 to 10×0.2 & 5×0.4 so p-balance (6×0.2 = 4×0.3) is never leaked */
  var figStart = m.beam(10, 0.2, 5, 0.2), figLevel = m.beam(10, 0.2, 5, 0.4);

  /* The two forces balance about O: length of F1 x its arm = length of F2 x its arm. */
  function leverType(pivot, load, effort, loadLen, vi, en) {
    var effortLen = Math.round(loadLen * Math.abs(load - pivot) / Math.abs(effort - pivot));
    return '<path d="M42,95H358" stroke="#334155" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M' + pivot + ',98l-16,29h32z" fill="#fde68a" stroke="' + GOLD + '" stroke-width="2"/>' +
      S.arrow(load, 91 - loadLen, load, 91, RED, 3) + label(load, 81 - loadLen, 'F₁', 'F₁', RED) +
      S.arrow(effort, 91 - effortLen, effort, 91, BLUE, 3) + label(effort, 81 - effortLen, 'F₂', 'F₂', BLUE) + label(pivot, 152, 'O') +
      label(200, 204, vi, en);
  }
  var figClass1 = S.card(leverType(186, 85, 314, 48, 'O ở giữa', 'Fulcrum in the middle'), 236);
  /* Two tools with the pivot O at the left end; the arrows are the squeeze of the hand on both arms. */
  function pincers(arm, thing, x, y, size, words) {
    function half(k) { return '<path class="tool" d="' + arm(k) + '" fill="none" stroke="#475569" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' + S.arrow(x, 110 - k * (y + 8 + size), x, 110 - k * (y + 8), BLUE, 5).replace('<path ', '<path class="hand" '); }
    return S.card(thing + half(1) + half(-1) + '<circle class="pivot" cx="60" cy="110" r="9" fill="#f59e0b" stroke="' + GOLD + '" stroke-width="2"/>' + label(32, 118, 'O') + words, 258);
  }
  var figClass2 = pincers(function (k) { return 'M60,110L330,' + (110 - k * 64); }, '<circle class="load" cx="150" cy="110" r="17" fill="#d6a063" stroke="#7c4a1e" stroke-width="3"/>', 310, 59, 32,
    label(200, 34, 'Tay', 'Hand', BLUE) + label(150, 174, 'Hạt', 'Nut', '#7c4a1e') + label(170, 224, 'Vật ở giữa', 'Load in the middle'));
  var figClass3 = pincers(function (k) { return 'M60,110L170,' + (110 - k * 38) + 'L330,' + (110 - k * 12); }, '<circle class="load" cx="334" cy="110" r="8" fill="#d6a063" stroke="#7c4a1e" stroke-width="2"/>', 170, 38, 44,
    label(222, 42, 'Tay', 'Hand', BLUE) + label(312, 166, 'Đầu nhíp', 'Tips', '#7c4a1e') + label(170, 224, 'Lực tay ở giữa', 'Effort in the middle'));

  var figMap = S.card(label(200, 34, 'Moment lực', 'Moment of a force', BLUE, 24) +
    '<path d="M200,68v18M62,86H338M62,86v13M190,86v13M338,86v13" fill="none" stroke="#94a3b8" stroke-width="3"/>' +
    S.arrow(62, 112, 62, 163, BLUE, 4) +
    '<path d="M156,159H224M156,152v14M224,152v14" fill="none" stroke="#92400e" stroke-width="3"/>' +
    '<path d="M301,147H376M338,150l-11,20h22z" fill="#fde68a" stroke="#475569" stroke-width="3"/>' +
    label(62, 202, 'Lực F', 'Force F', BLUE) + label(190, 248, 'Cánh tay đòn d', 'Lever arm d', GOLD) +
    label(335, 202, 'Cân bằng', 'Balance') +
    label(110, 304, 'M = F · d', 'M = F × d') + label(289, 304, 'F₁d₁ = F₂d₂'), 338);

  /* Added 12/12/2026 (idea only from PhET "Balancing Act" (latest), University of Colorado Boulder, CC BY-NC 4.0; words and pictures our own) */
  /* Changed from 6 N / 4 N / 0.3 m to 12 N (0.15 m -> 0.1 m) vs 9 N (0.2 m) so p-balance (0.3 m) is never leaked.
   * Forces 4 px per newton (12 N: 48, 9 N: 36), tips at y = 107. 400 px per metre, O at x = 200: old 12 N at 200 - 60 = 140 (dashed), new 12 N at 200 - 40 = 160, 9 N at 200 + 80 = 280. */
  var LV_PX = 400, LV_O = 200, LV_OLD = LV_O - 0.15 * LV_PX, LV_NEW = LV_O - 0.1 * LV_PX, LV_R = LV_O + 0.2 * LV_PX;
  /* side -1 / 1: the label ends / starts next to O so two short dimensions never touch; no side = centred */
  function lvDim(x1, x2, y, vi, en, c, dash, side) {
    return '<path d="M' + x1 + ',' + (y - 5) + 'v10 M' + x1 + ',' + y + 'H' + x2 + ' M' + x2 + ',' + (y - 5) + 'v10" fill="none" stroke="' + c + '" stroke-width="2"' +
      (dash ? ' stroke-dasharray="5 4"' : '') + '/>' +
      S.t(side ? LV_O + side * 6 : (x1 + x2) / 2, y + 27, vi, en, { size: 23, fill: c, weight: 800, anchor: side ? (side < 0 ? 'end' : 'start') : 'middle' });
  }
  var figLeftCloserQ = S.card(
    '<path d="M' + LV_O + ',118l-16,30h32z" fill="#fde68a" stroke="' + GOLD + '" stroke-width="2"/>' + label(LV_O - 32, 146, 'O') +
    '<path d="M38,113H362" stroke="#334155" stroke-width="8" stroke-linecap="round"/>' +
    '<circle cx="' + LV_O + '" cy="113" r="5" fill="#f59e0b"/>' +
    S.arrow(LV_OLD, 59, LV_OLD, 107, '#94a3b8', 3).replace('/>', ' stroke-dasharray="6 5"/>') +
    S.arrow(LV_OLD + 4, 78, LV_NEW - 4, 78, '#c2410c', 3) +
    S.arrow(LV_NEW, 59, LV_NEW, 107, BLUE, 3) + label(LV_NEW, 46, '12 N', '12 N', BLUE) +
    S.arrow(LV_R, 71, LV_R, 107, RED, 3) + label(LV_R, 58, '9 N', '9 N', RED) +
    label(LV_O + 24, 88, '?', '?', '#c2410c', 30) +
    lvDim(LV_NEW, LV_O, 163, '0,1 m', '0.1 m', INK, false, -1) + lvDim(LV_O, LV_R, 163, '0,2 m', '0.2 m', INK, false, 1) +
    lvDim(LV_OLD, LV_O, 230, 'trước: 0,15 m', 'before: 0.15 m', '#64748b', true), 292);

  /* Wheelbarrow with two neutral spots A and B, side view. To scale: O at x = 74, A 0,3 m = 70 px, B 0,6 m = 140 px, handles 1,2 m = 280 px. */
  var figWheelbarrowQ = S.card(
    '<path d="M88,112L112,168H256L282,112Z" fill="#e2e8f0" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M74,190L256,168L362,150" fill="none" stroke="#334155" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M236,170L250,208" fill="none" stroke="#475569" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="74" cy="190" r="24" fill="#cbd5e1" stroke="#334155" stroke-width="4"/>' +
    '<circle class="axle" cx="74" cy="190" r="6" fill="#f59e0b"/>' +
    label(74, 238, 'O (trục)', 'O (axle)', GOLD) +
    '<rect class="spot" x="122" y="124" width="44" height="36" rx="6" fill="#fff" stroke="#475569" stroke-width="2.5" stroke-dasharray="4 3"/>' + label(144, 150, 'A') +
    '<rect class="spot" x="192" y="124" width="44" height="36" rx="6" fill="#fff" stroke="#475569" stroke-width="2.5" stroke-dasharray="4 3"/>' + label(214, 150, 'B') +
    S.arrow(354, 202, 354, 158, BLUE, 4) + label(335, 228, 'Tay nâng', 'Handles', BLUE) +
    label(200, 44, 'Đặt bao cát ở A hay B?', 'Put sandbag at A or B?'), 274);

  /* Apply: brother 500 N sits 1,2 m from the pivot; the sister (300 N) stands on the ground, off the seesaw */
  function person(x, headY, sitting) {
    return '<circle cx="' + x + '" cy="' + headY + '" r="11" fill="#fcd34d" stroke="#334155" stroke-width="2"/>' +
      '<path d="M' + x + ',' + (headY + 11) + 'V' + (headY + (sitting ? 33 : 38)) +
      (sitting ? 'M' + (x - 13) + ',' + (headY + 20) + 'H' + (x + 13) : 'M' + (x - 10) + ',' + (headY + 20) + 'H' + (x + 10) +
        'M' + x + ',' + (headY + 38) + 'L' + (x - 7) + ',' + (headY + 60) + 'M' + x + ',' + (headY + 38) + 'L' + (x + 7) + ',' + (headY + 60)) +
      '" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>';
  }
  function lvBracket(x1, x2, y, c) {
    return '<path d="M' + x1 + ',' + (y - 8) + 'V' + y + 'H' + x2 + 'V' + (y - 8) + '" fill="none" stroke="' + c + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  var figSeesawQ = S.card(
    label(200, 272, 'Hình không theo tỉ lệ', 'Not to scale', '#64748b') +
    '<path d="M180,134L164,170H196Z" fill="#fde68a" stroke="' + GOLD + '" stroke-width="2"/>' +
    '<path d="M36,130H324" stroke="#334155" stroke-width="8" stroke-linecap="round"/>' +
    '<circle cx="180" cy="130" r="5" fill="#f59e0b"/>' + label(212, 168, 'O') +
    person(96, 93, true) + label(100, 50, 'Anh: 500 N', 'Brother: 500 N', BLUE) +
    '<path d="M96,145v10 M96,150H180 M180,145v10" fill="none" stroke="' + BLUE + '" stroke-width="2"/>' + label(118, 175, '1,2 m', '1.2 m', BLUE) +
    '<path d="M336,200H396" stroke="#94a3b8" stroke-width="3"/>' + person(370, 140, false) + label(320, 96, 'Em: 300 N', 'Sister: 300 N', RED) +
    lvBracket(36, 176, 213, '#94a3b8') + lvBracket(184, 324, 213, '#c2410c') + label(254, 239, 'd = ?', 'd = ?', '#c2410c'), 306);

  KL.registerLesson({
    id: 'p8-lever', version: 10, minutes: 33,
    summary: q('Vì sao cờ-lê cán dài giúp vặn ốc nhẹ hơn? Con dùng mô hình để xem lực và khoảng cách cùng làm vật quay thế nào.', 'Why does a long wrench turn a tight bolt more easily? Use a model to see how force and distance work together to turn things.'),
    terms: [
      q('trục quay', 'axis of rotation'), q('điểm tựa', 'fulcrum'), q('giá của lực', 'line of action'),
      q('cánh tay đòn', 'lever arm'), q('moment lực', 'moment of a force'), q('đòn bẩy', 'lever')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Ứng dụng đòn bẩy qua kéo, kìm, búa nhổ đinh', en: 'Levers in daily tools: scissors, pliers, claw hammer' },
        url: 'https://www.youtube.com/watch?v=xzMJU00DHy0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Điểm tựa và cách đòn bẩy đổi hướng lực', en: 'Fulcrum and how levers change force direction' },
        url: 'https://www.youtube.com/watch?v=ruXrDHc6JOc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Phân loại đòn bẩy theo vị trí điểm tựa O', en: 'Classifying levers by fulcrum position O' },
        url: 'https://www.youtube.com/watch?v=3H4YnjGkUnU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Moment lực và cân bằng đòn bẩy', 'Moments and balance of levers'), url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('moment of force lever perpendicular distance balance') }
    ],
    steps: {
      hook: {
        scenario: q('Con dùng cờ-lê vặn một con ốc rất chặt. Lần đầu con cầm gần ốc, lần sau cầm ở đầu xa. Cả hai lần con ấn thẳng xuống cán với cùng một lực.', 'You are turning a very tight bolt with a wrench. First you hold it near the bolt, then at the far end. Both times you push straight down on the handle with the same force.'),
        figure: plot(figWrench, 'Hai chiếc cờ-lê kẹp con ốc tại O. Lực ấn vuông góc bằng nhau: một đặt gần ốc, một đặt ở đầu xa của cán.', 'Two wrenches gripping a bolt at O with equal perpendicular forces: one near the bolt and one at the far end of the handle.'),
        prompt: q('Cầm ở vị trí nào giúp con ốc quay dễ hơn?', 'Which grip position turns the bolt more easily?'),
        options: [
          { text: q('Cầm sát gần đầu con ốc.', 'Holding close to the bolt.') },
          { text: q('Cầm ở đầu xa của cán cờ-lê.', 'Holding at the far handle end.') },
          { text: q('Cầm chỗ nào cũng quay như nhau.', 'Any grip turns the bolt equally.') }
        ],
        answer: 1,
        reveal: q('Cầm ở đầu xa dễ hơn. Cùng một lực, đặt càng xa tâm ốc thì tác dụng làm quay càng mạnh. Vậy có khi nào lực rất lớn mà vật vẫn không quay?', 'The far end is easier. The same force has a stronger turning effect when it acts farther from the bolt. So can a very large force ever fail to turn something?')
      },
      explore: {
        widget: 'p8-lever/lever-lab',
        intro: q('Có ba trò, mỗi trò 4 câu. Con đoán trước, rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu. O là trục quay.', 'There are three games with 4 cases each. Guess first, then the picture shows the result. Only your first guess in each case counts. O is the axis.'),
        tasks: [
          { id: 'zero', auto: true, text: q('Trò Quay hay không: đoán đúng 3 câu xem lực có làm thanh quay không.', 'Does it turn: get 3 cases right about whether the force turns the bar.') },
          { id: 'far', auto: true, text: q('Trò So hai lực: đoán đúng 3 câu xem lực nào làm thanh quay mạnh hơn.', 'Compare two forces: get 3 cases right about which force turns the bar more strongly.') },
          { id: 'balance', auto: true, text: q('Trò Giữ thanh nằm ngang: đoán đúng 3 câu xem treo quả nặng ở vạch nào.', 'Keep the bar level: get 3 cases right about where to hang the weights.') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Lực làm quay vật', 'A force turns an object'), items: [
          tile(figDoor, 'Cùng hai lực vuông góc, một lực đặt xa bản lề hơn.', 'Two equal perpendicular forces, one farther from the hinges.', 'Cùng lực đẩy, đặt tay xa bản lề thì cửa dễ quay hơn. Vì vậy tay nắm cửa thường ở xa bản lề.', 'With the same push, a door turns more easily when your hand is far from the hinges. That is why handles are usually placed there.'),
          tile(figArm, 'Đoạn d vuông góc từ O tới đường kéo dài theo mũi tên lực.', 'Segment d runs perpendicularly from O to the line extending the force arrow.', 'Cánh tay đòn d là khoảng cách vuông góc từ O tới giá của lực.', 'The lever arm d is the perpendicular distance from O to the line of action.'),
          tile(figMoment, 'Cờ-lê kẹp ốc tại O. Lực 15 N vuông góc với cán, cách O 0,5 m, có moment 7,5 N·m.', 'A wrench grips a bolt at O. A 15 N force perpendicular to the handle, 0.5 m from O, has a moment of 7.5 N·m.', 'Moment lực M = F · d (N·m) đo tác dụng làm quay. F là lực (N), d là cánh tay đòn (m).', 'The moment M = F × d (N·m) measures the turning effect. F is the force (N) and d is the lever arm (m).'),
          tile(figZero, 'Mũi tên lực nằm trên đường qua O nên không có khoảng cách vuông góc tới O.', 'The force arrow lies on a line through O with zero perpendicular distance to O.', 'Nếu giá của lực qua O thì d = 0, lực không làm vật quay quanh O.', 'If the line of action passes through O, d = 0 and the force causes no rotation about O.')
        ] },
        { type: 'check', question: mcq('c-arm', 'explain', 'Nhìn hình: lực F kéo xiên một thanh có trục quay O. Đoạn nào là cánh tay đòn của lực F?', 'Look at the figure: force F pulls at an angle on a bar pivoted at O. Which segment is the lever arm of F?', [
          o('Đoạn a', 'Segment a', 'Đoạn a đi từ O tới giá của lực và vuông góc với giá đó.', 'Segment a runs from O to the line of action and meets it at a right angle.', true),
          o('Đoạn b', 'Segment b', 'Đoạn b đi dọc thanh tới điểm đặt lực. Lực kéo xiên nên b dài hơn cánh tay đòn.', 'Segment b runs along the bar to where the force acts. The pull is oblique, so b is longer than the lever arm.'),
          o('Đoạn c', 'Segment c', 'Đoạn c cũng nối O với giá của lực nhưng không vuông góc với giá đó.', 'Segment c also joins O to the line of action, but not at a right angle.')
        ], 'Kéo dài mũi tên F để có giá của lực, rồi hạ đoạn vuông góc từ O xuống giá đó. Trong hình, đó là đoạn a.', 'Extend arrow F to get the line of action, then drop a perpendicular from O to it. In the figure that is segment a.',
        plot(figArmCheck, 'Thanh ngang có trục quay O ở bên trái, lực F kéo xiên xuống về phía O. Đường nét đứt là giá của F. Đoạn a từ O tới giá của F, có dấu góc vuông; đoạn b dọc thanh từ O tới điểm đặt lực; đoạn c thẳng đứng từ O xuống giá của F.', 'Horizontal bar pivoted at O on the left; force F pulls obliquely down toward the O side. The dashed line is the line of action of F. Segment a joins O to it with a right-angle mark; segment b runs along the bar from O to the force point; segment c drops straight down from O to the dashed line.')) },
        { type: 'callout', kind: 'myth', text: q('**“Cánh tay đòn luôn là đoạn từ O tới chỗ đặt lực.”** Không phải. Con kẻ giá của lực trước, rồi đo khoảng cách vuông góc từ O.', '**“The lever arm always runs from O to where the force acts.”** No. Draw the line of action first, then measure the perpendicular distance from O.') },
        { type: 'chain', title: q('Khi hai lực làm quay ngược chiều', 'When two forces turn in opposite directions'), items: [
          tile(figStart, '10 N bên trái và 5 N bên phải, cùng cách O 0,2 m.', '10 N on the left and 5 N on the right, both 0.2 m from O.', 'Cùng cánh tay đòn, bên 10 N có moment lớn hơn nên có xu hướng hạ xuống.', 'With equal arms, the 10 N side has the larger moment and tends to move down.'),
          tile(figLevel, '10 N cách O 0,2 m, 5 N cách O 0,4 m, hai lực hướng xuống.', '10 N at 0.2 m and 5 N at 0.4 m from O, acting downwards.', 'Bên trái 10 · 0,2, bên phải 5 · 0,4. Hai moment đều bằng 2 N·m nên thanh cân bằng.', 'Left 10 × 0.2, right 5 × 0.4. Both moments equal 2 N·m, so the bar balances.')
        ] },
        { type: 'callout', kind: 'model', text: q('Hai moment ngược chiều bằng nhau thì thanh cân bằng: F₁d₁ = F₂d₂. Ở đây ta bỏ qua trọng lượng thanh và ma sát ở điểm tựa.', 'The bar balances when opposite moments are equal: F₁d₁ = F₂d₂. Here we ignore the bar’s weight and friction at the pivot.') },
        { type: 'callout', kind: 'myth', text: q('**“Bên có lực lớn hơn luôn hạ xuống.”** Con hãy so moment F · d. Với cánh tay đòn dài, lực nhỏ vẫn có thể cân bằng lực lớn.', '**“The larger force always moves down.”** Compare F × d. A smaller force on a longer arm can balance a larger one.') },
        { type: 'chain', title: q('Đòn bẩy giúp ta việc gì?', 'What do levers do for us?'), items: [
          tile(figClass1, 'Đòn bẩy loại 1: điểm tựa O ở giữa hai chỗ đặt lực.', 'Type 1 lever: pivot O lies between the two forces.', 'Đổi hướng lực. Bập bênh có điểm tựa ở giữa, ấn một đầu xuống thì đầu kia đi lên.', 'They change the direction of a force. A seesaw has its pivot in the middle: push one end down and the other rises.'),
          tile(figClass2, 'Kìm kẹp hạt là đòn bẩy loại 2, cho lợi về lực. Chốt O ở đầu trái, hạt gần O, tay bóp ở đầu xa.', 'A nutcracker is a type 2 lever that gains force. Hinge O is at the left end, the nut is near O and the hand squeezes at the far end.', 'Lợi về lực. Kìm kẹp hạt có hạt gần chốt hơn tay bóp nên nhẹ tay. Bù lại, tay phải đi xa hơn.', 'They save force. In a nutcracker the nut is nearer the hinge than your hand. In return, your hand moves farther.'),
          tile(figClass3, 'Cái nhíp là đòn bẩy loại 2, không cho lợi về lực. O ở đầu trái, tay bóp ở giữa, đầu nhíp gắp vật ở đầu xa.', 'Tweezers are a type 2 lever with no force gain. O is at the left end, the hand squeezes in the middle and the tips hold the object at the far end.', 'Lợi về đường đi. Cái nhíp có tay bóp gần điểm tựa hơn đầu nhíp, nên đầu nhíp đi xa và nhanh hơn tay.', 'They save distance. Tweezers are squeezed nearer the pivot than the tips, so the tips move farther and faster than your fingers.')
        ] }
      ] },
      summary: {
        figure: plot(figMap, 'Sơ đồ moment bằng lực nhân cánh tay đòn và cân bằng khi hai moment ngược chiều bằng nhau.', 'Map: moment equals force times perpendicular arm; balance occurs when opposite moments match.'),
        keyPoints: [
          tile(figDoor, 'Hai lực như nhau nhưng cánh tay đòn khác.', 'Equal forces on different lever arms.', 'Cùng lực, cánh tay đòn dài thì moment lớn.', 'For the same force, a longer arm gives a larger moment.'),
          tile(figArm, 'Đoạn d vuông góc với giá lực.', 'The arm d is perpendicular to the line of action.', 'Đo d vuông góc với giá lực.', 'Measure d perpendicular to the line of action.'),
          tile(figLevel, 'Hai lực trái chiều quay có moment bằng nhau (2 N·m).', 'Two forces have equal opposite moments (2 N·m).', 'Cân bằng khi hai moment ngược chiều bằng nhau.', 'Equal, opposite moments balance.')
        ],
        links: [
          { lesson: 'p7-friction', note: q('Bánh xe cút kít lăn thay vì trượt nên lực ma sát nhỏ hơn. Còn đòn bẩy giúp giảm lực nâng ở tay cầm.', 'A wheelbarrow’s wheel rolls instead of sliding, so friction is smaller. The lever reduces the lift needed at the handles.') },
          { lesson: 'b8-movement', note: q('Cánh tay người cũng hoạt động như đòn bẩy: khớp khuỷu là điểm tựa O, cơ bắp tạo lực kéo xương nâng vật.', 'Your arm also acts as a lever: the elbow joint is the fulcrum O and muscles pull the bone to lift a load.') }
        ]
      },
      practice: { questions: [
        mcq('p-through', 'find-error', 'Nam nói: "Vặn cùng một cờ-lê thì lực 60 N luôn làm ốc quay mạnh hơn lực 20 N." Cách đặt hai lực nào chứng tỏ Nam sai?', 'Nam says: "On the same wrench, a 60 N force always turns the bolt more strongly than a 20 N force." Which pair of forces proves Nam wrong?', [
          o('60 N hướng thẳng vào O, 20 N vuông góc ở đầu cán', '60 N aimed straight at O, 20 N perpendicular at the far end', 'Lực 60 N có d = 0 nên moment bằng 0 N·m. Lực 20 N có cánh tay đòn dài nên moment lớn hơn 0.', 'The 60 N force has d = 0, so its moment is 0 N·m. The 20 N force has a long lever arm, so its moment is greater than 0.', true),
          o('Cả 60 N và 20 N đều đặt vuông góc ở đầu cán', '60 N and 20 N, both of them perpendicular at the far end', 'Cánh tay đòn bằng nhau thì lực 60 N có moment lớn hơn. Trường hợp này Nam nói đúng.', 'With equal lever arms the 60 N force has the larger moment. Nam is right in this case.'),
          o('60 N vuông góc ở đầu cán, 20 N vuông góc ở giữa cán', '60 N perpendicular at the far end, 20 N perpendicular at the middle', 'Lực 60 N vừa lớn hơn vừa có cánh tay đòn dài hơn, nên moment lớn hơn. Nam nói đúng.', 'The 60 N force is larger and also has the longer lever arm, so its moment is larger. Nam is right here.')
        ], 'Muốn bác bỏ chữ "luôn", chỉ cần một trường hợp lực lớn hơn lại có moment nhỏ hơn. Lực hướng thẳng vào O có d = 0 nên moment bằng 0 N·m.', 'To disprove "always", one case where the larger force has the smaller moment is enough. A force aimed straight at O has d = 0, so its moment is 0 N·m.'),
        mcq('p-double', 'what-if', 'Một lực vẫn vuông góc với thanh. Nếu d tăng gấp đôi còn lực giữ nguyên, moment thay đổi thế nào?', 'A force stays perpendicular to the bar. The arm doubles and the force stays fixed. What happens to the moment?', [
          o('Moment tăng gấp đôi so với ban đầu.', 'The moment doubles from its start.', 'Trong tích M = F · d, chỉ có d tăng gấp đôi nên M tăng gấp đôi.', 'Only d doubles in M = F × d, so the moment doubles.', true),
          o('Moment giảm còn một nửa giá trị ban đầu.', 'The moment halves from its starting value.', 'Cùng lực, d dài hơn cho tác dụng làm quay mạnh hơn chứ không yếu đi.', 'For the same force, a longer arm turns more strongly, not more weakly.'),
          o('Moment giữ nguyên không đổi.', 'The moment stays unchanged.', 'Moment phụ thuộc cả lực lẫn cánh tay đòn nên d đổi thì M đổi.', 'Moment depends on both force and lever arm, so changing d changes M.')
        ], 'Moment tỉ lệ thuận với cánh tay đòn khi lực không đổi.', 'Moment is proportional to the lever arm at fixed force.'),
        mcq('p-balance', 'compute', 'Thanh rất nhẹ, mọi lực đều vuông góc với thanh. Bên trái: 6 N, cách O 0,2 m. Muốn cân bằng, lực 4 N bên phải đặt cách O bao nhiêu?', 'The bar is very light and all forces are perpendicular to it. Left: 6 N, 0.2 m from O. How far from O must a 4 N force act on the right to balance?', [
          o('0,3 m', '0.3 m', '4 · 0,3 = 6 · 0,2 = 1,2 N·m.', '4 × 0.3 = 6 × 0.2 = 1.2 N·m.', true),
          o('0,2 m', '0.2 m', 'Hai cánh tay đòn bằng nhau thì bên 6 N có moment lớn hơn (1,2 > 0,8 N·m).', 'With equal arms the 6 N side has the larger moment (1.2 > 0.8 N·m).'),
          o('0,4 m', '0.4 m', '4 · 0,4 = 1,6 N·m, lớn hơn 1,2 N·m bên trái. Lực kém 2 N không có nghĩa là d dài thêm 0,2 m.', '4 × 0.4 = 1.6 N·m, more than 1.2 N·m on the left. A force smaller by 2 N does not mean an arm longer by 0.2 m.')
        ], 'Để cân bằng, 4 · d = 6 · 0,2 = 1,2 N·m, suy ra d = 0,3 m.', 'For balance, 4 × d = 6 × 0.2 = 1.2 N·m, so d = 0.3 m.'),
        mcq('p-direction', 'predict', 'Bên trái điểm tựa O có hai lực: lực ấn xuống gây moment 1,5 N·m, lực nâng lên gây moment 2,5 N·m. Thanh có xu hướng quay thế nào?', 'Left of fulcrum O, one force pushes down with a moment of 1.5 N·m and another lifts with 2.5 N·m. Which way does the bar tend to turn?', [
          o('Cùng chiều kim đồng hồ', 'Clockwise around O', 'Lực nâng làm đầu trái đi lên, tức là quay cùng chiều kim đồng hồ. Moment của nó lớn hơn.', 'The lift raises the left end, which is a clockwise turn. Its moment is the larger one.', true),
          o('Ngược chiều kim đồng hồ', 'Anticlockwise around O', 'Chỉ lực ấn xuống mới làm quay theo chiều này, mà moment 1,5 N·m của nó nhỏ hơn.', 'Only the downward push turns the bar this way, and its 1.5 N·m moment is smaller.'),
          o('Không quay theo chiều nào', 'It does not turn at all', 'Hai moment ngược chiều nhưng không bằng nhau nên thanh không cân bằng.', 'The two moments are opposite but not equal, so the bar is not balanced.')
        ], 'Ở bên trái O, ấn xuống làm quay ngược chiều kim đồng hồ, nâng lên làm quay cùng chiều. Vì 2,5 > 1,5 nên thanh có xu hướng quay theo lực nâng.', 'On the left of O, pushing down turns the bar anticlockwise and lifting turns it clockwise. Since 2.5 > 1.5, the bar follows the lift.'),
        /* Added 12/12/2026 (idea only from PhET "Balancing Act" (latest), University of Colorado Boulder, CC BY-NC 4.0; words and pictures our own) */
        mcq('p8-lev-whatif-left-closer', 'what-if', 'Giả sử thanh đang cân bằng: bên trái 12 N cách O 0,15 m, bên phải 9 N cách O 0,2 m. Nếu dịch lực 12 N lại gần, chỉ còn cách O 0,1 m, thanh nghiêng về đâu?', 'Suppose a lever balances with 12 N at 0.15 m on the left and 9 N at 0.2 m on the right. If the 12 N force moves in to 0.1 m from O, which way does it tilt?', [
          o('Nghiêng xuống bên phải', 'Tilts down on the right', 'Bên trái còn 12 · 0,1 = 1,2 N·m, nhỏ hơn bên phải 9 · 0,2 = 1,8 N·m nên bên phải hạ xuống.', 'The left moment drops to 12 × 0.1 = 1.2 N·m, less than 9 × 0.2 = 1.8 N·m on the right, so the right side goes down.', true),
          o('Nghiêng xuống bên trái', 'Tilts down on the left', 'Lực 12 N lớn hơn, nhưng phải so moment F · d. Con tính lại moment của lực này khi d chỉ còn 0,1 m.', 'The 12 N force is larger, but compare moments F × d. Work out its moment again with d only 0.1 m.'),
          o('Vẫn cân bằng như trước', 'Stays balanced as before', 'Hai lực không đổi, nhưng một cánh tay đòn đã khác trước. Con tính lại moment của lực đó.', 'The forces stay the same, but one lever arm has changed. Work out that moment again.')
        ], 'So hai moment: bên trái 12 · 0,1 = 1,2 N·m, bên phải 9 · 0,2 = 1,8 N·m. Bên phải lớn hơn nên thanh nghiêng xuống bên phải.', 'Compare the moments: 12 × 0.1 = 1.2 N·m on the left, 9 × 0.2 = 1.8 N·m on the right. The right one is larger, so the lever tilts down on the right.',
        plot(figLeftCloserQ, 'Thanh đòn bẩy trên điểm tựa O có lực 12 N vừa dịch từ 0,15 m vào 0,1 m bên trái và lực 9 N giữ nguyên ở 0,2 m bên phải kèm dấu hỏi.', 'Lever on pivot O with 12 N shifted from 0.15 m to 0.1 m on the left and 9 N kept at 0.2 m on the right, with a question mark.'))
      ] },
      apply: {
        intro: q('Con tìm điểm tựa trước. Sau đó nhìn theo giá của lực để tìm khoảng cách vuông góc.', 'Find the pivot first. Then follow the line of action and look for the perpendicular distance.'),
        questions: [
          mcq('a-door', 'real-world', 'Con đặt tay ở tay nắm, dùng cùng một lực. Đẩy theo hướng nào thì tác dụng làm quay cửa lớn nhất?', 'Your hand stays at the handle and pushes with the same force. Which direction gives the largest turning effect on the door?', [
            o('Vuông góc với mặt cửa', 'At a right angle to the door face', 'Khi đó cánh tay đòn bằng cả khoảng cách từ bản lề tới tay nắm.', 'The lever arm is then the whole distance from the hinges to the handle.', true),
            o('Dọc theo mặt cửa, về phía bản lề', 'Along the door face toward the hinges', 'Giá của lực đi qua bản lề nên d = 0, moment bằng 0 N·m.', 'The line of action passes through the hinges, so d = 0 and the moment is 0 N·m.'),
            o('Xiên về phía bản lề', 'Slanting toward the hinges', 'Đẩy xiên vẫn làm cửa quay, nhưng cánh tay đòn ngắn hơn nên moment nhỏ hơn.', 'A slanted push still turns the door, but its lever arm is shorter, so the moment is smaller.')
          ], 'Ở cùng vị trí tay nắm, đẩy vuông góc với mặt cửa làm cánh tay đòn lớn nhất.', 'At the same handle spot, pushing perpendicular to the door maximises the lever arm.'),
          mcq('a-wheelbarrow', 'connect', 'Giả sử A cách trục O 0,3 m, B cách O 0,6 m, xe rất nhẹ. Đặt bao cát ở đâu thì nhẹ tay hơn, lực nâng thế nào?', 'Suppose A is 0.3 m from axle O, B is 0.6 m, and the barrow is very light. Where is the sandbag easier to lift, and how do the lifts compare?', [
            o('Đặt ở A, lực nâng bằng một nửa so với ở B', 'Spot A; the lift is half of what B needs', 'Cánh tay đòn của bao cát ở A bằng một nửa ở B, nên moment và lực nâng ở tay cầm cũng bằng một nửa.', 'At A the sandbag’s lever arm is half that at B, so its moment and the lift at the handles are also half.', true),
            o('Đặt ở B, lực nâng bằng một nửa so với ở A', 'Spot B; the lift is half of what A needs', 'Bao gần tay cầm không có nghĩa là nhẹ hơn. Con so khoảng cách từ bao tới trục O ở hai chỗ.', 'Being near the handles does not make it lighter. Compare the bag’s distance from axle O at the two spots.'),
            o('Đặt ở A hay ở B thì lực nâng cũng như nhau', 'Either spot; the lift is the same for both', 'Trọng lượng bao không đổi, nhưng cánh tay đòn thay đổi nên moment thay đổi.', 'The bag’s weight stays the same, but its lever arm changes, so its moment changes.')
          ], 'Trục bánh xe O là điểm tựa. Tay nâng ở cùng một chỗ, nên moment của bao giảm một nửa thì lực nâng cũng giảm một nửa: 0,3 : 0,6 = 1 : 2.', 'Axle O is the fulcrum. The hands lift at the same place, so half the load moment needs half the lift: 0.3 : 0.6 = 1 : 2.',
          plot(figWheelbarrowQ, 'Xe cút kít có bánh xe tại trục O bên trái, tay nâng bên phải, và hai ô A, B trong thùng xe. Từ O tới B dài gấp đôi từ O tới A.', 'Wheelbarrow with wheel axle O on the left, lifting handles on the right, and two marked tray positions A and B. B is twice as far from O as A.')),
          /* Added 12/12/2026 (idea only from PhET "Balancing Act" (latest), University of Colorado Boulder, CC BY-NC 4.0; words and pictures our own) */
          mcq('p8-lev-apply-park-seesaw', 'real-world', 'Giả sử anh trai có trọng lượng 500 N, ngồi cách trục O 1,2 m. Em gái 300 N ngồi bên kia. Ghế cách O bao xa giúp bập bênh cân bằng?', 'Suppose a brother weighing 500 N sits 1.2 m from pivot O. His 300 N sister sits on the other side. Which seat distance from O balances the seesaw?', [
            o('2 m', '2 m', '300 · 2 = 600 N·m, bằng moment của anh: 500 · 1,2 = 600 N·m.', '300 × 2 = 600 N·m, equal to her brother’s moment: 500 × 1.2 = 600 N·m.', true),
            o('0,72 m', '0.72 m', 'Tỉ số hai trọng lượng bị lấy ngược. Thử lại: 300 · 0,72 = 216 N·m, còn moment của anh là 600 N·m.', 'The ratio of the two weights is upside down. Check: 300 × 0.72 = 216 N·m, but his moment is 600 N·m.'),
            o('1,2 m', '1.2 m', '300 · 1,2 = 360 N·m, nhỏ hơn 600 N·m nên bên anh hạ xuống.', '300 × 1.2 = 360 N·m, less than 600 N·m, so his side goes down.')
          ], 'Thử từng ghế: 300 · 0,72 = 216; 300 · 1,2 = 360; 300 · 2 = 600 (N·m). Chỉ ghế 2 m có moment bằng 500 · 1,2 = 600 N·m.', 'Test each seat: 300 × 0.72 = 216; 300 × 1.2 = 360; 300 × 2 = 600 (N·m). Only the 2 m seat matches 500 × 1.2 = 600 N·m.',
          plot(figSeesawQ, 'Bập bênh (hình không theo tỉ lệ) có anh trọng lượng 500 N ngồi cách trục O là 1,2 m bên trái; em gái trọng lượng 300 N đứng dưới đất bên phải ngoài đầu bập bênh (chưa ngồi lên thanh), kèm ngoặc cam d = ? phủ cả nửa thanh bên phải.', 'Seesaw (not to scale) with a 500 N brother sitting 1.2 m left of pivot O; his 300 N sister stands on the ground past the right end (not seated yet), with an orange bracket d = ? spanning the whole right half of the beam.'))
        ],
        mission: q('Con quan sát tay nắm và bản lề của một cánh cửa. Chỉ ra trục quay rồi vẽ mũi tên đẩy cửa nhìn từ trên. Con đừng để ngón tay vào khe bản lề.', 'Look at a door handle and its hinges. Point out the axis and sketch a push arrow as seen from above. Keep your fingers out of the hinge gap.')
      },
      review: { cards: [
        { id: 'pivot', front: q('Điểm tựa của đòn bẩy là gì?', 'What is a lever’s fulcrum?'), back: q('Đó là điểm trên trục quay, dùng để đo cánh tay đòn.', 'It is the point on the axis used to find the lever arms.') },
        { id: 'distance', front: q('Đo cánh tay đòn như thế nào?', 'How do you measure a lever arm?'), back: q('Đo khoảng cách vuông góc từ điểm tựa tới giá của lực.', 'Measure the perpendicular distance from the pivot to the force line.') },
        { id: 'zero', front: q('Vì sao lực qua O có moment bằng 0?', 'Why does a force through O have zero moment?'), back: q('Cánh tay đòn bằng 0 nên tích F · d bằng 0.', 'The lever arm is zero, so F × d is zero.') },
        { id: 'balance', front: q('Khi nào hai lực làm đòn bẩy cân bằng?', 'When do two forces balance a lever?'), back: q('Khi chúng gây quay ngược chiều và có hai moment bằng nhau.', 'When they give equal moments in opposite directions.') },
        { id: 'gain', front: q('Làm sao dùng lực nhỏ để cân bằng lực lớn?', 'How can a small force balance a larger force?'), back: q('Đặt lực nhỏ trên cánh tay đòn dài hơn để hai moment bằng nhau.', 'Give the smaller force a longer arm so the moments match.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p8-lever", [
 {
  "q": "a-door",
  "img": "ajar-wooden-door",
  "h": 225,
  "alt": {
   "vi": "Cửa gỗ nâu hai cánh đang hé mở, mỗi cánh có một tay nắm tròn màu đồng.",
   "en": "Double brown wooden doors standing ajar, each with a round brass knob."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
