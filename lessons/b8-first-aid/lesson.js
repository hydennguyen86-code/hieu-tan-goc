/* KHTN 8: gặp người bị nạn, làm gì trước tiên. Sources read 2026-12-26 ([page] = whole page, [part] = long extract only).
 * ORDER, CALLING, BREATHING
 * - Safe to approach, response, call at once with the phone on speaker, check breathing while waiting; slow laboured or gasping breaths are not normal;
 *   compressions 100–120 a minute; untrained: compressions only: Resuscitation Council UK, Adult BLS, 27/10/2025 [part];
 *   First Aid Guidelines, 27/10/2025 [page] https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/first-aid-guidelines
 *   Same in ERC 2025 BLS [part] and AHA 2025 Part 7, 22/10/2025 [part] https://www.ahajournals.org/doi/full/10.1161/CIR.0000000000001369
 * - Unsafe scene: do not go in, call from a distance: IFRC First Aid Guidelines 2025 [part]; Bệnh viện Bệnh nhiệt đới Trung ương, 14/12/2026 [part].
 * - Person still touching a live appliance: do not touch, cut the power: MedlinePlus, Electrical injury, review 14/10/2025 [part].
 * - What 115 asks (address, phone, what happened, how many and how they are), do not hang up first, they guide first aid:
 *   Bộ Y tế via Báo Xây dựng, 11/12/2023 [part]; Trung tâm Cấp cứu 115 TP.HCM, 12/10/2025 [part].
 * - 113, 114 and 115 are being merged into 113, all still work now: Quyết định 1166/QĐ-TTg, 29/6/2026 [part]; Thông tư 42/2026/TT-BYT, from 01/11/2026 [part];
 *   VietNamNet, 24/12/2026 [page].
 * WHY COMPRESSIONS
 * - Brain damage in as little as 4 minutes without blood flow; compressions keep oxygen-rich blood flowing: MedlinePlus, CPR, review 10/02/2026 [part]
 *   https://medlineplus.gov/ency/article/000010.htm ; Bệnh viện Bạch Mai on Sức khoẻ & Đời sống, 28/3/2024 [part].
 * - Reading is not hands-on training: MedlinePlus, CPR, 28/7/2026 [part] https://medlineplus.gov/cpr.html
 * - Never practise CPR on another person: Starting Hearts (written by a registered nurse), 01/8/2024 [part].
 * DROWNING: do not go in, reach or throw (RCUK 2025 [part]; Sở Y tế Hà Nội, 12/6/2026 [part]); breaths matter and come from trained people, others give compressions
 *   (AHA/AAP 2024 update, 12/11/2024 [part]; ILCOR 2025 [part]; Sở Y tế Hà Nội); never upside down, it wastes time (Bộ Y tế, 16/02/2017 [part]; Bệnh viện Đại học Y Hà Nội, 23/5/2026 [part]).
 * BLEEDING: direct pressure, second pad over the first, press beside a stuck object and leave it in: IFRC 2025 [part]; MedlinePlus, Bleeding, review 14/10/2025 [part];
 *   pressure helps the clot: British Red Cross [part]; lifting a soaked pad disturbs the new clots: Harvard Health, 03/02/2017 [part]
 *   https://www.harvardhealth.org/healthy-aging-and-longevity/emergencies-and-first-aid-direct-pressure-to-stop-bleeding .
 * BROKEN BONE: do not move or straighten; straightening may injure nerves, vessels and tissue; blue or very pale limb: call at once: AHA/American Red Cross, 14/11/2024 [part];
 *   pale or blue skin beyond the break = poor blood flow, call: MedlinePlus, Broken bone, review 14/01/2026 [part]; sharp ends, swelling can cut off blood: Mayo Clinic, 02/5/2026 [part].
 * STROKE: face, arm, speech, time; signs that go away are still an emergency; note the time; clot-dissolving drug within about 4.5 hours: WHO fact sheet, 19/12/2025 [part];
 *   CDC, 15/12/2026 [part]; NHS, 12/9/2024 [part]; no food, drink or medicine: Bộ Y tế, 24/12/2020 [part]; no finger pricking: Sở Y tế Hải Phòng, 02/12/2025 [part]. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, T = S.t, card = S.card, arrow = S.arrow;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#0f766e', RED = '#b91c1c', MUTED = '#475569', SKIN = '#f5d0b0', BONE = '#fef3c7';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return T(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function rect(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2"/>'; }
  function line(d, color, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function lying(x, y, shirt) { return line('M' + (x + 76) + ',' + y + ' H' + (x + 136), INK, 14) + line('M' + (x + 24) + ',' + y + ' H' + (x + 76), shirt || BLUE, 24) + dot(x, y, 16, SKIN); }
  function stand(x, y, shirt, arm) { return line('M' + (x - 7) + ',' + (y + 62) + ' V' + (y + 96) + ' M' + (x + 7) + ',' + (y + 62) + ' V' + (y + 96), INK, 9) + line(arm || 'M' + (x - 14) + ',' + (y + 28) + ' L' + (x - 24) + ',' + (y + 54), SKIN, 7) + line('M' + x + ',' + (y + 30) + ' V' + (y + 56), shirt || GREEN, 24) + dot(x, y, 14, SKIN); }
  /** Someone kneeling behind the lying person: body first, then the lying person, then the arms on top. */
  function helper(x, y, hands, patient) { return line('M' + x + ',' + (y - 62) + ' V' + (y - 14), GREEN, 28) + dot(x, y - 92, 15, SKIN) + patient + hands.map(function (h, i) { return line('M' + (x + (i ? 13 : -13)) + ',' + (y - 58) + ' L' + h[0] + ',' + h[1], SKIN, 8); }).join(''); }
  function phone(x, y) { return rect(x, y, 70, 104, '#e0f2fe', INK) + lab(x + 35, y + 60, '115', '115', RED); }
  function heart(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + line('M0,18 C-34,-4 -16,-28 0,-10 C16,-28 34,-4 0,18 Z', RED, 2, '#ef4444') + '</g>'; }
  function brain(x, y) { return dot(x, y, 30, '#fbcfe8', '#9d174d') + line('M' + (x - 18) + ',' + (y - 6) + ' q9,-10 18,0 q9,10 18,0 M' + (x - 16) + ',' + (y + 12) + ' q8,-8 16,0 q8,8 16,0', '#9d174d', 3); }
  function sign(x, y) { return line('M' + x + ',' + (y - 28) + ' L' + (x + 30) + ',' + (y + 22) + ' H' + (x - 30) + ' Z', '#b45309', 4, '#fde68a') + line('M' + x + ',' + (y - 10) + ' V' + (y + 6) + ' M' + x + ',' + (y + 15) + ' v1', INK, 5); }
  function car(x, y) { return line('M' + x + ',' + y + ' h86 v-18 l-16,-4 l-14,-20 h-34 l-10,20 l-12,4 Z', INK, 3, '#fca5a5') + dot(x + 20, y + 2, 9, '#334155') + dot(x + 66, y + 2, 9, '#334155'); }

  /* ---------- hook and order ---------- */
  var hookPic = card(rect(10, 128, 380, 104, '#cbd5e1') + line('M30,182 H70 M110,182 H150 M190,182 H230 M270,182 H310 M350,182 H374', '#ffffff', 5) + car(20, 164) + car(196, 164) +
    lying(142, 208) + stand(340, 24, GREEN) + T(230, 62, '?', '?', { size: 40, weight: 700, fill: RED }), 246);
  var look = card(rect(10, 118, 250, 60, '#cbd5e1') + car(26, 142) + lying(120, 162) + sign(230, 74) + stand(330, 68, GREEN) + lab(120, 36, 'Đứng lại, nhìn', 'Stop and look'), 196);
  var tap = card(helper(140, 150, [[126, 140], [172, 116]], lying(96, 150)) + rect(236, 24, 132, 58, '#ffffff', MUTED) + lab(302, 48, 'Chú ơi!', 'Hello?'), 190);
  var call = card(phone(40, 40) + arrow(126, 92, 190, 92, BLUE) + stand(230, 60, GREEN) + stand(310, 50, '#7c3aed') + lab(270, 190, 'Gọi người lớn', 'Call an adult'), 230);
  var breathe = card(lying(130, 126) + arrow(180, 104, 180, 72, BLUE) + arrow(206, 72, 206, 104, BLUE) + lab(200, 40, 'Ngực lên xuống?', 'Chest moving?') + line('M40,152 H360', MUTED, 4), 180);
  function tile(x, inner, vi, en) { return rect(x, 20, 126, 160, '#ffffff', '#cbd5e1') + inner + lab(x + 63, 144, vi, en); }
  function pressIcon(x) { return rect(x - 34, 84, 68, 26, '#e0f2fe', BLUE) + arrow(x, 36, x, 76, RED); }
  function boneIcon(x) { return line('M' + (x - 38) + ',76 H' + (x + 38), SKIN, 22) + line('M' + (x - 42) + ',100 H' + (x + 42), '#92400e', 8); }
  function clock(x, y, r) { return dot(x, y, r, '#ffffff', BLUE) + line('M' + x + ',' + (y - r + 12) + ' V' + y + ' L' + (x + 12) + ',' + (y + 7), INK, 4); }
  var act = card(tile(4, heart(67, 78, 1.3), 'Ép tim', 'Compress') + tile(137, pressIcon(200), 'Cầm máu', 'Bleeding') + tile(270, boneIcon(333), 'Giữ yên', 'Keep still'), 200);

  /* ---------- why compressions ---------- */
  var noAir = card(dot(80, 80, 28, '#bfdbfe', BLUE) + dot(130, 80, 28, '#bfdbfe', BLUE) + line('M105,24 V60 M105,58 L92,70 M105,58 L118,70', BLUE, 6) + line('M176,80 H220 M252,80 H282', RED, 5) + line('M226,70 l20,20 m0,-20 l-20,20', RED, 5) + brain(326, 80) +
    lab(105, 150, 'Phổi', 'Lungs') + lab(326, 150, 'Não', 'Brain'), 190);
  var minutes = card(brain(110, 84) + clock(280, 84, 42) + lab(200, 164, 'Khoảng 4 phút', 'About 4 minutes', RED), 200);
  var push = card(line('M30,150 H370', MUTED, 4) + line('M120,124 H250', BLUE, 42) + line('M262,132 H350', INK, 16) + dot(70, 124, 22, SKIN) + heart(180, 126, 0.8) + arrow(180, 48, 180, 92, INK, 7) + line('M158,126 C140,126 130,120 104,122 M114,114 L102,122 L115,130', '#ffffff', 5) +
    lab(270, 62, 'Ép xuống', 'Push down', INK) + lab(90, 62, 'Máu lên não', 'To the brain', RED), 176);
  var keep = card(helper(98, 140, [[96, 132], [100, 132]], lying(46, 140)) + line('M250,140 V84 H350 L366,112 V140 Z', INK, 3, '#ffffff') + dot(276, 142, 11, '#334155') + dot(338, 142, 11, '#334155') + line('M300,98 V122 M288,110 H312', RED, 6) + lab(300, 60, '115', '115', RED), 170);

  /* ---------- three injuries ---------- */
  var cloth = card(line('M40,112 H340', SKIN, 44) + rect(150, 78, 90, 68, '#e0f2fe', BLUE) + arrow(195, 24, 195, 70, RED, 7) + lab(290, 50, 'Khăn sạch', 'Clean cloth') + lab(100, 176, 'Ép liên tục', 'Keep pressing'), 210);
  var clot = card(rect(30, 60, 340, 80, '#fecaca') + line('M30,60 H170 M230,60 H370 M30,140 H370', RED, 8) + line('M172,62 L182,88 L200,94 L218,88 L228,62 Z', '#7f1d1d', 3, '#991b1b') +
    [[70, 104], [130, 88], [260, 112], [320, 92]].map(function (p) { return dot(p[0], p[1], 11, '#ef4444', '#991b1b'); }).join('') + lab(200, 27, 'Cục máu đông', 'Blood clot') + lab(200, 170, 'Mạch máu', 'Blood vessel'), 206);
  var bone = card(line('M30,104 H370', SKIN, 74) + line('M44,96 H180 L190,104', '#d6b36a', 22) + line('M212,118 L230,108 H356', '#d6b36a', 22) + line('M34,132 H366', RED, 5) + lab(110, 44, 'Xương gãy', 'Broken bone') + lab(280, 172, 'Mạch máu', 'Blood vessel', RED), 206);
  function face(x, y, droop) { return dot(x, y, 38, SKIN) + line('M' + (x - 14) + ',' + (y - 8) + ' v1 M' + (x + 14) + ',' + (y - 8 + (droop ? 5 : 0)) + ' v1', INK, 6) + line(droop ? 'M' + (x - 16) + ',' + (y + 14) + ' H' + x + ' L' + (x + 18) + ',' + (y + 24) : 'M' + (x - 16) + ',' + (y + 14) + ' H' + (x + 16), INK, 4); }
  function quad(x, y, inner, vi, en) { return rect(x, y, 184, 150, '#ffffff', '#cbd5e1') + inner + lab(x + 92, y + 112, vi, en); }
  var stroke = card(quad(10, 10, face(102, 54, true), 'Mặt lệch', 'Face drops') +
    quad(206, 10, dot(298, 34, 15, SKIN) + line('M298,62 V88', BLUE, 24) + line('M286,60 L240,58', SKIN, 9) + line('M310,60 L350,92', SKIN, 9), 'Tay yếu', 'Weak arm') +
    quad(10, 170, dot(64, 218, 24, SKIN) + line('M76,226 h8', INK, 4) + line('M108,206 q10,-10 20,0 q10,10 20,0 M108,228 q8,-8 16,0', MUTED, 4), 'Nói ngọng', 'Slurred speech') +
    quad(206, 170, clock(298, 218, 32), 'Ghi giờ, gọi', 'Time to call'), 330);
  var info = card([['Địa chỉ, mốc dễ thấy', 'Address, landmark'], ['Số điện thoại của con', 'Your phone number'], ['Chuyện gì xảy ra', 'What happened'], ['Mấy người, ra sao', 'How many, how they are']].map(function (t, i) {
    var y = 14 + i * 60;
    return rect(84, y, 306, 52, '#ffffff', '#cbd5e1') + lab(237, y + 22, t[0], t[1]) + dot(48, y + 26, 9, BLUE, BLUE);
  }).join('') + line('M48,40 V220', BLUE, 4), 262);
  /* p2: chest movement over time */
  function wave(y, n) { var d = 'M138,' + y; for (var i = 0; i < n; i++) d += ' q14,-44 28,0 h2'; return line(d, BLUE, 4); }
  var traces = card(rect(128, 14, 260, 74, '#ffffff', '#cbd5e1') + wave(72, 8) + lab(64, 44, 'Đang ngủ', 'Asleep') + rect(128, 104, 260, 74, '#ffffff', '#cbd5e1') + line('M138,162 h40 l8,-44 l10,44 h114 l8,-30 l8,30 h50', RED, 4) + lab(64, 134, 'Chú Hải', 'Mr Hai') +
    arrow(144, 206, 376, 206, MUTED, 3) + lab(69, 212, 'Thời gian', 'Time'), 244);

  /** Multiple choice; at = place of the right option. */
  function mc(id, at, kind, prompt, correct, good, wrong, explain, figure) {
    var options = wrong.map(function (w) { return { text: w[0], feedback: w[1] }; });
    options.splice(at, 0, { text: correct, correct: true, feedback: good });
    var out = { id: 'b8fa-' + id, type: 'mcq', kind: kind, prompt: prompt, options: options, explain: explain };
    if (figure) out.figure = figure;
    return out;
  }

  KL.registerLesson({
    id: 'b8-first-aid',
    version: 1,
    minutes: 25,
    summary: q('Con kiểm tra an toàn, gọi 115 và người lớn, xem hơi thở, rồi làm theo dấu hiệu: ép tim, ép vết máu, giữ yên hay ghi giờ.', 'Check for danger, call 115 and an adult, check the breathing, then act on the signs: compressions, pressure, keeping still or noting the time.'),
    terms: [
      { vi: 'sơ cứu', en: 'first aid', note: q('việc giúp ngay tại chỗ khi chờ nhân viên y tế', 'help given on the spot while waiting for medical staff') },
      { vi: 'ép tim ngoài lồng ngực', en: 'chest compressions', note: q('ấn mạnh, đều vào giữa ngực để đẩy máu đi', 'firm, steady pushes on the middle of the chest that move the blood') },
      { vi: 'cục máu đông', en: 'blood clot', note: q('khối máu đặc bịt chỗ mạch bị rách', 'thickened blood that plugs a torn vessel') },
      { vi: 'đột quỵ', en: 'stroke', note: q('mạch máu não bị tắc hoặc vỡ nên một phần não thiếu máu', 'a blocked or burst vessel leaves part of the brain without blood') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo Sức khỏe & Đời sống', verified: '2026-12-26', title: q('Hướng dẫn kỹ thuật ép tim ngoài lồng ngực trong trường hợp ngưng tim | SKĐS', 'How to give chest compressions in cardiac arrest (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=iM_CCYprFlw' },
      { kind: 'video', lang: 'en', source: 'UW Medicine', verified: '2026-12-26', title: q('Nhận ra dấu hiệu đột quỵ (tiếng Anh)', 'Know the warning signs of stroke with BE FAST'), url: 'https://www.youtube.com/watch?v=j8pvpdyGb7w' }
    ],
    steps: {
      hook: {
        scenario: q('Trên đường đi học về, con thấy một chú ngã xe máy, nằm im giữa đường. Xe vẫn chạy qua hai bên.', 'On the way home from school you see a man who fell off his motorbike. He lies still on the road and traffic keeps passing on both sides.'),
        figure: { svg: hookPic, alt: q('Một người nằm trên đường, hai ô tô chạy gần đó, một học sinh đứng trên vỉa hè.', 'A person lies on the road, two cars drive nearby, and a pupil stands on the pavement.') },
        prompt: q('Con làm gì trước tiên?', 'What do you do first?'),
        options: [
          { text: q('Chạy ngay ra đỡ chú ngồi dậy', 'Run out and help him sit up') },
          { text: q('Đứng lại, nhìn xe cộ quanh chú', 'Stop and check the traffic') },
          { text: q('Đi tìm nước mang ra cho chú uống', 'Go and find some water for him') }
        ],
        answer: 1,
        reveal: q('Nếu con lao ra và bị xe đâm thì có thêm một người bị nạn mà chưa ai gọi giúp. Con đứng chỗ an toàn, gọi người lớn và gọi 115. Bài này chỉ cho con thứ tự các việc và vì sao mỗi việc có ích.', 'If you run out and get hit, there are two people hurt and nobody has called for help. Stand somewhere safe, call an adult and call 115. This lesson shows the order of actions and why each one helps.')
      },
      explore: {
        intro: q('Con đọc dấu hiệu, đoán việc cần làm, rồi xem vì sao. Chỉ lần đoán đầu của mỗi tình huống được tính.', 'Read the signs, guess what to do, then see why. Only the first guess for each case counts.'),
        widget: 'b8-first-aid/first-steps',
        tasks: [
          { id: 'first-four', auto: true, text: q('Ở trò “Việc đầu tiên”, đoán đúng ngay lần đầu ở 4 tình huống.', 'In “First action”, get 4 cases right on the first guess.') },
          { id: 'first-kinds', auto: true, text: q('Ở trò “Việc đầu tiên”, có 4 câu đúng trở lên và đủ cả ba loại việc.', 'In “First action”, get 4 or more right, covering all three kinds of action.') },
          { id: 'signs-four', auto: true, text: q('Ở trò “Nhìn dấu hiệu”, đoán đúng ngay lần đầu ở 4 tình huống.', 'In “Read the signs”, get 4 cases right on the first guess.') },
          { id: 'signs-kinds', auto: true, text: q('Ở trò “Nhìn dấu hiệu”, có 4 câu đúng trở lên và đủ cả ba loại việc.', 'In “Read the signs”, get 4 or more right, covering all three kinds of action.') }
        ]
      },
      why: {
        blocks: [
          { type: 'callout', kind: 'warning', text: q('Đọc bài không thay được lớp học sơ cứu. **Không bao giờ ép tim thử lên người khoẻ.** Việc của con là giữ an toàn và gọi giúp.', 'Reading does not replace hands-on training. **Never practise compressions on a healthy person.** Your job is to stay safe and call for help.') },
          { type: 'chain', title: q('Năm việc theo thứ tự', 'Five actions in order'), items: [
            { svg: look, alt: q('Một học sinh đứng xa người nằm trên đường, cạnh biển cảnh báo.', 'A pupil stands away from a person lying on the road, near a warning sign.'), text: q('Nhìn quanh trước: xe cộ, nước sâu, dây điện, vật đang rơi. Còn nguy hiểm thì không lại gần.', 'Look around first: traffic, deep water, electric wires, falling things. If there is danger, do not go near.') },
            { svg: tap, alt: q('Một người gọi và vỗ vai người nằm.', 'Someone calls to the lying person and taps the shoulder.'), text: q('An toàn rồi thì gọi to và vỗ vai. Có đáp lời nghĩa là người đó còn tỉnh, con hỏi được chỗ nào đau.', 'If it is safe, call loudly and tap the shoulder. An answer means the person is awake, and you can ask what hurts.') },
            { svg: call, alt: q('Điện thoại hiện số 115 và hai người chạy tới.', 'A phone showing 115 and two people coming.'), text: q('Không đáp thì gọi 115 và gọi người lớn ngay. Xe cấp cứu cần thời gian để tới nơi.', 'No answer? Call 115 and an adult at once. The ambulance needs time to arrive.') },
            { svg: breathe, alt: q('Hai mũi tên lên xuống ở ngực người nằm.', 'Two arrows, up and down, at the chest of the lying person.'), text: q('Trong lúc gọi, nhìn ngực không quá 10 giây: có lên xuống đều như người đang ngủ không?', 'While calling, watch the chest for no more than 10 seconds: does it rise and fall evenly, like a sleeper’s?') },
            { svg: act, alt: q('Ba ô: ép tim, ép chỗ chảy máu, giữ yên chỗ gãy.', 'Three boxes: heart compressions, pressing on bleeding, keeping a break still.'), text: q('Báo 115 điều con thấy. Người lớn làm theo dấu hiệu và lời hướng dẫn qua điện thoại.', 'Tell 115 what you see. Adults act on the signs and on the advice given over the phone.') }
          ] },
          { type: 'check', question: mc('c1', 1, 'what-if', q('Cô Hoa ngã xuống, tay vẫn chạm chiếc quạt đang cắm điện. Gọi cô không đáp. Con làm gì trước?', 'Hoa has collapsed with her hand still on a plugged-in fan. She does not answer. What do you do first?'),
            q('Gọi người lớn ngắt điện, đứng xa cô', 'Stay back and get an adult to cut the power'), q('Cơ thể cô có thể đang dẫn điện sang người chạm vào.', 'Her body may pass the current to whoever touches her.'), [
              [q('Lay vai cô thật mạnh cho cô tỉnh lại', 'Shake her shoulder hard until she wakes up'), q('Chỗ này đã an toàn cho người lay vai chưa?', 'Is it safe yet for the person who shakes her?')],
              [q('Nắm chân cô kéo ra khỏi chiếc quạt', 'Take her legs and pull her away from the fan'), q('Con nghĩ xem dòng điện đi tiếp vào đâu khi con nắm chân cô.', 'Think where the current goes next when you hold her legs.')]
            ], q('Còn chạm nguồn điện thì chỗ đó chưa an toàn. Ngắt điện xong mới tới gần, gọi 115 và xem hơi thở.', 'While she touches the power source, the place is not safe. Cut the power, then go near, call 115 and check the breathing.')) },
          { type: 'chain', title: q('Vì sao ép tim cứu được não', 'Why compressions protect the brain'), items: [
            { svg: noAir, alt: q('Đường từ phổi tới não bị gạch chéo.', 'The path from the lungs to the brain is crossed out.'), text: q('Ngừng thở thì oxygen không vào máu nữa. Tim ngừng thì máu cũng không chảy lên não.', 'When breathing stops, no new oxygen enters the blood. When the heart stops, no blood flows to the brain.') },
            { svg: minutes, alt: q('Bộ não cạnh đồng hồ, ghi khoảng 4 phút.', 'A brain next to a clock, labelled about 4 minutes.'), text: q('Tế bào não gần như không có oxygen để dành. Chỉ khoảng 4 phút thiếu máu, não có thể hỏng vĩnh viễn.', 'Brain cells keep almost no spare oxygen. After only about 4 minutes without blood, the damage can be permanent.') },
            { svg: push, alt: q('Mũi tên ấn xuống giữa ngực, máu chảy từ tim lên đầu.', 'An arrow pushes down on the middle of the chest and blood flows from the heart to the head.'), text: q('Ấn mạnh vào giữa ngực làm tim bị ép lại, đẩy máu còn oxygen lên não.', 'A firm push on the middle of the chest squeezes the heart and sends blood that still has oxygen to the brain.') },
            { svg: keep, alt: q('Một người ép tim, xe cấp cứu 115 đang tới.', 'Someone gives compressions while the 115 ambulance arrives.'), text: q('Người lớn ép đều 100 đến 120 lần mỗi phút, tới khi nhân viên y tế thay. Dừng ép là máu dừng chảy.', 'An adult keeps a steady 100 to 120 a minute until medical staff take over. When pushing stops, the blood stops.') }
          ] },
          { type: 'callout', kind: 'real', text: q('Người đuối nước rất cần được thổi ngạt, việc này dành cho người đã tập. Người chưa tập thì ép tim theo lời 115.', 'A drowned person badly needs breaths, which are for trained people to give. An untrained adult gives compressions as 115 says.') },
          { type: 'callout', kind: 'real', text: q('Sách học của con có thể ghi ấn ngực 12–20 lần mỗi phút; tài liệu mới ghi 100–120 lần mỗi phút để đẩy máu đi.', 'Your schoolbook may say 12–20 chest pushes a minute; newer guidance says 100–120 a minute, to move the blood.') },
          { type: 'chain', title: q('Chảy máu và gãy xương', 'Bleeding and broken bones'), items: [
            { svg: cloth, alt: q('Chiếc khăn ép chặt lên cẳng tay.', 'A cloth pressed firmly on a forearm.'), text: q('Máu chảy nhiều thì ép chặt bằng khăn sạch. Lực ép làm máu ra chậm hơn.', 'For heavy bleeding, press hard with a clean cloth. The pressure slows the blood coming out.') },
            { svg: clot, alt: q('Cục máu đông bịt chỗ rách trên thành mạch máu.', 'A blood clot plugs the tear in a vessel wall.'), text: q('Máu chảy chậm thì cục máu đông kịp hình thành và bịt chỗ rách. Việc này cần thời gian, nên phải ép liên tục.', 'With slower blood, a clot has time to form and plug the tear. This takes time, so keep pressing.') },
            { svg: bone, alt: q('Hai đầu xương gãy nằm sát mạch máu.', 'Two ends of a broken bone lie close to a blood vessel.'), text: q('Đầu xương gãy có thể sắc, nằm sát mạch máu và dây thần kinh. Giữ yên để nó không làm rách thêm.', 'Broken ends can be sharp and lie close to vessels and nerves. Keeping still stops them from tearing more.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Nhiều người nghĩ tay chân cong thì nên kéo cho thẳng. Kéo như vậy có thể làm rách thêm mạch máu và dây thần kinh.', 'Many people think a bent limb should be pulled straight. That can tear more vessels and nerves.') },
          { type: 'check', question: mc('c2', 2, 'explain', q('Lan đang ép khăn lên vết đứt ở chân bạn thì máu thấm ướt hết khăn. Lan nên làm gì tiếp?', 'Lan is pressing a cloth on a cut in her friend’s leg. Blood has soaked right through it. What should she do next?'),
            q('Đặt thêm khăn lên trên, ép mạnh hơn', 'Add another cloth on top and press harder'), q('Lớp khăn dưới giữ nguyên nên cục máu đông không bị bong.', 'The lower cloth stays, so the clot is not torn away.'), [
              [q('Nhấc khăn ra xem máu đã ngừng chưa', 'Lift the cloth to see if it has stopped'), q('Điều gì xảy ra với cục máu đông mới có đang dính vào khăn?', 'What happens to the new clot that is stuck to the cloth?')],
              [q('Bỏ khăn ướt đi, để vết đứt khô dần', 'Take the wet cloth off and let the cut dry'), q('Không còn lực ép thì máu chảy nhanh hay chậm hơn?', 'With no pressure, does the blood flow faster or slower?')]
            ], q('Mỗi lần nhấc khăn là một lần có thể kéo bong cục máu đông vừa hình thành, máu lại chảy như lúc đầu.', 'Each time the cloth is lifted, the new clot may come off and the bleeding starts again.')) },
          { type: 'figure', svg: stroke, alt: q('Bốn ô: mặt lệch, tay yếu, nói ngọng, ghi giờ và gọi.', 'Four boxes: face drops, weak arm, slurred speech, time to call.'), caption: q('Một phần não thiếu máu nên mặt, tay hay lời nói thay đổi đột ngột. Thấy một dấu hiệu là gọi 115 và ghi giờ bắt đầu. Thuốc tan cục máu đông thường chỉ dùng được trong khoảng 4,5 giờ đầu.', 'Part of the brain lacks blood, so the face, arm or speech suddenly changes. One sign is enough to call 115 and note the starting time. Clot-dissolving medicine usually works only in about the first 4.5 hours.') },
          { type: 'callout', kind: 'myth', text: q('Nhiều người nghĩ chích đầu ngón tay thì đỡ đột quỵ. Cách này không chữa được mạch máu não, lại mất thời gian quý.', 'Many people think pricking the fingertips helps a stroke. It does nothing for the brain’s vessels and wastes precious time.') },
          { type: 'figure', svg: info, alt: q('Bốn điều báo cho 115: địa chỉ, số điện thoại, chuyện xảy ra, số người và tình trạng.', 'Four things to tell 115: address, phone number, what happened, how many people and how they are.'), caption: q('Bốn điều nhân viên 115 cần biết. Số 115 đang dần gộp vào 113; hiện gọi 115 hay 113 đều gặp được nhân viên y tế.', 'Four things the 115 operator needs. 115 is slowly being merged into 113; for now either number reaches medical staff.') }
        ]
      },
      summary: {
        figure: { svg: act, alt: q('Ba ô: ép tim, ép chỗ chảy máu, giữ yên chỗ gãy.', 'Three boxes: heart compressions, pressing on bleeding, keeping a break still.') },
        keyPoints: [
          { svg: look, alt: q('Học sinh đứng xa chỗ nguy hiểm và nhìn quanh.', 'A pupil stands back from danger and looks around.'), text: q('Giữ an toàn cho mình trước, rồi gọi 115 và người lớn.', 'Keep yourself safe first, then call 115 and an adult.') },
          { svg: push, alt: q('Ép xuống giữa ngực, máu lên não.', 'Pushing on the chest sends blood to the brain.'), text: q('Gọi không đáp, ngực nằm im: người lớn ép tim ngay.', 'No answer and a still chest: an adult starts compressions at once.') },
          { svg: cloth, alt: q('Khăn sạch ép chặt lên cẳng tay.', 'A clean cloth pressed on a forearm.'), text: q('Chảy máu nhiều: ép chặt và ép liên tục.', 'Heavy bleeding: press hard and keep pressing.') },
          { svg: bone, alt: q('Xương gãy nằm sát mạch máu.', 'A broken bone close to a vessel.'), text: q('Nghi gãy xương: giữ yên đúng tư thế đang có.', 'Maybe broken: keep it still, just as it is.') },
          { svg: stroke, alt: q('Mặt lệch, tay yếu, nói ngọng, ghi giờ.', 'Face, arm, speech, time.'), text: q('Mặt lệch, tay yếu, nói ngọng: gọi 115 và ghi giờ.', 'Face, arm or speech changes: call 115 and note the time.') }
        ],
        links: [
          { lesson: 'b8-breathing', note: q('Con đã biết phổi đưa oxygen vào máu. Vì vậy hơi thở là điều phải xem sớm khi có người gọi không đáp.', 'You know the lungs put oxygen into the blood. That is why breathing is checked early when someone does not respond.') },
          { lesson: 'b8-circulation', note: q('Tim đẩy máu đi khắp cơ thể. Ép tim là làm thay việc đó bằng tay.', 'The heart pushes blood around the body. Compressions do that job by hand.') },
          { lesson: 'b8-movement', note: q('Con đã học cấu tạo xương. Ở đây con biết vì sao xương gãy phải được giữ yên.', 'You learned how bones are built. Here you see why a broken one must be kept still.') }
        ]
      },
      practice: {
        questions: [
          { id: 'b8fa-p1', type: 'order', kind: 'explain',
            prompt: q('Trong sân trường, bác bảo vệ bỗng ngã xuống, nằm im. Con xếp các việc theo thứ tự nên làm.', 'In the schoolyard the guard suddenly falls and lies still. Put the actions in the order they should happen.'),
            items: [
              { text: q('Nhìn quanh bác xem có gì nguy hiểm', 'Look for anything dangerous around him') },
              { text: q('Vỗ vai, gọi to: “Bác ơi!”', 'Tap his shoulder and call out: “Sir!”') },
              { text: q('Gọi 115, nhờ bạn chạy đi gọi thầy', 'Call 115 and send a friend for a teacher') },
              { text: q('Nhìn ngực bác xem có thở đều không', 'Watch his chest for even breathing') },
              { text: q('Thầy ép tim theo lời nhân viên 115', 'The teacher gives compressions as 115 says') }
            ],
            wrongFeedback: q('Với mỗi việc, con hỏi: phải biết điều gì trước thì mới làm việc này được?', 'For each action ask: what must be known before this can be done?'),
            explain: q('An toàn rồi mới lại gần. Biết bác không đáp mới cần gọi 115. Vừa gọi vừa xem hơi thở thì biết có phải ép tim không.', 'Go near only when it is safe. No answer means a call to 115. Checking the breathing during the call shows whether compressions are needed.') },
          mc('p2', 0, 'connect', q('Ở bài hô hấp, con biết không khí phải vào ra phổi đều đặn. Chú Hải gọi không đáp, lâu lâu mới ngáp mạnh một cái, như hình. Con báo 115 thế nào?', 'In the lesson on breathing you learned that air must keep moving in and out of the lungs. Mr Hai does not respond and only gasps now and then, as shown. What do you tell 115?'),
            q('Chú không thở bình thường', 'He is not breathing normally'), q('Vài cái ngáp thưa không đưa đủ không khí vào phổi.', 'A few rare gasps do not bring enough air into the lungs.'), [
              [q('Chú vẫn thở, chỉ là ngủ say', 'He is breathing, just sound asleep'), q('Con so hai đường trong hình: người ngủ thở ra sao?', 'Compare the two lines: how does a sleeper breathe?')],
              [q('Chú thở chậm vì quá mệt', 'He breathes slowly as he is tired'), q('Người mệt vẫn đáp lời khi được gọi. Chú Hải thì sao?', 'A tired person still answers when called. What about Mr Hai?')]
            ], q('Người vừa ngừng tim có thể còn ngáp thưa. Đó không phải là thở. Báo sớm thì 115 hướng dẫn ép tim ngay.', 'Someone whose heart has just stopped may still gasp. That is not breathing. Report it early and 115 can guide compressions at once.'),
            { svg: traces, alt: q('Hai đường ghi cử động ngực: người ngủ có nhiều nhịp đều nhau, chú Hải chỉ có hai nhịp nhọn cách xa nhau.', 'Two lines of chest movement: the sleeper has many even waves, Mr Hai has only two sharp ones far apart.') }),
          mc('p3', 2, 'real-world', q('Con đã đọc xong địa chỉ cho 115. Mẹ đang xem hơi thở của ông. Con làm gì với chiếc điện thoại?', 'You have given 115 the address. Mum is checking Grandpa’s breathing. What do you do with the phone?'),
            q('Bật loa ngoài, để cạnh mẹ và nghe tiếp', 'Put it on speaker near Mum and keep listening'), q('Mẹ rảnh hai tay mà vẫn nghe được hướng dẫn.', 'Mum has both hands free and still hears the advice.'), [
              [q('Tắt máy ngay để 115 còn điều xe cho nhanh', 'Hang up at once so 115 can send the ambulance'), q('Trong lúc chờ xe, ai sẽ chỉ cho mẹ cách làm?', 'While you wait, who will tell Mum what to do?')],
              [q('Tắt máy rồi gọi cho họ hàng tới giúp', 'Hang up and ring relatives to come and help'), q('Tình trạng của ông thay đổi thì ai cần biết trước?', 'If Grandpa gets worse, who needs to know first?')]
            ], q('Nhân viên 115 vừa điều xe vừa hướng dẫn sơ cứu và có thể hỏi thêm. Con chỉ cúp máy khi họ bảo xong.', '115 staff send the ambulance and guide first aid at the same time, and may ask more. Hang up only when they say so.')),
          mc('p4', 1, 'find-error', q('Mảnh kính cắm trong bắp tay chị Vy, máu chảy nhiều. Bạn Khoa để yên mảnh kính, gọi 115, rồi đặt khăn lên trên mảnh kính và ấn thẳng xuống. Khoa sai ở đâu?', 'A piece of glass is stuck in Vy’s arm and it bleeds a lot. Khoa leaves the glass in, calls 115, then puts a cloth over the glass and pushes straight down. Where is his mistake?'),
            q('Ấn thẳng lên mảnh kính', 'Pushing right on the glass'), q('Ấn như vậy đẩy kính vào sâu hơn.', 'That drives the glass deeper.'), [
              [q('Không rút mảnh kính ra', 'Not pulling out the glass'), q('Mảnh kính đang bịt một phần chỗ rách. Rút ra thì máu sẽ thế nào?', 'The glass plugs part of the tear. What would the blood do if it came out?')],
              [q('Gọi 115 khi chưa cầm máu', 'Calling 115 before it stops'), q('Máu chảy nhiều thì chờ thêm có lợi gì không?', 'With heavy bleeding, does waiting help at all?')]
            ], q('Vật cắm sâu cứ để yên cho bác sĩ lấy. Người giúp ép chặt hai bên, sát cạnh vật đó.', 'Leave a stuck object for the doctor. The helper presses firmly on both sides, close beside it.')),
          mc('p5', 0, 'what-if', q('Hai bạn ngã xe, cẳng tay đều sưng và rất đau. Ngón tay An vẫn hồng. Ngón tay Bình tái nhợt dần. Con báo 115 điều gì về Bình?', 'Two friends fell off a bike. Both have a swollen, very painful forearm. An’s fingers are still pink. Binh’s are turning very pale. What do you tell 115 about Binh?'),
            q('Bình cần giúp gấp hơn, máu khó tới bàn tay', 'Binh is more urgent: little blood reaches the hand'), q('Màu hồng của ngón tay là do máu tới nơi.', 'Fingers look pink because blood reaches them.'), [
              [q('Hai bạn như nhau, vì cùng đau ở cẳng tay', 'Both are the same: each has a sore forearm'), q('Con so màu ngón tay của hai bạn xem khác nhau vì đâu.', 'Compare the colour of their fingers. What could cause the difference?')],
              [q('Bình nhẹ hơn, vì tay tái là máu đã ngừng chảy', 'Binh is better off: pale means no more bleeding'), q('Bàn tay không có máu tới thì tế bào ở đó sống bằng gì?', 'If no blood reaches the hand, what do its cells live on?')]
            ], q('Xương lệch hoặc chỗ sưng có thể cản máu xuống bàn tay. Tay chân tái hay tím sau chấn thương phải báo 115 ngay, vẫn giữ yên chỗ đau.', 'A shifted bone or swelling can cut the blood flow to the hand. A pale or blue limb after an injury must be reported to 115 at once; keep it still.')),
          { id: 'b8fa-p6', type: 'numeric', kind: 'compute',
            prompt: q('Trong lớp sơ cứu, cô Mai tập trên hình nộm và ép được 40 lần trong 30 giây. Cần ít nhất 100 lần mỗi phút. Trong 30 giây, cô phải ép thêm ít nhất bao nhiêu lần?', 'In a first-aid class Mai practises on a manikin and gives 40 compressions in 30 seconds. At least 100 a minute are needed. How many more, at least, must she give in 30 seconds?'),
            answer: 10, tolerance: 0, unit: q('lần', 'compressions'),
            commonErrors: [
              { value: 60, feedback: q('Con đã so số lần trong 30 giây với số lần trong cả phút. Hai khoảng thời gian phải bằng nhau.', 'You compared a count for 30 seconds with a count for a whole minute. The two times must be equal.') },
              { value: 20, feedback: q('Đó là số lần thiếu trong cả phút. Câu hỏi chỉ hỏi 30 giây.', 'That is the number missing in a whole minute. The question asks about 30 seconds.') }
            ],
            wrongFeedback: q('Con tìm xem 30 giây là mấy phần của một phút, rồi tính số lần cần có trong 30 giây.', 'Find what part of a minute 30 seconds is, then work out how many are needed in 30 seconds.'),
            explain: q('30 giây là nửa phút nên cần ít nhất 100 : 2 = 50 lần. Cô mới ép 40 lần, còn thiếu 50 − 40 = 10 lần.', '30 seconds is half a minute, so at least 100 ÷ 2 = 50 are needed. Mai gave 40, so 50 − 40 = 10 are missing.') }
        ]
      },
      apply: {
        intro: q('Ba tình huống có thể gặp thật ở hồ nước, ở nhà và trên đường. Con chọn việc làm và nói vì sao.', 'Three situations that can really happen at a lake, at home and on the road. Choose what to do and say why.'),
        mission: q('Con cùng bố mẹ viết một tờ giấy dán cạnh cửa: số 115, địa chỉ nhà, một mốc dễ thấy, số điện thoại của bố mẹ. Rồi chơi đóng vai: một người làm nhân viên 115 hỏi, con trả lời. Chỉ đóng vai, không gọi thật.', 'With your parents, write a note for the door: 115, your address, a landmark, your parents’ phone numbers. Then role-play: one person is the 115 operator and asks, you answer. Only pretend; do not make a real call.'),
        questions: [
          mc('a1', 2, 'real-world', q('Một bạn vừa được vớt lên bờ hồ, gọi không đáp. Chú Tâm định vác ngược bạn lên vai rồi chạy cho nước chảy ra. Con nói gì với chú?', 'A child has just been pulled out of a lake and does not respond. Tam wants to carry the child upside down and run, so the water drains out. What do you tell him?'),
            q('Đặt bạn nằm xuống, xem hơi thở, gọi 115', 'Lay the child down, check breathing, call 115'), q('Não đang thiếu oxygen, từng phút đều quý.', 'The brain is short of oxygen and every minute counts.'), [
              [q('Vác ngược cũng được, nhưng chỉ một phút thôi', 'Upside down is fine, but only for a minute'), q('Trong một phút đó, oxygen có tới được não không?', 'During that minute, does any oxygen reach the brain?')],
              [q('Đặt bạn nằm xuống, ấn bụng cho nước ra hết', 'Lay the child down and press the belly to drain it'), q('Thứ não đang thiếu là gì? Nước trong bụng có phải việc gấp nhất không?', 'What is the brain short of? Is water in the belly the most urgent thing?')]
            ], q('Dốc ngược làm chậm việc cứu, còn nước trong phổi thường rất ít. Bạn không thở thì người đã tập thổi ngạt và ép tim ngay.', 'Holding a child upside down delays the rescue, and there is usually little water in the lungs. If there is no breathing, a trained person gives breaths and compressions at once.')),
          mc('a2', 1, 'real-world', q('Bà ngoại bỗng méo miệng, nói ngọng. Mười phút sau bà nói lại bình thường và bảo: “Bà khoẻ rồi, đừng gọi ai.” Con làm gì?', 'Grandma’s mouth suddenly drooped and her speech was slurred. Ten minutes later she speaks normally and says: “I am fine, do not call anyone.” What do you do?'),
            q('Vẫn báo bố mẹ gọi 115, kể giờ bắt đầu', 'Still have your parents call 115 and give the time'), q('Hết dấu hiệu không có nghĩa là hết nguy hiểm.', 'No more signs does not mean no more danger.'), [
              [q('Để bà ngủ một giấc, sáng mai mới đi khám', 'Let her sleep and see a doctor in the morning'), q('Nếu mạch máu não tắc lại trong đêm, ai sẽ nhận ra?', 'If the vessel blocks again at night, who will notice?')],
              [q('Cho bà uống thuốc huyết áp rồi theo dõi thêm', 'Give her blood-pressure pills and keep watching'), q('Con đã biết chắc bà bị gì chưa, và bà có nuốt an toàn không?', 'Do you know for sure what is wrong, and can she swallow safely?')]
            ], q('Mạch máu não có thể vừa tắc rồi thông, và có thể tắc lại nặng hơn. Đi viện ngay thì bác sĩ còn kịp ngăn.', 'A vessel in the brain may have blocked and opened again, and may block again, worse. Going to hospital now gives doctors time to prevent that.')),
          { id: 'b8fa-a3', type: 'open', kind: 'explain',
            prompt: q('Trên đường vắng xe, Minh ngã xe đạp. Minh vẫn nói chuyện được. Cẳng chân chảy máu nhiều, cẳng tay cong lạ. Con làm gì trước, làm gì sau, và vì sao?', 'On an empty road Minh falls off his bike. He can talk. His lower leg is bleeding heavily and his forearm is oddly bent. What do you do first, what next, and why?'),
            points: [
              q('Chỗ đó an toàn thì lại gần, gọi người lớn và 115.', 'If the place is safe, go near, and call an adult and 115.'),
              q('Ép chặt vết chảy máu trước, để máu chảy chậm và đông lại.', 'Press on the bleeding first, so the blood slows down and clots.'),
              q('Giữ yên cẳng tay, vì xương gãy có thể làm rách mạch máu, dây thần kinh.', 'Keep the forearm still: a broken bone can tear vessels and nerves.')
            ],
            model: q('Đường vắng nên con lại gần được. Con gọi người lớn và 115. Máu đang mất nên phải ép chặt vết ở chân trước, ép liên tục cho máu đông. Cẳng tay có thể gãy, con bảo Minh giữ yên, không kéo thẳng, để xương không làm rách mạch máu và dây thần kinh.', 'The road is empty, so I can go near. I call an adult and 115. Blood is being lost, so I press on the leg first and keep pressing until it clots. The arm may be broken: Minh keeps it still and nobody straightens it, so the bone does not tear vessels or nerves.'),
            explain: q('Bài làm tốt có đủ thứ tự và nói được mỗi việc giúp gì cho cơ thể Minh.', 'A good answer gives the order and says how each action helps Minh’s body.') }
        ]
      },
      review: {
        cards: [
          { id: 'b8fa-r1', front: q('Thấy người bị nạn, vì sao phải nhìn quanh trước khi lại gần?', 'Why look around before going near an injured person?'), back: q('Để mình không thành nạn nhân tiếp theo. Mình an toàn thì mới gọi giúp được.', 'So that you do not become the next victim. Only a safe person can call for help.') },
          { id: 'b8fa-r2', front: q('Ép tim giúp não bằng cách nào?', 'How do chest compressions help the brain?'), back: q('Ấn giữa ngực làm tim bị ép, đẩy máu còn oxygen lên não.', 'Pushing on the chest squeezes the heart and sends blood with oxygen to the brain.') },
          { id: 'b8fa-r3', front: q('Ép chặt chỗ chảy máu có tác dụng gì?', 'What does pressing on a bleeding wound do?'), back: q('Máu chảy chậm lại nên cục máu đông kịp hình thành và bịt chỗ rách.', 'The blood slows down, so a clot has time to form and plug the tear.') },
          { id: 'b8fa-r4', front: q('Ba dấu hiệu đột quỵ dễ thấy là gì?', 'What are three easy signs of a stroke?'), back: q('Mặt lệch, một tay yếu, nói ngọng, tới đột ngột. Gọi 115 và ghi giờ.', 'A drooping face, one weak arm, slurred speech, all sudden. Call 115 and note the time.') },
          { id: 'b8fa-r5', front: q('Gọi 115 cần báo những gì?', 'What do you tell 115?'), back: q('Địa chỉ và mốc dễ thấy, số điện thoại, chuyện gì xảy ra, mấy người và tình trạng ra sao.', 'The address and a landmark, your phone number, what happened, how many people and how they are.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
