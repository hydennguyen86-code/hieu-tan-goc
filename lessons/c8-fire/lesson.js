/* KHTN 8: what fire needs and how it is put out. New lesson, 2026-12-26. Textbook used only for scope, terms and order; words, pictures and numbers are our own.
 * Safety rule of the whole lesson: a child warns, gets out, closes the door if safe, calls 114. Fighting a tiny fire is for trained adults with the exit behind them.
 * Sources, read 2026-12-26 (page text, or "extract" where only a search extract was seen):
 * - Fire is a fast oxidation giving light and heat; opening a door feeds a fire that is short of oxygen and can make it grow fast: NIST, Fire Dynamics,
 *   https://www.nist.gov/el/fire-research-division-73300/firegov-fire-service/fire-dynamics
 * - Water cools, spreads flammable liquid, conducts (power off first); CO2 displaces oxygen, never in a confined space with people there, solids may smoulder and relight; powder coats the
 *   fuel and interrupts the reaction: OSHA, Portable Fire Extinguishers, https://www.osha.gov/etools/evacuation-plans-procedures/emergency-standards/portable-extinguishers/about
 * - Which extinguisher for which fire, foam not for electrical fires, powder not for cooking oil: Surrey Fire and Rescue,
 *   https://www.surreycc.gov.uk/community/fire-and-rescue/businesses/equipment/extinguishers-and-fire-blankets ; Avon Fire & Rescue, https://www.avonfire.gov.uk/?p=805 ;
 *   London Fire Brigade GN08 (January 2025), https://www.london-fire.gov.uk/media/cnyexexn/hand-held-portable-firefighting-equipment-gn08.pdf
 * - Foam floats a layer over a burning liquid and cuts off oxygen: extract of https://explainthatstuff.com/fireextinguisher.html
 * - Burning oil: never water, it flashes to steam and throws the oil out; do not carry the pan; get everybody out: Nottinghamshire Fire and Rescue,
 *   https://www.notts-fire.gov.uk/news/warnings-issued-following-chip-pan-fire . Do not move the pan, stove off if safe, metal lid (not glass), out and 114 if it spreads: Hai Phong fire
 *   police in Bao Phap luat Viet Nam (23 March 2021), https://baophapluat.vn/cach-xu-ly-dau-mo-bung-chay-khi-nau-an-post386230.html . Lid stays on until cool, close the door on leaving:
 *   Tufts University (NFPA advice), https://publicsafety.tufts.edu/fire-safety/protocols-guides/campus/cooking-safety . Water sinks in oil: extract of
 *   https://www.scienceabc.com/eyeopeners/does-water-make-a-grease-fire-worse-why.html
 * - Checklist before anyone uses an extinguisher; not for young children: U.S. Fire Administration, https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/fire-extinguishers/
 * - A closed door slows smoke, heat and oxygen; about 3 minutes or less to get out: UL Fire Safety Research Institute,
 *   https://www.ul.com/news/ul-fire-safety-research-institute-introduces-close-your-door-help-save-lives , https://closeyourdoor.org/
 * - Carbon monoxide: colourless, odourless, toxic, from incomplete combustion: WHO guidelines on household fuel combustion (2014), ISBN 9789241548885; haemoglobin holds it about 245 times as
 *   strongly as oxygen, smoke from house fires: UK Health Security Agency, https://www.gov.uk/government/publications/carbon-monoxide-properties-incident-management-and-toxicology/carbon-monoxide-toxicological-overview
 * - Most fire deaths come from smoke, not burns: Cleveland Clinic, https://health.clevelandclinic.org/house-fires-why-there-is-danger-beyond-the-flames/
 * - What to tell 114: Ha Tinh portal (30 July 2026), https://hatinh.gov.vn/vi/bai-viet/huong-dan-bao-tin-chay-no-su-co-tai-nan
 * - 114 still works today; planned to join 113 (from quarter 3 or 1 August 2027, no final date approved): https://pccc.vn/ung-dung-bao-chay-114/ (23 August 2026),
 *   Phu Tho police (15 September 2026, plan 642/KH-BCA-V01), https://congan.phutho.gov.vn/article/DU-KIEN-LO-TRINH-TICH-HOP-3-SO-KHAN-CAP-113-114-32470-33 ,
 *   Soha (24 December 2026), https://soha.vn/tu-1-8-2027-du-kien-xoa-so-dau-so-115-goi-xe-cuu-thuong-nhu-goi-xe-cong-nghe-198261224181006922.htm . CHECK AGAIN in mid 2027.
 * The room size and the 15 % in the questions are made up and say so. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#475569', GREEN = '#15803d', RED = '#b91c1c', BLUE = '#1d4ed8';
  var WOOD = '#d6a77a', DARK = '#92400e', OIL = '#fde047', WATER = '#bfdbfe', STEEL = '#cbd5e1', SMOKE = '#94a3b8';
  /** no-break space between a number and its unit */
  function tie(s) { return s.replace(/(\d) (?=(?:m³|cm|kg|%)(?![\wÀ-ỹ]))/g, '$1\u00a0'); }
  function q(vi, en) { return { vi: tie(vi), en: tie(en) }; }
  function lab(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function rect(x, y, w, h, fill, stroke, cls) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="3"/>';
  }
  function line(d, color, w, fill, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function flame(x, y, k) {
    function n(a) { return a.map(function (v) { return +(v * k).toFixed(1); }).join(','); }
    return line('M' + x + ',' + y + ' c' + n([-24, 0, -28, -26, -12, -42]) + ' c' + n([0, 10, 6, 12, 8, 12]) + ' c' + n([-4, -18, 4, -32, 12, -40]) + ' c' + n([-2, 20, 20, 26, 18, 48]) + ' c' + n([-1, 14, -12, 22, -26, 22]) + ' Z', '#c2410c', 3, '#f97316', 'flame');
  }
  function logs(x, y) { return line('M' + (x - 44) + ',' + y + ' h88 M' + (x - 34) + ',' + (y - 14) + ' h68', DARK, 13); }
  function puff(x, y, k) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 26 * k + '" ry="' + 16 * k + '" fill="' + SMOKE + '" fill-opacity="0.75"/>'; }
  function man(x, y, color) { return '<circle cx="' + x + '" cy="' + (y - 50) + '" r="11" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + line('M' + x + ',' + (y - 38) + ' v20 l-10,18 M' + x + ',' + (y - 18) + ' l10,18 M' + (x - 14) + ',' + (y - 26) + ' h28', color || BLUE, 6); }
  function pan(x, y) { return line('M' + (x - 56) + ',' + y + ' v34 h112 v-34 M' + (x + 56) + ',' + (y + 8) + ' h40', INK, 6); }
  function bottle(x, y, fill) { return rect(x - 20, y - 70, 40, 70, fill, INK) + line('M' + x + ',' + (y - 72) + ' v-12 h24 l12,14', INK, 5); }

  /* ---------- burning ---------- */
  var burnPic = card(same(66, 70, 'C', INK, null, 34) + same(112, 68, '+', INK, null, 30) + same(168, 70, 'O₂', BLUE, null, 34) + arrow(208, 58, 262, 58, MUTED) + same(318, 70, 'CO₂', INK, null, 34) +
    lab(56, 104, 'than', 'coal', MUTED) + lab(174, 104, 'khí trời', 'from air', MUTED) + lab(318, 104, 'chất mới', 'new', MUTED) + flame(134, 200, 0.8) + arrow(180, 180, 224, 180, RED) + lab(234, 188, 'nhiệt, sáng', 'heat, light', RED, 'start'), 220);
  var triPic = card(line('M130,172 H270', RED, 11, null, 'side') + line('M122,160 L192,38', RED, 11, null, 'side') + line('M208,38 L278,160', RED, 11, null, 'side') + flame(200, 158, 0.95) +
    lab(200, 204, 'Chất cháy', 'Fuel') + same(76, 92, 'O₂', BLUE, null, 26) + lab(322, 92, 'Nhiệt', 'Heat'), 236);
  var spreadPic = card(line('M40,150 H360', DARK, 22) + flame(98, 136, 1.1) + arrow(142, 104, 196, 124, RED) + arrow(142, 74, 246, 118, RED) + lab(292, 84, 'Nóng dần', 'Heats up', RED) + lab(98, 188, 'Đang cháy', 'Burning') + lab(288, 188, 'Sắp cháy', 'Next to burn'), 222);

  /* ---------- take one away ---------- */
  var gasPic = card(rect(40, 66, 76, 106, '#94a3b8', INK) + line('M78,64 v-24 h72 M58,40 h40', INK, 6) + line('M150,40 q50,0 50,60 q0,44 46,44', '#c2410c', 6) + line('M136,24 l28,32 M164,24 l-28,32', RED, 6) + rect(246, 128, 116, 44, STEEL, INK) + line('M268,122 h72', INK, 7) +
    lab(78, 206, 'Khoá van', 'Valve shut') + lab(304, 206, 'Hết gas', 'No gas left'), 240);
  var lidPic = card(rect(86, 104, 112, 30, OIL) + pan(142, 100) + line('M80,92 h124 M142,92 v-14', MUTED, 9) + arrow(40, 34, 92, 74, BLUE) + arrow(246, 34, 194, 74, BLUE) + same(290, 44, 'O₂', BLUE, null, 26) + lab(330, 112, 'Dầu còn', 'Oil still') + lab(330, 160, 'nóng', 'hot', RED) + lab(142, 172, 'Vung kín', 'Lid on'), 206);
  var coolPic = card(logs(110, 164) + line('M60,34 v34 M94,26 v34 M128,34 v34 M160,26 v34', BLUE, 6) + line('M86,124 q-10,-12 0,-24 M130,124 q10,-12 0,-24', MUTED, 4) + arrow(186, 118, 246, 92, RED) + lab(258, 86, 'Hơi nước', 'Steam', INK, 'start') + lab(258, 134, 'lấy nhiệt', 'takes heat', RED, 'start') + lab(110, 204, 'Gỗ nguội', 'Cool wood'), 238);

  /* ---------- water goes wrong ---------- */
  var oilPic = card(rect(60, 122, 112, 30, OIL) + rect(74, 140, 84, 11, '#60a5fa') + pan(116, 118) + flame(92, 116, 0.6) + flame(150, 116, 0.6) + arrow(204, 152, 170, 146, BLUE) + lab(214, 184, 'Nước chìm, sôi', 'Water sinks, boils', BLUE, null) +
    line('M108,84 q-8,-14 0,-30 M126,84 q8,-14 0,-30', MUTED, 5) + [[60, 50], [84, 28], [152, 26], [180, 50], [200, 84]].map(function (p) { return '<circle class="drop" cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="' + OIL + '" stroke="#c2410c" stroke-width="3"/>'; }).join('') + lab(236, 54, 'Dầu bắn ra', 'Oil flies out', RED, 'start'), 220);
  var shockPic = card(rect(286, 46, 84, 100, STEEL, INK) + flame(330, 128, 0.9) + line('M328,148 v24 h48', INK, 5) + man(56, 172) + line('M76,146 q100,-70 206,-50', '#60a5fa', 8) + line('M190,34 l-16,26 h20 l-14,26', '#ca8a04', 6) + lab(86, 38, 'Điện truyền', 'Current') + lab(330, 204, 'Còn điện', 'Live'), 238);

  /* ---------- extinguishers ---------- */
  var foamPic = card(bottle(62, 160, '#fef3c7') + rect(150, 120, 220, 38, OIL, INK) + [[166, 110], [194, 104], [222, 110], [250, 104], [278, 110], [306, 104], [334, 110], [354, 104]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="16" fill="#ffffff" stroke="' + MUTED + '" stroke-width="2"/>'; }).join('') + same(260, 58, 'O₂', BLUE, null, 26) + arrow(224, 48, 184, 78, BLUE) + arrow(296, 48, 336, 78, BLUE) + lab(62, 196, 'Bọt', 'Foam') + lab(260, 196, 'Lớp bọt phủ', 'A foam cover'), 230);
  var powderPic = card(bottle(62, 160, '#2563eb') + logs(268, 158) + [[214, 124], [232, 112], [250, 126], [268, 110], [286, 126], [304, 112], [322, 124], [242, 96], [294, 96], [268, 88]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="2"/>'; }).join('') + lab(62, 196, 'Bột', 'Powder') + lab(268, 196, 'Bột phủ kín', 'A powder coat') + lab(268, 50, 'Chặn phản ứng', 'Stops the reaction', RED), 230);
  var co2Pic = card(bottle(62, 160, '#1e293b') + rect(238, 82, 92, 62, '#334155', INK) + rect(248, 92, 72, 42, '#93c5fd') + line('M284,146 v14 M256,160 h56', '#334155', 6) + line('M108,96 q50,10 112,-6 M108,108 q50,26 112,20', SMOKE, 7) + same(164, 74, 'CO₂', INK, null, 26) + arrow(338, 70, 368, 36, BLUE) + same(318, 48, 'O₂', BLUE, null, 26) + same(62, 196, 'CO₂') + lab(284, 196, 'Đồ điện', 'Electrical'), 230);

  /* ---------- smoke and doors ---------- */
  var coPic = card('<ellipse cx="104" cy="92" rx="84" ry="54" fill="#fca5a5" stroke="' + RED + '" stroke-width="4"/>' + [[56, 78], [92, 62], [132, 66]].map(function (p) { return '<circle class="co" cx="' + p[0] + '" cy="' + p[1] + '" r="13" fill="' + INK + '"/>'; }).join('') + '<circle class="ox" cx="98" cy="116" r="13" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<circle cx="232" cy="56" r="13" fill="' + INK + '"/>' + same(254, 64, 'CO', INK, 'start', 24) + '<circle cx="232" cy="104" r="13" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="3"/>' + same(254, 112, 'O₂', BLUE, 'start', 24) + lab(104, 178, 'Hồng cầu', 'Red blood cell') + lab(298, 162, 'CO giữ chỗ', 'CO takes seats'), 212);
  function room(x, open) {
    return rect(x, 24, 172, 124, '#ffffff', INK) + flame(x + 58, 142, open ? 1.5 : 0.6) + (open ? line('M' + (x + 172) + ',74 v72', '#ffffff', 7) + line('M' + (x + 172) + ',74 l-34,10 v64', DARK, 5) : line('M' + (x + 172) + ',74 v72', DARK, 9));
  }
  var doorPic = card(room(12, false) + room(196, true) + arrow(392, 122, 350, 122, BLUE) + lab(98, 182, 'Cửa khép', 'Door shut') + lab(282, 182, 'Cửa mở', 'Door open') + same(326, 58, 'O₂', BLUE, null, 24), 216);
  var outPic = card(rect(14, 44, 136, 112, '#ffffff', INK) + flame(54, 152, 0.9) + puff(66, 66, 1) + line('M150,86 v68', DARK, 9) + man(206, 156) + arrow(232, 134, 270, 134, GREEN) + rect(284, 60, 96, 60, '#dcfce7', GREEN) + same(332, 101, '114', GREEN, null, 32) + lab(110, 190, 'Khép cửa', 'Close the door') + lab(306, 190, 'Ở ngoài, gọi', 'Call outside'), 224);

  /* ---------- summary, hook, questions ---------- */
  function box(x, y, w, h, fill, stroke, vi, en) { return rect(x, y, w, h, fill, stroke) + lab(x + w / 2, y + 28, vi, en); }
  var summaryPic = card(box(98, 12, 204, 62, '#ffedd5', RED, 'Lửa cần 3 thứ', 'Fire needs 3') + arrow(134, 80, 76, 110, MUTED) + arrow(212, 80, 214, 110, MUTED) + arrow(276, 80, 332, 110, MUTED) +
    box(8, 118, 138, 62, '#fef9c3', DARK, 'Chất cháy', 'Fuel') + rect(152, 118, 126, 62, WATER, BLUE) + same(215, 158, 'O₂', BLUE, null, 28) + box(284, 118, 108, 62, '#fee2e2', RED, 'Nhiệt', 'Heat') +
    arrow(77, 186, 77, 214, GREEN) + arrow(215, 186, 215, 214, GREEN) + arrow(338, 186, 338, 214, GREEN) + box(8, 222, 138, 62, '#ffffff', MUTED, 'Khoá gas', 'Gas off') + box(152, 222, 126, 62, '#ffffff', MUTED, 'Bọt, CO₂', 'Foam, CO₂') + box(284, 222, 108, 62, '#ffffff', MUTED, 'Nước', 'Water') +
    box(20, 306, 360, 62, '#dcfce7', GREEN, 'Báo, ra ngoài, gọi 114', 'Warn, get out, call 114'), 382);
  var hookPic = card(rect(14, 30, 190, 146, '#ffffff', INK) + flame(70, 170, 1.1) + puff(76, 58, 1.2) + puff(130, 52, 1) + line('M204,84 v88', '#ffffff', 8) + line('M204,84 l-34,10 v80', DARK, 5) + man(262, 176) + same(330, 118, '?', RED, null, 44), 200);
  /** one floor plan 116 wide: F = fire, P = person, gap in the bottom wall = exit */
  function plan(x, n, fx, fy, k, px, py, smoky) {
    return rect(x, 16, 116, 150, smoky ? '#cbd5e1' : '#ffffff', INK, 'plan') + (smoky ? puff(x + 34, 56, 0.9) + puff(x + 78, 78, 0.9) + puff(x + 40, 104, 0.9) : '') + line('M' + (x + 38) + ',166 h40', '#4ade80', 9, null, 'exit') +
      flame(fx, fy, k) + '<circle class="who" cx="' + px + '" cy="' + py + '" r="11" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="3"/>' + same(x + 58, 202, String(n), INK, null, 28);
  }
  var planPic = card(plan(12, 1, 70, 144, 0.7, 70, 46) + plan(142, 2, 200, 76, 0.7, 200, 134) + plan(272, 3, 360, 76, 0.7, 330, 140, true) + '<circle cx="46" cy="246" r="11" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="3"/>' + lab(66, 254, 'người', 'person', INK, 'start') + line('M206,246 h34', '#4ade80', 9) + lab(254, 254, 'cửa ra', 'way out', INK, 'start'), 288);
  var gasEqPic = card(rect(12, 14, 376, 104, '#dcfce7', GREEN) + lab(200, 42, 'Đủ oxygen', 'Enough oxygen', GREEN) + same(200, 102, 'C₃H₈ → CO₂, H₂O', INK, null, 26) +
    rect(12, 130, 376, 104, '#fee2e2', RED) + lab(200, 158, 'Thiếu oxygen', 'Too little oxygen', RED) + same(200, 218, '2C₃H₈ + 7O₂ → ?', INK, null, 26), 248);

  function mc(id, kind, place, prompt, correct, good, distractors, explain, figure) {
    var options = distractors.map(function (o) { return { text: o[0], feedback: o[1] }; });
    options.splice(place, 0, { text: correct, correct: true, feedback: good });
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options };
    if (figure) out.figure = figure;
    return out;
  }
  var triAlt = q('Tam giác lửa có ba cạnh là chất cháy, oxygen và nhiệt. Ngọn lửa ở giữa.', 'A fire triangle with three sides, fuel, oxygen and heat. The flame is in the middle.');
  var lidAlt = q('Chảo dầu đậy vung kín. Oxygen ở ngoài không vào được, dầu bên trong vẫn nóng.', 'A pan of oil with a tight lid. Oxygen outside cannot get in; the oil inside is still hot.');
  var oilAlt = q('Nước nằm dưới lớp dầu nóng, sôi thành hơi và hất các giọt dầu cháy ra ngoài.', 'Water lies under the hot oil, boils to steam and throws burning drops of oil out.');
  var co2Alt = q('Bình CO₂ phun vào máy tính. CO₂ đẩy oxygen ra xa.', 'A CO₂ extinguisher sprays a computer. The CO₂ pushes oxygen away.');
  var coAlt = q('Một hồng cầu có ba chỗ bị CO giữ, chỉ còn một chỗ chở oxygen.', 'A red blood cell with three seats taken by CO and only one carrying oxygen.');
  var outAlt = q('Phòng cháy đã khép cửa. Người ra ngoài rồi gọi 114.', 'The burning room has its door closed. The person is outside and calls 114.');

  KL.registerLesson({
    id: 'c8-fire', version: 1, minutes: 25,
    summary: q('Lửa là một phản ứng hoá học cần đủ ba thứ. Hiểu ba thứ ấy, con biết vì sao mỗi cách dập hợp với một loại cháy, và khi nào phải bỏ chạy.',
      'Fire is a chemical reaction that needs three things. Once you know them, you can see why each way of putting out a fire suits some fires only, and when to run.'),
    terms: [q('chất cháy', 'fuel'), q('tam giác lửa', 'fire triangle'), q('phản ứng toả nhiệt', 'exothermic reaction'), q('bình chữa cháy', 'fire extinguisher'), q('khí carbon monoxide', 'carbon monoxide')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hiệp hội PCCC & CNCH Việt Nam (VFRA)', verified: '2026-12-26', title: q('Kỹ năng thoát nạn khi có cháy ở nhà ống', 'How to escape a fire in a narrow town house'), url: 'https://www.youtube.com/watch?v=-CTvHWZEQCg' },
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-26', title: q('Ngộ độc khói sau cháy nhà', 'Smoke poisoning after a house fire'), url: 'https://www.youtube.com/watch?v=nuEeQ58pWPE' },
      { kind: 'video', lang: 'en', source: 'Fire Safety Research Institute', verified: '2026-12-26', title: q('Một cánh cửa tạo ra khác biệt lớn thế nào', 'See the dramatic difference a door can make'), url: 'https://www.youtube.com/watch?v=bSP03BE74WA' }
    ],
    steps: {
      hook: {
        scenario: q('Phòng khách nhà Hoà bốc cháy. Cả nhà đã chạy được ra ngoài. Hoà ra sau cùng, cánh cửa ngay bên tay. Khói đang cuộn ra.',
          'Hoa’s living room is on fire. Everyone has got out. Hoa is the last one, with the door right at hand. Smoke is rolling out.'),
        figure: { svg: hookPic, alt: q('Căn phòng đang cháy, cửa mở, Hoà vừa bước ra ngoài.', 'A burning room with its door open. Hoa has just stepped outside.') },
        prompt: q('Để cửa thế nào thì lửa lớn chậm hơn?', 'How should the door be left so that the fire grows more slowly?'),
        options: [{ text: q('Mở toang cho khói và hơi nóng thoát bớt', 'Wide open, to let smoke and heat out') }, { text: q('Khép lại sau lưng rồi đi tiếp', 'Closed behind Hoa, then keep going') }, { text: q('Thế nào cũng được, cửa không ảnh hưởng', 'Either way; the door makes no difference') }],
        answer: 1,
        reveal: q('Khép cửa lại. Khói có thoát ra, nhưng qua cửa mở, không khí mới cũng tràn vào nuôi lửa. Cửa khép giữ khói và lửa ở lại lâu hơn, cả nhà có thêm thời gian. Vậy lửa cần những gì, và bỏ đi thứ nào thì lửa tắt?',
          'Close it. Smoke does get out through an open door, but fresh air also rushes in and feeds the fire. A closed door holds back smoke and flames and gives everyone more time. So what does a fire need, and what can you take away to stop it?')
      },
      explore: {
        intro: q('Có hai trò, chỉ là cảnh vẽ, không cần lửa thật. **Bớt thứ gì?** Con đoán xem mỗi cách dập bỏ đi chất cháy, oxygen hay nhiệt. **Đội trưởng**: con đóng vai một người lớn đã tập chữa cháy, 114 đã được gọi. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games, all drawings, with no real fire. **What goes?** Guess if each action takes away fuel, oxygen or heat. **Team leader**: you play a trained adult, and 114 has been called. Only the first guess of each one counts.'),
        widget: 'c8-fire/fire-lab',
        tasks: [
          { id: 'cut-four', auto: true, text: q('Bớt thứ gì? Đoán đúng ngay lần đầu 4 cảnh.', 'What goes? Guess 4 scenes right the first time.') },
          { id: 'cut-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') },
          { id: 'act-four', auto: true, text: q('Đội trưởng: đoán đúng ngay lần đầu 4 đám cháy.', 'Team leader: guess 4 fires right the first time.') },
          { id: 'act-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Lửa là một phản ứng', 'Fire is a reaction'), items: [
            { svg: burnPic, alt: q('C cộng O₂ tạo thành CO₂, kèm theo nhiệt và ánh sáng.', 'C plus O₂ makes CO₂, with heat and light.'), text: q('Khi cháy, chất cháy phản ứng nhanh với oxygen, tạo chất mới và toả nhiệt. Ví dụ than cháy: C + O₂ → CO₂.', 'In burning, the fuel reacts fast with oxygen, makes new substances and gives out heat. Charcoal, for example: C + O₂ → CO₂.') },
            { svg: triPic, alt: triAlt, text: q('Lửa cần đủ ba thứ là chất cháy, oxygen và nhiệt đủ cao. Bỏ được một thứ, lửa tắt.', 'A fire needs three things: fuel, oxygen and enough heat. Take one away and it goes out.') },
            { svg: spreadPic, alt: q('Thanh gỗ cháy ở một đầu. Nhiệt của lửa làm phần gỗ bên cạnh nóng dần.', 'A piece of wood burns at one end. The heat of the flame warms the wood next to it.'), text: q('Phản ứng toả nhiệt nên lửa tự làm nóng phần bên cạnh. Vì thế đám cháy nhỏ lớn lên rất nhanh.', 'The reaction gives out heat, so the fire heats whatever is next to it. That is why a small fire grows so fast.') }
          ] },
          { type: 'check', question: mc('c8fi-c1', 'explain', 2, q('Rừng đang cháy. Từ xa phía trước ngọn lửa, đội kiểm lâm chặt cây, dọn sạch lá thành một dải đất trống. Dải đất ấy chặn lửa bằng cách nào?', 'A forest is burning. Far ahead of the flames, rangers cut trees and clear leaves to leave a wide bare strip. How does the strip stop the fire?'),
            q('Lửa tới đó thì thiếu chất cháy', 'The fire runs out of fuel there'), q('Đất trống không có gì để cháy tiếp.', 'Bare soil has nothing left to burn.'), [
              [q('Lửa tới đó thì thiếu oxygen', 'The fire runs out of oxygen there'), q('Trên dải đất trống giữa rừng có không khí không?', 'Is there air above a bare strip in a forest?')],
              [q('Đất trống lấy hết nhiệt của lửa', 'The bare soil takes all the heat'), q('Nếu trên dải đất ấy còn đầy lá khô, lửa có dừng không?', 'If the strip were still full of dry leaves, would the fire stop?')]
            ], q('Ngoài trời gió lộng, không ai lấy được oxygen đi. Vậy người ta dọn thứ còn lại là cây và lá. Tàn lửa vẫn có thể bay qua, nên người ở gần vẫn phải rời đi khi được báo.', 'Outdoors in the wind, nobody can take the oxygen away. So they remove the trees and leaves instead. Sparks can still fly across, so people nearby must leave when told to.')) },
          { type: 'chain', title: q('Bỏ đi một thứ', 'Take one away'), items: [
            { svg: gasPic, alt: q('Bình gas đã khoá van, bếp không còn lửa.', 'The gas cylinder valve is shut and the stove has no flame.'), text: q('Bỏ chất cháy: khoá van gas thì bếp tắt, dù quanh bếp vẫn đầy oxygen.', 'Take away the fuel: shut the gas valve and the stove goes out, though there is plenty of oxygen around it.') },
            { svg: lidPic, alt: lidAlt, text: q('Chặn oxygen: đậy vung kim loại vừa khít. Dầu bên trong còn rất nóng nên phải để yên tới khi nguội hẳn.', 'Block the oxygen: use a metal lid that fits. The oil inside is still very hot, so leave it on until fully cool.') },
            { svg: coolPic, alt: q('Nước phun lên gỗ, bay thành hơi và mang nhiệt đi.', 'Water sprayed on wood turns to steam and carries heat away.'), text: q('Bớt nhiệt: nước nóng lên rồi hoá hơi, lấy nhiều nhiệt của gỗ. Gỗ nguội thì thôi cháy.', 'Take away heat: water warms up and turns to steam, taking a lot of heat from the wood. Cool wood stops burning.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Nước dập được mọi đám cháy? Không. Nước hợp với gỗ, giấy, vải. Gặp dầu cháy hay đồ còn điện, nước làm mọi chuyện tệ hơn.', 'Does water put out every fire? No. It suits wood, paper and cloth. On burning oil or live electrical things it makes everything worse.') },
          { type: 'chain', title: q('Khi nước gây hại', 'When water does harm'), items: [
            { svg: oilPic, alt: oilAlt, text: q('Nước nặng hơn nên chìm dưới dầu đang nóng hơn 100 °C. Nước hoá hơi, nở bùng, hất dầu cháy tung ra.', 'Water is denser, so it sinks under oil that is hotter than 100 °C. It flashes into steam, swells and throws burning oil out.') },
            { svg: shockPic, alt: q('Một người phun nước vào tủ điện còn điện. Điện có thể theo tia nước đi ngược về.', 'A person sprays water on live equipment. Current can come back along the water.'), text: q('Nước dẫn điện. Phun vào đồ còn điện, dòng điện có thể truyền tới người cầm vòi.', 'Water conducts electricity. Spray something live and a current can reach the person holding the hose.') }
          ] },
          { type: 'check', question: mc('c8fi-c2', 'explain', 0, q('Xăng nhẹ hơn nước. Vũng xăng trên đường bốc cháy. Lính cứu hoả không phun nước mà phủ bọt, một lớp bong bóng rất nhẹ. Vì sao bọt dập được?', 'Petrol is less dense than water. A pool of petrol burns on a road. Firefighters do not spray water but lay down foam, a layer of very light bubbles. Why does foam work?'),
            q('Bọt nằm trên mặt xăng, ngăn oxygen', 'It lies on the petrol and keeps oxygen out'), q('Lớp nhẹ hơn thì ở trên, như một cái nắp.', 'The lighter layer stays on top, like a lid.'), [
              [q('Bọt chìm xuống, đẩy xăng loãng ra', 'It sinks and thins the petrol out'), q('Bọt toàn bong bóng khí. So với xăng, bọt nặng hơn hay nhẹ hơn?', 'Foam is full of gas bubbles. Is it heavier or lighter than petrol?')],
              [q('Bọt biến xăng thành chất không cháy', 'It turns petrol into something that cannot burn'), q('Lúc bọt tan hết, vũng xăng còn đó không? Chất ấy đã đổi chưa?', 'When the foam is gone, is the pool still petrol? Has the substance changed?')]
            ], q('Tia nước sẽ chìm và đẩy xăng cháy loang rộng thêm. Bọt nổi thành một lớp phủ, xăng không gặp được oxygen. Con thấy xăng đổ thì tránh thật xa, gọi 114.', 'A water jet would sink and push the burning petrol further out. Foam floats as a cover, so the petrol cannot meet oxygen. If you see spilled petrol, keep well away and call 114.')) },
          { type: 'chain', title: q('Ba loại bình', 'Three extinguishers'), items: [
            { svg: foamPic, alt: q('Lớp bọt trắng phủ kín mặt chất lỏng, oxygen không vào được.', 'A white layer of foam covers a liquid; oxygen cannot get in.'), text: q('**Bọt** phủ kín và làm nguội, hợp với gỗ, giấy, xăng. Bọt có nước nên không dùng cho đồ điện.', '**Foam** covers and cools. It suits wood, paper and petrol. It contains water, so not for electrical fires.') },
            { svg: powderPic, alt: q('Bột phủ lên khúc gỗ.', 'Powder coats the logs.'), text: q('**Bột** phủ lên chất cháy và chặn phản ứng. Bột ABC hợp với gỗ, xăng, gas, đồ điện, nhưng không hợp chảo dầu.', '**Powder** coats the fuel and interrupts the reaction. ABC powder suits wood, petrol, gas and electrical fires, but not a pan of oil.') },
            { svg: co2Pic, alt: co2Alt, text: q('**CO₂** đẩy oxygen ra xa và không dẫn điện. Bình này hợp với đồ điện và chất lỏng cháy.', '**CO₂** pushes oxygen away and does not conduct. It suits electrical fires and burning liquids.') }
          ] },
          { type: 'callout', kind: 'warning', text: q('Dập lửa là việc của người lớn, chỉ khi lửa còn rất nhỏ và lối ra ở sau lưng. Việc của con là báo, ra ngoài, khép cửa nếu kịp, gọi 114.', 'Fighting a fire is for adults, only when it is tiny and the exit is behind them. Your job: warn, get out, close the door if safe, call 114.') },
          { type: 'chain', title: q('Khói và cánh cửa', 'Smoke and the door'), items: [
            { svg: coPic, alt: coAlt, text: q('Khói có khí CO, không màu, không mùi. CO bám vào hồng cầu chặt hơn oxygen hơn 200 lần, nên cơ thể thiếu oxygen.', 'Smoke has CO, a gas with no colour or smell. It grips red blood cells over 200 times more strongly than oxygen, starving the body.') },
            { svg: doorPic, alt: q('Hai phòng cháy. Cửa khép thì lửa nhỏ. Cửa mở thì oxygen vào, lửa lớn.', 'Two rooms on fire. With the door shut the fire is small. With it open, oxygen enters and the fire is big.'), text: q('Cửa mở cho không khí mới tràn vào nuôi lửa. Cửa khép giữ khói, giữ nhiệt và làm lửa lớn chậm lại.', 'An open door lets fresh air in to feed the fire. A closed door holds smoke and heat back and slows the fire down.') },
            { svg: outPic, alt: outAlt, text: q('Ra tới chỗ an toàn rồi gọi 114. Con nói cháy ở đâu, cháy gì, có ai bị kẹt, và nghe hết câu hỏi.', 'Once you are safe, call 114. Say where the fire is, what is burning and if anyone is trapped, and answer every question.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Chết trong đám cháy là vì bỏng? Phần lớn là vì khói. Khói tới trước ngọn lửa, nên thấy khói là phải ra ngay.', 'Do people in fires die of burns? Mostly it is the smoke. Smoke arrives before the flames, so leave as soon as you see it.') },
          { type: 'callout', kind: 'real', text: q('Hiện nay báo cháy vẫn gọi 114. Nhà nước dự kiến gộp 114 vào số 113 trong năm 2027. Con nhớ xem thông báo khi có số mới.', 'Today the number for a fire is still 114. Vietnam plans to merge it into 113 during 2027. Watch for the official notice.') }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Lửa cần chất cháy, oxygen và nhiệt. Khoá gas bỏ chất cháy, bọt và CO₂ chặn oxygen, nước bớt nhiệt. Việc của con là báo, ra, khép cửa, gọi 114.', 'Fire needs fuel, oxygen and heat. Shutting the gas removes fuel, foam and CO₂ block oxygen, water removes heat. Your job: warn, get out, close the door, call 114.') },
        keyPoints: [
          { svg: triPic, alt: triAlt, text: q('Thiếu một trong ba thứ, lửa tắt.', 'Without one of the three, the fire goes out.') },
          { svg: oilPic, alt: oilAlt, text: q('Không bao giờ đổ nước vào dầu đang cháy.', 'Never put water on burning oil.') },
          { svg: shockPic, alt: q('Phun nước vào đồ còn điện có thể bị giật.', 'Spraying water on something live can give a shock.'), text: q('Không phun nước vào đồ còn điện.', 'Do not spray water on anything live.') },
          { svg: co2Pic, alt: co2Alt, text: q('Mỗi loại bình chỉ hợp với vài loại cháy.', 'Each extinguisher suits only some fires.') },
          { svg: coPic, alt: coAlt, text: q('Khói có khí CO, hại người trước cả lửa.', 'Smoke contains CO and harms people before the flames do.') },
          { svg: outPic, alt: outAlt, text: q('Con báo, ra ngoài, khép cửa, gọi 114.', 'Warn, get out, close the door, call 114.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Ở đó con học phản ứng toả nhiệt. Ngọn lửa là phản ứng ấy, tự nuôi mình bằng nhiệt.', 'There you met exothermic reactions. A flame is one that keeps itself going with its own heat.') },
          { lesson: 'c6-oxygen-air', note: q('Ở đó con biết oxygen giúp cháy. Ở đây con dùng điều ấy để hiểu cách dập lửa.', 'There you learned that oxygen supports burning. Here you use that to understand putting fires out.') },
          { lesson: 's3-fire-safety', note: q('Ở đó con học cách thoát nạn. Ở đây con hiểu lí do hoá học đằng sau.', 'There you learned how to escape. Here you see the chemistry behind the rules.') }
        ]
      },
      practice: {
        questions: [
          mc('c8fi-p1', 'connect', 1, q('Nối với bài Phản ứng hoá học, nguyên tử không tự sinh ra hay mất đi. Đủ oxygen, gas propane cháy thành CO₂ và H₂O. Khi thiếu oxygen như hình, phản ứng tạo ra gì?', 'Linked to Chemical reactions: atoms are never made or lost. With enough oxygen, propane burns to CO₂ and H₂O. With too little oxygen, as in the picture, what forms?'),
            q('6CO và 8H₂O', '6CO and 8H₂O'), q('Đủ 6 C, 16 H và 14 O ở cả hai vế.', 'Both sides have 6 C, 16 H and 14 O.'), [
              [q('6CO₂ và 8H₂O', '6CO₂ and 8H₂O'), q('Con đếm O ở vế phải. 7 phân tử O₂ có đủ chừng ấy không?', 'Count the O on the right. Do 7 O₂ molecules have that many?')],
              [q('6C và 8H₂O', '6C and 8H₂O'), q('Con đếm O ở hai vế. Mấy nguyên tử O còn lại đi đâu?', 'Count the O on both sides. Where did the other O atoms go?')]
            ], q('2C₃H₈ + 7O₂ → 6CO + 8H₂O. Thiếu oxygen, lửa chưa tắt ngay mà cháy dở, sinh ra CO độc. Vì thế phòng cháy đóng kín vẫn đầy nguy hiểm, kể cả khi lửa nhỏ.', '2C₃H₈ + 7O₂ → 6CO + 8H₂O. When oxygen runs short, the fire does not stop at once. It burns badly and makes toxic CO. So a closed room on fire is very dangerous even when the flames are small.'),
            { svg: gasEqPic, alt: q('Khung trên ghi đủ oxygen. Khung dưới ghi thiếu oxygen: 2C₃H₈ + 7O₂ → dấu hỏi.', 'The top box says enough oxygen. The bottom box says too little oxygen: 2C₃H₈ + 7O₂ → question mark.') }),
          mc('c8fi-p2', 'find-error', 2, q('Kho vải đóng kín cửa đang cháy. Qua ô kính nhỏ, An thấy ngọn lửa thấp dần, kính vẫn nóng rát và khói rỉ qua khe cửa. An nói: “Lửa sắp tắt, mở cửa vào lấy đồ được rồi.” An sai ở đâu?', 'A closed cloth store is on fire. Through a small window An sees the flames getting lower. The glass is burning hot and smoke leaks out. An says: “It’s nearly out, let’s open up and fetch our things.” What is An’s mistake?'),
            q('Lửa yếu vì thiếu oxygen, vải vẫn rất nóng', 'It is low on oxygen; the cloth is still very hot'), q('Hai trong ba thứ vẫn còn đủ, chỉ chờ không khí.', 'Two of the three things are still there, waiting for air.'), [
              [q('Lửa yếu vì vải đã cháy hết, chỉ còn khói', 'It is low because all the cloth has burnt up'), q('Khói vẫn rỉ ra và kính vẫn nóng rát. Bên trong đã hết thứ để cháy chưa?', 'Smoke still leaks out and the glass is burning hot. Is there really nothing left to burn?')],
              [q('Lửa yếu vì khói đã làm vải nguội đi', 'It is low because smoke has cooled the cloth'), q('Con xem lại kính. Trong phòng đang nguội hay đang rất nóng?', 'Look at the glass again. Is it cool or very hot in there?')]
            ], q('Mở cửa là đưa vào đúng thứ đang thiếu. Lửa có thể bùng lên trong chốc lát và phụt ra ngoài. Cứ khép cửa, tránh xa và báo cho 114 biết những gì con thấy.', 'Opening the door brings in the very thing that is missing. The fire can flare up in moments and burst out. Keep the door closed, stay away and tell 114 what you saw.')),
          { id: 'c8fi-p3', type: 'numeric', kind: 'compute',
            prompt: q('Kho sách cổ chứa 45 m³ không khí, có 9 m³ oxygen. Khi cháy, máy xả thêm nitrogen, khí cũ không thoát ra. Giả sử lửa tắt khi oxygen chỉ còn 15% lượng khí. Cần xả ít nhất mấy mét khối?', 'A room of old books holds 45 m³ of air, including 9 m³ of oxygen. In a fire, nitrogen is added and no air escapes. Suppose the fire dies when oxygen is only 15% of the gas. At least how many cubic metres are needed?'),
            answer: 15, tolerance: 0, unit: q('m³', 'm³'),
            commonErrors: [
              { value: 60, feedback: q('Đây là tổng lượng khí trong phòng lúc sau. Lúc đầu đã có sẵn bao nhiêu?', 'That is all the gas in the room at the end. How much was there at first?') },
              { value: 5, feedback: q('Con vừa lấy 20 trừ 15. Đó là hiệu của hai số phần trăm, chưa phải mét khối khí.', 'You took 15 from 20. That is a difference of percentages, not cubic metres of gas.') },
              { value: 6.75, feedback: q('Đây là 15% của 45 m³. Khi xả thêm nitrogen, tổng lượng khí có còn 45 m³ không?', 'That is 15% of 45 m³. Once nitrogen comes in, is the total still 45 m³?') }
            ],
            wrongFeedback: q('Lượng oxygen vẫn là 9 m³. Con tìm tổng lượng khí mà 9 m³ chỉ chiếm 15%.', 'There are still 9 m³ of oxygen. Find the total of which 9 m³ is only 15%.'),
            explain: q('Tổng lượng khí phải là 9 : 0,15 = 60 m³, nên cần thêm 60 − 45 = 15 m³. Oxygen không mất đi, chỉ bị pha loãng tới mức lửa không cháy nổi. Dùng khí thì sách không bị ướt như khi phun nước.', 'The total must be 9 : 0.15 = 60 m³, so 60 − 45 = 15 m³ must be added. The oxygen is not gone, only too diluted for the fire. And gas does not soak the books the way water would.') },
          mc('c8fi-p4', 'what-if', 0, q('Quạt cháy làm bén lửa một chồng báo. Thợ điện của đội chữa cháy đã ngắt điện cả nhà, đo lại và chắc chắn không còn điện. Chồng báo vẫn cháy nhỏ. Lúc này lính cứu hoả phun nước vào chồng báo được không?', 'A burning fan has set a pile of newspapers alight. The fire crew’s electrician has cut the power to the house, tested it and is certain it is off. The papers still burn a little. Can the firefighters spray water on them now?'),
            q('Được, vì lúc này chỉ còn giấy cháy', 'Yes, because now only paper is burning'), q('Hết điện thì hết nguy cơ bị giật qua nước.', 'With no power, there is no shock through the water.'), [
              [q('Không, đã cháy từ đồ điện thì cấm nước', 'No, a fire that began in a fan bans water'), q('Nước nguy hiểm vì điều gì? Điều ấy lúc này còn không?', 'What makes water dangerous here? Is that still the case?')],
              [q('Không, nước chỉ dập được gỗ', 'No, water only works on wood'), q('Giấy làm từ gì? Khi cháy, giấy giống gỗ hay giống dầu?', 'What is paper made from? Does it burn more like wood or like oil?')]
            ], q('Cách dập chọn theo thứ đang cháy và còn điện hay không, chứ không theo nơi lửa bắt đầu. Con không tự biết chắc điện đã ngắt, nên thấy đồ điện cháy thì cứ ra ngoài và gọi 114.', 'The method depends on what is burning and whether it is live, not on where the fire began. You cannot be sure yourself that the power is off, so if anything electrical burns, get out and call 114.')),
          mc('c8fi-p5', 'explain', 1, q('Phòng máy nhỏ như nhà tắm, không cửa sổ. Tủ máy bén lửa nhỏ. Chú bảo vệ đã tập huấn cầm bình CO₂ ở cửa, bên trong còn một thợ sửa máy. Phải làm gì trước khi phun?', 'A server room is as small as a bathroom, with no window. The cabinet catches fire. A trained guard is at the door with a CO₂ extinguisher; a repair worker is still inside. What comes before spraying?'),
            q('Gọi chú thợ ra khỏi phòng', 'Call the worker out of the room'), q('CO₂ đẩy cả phần oxygen mà chú thợ đang thở.', 'CO₂ also pushes away the oxygen the worker breathes.'), [
              [q('Đóng cửa lại rồi cùng chú thợ phun', 'Shut the door and spray with the worker'), q('Phòng kín, CO₂ chiếm chỗ không khí. Hai chú sẽ thở bằng gì?', 'In a closed room CO₂ takes the place of air. What will the two of them breathe?')],
              [q('Đổi sang bình bọt cho chú thợ dễ thở', 'Switch to foam so the worker can breathe'), q('Con nhớ lại trong bọt có gì. Tủ máy có đang cắm điện không?', 'Remember what foam contains. Is the cabinet plugged in?')]
            ], q('Thứ làm lửa tắt ở đây cũng làm người ngạt. Vì vậy không phun CO₂ trong phòng chật kín khi còn người bên trong. Phun xong cũng không ai vào ngay.', 'What puts out the fire here can also suffocate people. So CO₂ is never sprayed in a tight closed space with someone inside. Nobody goes straight back in afterwards either.')),
          mc('c8fi-p6', 'real-world', 1, q('Ba phòng đều vừa bén lửa nhỏ. Trong mỗi phòng có một người lớn đã tập dùng bình chữa cháy, và 114 đã được gọi. Nhìn hình, ở phòng nào người ấy có thể thử dập?', 'Three rooms each have a small new fire. In each is an adult trained to use an extinguisher, and 114 has been called. Look at the picture. In which room may that person try to put it out?'),
            q('Phòng 2', 'Room 2'), q('Lối ra ở ngay sau lưng và phòng chưa có khói.', 'The exit is right behind, and there is no smoke.'), [
              [q('Phòng 1', 'Room 1'), q('Nếu bình phun hết mà lửa chưa tắt, người ấy chạy lối nào?', 'If the extinguisher runs out and the fire does not, which way can that person run?')],
              [q('Phòng 3', 'Room 3'), q('Con nhìn lớp xám trong phòng. Người đứng phun sẽ hít phải gì?', 'Look at the grey in the room. What will the person breathe in while spraying?')]
            ], q('Lửa nhỏ thôi chưa đủ. Còn phải có lối ra sau lưng và chưa có khói. Thiếu một điều thì ra ngay. Còn con thì ở cả ba phòng đều ra ngay.', 'A small fire is not enough. The exit must be behind you and there must be no smoke. If one of these is missing, leave. You yourself would leave at once in all three.'),
            { svg: planPic, alt: q('Ba phòng nhìn từ trên xuống. Hình 1: lửa nằm giữa người và cửa ra. Hình 2: người đứng giữa lửa và cửa ra. Hình 3: người gần cửa ra, khắp nơi có khói.', 'Three rooms from above. Plan 1: the fire is between the person and the way out. Plan 2: the person is between the fire and the way out. Plan 3: the person is near the way out, but smoke fills the room.') })
        ]
      },
      apply: {
        intro: q('Giờ con dùng tam giác lửa để góp ý cho người lớn và sửa những việc làm nguy hiểm.', 'Now use the fire triangle to advise adults and correct dangerous actions.'),
        questions: [
          mc('c8fi-a1', 'real-world', 2, q('Đống gỗ ở xưởng mộc cháy. Sau một hồi phun nước, không còn thấy ngọn lửa, nhưng giữa đống gỗ vẫn bốc khói. Đội chữa cháy nên làm gì tiếp?', 'A stack of wood at a carpenter’s yard has been burning. After some spraying, no flames are left, but smoke still rises from the middle. What should the fire crew do next?'),
            q('Xới đống gỗ ra, phun nước vào bên trong', 'Pull the stack apart and wet the inside'), q('Phải làm nguội cả phần lõi chứ không chỉ bên ngoài.', 'The core has to cool as well, not just the outside.'), [
              [q('Thu vòi về, vì hết ngọn lửa là đã tắt', 'Pack up; no flames means it is out'), q('Khói từ đâu mà có? Bên trong còn thứ nào của tam giác lửa?', 'Where does the smoke come from? Which parts of the fire triangle are still in there?')],
              [q('Phun CO₂ lên trên mặt cho nhanh khô', 'Spray CO₂ on top so that it dries fast'), q('Ngoài trời, CO₂ bay đi thì oxygen có quay lại không? Lõi gỗ đã nguội chưa?', 'Outdoors, once the CO₂ drifts off, does oxygen come back? Is the core cool?')]
            ], q('Gỗ còn đó, không khí cũng còn đó, vậy chỉ có thể bỏ nhiệt. Lõi còn nóng thì có thể cháy lại. Con thấy đống tro hay gỗ còn khói thì đừng lại gần, hãy báo người lớn.', 'The wood is still there and so is the air, so heat is the only thing left to remove. A hot core can catch fire again. If you see ash or wood still smoking, stay away and tell an adult.')),
          mc('c8fi-a2', 'real-world', 0, q('Mẹ đang rán cá thì chảo dầu bốc cháy. Mẹ hoảng, định bưng cả chảo ra bồn rửa. Con đứng ở cửa bếp. Con nói gì với mẹ?', 'Mum is frying fish when the oil catches fire. In a panic she is about to carry the pan to the sink. You are at the kitchen door. What do you say?'),
            q('Mẹ để yên chảo, ra ngoài với con ngay!', 'Leave the pan there and come out with me!'), q('Chảo không bị động thì dầu cháy không sánh ra.', 'If the pan stays still, the burning oil does not spill.'), [
              [q('Mẹ bưng thật chậm, con mở vòi nước!', 'Carry it slowly, I’ll turn on the tap!'), q('Trong bồn rửa có nước. Dầu cháy gặp nước thì sao?', 'There is water in the sink. What happens when burning oil meets it?')],
              [q('Mẹ bưng ra sân, con mở cửa cho mẹ!', 'Carry it outside, I’ll get the door!'), q('Vừa đi vừa bưng thì dầu có sánh không? Dầu cháy rơi vào đâu trước?', 'Can the oil spill as she walks? What does burning oil land on first?')]
            ], q('Dầu cháy sánh ra là bỏng nặng và cháy lan. Nếu lửa còn gọn trong chảo và với tới được, người lớn có thể tắt bếp, đậy vung kim loại. Không làm được thì ra ngay, khép cửa bếp, gọi 114.', 'Spilled burning oil means bad burns and a bigger fire. If the flames stay inside the pan and she can reach it, an adult may turn off the stove and slide on a metal lid. If not, get out, close the kitchen door and call 114.')),
          { id: 'c8fi-a3', type: 'open', kind: 'real-world',
            prompt: q('Tùng kể: “Xe điện đang sạc trong nhà bốc cháy. Tớ mở toang cửa cho thoáng, định dội nước vào xe. Tớ gọi 114, nói ‘Cháy, tới nhanh!’ rồi tắt máy.” Con chỉ ra ba chỗ nguy hiểm và cách sửa.', 'Tung says: “Our scooter caught fire while charging indoors. I opened the doors wide for air and got water to throw on it. I rang 114, said ‘Fire, come quick!’ and hung up.” Point out three dangers and fix them.'),
            points: [
              q('Mở toang cửa là đưa thêm oxygen vào nuôi lửa. Phải ra ngoài và khép cửa nếu kịp.', 'Wide open doors bring oxygen in to feed the fire. Get out and close the door if safe.'),
              q('Xe đang cắm sạc còn điện, dội nước có thể bị giật. Con không ở lại dập lửa.', 'The scooter was plugged in and live, so throwing water risks a shock. Children do not stay to fight a fire.'),
              q('Gọi 114 mà chưa nói địa chỉ, cháy gì, có ai kẹt không. Không được tắt máy trước.', 'The call gave no address, no word on what was burning or who was trapped. Do not hang up first.')
            ],
            model: q('Tùng nên hô cho cả nhà biết rồi ra ngay, không đụng vào xe. Khi ra thì khép cửa lại để lửa thiếu không khí và khói ít lan. Tới chỗ an toàn mới gọi 114, nói rõ địa chỉ, xe điện đang sạc bị cháy, trong nhà còn ai không, rồi nghe và trả lời tới khi người trực cho tắt máy.',
              'Tung should shout to warn everyone and get out at once without touching the scooter. On the way out, close the door so the fire gets less air and the smoke spreads less. Once safe, call 114, give the address, say a charging scooter is on fire and whether anyone is still inside, then keep listening and answering until told to hang up.'),
            explain: q('Bài làm tốt nói được vì sao cửa mở nuôi lửa, vì sao nước nguy hiểm khi còn điện, và 114 cần biết những gì.', 'A good answer says why open doors feed a fire, why water is dangerous while the power is on, and what 114 needs to know.') }
        ],
        mission: q('Không cần lửa. Con vẽ sơ đồ nhà mình, đánh dấu các cửa và hai lối ra nếu có. Cùng bố mẹ chọn một chỗ gặp nhau bên ngoài. Viết sẵn địa chỉ nhà để đọc cho 114, dán cạnh cửa. Cuối cùng, cả nhà đi thử một lần từ phòng ngủ ra chỗ gặp, người ra sau cùng khép cửa.',
          'No fire needed. Draw a plan of your home and mark the doors, and two ways out if there are two. Choose a meeting place outside with your parents. Write down your address to read to 114 and put it by the door. Then walk from the bedrooms to the meeting place together once; the last one out closes the door.')
      },
      review: {
        cards: [
          { id: 'c8fi-r1', front: q('Lửa cần ba thứ gì?', 'Which three things does a fire need?'), back: q('Chất cháy, oxygen và nhiệt đủ cao. Bỏ một thứ thì lửa tắt.', 'Fuel, oxygen and enough heat. Take one away and the fire goes out.') },
          { id: 'c8fi-r2', front: q('Vì sao không đổ nước vào dầu đang cháy?', 'Why never pour water on burning oil?'), back: q('Nước chìm xuống, hoá hơi rất nhanh và hất dầu cháy tung ra.', 'Water sinks, flashes into steam and throws burning oil out.') },
          { id: 'c8fi-r3', front: q('Bình CO₂ dập lửa bằng cách nào, hợp với đám cháy nào?', 'How does a CO₂ extinguisher work, and for which fires?'), back: q('Đẩy oxygen ra xa. Hợp với đồ điện và chất lỏng cháy. Không dùng trong phòng chật kín còn người.', 'It pushes oxygen away. For electrical fires and burning liquids. Not in a tight closed room with people inside.') },
          { id: 'c8fi-r4', front: q('Vì sao khí CO trong khói nguy hiểm?', 'Why is the CO in smoke dangerous?'), back: q('Không màu, không mùi, bám vào hồng cầu chặt hơn oxygen nên cơ thể thiếu oxygen.', 'No colour, no smell. It grips red blood cells more strongly than oxygen, so the body runs short of oxygen.') },
          { id: 'c8fi-r5', front: q('Gặp cháy, việc của con là gì?', 'What is your job in a fire?'), back: q('Báo mọi người, ra ngoài, khép cửa nếu kịp, tới chỗ an toàn gọi 114 và nói rõ địa chỉ.', 'Warn people, get out, close the door if safe, then call 114 from a safe place and give the address.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
