/* b7-dog-bite - Growling or wagging: reading a dog to avoid a bite (Science 7, Lessons 33-34).
 * Original Vietnamese & English text, scenarios, and SVG diagrams.
 * Medical facts grounded in the WHO Rabies Fact Sheet (17/09/2026), Vietnam MOH and AVMA.
 * Yearly rabies shots for dogs and cats: veterinary rules cited by the first version (Circular 07/2016/TT-BNNPTNT,
 * Section 3, Appendix 15). Whether it is still in force has NOT been checked, so no document number is shown to the child.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', GREEN = '#15803d', RED = '#b91c1c', AMBER = '#b45309', BLUE = '#1d4ed8';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function T(x, y, vi, en, o) {
    o = o || {};
    var vs = Math.max(21, o.size || 21);
    var es = Math.max(18, o.enSize || 18);
    var gap = Math.max(Math.ceil(vs * 1.15), o.gap || 25);
    var a = o.anchor || 'middle';
    var w = o.weight || 700;
    var f = o.fill || INK;
    var ef = o.enFill || f;
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + a + '" font-size="' + vs + '" font-weight="' + w + '" fill="' + f + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + a + '" font-size="' + es + '" font-weight="' + w + '" fill="' + ef + '">' + esc(en) + '</text>' +
      '</g>';
  }
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }

  /* Simple friendly dog silhouette helper (local to lesson.js, no widget load-time dependency) */
  function miniDog(x, y, opts) {
    opts = opts || {};
    var earA = opts.earAngle || 0;
    var tailA = opts.tailAngle || -15;
    var fill = opts.relaxed ? '#f59e0b' : '#d97706';
    var stroke = opts.relaxed ? '#15803d' : '#9a3412';
    var tr = tailA * Math.PI / 180;
    var tx = (x - 28 - 22 * Math.cos(tr)).toFixed(1);
    var ty = (y - 6 - 22 * Math.sin(tr)).toFixed(1);
    return '<rect x="' + (x - 12) + '" y="' + (y + 4) + '" width="7" height="18" rx="3.5" fill="#6b2f0a"/>' +
      '<rect x="' + (x + 2) + '" y="' + (y + 4) + '" width="7" height="18" rx="3.5" fill="#6b2f0a"/>' +
      '<line x1="' + (x - 26) + '" y1="' + (y - 6) + '" x2="' + tx + '" y2="' + ty + '" stroke="' + stroke + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<rect x="' + (x - 22) + '" y="' + (y + 6) + '" width="8" height="18" rx="4" fill="#92400e"/>' +
      '<rect x="' + (x + 12) + '" y="' + (y + 6) + '" width="8" height="18" rx="4" fill="#92400e"/>' +
      '<rect x="' + (x - 30) + '" y="' + (y - 16) + '" width="60" height="26" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<circle cx="' + (x + 32) + '" cy="' + (y - 16) + '" r="15" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<rect x="' + (x + 38) + '" y="' + (y - 14) + '" width="14" height="10" rx="4" fill="#fef3c7" stroke="' + stroke + '" stroke-width="1.5"/>' +
      '<circle cx="' + (x + 50) + '" cy="' + (y - 10) + '" r="2.5" fill="' + INK + '"/>' +
      '<circle cx="' + (x + 37) + '" cy="' + (y - 19) + '" r="2.4" fill="' + INK + '"/>' +
      '<g transform="rotate(' + earA + ' ' + (x + 26) + ' ' + (y - 28) + ')">' +
      '<ellipse cx="' + (x + 25) + '" cy="' + (y - 34) + '" rx="5" ry="10" fill="#92400e" stroke="' + stroke + '" stroke-width="1.5"/></g>';
  }

  /* Child standing: (x, y) is the point between the feet; about 92 tall. arm: end point of the raised or forward arm. */
  function kid(x, y, shirt, arm) {
    return '<line x1="' + (x - 6) + '" y1="' + (y - 32) + '" x2="' + (x - 6) + '" y2="' + (y - 3) + '" stroke="#334155" stroke-width="8" stroke-linecap="round"/>' +
      '<line x1="' + (x + 6) + '" y1="' + (y - 32) + '" x2="' + (x + 6) + '" y2="' + (y - 3) + '" stroke="#334155" stroke-width="8" stroke-linecap="round"/>' +
      '<line x1="' + (x + 13) + '" y1="' + (y - 58) + '" x2="' + (x + 15) + '" y2="' + (y - 34) + '" stroke="#fcd9a8" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="' + (x - 13) + '" y1="' + (y - 58) + '" x2="' + (arm ? arm[0] : x - 15) + '" y2="' + (arm ? arm[1] : y - 34) + '" stroke="#fcd9a8" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="' + (x - 13) + '" y="' + (y - 64) + '" width="26" height="36" rx="8" fill="' + shirt + '"/>' +
      '<circle cx="' + x + '" cy="' + (y - 78) + '" r="13" fill="#fcd9a8" stroke="#b45309" stroke-width="1.5"/>' +
      '<path d="M' + (x - 13) + ' ' + (y - 80) + ' A13 13 0 0 1 ' + (x + 13) + ' ' + (y - 80) + ' Q' + x + ' ' + (y - 88) + ' ' + (x - 13) + ' ' + (y - 80) + ' Z" fill="#1e293b"/>';
  }

  /* Tap with running water over a hand; (x, y) is the top left corner, about 78 wide and 92 tall */
  function tapHand(x, y) {
    return '<path d="M' + x + ' ' + (y + 14) + ' H' + (x + 40) + ' Q' + (x + 52) + ' ' + (y + 14) + ' ' + (x + 52) + ' ' + (y + 28) + '" fill="none" stroke="#64748b" stroke-width="12"/>' +
      '<rect x="' + (x + 14) + '" y="' + (y + 2) + '" width="22" height="6" rx="3" fill="#64748b"/><rect x="' + (x + 22) + '" y="' + (y + 4) + '" width="6" height="8" fill="#64748b"/>' +
      '<path d="M' + (x + 47) + ' ' + (y + 30) + ' V' + (y + 58) + ' M' + (x + 52) + ' ' + (y + 30) + ' V' + (y + 58) + ' M' + (x + 57) + ' ' + (y + 30) + ' V' + (y + 58) + '" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M' + x + ' ' + (y + 60) + ' H' + (x + 50) + ' L' + (x + 74) + ' ' + (y + 58) + ' Q' + (x + 80) + ' ' + (y + 62) + ' ' + (x + 74) + ' ' + (y + 66) + ' L' + (x + 60) + ' ' + (y + 68) + ' L' + (x + 76) + ' ' + (y + 71) + ' Q' + (x + 80) + ' ' + (y + 76) + ' ' + (x + 73) + ' ' + (y + 78) + ' L' + (x + 50) + ' ' + (y + 79) + ' H' + x + ' Z" fill="#fcd9a8" stroke="#b45309" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M' + (x + 44) + ' ' + (y + 84) + ' v7 M' + (x + 54) + ' ' + (y + 83) + ' v9 M' + (x + 64) + ' ' + (y + 82) + ' v7" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>';
  }

  /* ---- Hook SVG: stiff high tail wag by gate ---- */
  var picHook = pic(
    '<rect x="14" y="12" width="372" height="58" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(200, 35, 'Thân cứng, đuôi giơ cao', 'Stiff body, high wag', { size: 21, weight: 700, fill: AMBER }) +
    '<rect x="278" y="84" width="96" height="96" fill="none" stroke="#475569" stroke-width="3"/>' +
    '<line x1="302" y1="84" x2="302" y2="180" stroke="#64748b" stroke-width="3"/>' +
    '<line x1="326" y1="84" x2="326" y2="180" stroke="#64748b" stroke-width="3"/>' +
    '<line x1="350" y1="84" x2="350" y2="180" stroke="#64748b" stroke-width="3"/>' +
    miniDog(170, 150, { earAngle: 20, tailAngle: 82, relaxed: false }) +
    '<circle cx="90" cy="132" r="22" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
    '<text x="90" y="140" text-anchor="middle" font-size="24" font-weight="800" fill="#0369a1">?</text>', 204);

  /* ---- Why Chain 1: Guarding instincts & body signals ---- */
  var picGuard = pic(
    '<rect x="12" y="14" width="182" height="186" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(103, 38, 'Giữ bát ăn', 'Guards food', { size: 21, weight: 700, fill: '#c2410c' }) +
    '<circle cx="132" cy="144" r="38" fill="#fee2e2" fill-opacity="0.5" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"/>' +
    miniDog(82, 140, { earAngle: -25, tailAngle: 12 }) +
    '<rect x="142" y="152" width="28" height="12" rx="4" fill="#f97316"/>' +
    '<rect x="206" y="14" width="182" height="186" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(297, 38, 'Giữ cổng sân', 'Guards yard', { size: 21, weight: 700, fill: '#c2410c' }) +
    '<circle cx="316" cy="144" r="38" fill="#fee2e2" fill-opacity="0.5" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"/>' +
    miniDog(276, 140, { earAngle: 22, tailAngle: 68 }) +
    '<rect x="342" y="102" width="34" height="62" fill="none" stroke="#475569" stroke-width="2.5"/>', 214);

  var picSignals = pic(
    '<rect x="12" y="14" width="182" height="186" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
    T(103, 38, 'Căng thẳng', 'Tense alert', { size: 21, weight: 700, fill: RED }) +
    miniDog(92, 132, { earAngle: 20, tailAngle: 80, relaxed: false }) +
    '<rect x="206" y="14" width="182" height="186" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(297, 38, 'Thả lỏng', 'Relaxed', { size: 21, weight: 700, fill: GREEN }) +
    miniDog(286, 132, { earAngle: 0, tailAngle: -18, relaxed: true }), 214);

  var picStandStill = pic(
    '<rect x="12" y="12" width="376" height="58" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>' +
    T(200, 35, 'Đứng yên, không chạy', 'Stand still, do not run', { size: 21, weight: 700, fill: BLUE }) +
    miniDog(66, 158, { earAngle: 18, tailAngle: 60 }) +
    kid(206, 182, '#2563eb') +
    '<path d="M236 104 H362" stroke="#15803d" stroke-width="4" stroke-dasharray="9 6"/><polygon points="376,104 360,96 360,112" fill="#15803d"/>' +
    T(306, 142, 'Lùi chậm ra xa', 'Back away slowly', { size: 21, weight: 700, fill: GREEN }), 196);

  /* ---- Why Chain 2: Rabies, wound washing, clinic care, annual vaccination (Rule 52 neutral labels) ---- */
  var picWash15 = pic(
    '<rect x="12" y="12" width="376" height="58" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    T(200, 35, 'Nước sạch và xà phòng', 'Soap and running water', { size: 21, weight: 700, fill: BLUE }) +
    '<g transform="translate(90 82) scale(1.2)">' + tapHand(0, 0) + '</g>' +
    '<rect x="238" y="146" width="80" height="34" rx="14" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/>' +
    '<circle cx="256" cy="134" r="8" fill="#ffffff" stroke="#be185d" stroke-width="1.5"/><circle cx="276" cy="126" r="11" fill="#ffffff" stroke="#be185d" stroke-width="1.5"/><circle cx="298" cy="134" r="7" fill="#ffffff" stroke="#be185d" stroke-width="1.5"/>', 204);

  var picClinic = pic(
    '<rect x="12" y="12" width="182" height="186" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(103, 38, 'Cơ sở y tế', 'Health clinic', { size: 21, weight: 700, fill: GREEN }) +
    '<rect x="86" y="84" width="34" height="10" rx="2" fill="#15803d"/>' +
    '<rect x="98" y="72" width="10" height="34" rx="2" fill="#15803d"/>' +
    '<rect x="24" y="124" width="158" height="58" rx="8" fill="#ffffff" stroke="#15803d" stroke-width="1.5"/>' +
    T(103, 147, 'Bác sĩ khám', 'Doctor care', { size: 21, weight: 700, fill: INK }) +
    '<rect x="206" y="12" width="182" height="186" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
    T(297, 38, 'Không đắp lá', 'No folk paste', { size: 21, weight: 700, fill: RED }) +
    '<line x1="276" y1="74" x2="318" y2="108" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="318" y1="74" x2="276" y2="108" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="218" y="124" width="158" height="58" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>' +
    T(297, 147, 'Tránh mẹo', 'No folk tips', { size: 21, weight: 700, fill: RED }), 212);

  var picVaccine = pic(
    '<rect x="12" y="12" width="376" height="58" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(200, 35, 'Tiêm phòng dại định kỳ', 'Routine rabies vaccine', { size: 21, weight: 700, fill: GREEN }) +
    miniDog(106, 138, { earAngle: 0, tailAngle: -15, relaxed: true }) +
    '<rect x="196" y="96" width="188" height="72" rx="12" fill="#e0f2fe" stroke="#1d4ed8" stroke-width="2"/>' +
    T(290, 122, 'Lịch thú y', 'Vet schedule', { size: 21, weight: 700, fill: BLUE }), 192);

  /* ---- Summary figure: 3-column horizontal flow (distinct from b7-responses & b7-sting-insects) ---- */
  var picSummary = pic(
    '<rect x="8" y="14" width="124" height="194" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    T(70, 42, '1. Đọc', '1. Read', { size: 21, weight: 700, fill: AMBER }) +
    '<g transform="translate(14 32)">' + miniDog(52, 86, { earAngle: 0, tailAngle: -18 }) + '</g>' +
    T(70, 172, 'Cả cơ thể', 'Whole body', { size: 21, weight: 700, fill: INK }) +
    '<rect x="138" y="14" width="124" height="194" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
    T(200, 42, '2. Tránh', '2. Avoid', { size: 21, weight: 700, fill: BLUE }) +
    '<g transform="translate(200 145) scale(0.72)">' + kid(0, 0, '#2563eb') + '</g>' +
    T(200, 172, 'Lùi chậm', 'Back off', { size: 21, weight: 700, fill: INK }) +
    '<rect x="268" y="14" width="124" height="194" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
    T(330, 42, '3. Xử lí', '3. Act', { size: 21, weight: 700, fill: GREEN }) +
    '<g transform="translate(300 78) scale(0.72)">' + tapHand(0, 0) + '</g>' +
    T(330, 172, 'Đi khám', 'See doctor', { size: 21, weight: 700, fill: INK }), 220);

  /* ---- Connect figure for b7db-a2: before (raised stick) and today (long umbrella) ---- */
  var picConnect = pic(
    '<rect x="8" y="12" width="188" height="196" rx="12" fill="#fff7ed" stroke="#d97706" stroke-width="2"/>' +
    T(102, 38, 'Trước kia', 'Before', { size: 21, weight: 700, fill: AMBER }) +
    '<g transform="translate(16 86) scale(0.8)">' + miniDog(54, 108, { earAngle: -34, tailAngle: -40 }) + '</g>' +
    kid(162, 192, '#64748b', [138, 104]) +
    '<line x1="142" y1="112" x2="112" y2="78" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>' +
    '<rect x="204" y="12" width="188" height="196" rx="12" fill="#eff6ff" stroke="#0369a1" stroke-width="2"/>' +
    T(298, 38, 'Hôm nay', 'Today', { size: 21, weight: 700, fill: BLUE }) +
    '<g transform="translate(212 86) scale(0.8)">' + miniDog(54, 108, { earAngle: 14, tailAngle: 50 }) + '</g>' +
    '<path d="M212 126 H308 V192 H212 Z M236 126 V192 M260 126 V192 M284 126 V192" fill="none" stroke="#475569" stroke-width="3"/>' +
    '<text x="228" y="112" text-anchor="middle" font-size="24" font-weight="800" fill="#b91c1c">?</text>' +
    kid(358, 192, '#15803d', [334, 140]) +
    '<line x1="336" y1="132" x2="326" y2="190" stroke="#334155" stroke-width="3" stroke-linecap="round"/><path d="M340 142 L332 144 L326 184 Z" fill="#7c3aed" stroke="#7c3aed" stroke-width="3" stroke-linejoin="round"/>', 220);

  /* ---- Bar figure for b7db-a1: washed part 88 (solid), missing part 132 (dashed); the total is not printed ---- */
  var picWashCompare = pic(
    '<g transform="translate(16 46)">' + tapHand(0, 0) + '</g>' +
    T(180, 40, 'Đã rửa: 6 phút', 'Washed: 6 min', { size: 21, weight: 700, fill: BLUE }) +
    '<rect x="140" y="82" width="88" height="24" fill="#0284c7" stroke="#0284c7" stroke-width="2"/>' +
    '<rect x="228" y="82" width="132" height="24" fill="none" stroke="#b91c1c" stroke-width="2" stroke-dasharray="7 5"/>' +
    T(294, 136, 'Còn thiếu: ?', 'Still needed: ?', { size: 21, weight: 700, fill: RED }), 180);

  KL.registerLesson({
    id: 'b7-dog-bite',
    version: 2,
    minutes: 30,
    summary: q(
      'Chó vẫy đuôi có phải lúc nào cũng đang vui, và vì sao một vết chó cào nhỏ vẫn cần đi khám ngay?',
      'Does a wagging tail always mean a dog is happy, and why does even a small scratch need a doctor?'
    ),

    terms: [
      { vi: 'tập tính bảo vệ', en: 'guarding behaviour', note: q('tập tính giữ lãnh thổ, thức ăn hoặc con non', 'protecting territory, food, or young') },
      { vi: 'tín hiệu cơ thể', en: 'body language', note: q('tư thế tai, đuôi, thân, ánh mắt báo trạng thái của chó', 'ear, tail, body and eye cues showing a dog\'s state') },
      { vi: 'bệnh dại', en: 'rabies', note: q('bệnh do virus lây qua nước bọt động vật mang mầm bệnh', 'viral disease spread through saliva of infected animals') },
      { vi: 'tiêm phòng sau phơi nhiễm', en: 'post-exposure vaccination', note: q('tiêm vắc-xin dại kịp thời sau khi bị cắn hoặc cào xước', 'timely rabies vaccine after a bite or scratch') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Nhi Hà Nội', verified: '2026-12-21',
        title: q('Sơ cứu khi trẻ bị chó, mèo cắn (BV Nhi Hà Nội)', 'First aid after a dog or cat bite (Hanoi Children\'s Hospital, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=TcgmuYqIe84' },
      { kind: 'video', lang: 'vi', source: 'VTV5', verified: '2026-12-21',
        title: q('Phòng, chống bệnh dại trên chó, mèo (VTV5)', 'Preventing rabies in dogs and cats (VTV5, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=cz1lnujLUGo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Đọc ngôn ngữ cơ thể chó (tiếng Anh)', 'Reading dog body language for kids'), url: search('dog body language bite prevention for kids AVMA') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phòng chống bệnh dại WHO (tiếng Anh)', 'WHO rabies prevention explained'), url: search('WHO rabies prevention wash wound 15 minutes') }
    ],

    steps: {
      /* 1. HOOK ----------------------------------------------------------- */
      hook: {
        scenario: q(
          'Con đi bộ ngang cổng nhà hàng xóm. Một con chó đứng sát cổng, thân căng cứng, nhìn chằm chằm, đuôi giơ cao và vẫy nhanh từng nhịp ngắn.',
          'You walk past a neighbour\'s gate. A dog stands close inside, body stiff, staring hard, tail held high and wagging in tight quick strokes.'
        ),
        figure: {
          svg: picHook,
          alt: q('Con chó đứng sau cổng sắt, thân căng cứng, đuôi giơ cao, bên cạnh có dấu hỏi.', 'A dog behind a gate with a stiff body and high tail, next to a question mark.')
        },
        prompt: q('Con nên hiểu tín hiệu này và làm gì?', 'How should you read this signal and act?'),
        options: [
          { text: q('Chó đang vẫy đuôi chào nên con đứng sát cổng đưa tay ngửi', 'It is wagging to greet you, so hold your hand at the gate') },
          { text: q('Chó chỉ đang đùa vui, con cứ chạy thật nhanh qua cổng', 'It is only feeling playful, so sprint quickly past the gate') },
          { text: q('Chó đang căng thẳng canh giữ cổng, con nên đi vòng xa', 'It is tense and guarding the gate, so walk well around it') },
          { text: q('Chó chưa sủa to nên cứ đứng sát hàng rào nhìn kỹ thêm', 'It is not barking loudly, so stand close by the fence') }
        ],
        answer: 2,
        reveal: q(
          'Vẫy đuôi không đồng nghĩa với thân thiện. Đuôi giơ cao vẫy cứng kèm thân căng và ánh nhìn chằm chằm cho thấy chó đang cảnh giác bảo vệ cổng; đi vòng xa là lựa chọn an toàn.',
          'Tail wagging does not always mean friendliness. A high stiff wag with a tense body and fixed stare signals yard defence; walking around keeps you safe.'
        )
      },

      /* 2. EXPLORE -------------------------------------------------------- */
      explore: {
        intro: q(
          'Bấm chọn từng tình huống để so sánh góc tai, góc đuôi, tư thế chó và vùng bảo vệ, rồi chọn cách ứng xử an toàn nhất.',
          'Tap each situation to compare the dog\'s ear angle, tail angle, posture and guard zone, then pick the safest response.'
        ),
        widget: 'b7-dog-bite/dog-signals',
        tasks: [
          {
            id: 'task-compare-signals',
            auto: true,
            text: q('Mở lần lượt **Đuôi vẫy cứng** và **Thả lỏng có chủ** để so sánh sự thay đổi của tai và đuôi chó.', 'Open **Stiff high wag** and **Calm with owner** in turn to compare how the dog\'s ears and tail change.')
          },
          {
            id: 'task-approaching',
            auto: true,
            text: q('Mở tình huống **Chó lạ tiến sát** và chọn cách ứng xử an toàn nhất trên lối đi.', 'Open **Dog approaching** and pick the safest response on the footpath.')
          }
        ]
      },

      /* 3. WHY ------------------------------------------------------------ */
      why: {
        blocks: [
          {
            type: 'text',
            text: q(
              'Phần lớn vụ chó cắn không phải vì "chó dữ", mà vì ta vô tình chạm vào tập tính tự vệ bẩm sinh của chó.',
              'Most dog bites happen not because a dog is "mean", but because we accidentally trigger its innate defensive instincts.'
            )
          },
          {
            type: 'chain',
            title: q('Đọc tập tính và tín hiệu cơ thể của chó', 'Reading guarding instincts and body signals'),
            items: [
              {
                svg: picGuard,
                alt: q('Hai khung hình: chó giữ bát ăn và chó giữ cổng sân có vòng nét đứt chỉ vùng bảo vệ.', 'Two panels showing a dog guarding its food bowl and a dog guarding its yard gate with dashed guard zones.'),
                text: q('Chó có tập tính bẩm sinh bảo vệ lãnh thổ, thức ăn và đàn con khi thấy bị xâm phạm.', 'Dogs have innate guarding instincts for territory, food and puppies when crowded.')
              },
              {
                svg: picSignals,
                alt: q('So sánh hai khung: chó căng thẳng tai dựng đuôi cao và chó thả lỏng tai mềm đuôi hạ.', 'Two panels comparing a tense alert dog with upright ears and high tail against a relaxed dog.'),
                text: q('Đọc cả cơ thể: thân cứng, tai căng hoặc cụp, mắt nhìn chằm chằm báo cần tránh xa.', 'Read the whole body: stiff stance, tense or flat ears and a fixed stare warn you away.')
              },
              {
                svg: picStandStill,
                alt: q('Bạn nhỏ đứng yên trước con chó, tay buông sát người; mũi tên chỉ hướng lùi ra xa chó.', 'A child stands still before a dog, arms down; an arrow points away from the dog.'),
                text: q('Chó lạ tới gần: đứng yên, không nhìn thẳng vào mắt nó, rồi lùi chậm.', 'If a strange dog comes near: stand still, look away, then back off slowly.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b7db-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Ba bạn cùng nhìn một chú chó rồi ghi vào sổ. Bạn nào chỉ ghi điều mắt nhìn thấy, không đoán?', 'Three friends watch the same dog and take notes. Whose note records only what was seen, with no guessing?'),
              options: [
              { text: q('Chó nằm úp, đuôi ép sát bụng, mắt liếc sang bên', 'It lies flat, tail tucked in, eyes glancing sideways'), correct: true, feedback: q('Đúng. Dáng nằm, đuôi và hướng mắt là thứ ai nhìn cũng thấy và kiểm lại được.', 'Right. Posture, tail and gaze are things anyone can see and check.') },
              { text: q('Chó buồn vì sáng nay chủ quên cho nó ăn sáng', 'It is sad because its owner forgot breakfast today'), feedback: q('"Buồn" và "chủ quên" là lời đoán. Bạn này chưa ghi dáng thân, tai hay đuôi.', '"Sad" and "forgot" are guesses. This note says nothing about posture, ears or tail.') },
              { text: q('Chó ghét người lạ nên mới nằm yên một chỗ thế', 'It hates strangers, so it just lies still in one spot'), feedback: q('"Nằm yên" là quan sát, nhưng "ghét người lạ" là lời đoán thêm vào.', '"Lies still" is an observation, but "hates strangers" is an added guess.') }
            ],
              explain: q('Ghi dáng thân, tai, đuôi, mắt trước rồi mới đoán tâm trạng. Lời đoán có thể sai; điều quan sát được thì kiểm lại được.', 'Note posture, ears, tail and eyes first, then guess the mood. A guess can be wrong; an observation can be checked.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b7db-c2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Sau tiếng sấm lớn, chú chó nhà run rẩy chui vào gầm bàn và cụp tai sát đầu. Việc đầu tiên con nên làm là gì?', 'After loud thunder, the family dog trembles under a table with ears pressed flat. What should you do first?'),
              options: [
              { text: q('Ngồi sát bên, vuốt lưng để nó biết có con ở cạnh', 'Sit close and stroke its back so it knows you are there'), feedback: q('Con có ý tốt, nhưng chó đang hoảng dễ thấy bị dồn vào góc và đớp để tự vệ.', 'You mean well, but a frightened dog can feel cornered and snap to protect itself.') },
              { text: q('Ngồi xa một chút, nói khẽ, để nó tự ra khi muốn', 'Sit well back, speak softly, let it come out by itself'), correct: true, feedback: q('Đúng. Chó cần chỗ trốn và thời gian. Con báo người lớn biết chó đang sợ sấm nữa nhé.', 'Right. The dog needs its hiding place and time. Also tell an adult that thunder scares it.') },
              { text: q('Đưa đồ ăn tận miệng để nó quên tiếng sấm vừa rồi', 'Hold food to its mouth so it forgets the loud thunder'), feedback: q('Thò tay vào chỗ chó đang trốn dễ làm nó giật mình, kể cả khi tay cầm đồ ăn.', 'Reaching into its hiding place can startle it, even with food in your hand.') }
            ],
              explain: q('Chó đang sợ, đau hoặc ngủ dễ phản ứng tự vệ. Cho nó khoảng trống và báo người lớn.', 'A dog that is scared, hurt or asleep may defend itself. Give it space and tell an adult.')
            }
          },
          {
            type: 'chain',
            title: q('Phòng bệnh dại khi bị cắn, cào và khi nuôi chó', 'Preventing rabies after a bite or scratch and as an owner'),
            items: [
              {
                svg: picWash15,
                alt: q('Vòi nước chảy lên bàn tay, bên cạnh là bánh xà phòng có bọt.', 'A tap running over a hand, with a foamy bar of soap beside it.'),
                text: q('Virus dại lây qua nước bọt; WHO khuyên báo người lớn rửa kỹ với xà phòng ít nhất 15 phút.', 'Rabies spreads via saliva; WHO advises telling an adult to wash with soap for at least 15 minutes.')
              },
              {
                svg: picClinic,
                alt: q('Trái: đến cơ sở y tế để bác sĩ khám. Phải: dấu gạch chéo không đắp lá, tránh mẹo vặt.', 'Left: visit a clinic for a doctor\'s care. Right: crossed out folk paste and tips.'),
                text: q('Đi khám ngay để bác sĩ quyết định việc tiêm phòng; không đắp lá, không theo mẹo.', 'See a doctor at once to decide on shots; no leaf pastes, no folk tips.')
              },
              {
                svg: picVaccine,
                alt: q('Chó thả lỏng kèm bảng nhắc tiêm phòng dại định kỳ theo lịch thú y.', 'Relaxed dog beside a reminder for routine rabies vaccination on a vet schedule.'),
                text: q('Quy định thú y yêu cầu tiêm phòng dại cho chó, mèo hằng năm.', 'Veterinary rules require yearly rabies shots for dogs and cats.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              '**Ngộ nhận:** "Chỉ chó hoang mới có thể truyền bệnh dại." Thực tế, WHO và Bộ Y tế nêu bất kỳ con chó nào chưa tiêm phòng dại đầy đủ đều có nguy cơ mang virus, kể cả chó nuôi trong nhà.',
              '**Myth:** "Only stray dogs can spread rabies." In fact, WHO and the Ministry of Health note that any unvaccinated dog can carry the virus, including household pets.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Bị chó cắn hay cào, con **báo người lớn ngay**, không tự xử lí một mình. Chảy máu nhiều: gọi **115** hoặc **112**.',
              'If bitten or scratched, **tell an adult at once**; do not handle it alone. For severe bleeding, call **115** or toll-free **112**.'
            )
          }
        ]
      },

      /* 4. SUMMARY -------------------------------------------------------- */
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Ba cột: 1. Đọc cả cơ thể con chó; 2. Tránh: bạn nhỏ đứng yên rồi lùi chậm; 3. Xử lí: rửa tay dưới vòi nước và đi khám.', 'Three columns: 1. Read the dog\'s whole body; 2. Avoid: a child stands still, then backs off; 3. Act: wash under a tap and see a doctor.'),
          caption: q('Ba bước an toàn khi gặp chó.', 'Three steps to stay safe around dogs.')
        },
        keyPoints: [
          { svg: picGuard, alt: q('Chó giữ bát ăn và cổng sân.', 'Dog guarding food bowl and gate.'), text: q('Chó bảo vệ lãnh thổ, thức ăn và con non theo bản năng.', 'Dogs guard territory, food and puppies by instinct.') },
          { svg: picSignals, alt: q('Chó căng thẳng và chó thả lỏng.', 'Tense dog and relaxed dog.'), text: q('Vẫy đuôi không hẳn là vui; hãy nhìn cả thân, tai, mắt.', 'A wagging tail is not always friendly; read the whole body.') },
          { svg: picStandStill, alt: q('Đứng yên và lùi chậm.', 'Standing still and backing away.'), text: q('Phản ứng bình tĩnh giúp giảm kích thích khi gặp chó lạ.', 'A calm reaction reduces triggers around unfamiliar dogs.') },
          { svg: picClinic, alt: q('Cơ sở y tế và tránh mẹo vặt.', 'Health clinic and avoiding folk tips.'), text: q('Bệnh dại do virus, lây qua nước bọt của con vật mang bệnh.', 'Rabies is a virus spread through an infected animal\'s saliva.') },
          { svg: picVaccine, alt: q('Tiêm phòng dại định kỳ cho chó.', 'Routine rabies vaccination for dogs.'), text: q('Người nuôi chó cần giữ lịch tiêm phòng dại đều đặn.', 'Dog owners must keep rabies vaccinations up to date.') }
        ],
        links: [
          {
            lesson: 'b7-responses',
            note: q('Bài trước dạy tập tính là gì, bẩm sinh và học được; bài này dùng điều đó để đoán khi nào chó sắp cắn.', 'The previous lesson explained innate and learned behaviour; this lesson uses it to read when a dog may bite.')
          },
          {
            lesson: 'b6-viruses',
            note: q('Ôn lại bệnh do virus và vai trò của vắc-xin trong phòng bệnh truyền nhiễm như bệnh dại.', 'Review viral diseases and how vaccines help prevent infections such as rabies.')
          },
          {
            lesson: 's3-pet-food',
            note: q('Kết hợp chăm sóc dinh dưỡng và tiêm phòng định kỳ khi nuôi thú cưng có trách nhiệm.', 'Combine proper pet nutrition with regular vaccination for responsible pet care.')
          }
        ]
      },

      /* 5. PRACTICE ------------------------------------------------------- */
      practice: {
        questions: [
          {
            id: 'b7db-p1',
            type: 'classify',
            kind: 'explain',
            prompt: q('Xếp mỗi dấu hiệu của chó vào nhóm ứng xử phù hợp.', 'Sort each dog signal into the right safety group.'),
            buckets: [
              { id: 'space', label: q('Giữ khoảng cách', 'Keep your distance') },
              { id: 'ask', label: q('Hỏi chủ trước khi lại gần', 'Ask owner before greeting') }
            ],
            items: [
              { text: q('Đang ngủ say trên thảm trong góc yên tĩnh', 'Fast asleep on a mat in a quiet corner'), bucket: 'space', feedback: q('Không đánh thức chó đang ngủ vì chó dễ giật mình và phản xạ tự vệ.', 'Do not wake a sleeping dog; it may startle into a defensive snap.') },
              { text: q('Nằm co mình dưới gầm ghế, tai cụp, liếm môi liên tục', 'Tucked under a chair, ears flat, licking its lips'), bucket: 'space', feedback: q('Đó là dấu hiệu căng thẳng và lo sợ, cần giữ khoảng cách.', 'These are stress and fear cues; give the dog space.') },
              { text: q('Nằm cạnh chủ, ngậm chặt đồ chơi, gầm nhẹ khi có người lại gần', 'Lying by its owner, toy held tight, low growl as people near'), bucket: 'space', feedback: q('Chó đang giữ đồ chơi và phát tín hiệu cảnh báo, hãy lùi ra.', 'The dog is guarding its toy and warning you to step back.') },
              { text: q('Đứng thả lỏng, tai mềm, chủ đang giữ dây và mời làm quen', 'Loose stance, soft ears, owner on leash invites greeting'), bucket: 'ask', feedback: q('Dù chó thả lỏng, vẫn phải hỏi chủ trước rồi để chó tự ngửi tay.', 'Even when relaxed, always ask the owner first and let it sniff.') },
              { text: q('Đi chậm cạnh chủ ngoài công viên, thân mềm, không gồng cứng', 'Walking calmly by its owner in the park, soft loose body'), bucket: 'ask', feedback: q('Tín hiệu thân thiện, nhưng nguyên tắc vẫn là hỏi phép chủ trước.', 'Friendly cues, yet the rule is still to ask the owner first.') },
              { text: q('Chó lạ chạy rông một mình không có người lớn dắt bên cạnh', 'Unfamiliar dog roaming alone with no adult nearby'), bucket: 'space', feedback: q('Không lại gần chó lạ không có chủ dắt; hãy giữ khoảng cách an toàn.', 'Never approach an unfamiliar dog without its owner; keep a safe distance.') }
            ],
            explain: q('Chỉ cân nhắc làm quen (sau khi hỏi chủ) khi cả cơ thể chó thả lỏng và chó không đang ăn, ngủ, sợ hãi hay giữ đồ.', 'Only consider greeting (after asking the owner) when the whole body is relaxed and the dog is not eating, sleeping, scared or guarding items.')
          },
          {
            id: 'b7db-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Minh nói: "Gặp chó lạ đuổi theo xe đạp thì đạp thật nhanh hoặc bỏ xe chạy nước rút là thoát ngay." Minh sai ở đâu?', 'Minh says: "If a stray dog chases your bike, pedal as fast as you can or sprint away to escape." Where is Minh wrong?'),
            options: [
              {
                text: q('Chạy nhanh càng kích thích tập tính săn đuổi của chó mạnh hơn', 'Fast motion triggers a dog\'s chasing instinct even more'),
                correct: true,
                feedback: q('Đúng. Chó có bản năng đuổi vật chuyển động nhanh; dừng sát lề đường, tránh xe chạy, giữ xe đạp làm vật chắn sẽ an toàn hơn.', 'Right. Dogs instinctively chase fast-moving targets; stopping at the roadside, clear of traffic, with the bike between you is safer.')
              },
              {
                text: q('Chó lạ ngoài đường chỉ chạy theo người đi bộ chứ không đuổi xe', 'Stray dogs on the road only follow walkers, never bicycles'),
                feedback: q('Thực tế nhiều con chó rất dễ bị kích thích bởi bánh xe quay nhanh.', 'In reality, spinning wheels and fast movement often trigger chasing.')
              },
              {
                text: q('Minh đúng, chỉ cần vừa đạp thật nhanh vừa bấm chuông liên tục', 'Minh is right, just pedal faster and ring the bell nonstop'),
                feedback: q('Đạp nhanh kèm tiếng động lớn càng làm chó kích động và đuổi sát hơn.', 'Speeding up with loud noises excites the dog and keeps it chasing.')
              }
            ],
            explain: q('Hiểu tập tính đuổi vật chạy giúp con bình tĩnh dừng sát lề đường, giữ xe đạp làm vật chắn thay vì chạy hoảng loạn.', 'Knowing the chase instinct helps you stop calmly at the roadside with your bike between you instead of panicking.')
          },
          {
            id: 'b7db-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Chủ chó đã đồng ý cho con làm quen chú chó thả lỏng. Nếu con cúi sát mặt và vỗ thẳng lên đỉnh đầu chó, điều gì dễ xảy ra?', 'The owner lets you greet their relaxed dog. What may happen if you lean over its face and pat straight down on top of its head?'),
            options: [
              { text: q('Chó dễ thấy bị đe doạ bất ngờ và phản xạ tự vệ dù vốn hiền', 'It may feel threatened suddenly and snap even if gentle'), correct: true, feedback: q('Đúng. Từ dưới nhìn lên, một khuôn mặt cúi sát và bàn tay hạ từ trên cao dễ làm chó thấy bị đe doạ.', 'Right. From below, a face leaning in and a hand coming down can feel like a threat.') },
              { text: q('Chó chắc chắn thích ngay vì vỗ đỉnh đầu là cách chào quen nhất', 'It will surely love that since head pats are most familiar'), feedback: q('Cúi sát mặt và đưa tay từ trên cao xuống dễ khiến chó cảm thấy bị lấn áp.', 'Leaning over its face and reaching from above can feel threatening to a dog.') },
              { text: q('Chó đang đi cùng chủ nên sẽ không khó chịu khi bị vỗ đầu', 'With its owner beside it, a pat on the head will not bother it'), feedback: q('Có chủ bên cạnh, chó vẫn có thể giật mình khi bị chạm bất ngờ từ trên xuống.', 'Even beside its owner, a dog can be startled by a sudden touch from above.') }
            ],
            explain: q('Chó hiền vẫn có thể đớp khi giật mình. Cách chạm và hướng bàn tay quan trọng không kém tính nết của chó.', 'A gentle dog may still snap when startled. How you reach matters as much as its nature.')
            },
          {
            id: 'b7db-p4',
            type: 'order',
            kind: 'real-world',
            prompt: q('Con muốn làm quen một chú chó đi cạnh chủ. Xếp 4 việc theo thứ tự an toàn.', 'You want to meet a dog walking beside its owner. Put these 4 actions in a safe order.'),
            items: [
              { text: q('Đứng từ xa, nhìn cả thân, tai và đuôi chó', 'From a distance, look at its body, ears and tail') },
              { text: q('Thấy chó thả lỏng, xin phép người lớn và chủ chó', 'If it looks relaxed, ask your adult and the owner') },
              { text: q('Đứng hơi nghiêng, chờ chó tự bước tới ngửi', 'Stand slightly sideways and wait for it to come and sniff') },
              { text: q('Vuốt nhẹ vai, rồi dừng tay xem chó có muốn nữa không', 'Stroke its shoulder, then pause to see if it wants more') }
            ],
            wrongFeedback: q('Việc nào làm được khi còn đứng xa? Việc nào chỉ làm khi chó đã tự bước tới?', 'Which action can be done from far away? Which one only after the dog has come to you?'),
            explain: q('Nhìn trước, xin phép sau, để chó chọn có lại gần hay không, cuối cùng mới chạm. Ở bước nào chó cứng người hay quay đi thì dừng lại.', 'Look first, then ask, let the dog choose to come, and touch last. If it stiffens or turns away at any step, stop.')
            },
          {
            id: 'b7db-p5',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Đầu gối con có vết trầy rớm máu từ sáng. Chiều về, một con chó hàng xóm chưa rõ lịch tiêm lại liếm đúng chỗ trầy đó. Con nên làm gì đầu tiên?', 'Your knee has a scraped cut from morning. Later, a neighbour\'s dog with unknown vaccine status licks that scrape. What should you do first?'),
            options: [
              {
                text: q('Báo người lớn rửa kỹ xà phòng và đi khám ngay, không chờ', 'Tell an adult, wash well with soap, see a doctor at once'),
                correct: true,
                feedback: q('Đúng. Nước bọt chạm vào vết trầy hở vẫn có nguy cơ lây bệnh dại; không chờ xem chó có ốm không.', 'Right. Saliva on broken skin can still transmit rabies; do not wait to see if the dog gets sick.')
              },
              {
                text: q('Rửa qua nước ấm rồi chờ 10 ngày xem chó có biểu hiện ốm', 'Rinse with warm water and wait 10 days to watch the dog'),
                feedback: q('Bộ Y tế khuyến cáo không chờ theo dõi chó rồi mới đi khám, vì bệnh dại cần xử lí y tế kịp thời.', 'Health guidance warns never to delay medical care while waiting to observe the animal.')
              },
              {
                text: q('Dán băng cá nhân kín vết trầy vì chó chỉ liếm chứ không cắn', 'Put a bandage on the scrape since it only licked, not bit'),
                feedback: q('WHO xếp trường hợp nước bọt chạm vào da trầy xước vào diện phơi nhiễm cần rửa kỹ và khám bác sĩ.', 'WHO classifies saliva on broken skin as an exposure that still requires thorough washing and clinic care.')
              }
            ],
            explain: q('Virus dại có trong nước bọt; mọi vết cắn, cào hoặc vết trầy hở bị liếm đều cần báo người lớn rửa kỹ và đi khám ngay.', 'Rabies virus travels in saliva; any bite, scratch or lick on broken skin requires telling an adult to wash well and visit a clinic immediately.')
          }
        ]
      },

      /* 6. APPLY ---------------------------------------------------------- */
      apply: {
        intro: q('Vận dụng hiểu biết về tập tính chó và khuyến cáo của WHO, Bộ Y tế vào ba tình huống thực tế.', 'Apply dog behaviour and WHO / Ministry of Health guidance to three real situations.'),
        questions: [
          {
            id: 'b7db-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: picWashCompare,
              alt: q('Thanh thời gian rửa vết xước: phần đã rửa 6 phút tô đậm, phần còn thiếu viền nét đứt có dấu hỏi.', 'Washing-time bar: 6 minutes done is solid, the part still needed is dashed with a question mark.')
            },
            prompt: q('Con bị chó cào xước tay. Người lớn rửa bằng xà phòng dưới vòi nước từ 17:52, đến 17:58 định dừng. Theo mốc của WHO, còn phải rửa thêm ít nhất bao lâu?', 'A dog scratched your hand. An adult began washing it with soap under running water at 17:52 and wants to stop at 17:58. By the WHO minimum, how much longer is needed?'),
            options: [
              { text: q('Thêm 9 phút nữa, rồi đi khám ngay', '9 more minutes, then see a doctor now'), correct: true, feedback: q('Đúng. Mới rửa 6 phút, mốc tối thiểu là 15 phút: 15 − 6 = 9. Rửa xong đi khám ngay, dù vết nhỏ.', 'Right. Only 6 minutes so far and the minimum is 15: 15 − 6 = 9. Then see a doctor at once, even for a small scratch.') },
              { text: q('Thêm 6 phút nữa, rồi đi khám ngay', '6 more minutes, then see a doctor now'), feedback: q('6 phút là thời gian đã rửa. Con lấy mốc tối thiểu trừ đi số phút đã rửa.', '6 minutes is the time already spent. Subtract it from the minimum time.') },
              { text: q('Không cần thêm, chỉ cần đi khám ngay', 'No more washing, just see a doctor now'), feedback: q('Đi khám ngay là đúng, nhưng rửa chưa đủ thì nước bọt có virus có thể còn trong vết xước.', 'Seeing a doctor is right, but with too little washing, saliva with virus may remain in the scratch.') }
            ],
            explain: q('Từ 17:52 đến 17:58 là 6 phút; 15 − 6 = 9 phút. Rửa đủ rồi vẫn phải đi khám ngay, không đợi xem chó có ốm không.', 'From 17:52 to 17:58 is 6 minutes; 15 − 6 = 9 minutes. After washing, still see a doctor at once; do not wait to see if the dog gets sick.')
            },
          {
            id: 'b7db-a2',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: q('Trước kia: một người giơ gậy trêu chó. Hôm nay: con cầm ô dài đi ngang cổng, có dấu hỏi cạnh chú chó.', 'Before: a person teases a dog with a raised stick. Today: you pass the gate with a long umbrella, a question mark beside the dog.')
            },
            prompt: q('Một chú chó từng bị trêu bằng gậy, nay cứ thấy người cầm gậy là sủa dữ. Hôm nay con cầm chiếc ô dài đi ngang. Điều gì dễ xảy ra?', 'A dog was once teased with a stick and now barks fiercely at anyone holding one. Today you walk past with a long umbrella. What is likely?'),
            options: [
              { text: q('Chó có thể sủa dữ vì chiếc ô dài giống cây gậy', 'It may bark fiercely, as the umbrella looks like a stick'), correct: true, feedback: q('Đúng. Điều học được có thể lan sang vật trông giống. Con hạ ô xuống và đi vòng xa.', 'Right. A learned reaction can spread to look-alike things. Lower the umbrella and walk well around.') },
              { text: q('Chó sẽ nằm yên vì nó chỉ nhớ đúng cây gậy cũ', 'It will lie still, as it recalls only that one old stick'), feedback: q('Chó phản ứng với hình dáng dài và cách cầm, không cần đúng cây gậy cũ.', 'The dog reacts to the long shape and how it is held, not only to that one stick.') },
              { text: q('Chó vẫn sủa như với mọi người, vì đó là bẩm sinh', 'It barks as at everyone, since this reaction is inborn'), feedback: q('Đề nói chó sủa dữ từ khi bị trêu. Phản ứng này do trải nghiệm mà có, không phải bẩm sinh.', 'The dog began this after being teased. The reaction came from experience, not birth.') }
            ],
            explain: q('Đây là tập tính học được: trải nghiệm xấu với cây gậy làm chó cảnh giác với cả vật giống gậy. Đi vòng xa, không giơ hay vung vật dài.', 'This is learned behaviour: a bad experience with a stick makes the dog wary of stick-like things. Walk well around and do not raise or wave long objects.')
            },
          {
            id: 'b7db-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Sổ tiêm ghi chú chó nhà con tiêm phòng dại lần gần nhất cách đây 15 tháng. Con nên nhắc bố mẹ điều gì?', 'Your dog\'s vaccine card shows its last rabies shot was 15 months ago. What should you remind your parents?'),
            options: [
              { text: q('Đưa chó đi tiêm nhắc vì đã quá mốc 12 tháng rồi', 'Get a rabies booster soon as it is past 12 months'), correct: true, feedback: q('Đúng. 15 tháng đã vượt mốc 12 tháng; tiêm phòng dại hằng năm bảo vệ cả chó lẫn gia đình.', 'Right. 15 months is past the 12-month mark; yearly vaccination protects both the dog and your family.') },
              { text: q('Không cần tiêm nữa vì một mũi lúc nhỏ đủ cả đời', 'No booster: one puppy shot protects it for life'), feedback: q('Vắc-xin dại cho chó cần tiêm nhắc hằng năm; bảo vệ giảm dần theo thời gian.', 'Dogs need a rabies booster every year; protection fades over time.') },
              { text: q('Chỉ đưa đi tiêm lại khi chó có dấu hiệu ốm mệt', 'Only vaccinate again if the dog seems sick or weak'), feedback: q('Vắc-xin dùng để phòng bệnh trước cho chó khoẻ mạnh, không đợi đến khi chó ốm mới tiêm.', 'Vaccines prevent disease in healthy dogs before exposure, never after illness starts.') }
            ],
            explain: q('WHO ước tính chó là nguồn lây tới 99% ca bệnh dại ở người; tiêm phòng dại hằng năm cho chó là cách phòng ngừa tận gốc.', 'WHO estimates dogs account for up to 99% of human rabies cases; annual dog vaccination prevents the disease at its source.')
          }
        ],
        mission: q(
          '**Cùng bố mẹ kiểm tra quanh nhà:** nếu nhà có nuôi chó, mở sổ tiêm xem ngày tiêm phòng dại gần nhất đã quá 12 tháng chưa; nếu không nuôi, cùng bố mẹ ghi nhớ số **115** và **112** cùng cách đứng yên khi gặp chó lạ.',
          '**Home check with a parent:** if you have a dog, check its vaccine card to see if its last rabies shot is over 12 months old; otherwise review **115**, **112** and how to stand still near an unfamiliar dog.'
        )
      },

      /* 7. REVIEW --------------------------------------------------------- */
      review: {
        cards: [
          {
            id: 'r-guard',
            front: q('Vì sao một con chó nhà vốn hiền vẫn có thể cắn?', 'Why might even a gentle family dog bite?'),
            back: q('Vì tập tính bẩm sinh bảo vệ lãnh thổ, thức ăn, con non hoặc bị giật mình khi đang ngủ.', 'Because its innate instinct to guard territory, food or puppies is triggered, or it is startled awake.')
          },
          {
            id: 'r-tail',
            front: q('Chó vẫy đuôi có chắc chắn là đang thân thiện không?', 'Does a wagging tail always mean a dog is friendly?'),
            back: q('Không. Đuôi giơ cao vẫy cứng kèm thân căng, nhìn chằm chằm là dấu hiệu cảnh giác.', 'No. A high stiff wag with a tense body and hard stare signals tension.')
          },
          {
            id: 'r-still',
            front: q('Gặp chó lạ sủa và lại gần, nên làm gì thay vì chạy?', 'If an unfamiliar dog barks and nears you, what should you do instead of running?'),
            back: q('Đứng yên, tay sát người, tránh nhìn thẳng vào mắt chó rồi lùi chậm khi an toàn.', 'Stand still, arms down, avoid eye contact, then back away slowly when safe.')
          },
          {
            id: 'r-wash',
            front: q('Theo WHO, bước đầu sau khi bị chó cắn hoặc cào xước là gì?', 'Per WHO, what is the first step after a dog bite or scratch?'),
            back: q('Báo người lớn ngay để rửa kỹ bằng nước sạch và xà phòng ít nhất 15 phút rồi đi khám.', 'Tell an adult right away to wash with soap and water for at least 15 minutes, then visit a clinic.')
          },
          {
            id: 'r-vaccine',
            front: q('Vì sao người nuôi chó phải tiêm phòng dại định kỳ hằng năm cho chó?', 'Why must dog owners vaccinate their dogs against rabies every year?'),
            back: q('Quy định thú y yêu cầu tiêm phòng dại cho chó, mèo hằng năm; việc này giúp chặn nguồn lây bệnh dại từ gốc.', 'Veterinary rules require yearly rabies shots for dogs and cats; this stops rabies at the source.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
