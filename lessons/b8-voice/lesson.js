/* Lesson: b8-voice — Cổ vũ xong khản tiếng: hơi thở làm dây thanh rung thành tiếng, vì sao dây thanh sưng thì khản, giữ giọng thế nào, khi nào đi khám (KHTN 8, Chương VII, hệ hô hấp ở người, phần mở rộng). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang):
 * - Dây thanh mở khi thở, khép lại khi nói; khí từ phổi làm chúng rung; họng, mũi, miệng nặn tiếng; đừng hét cũng đừng nói thầm, đừng nói át tiếng ồn, uống nước, tránh khói, dùng micro, nghỉ giọng khi khản:
 *   NIDCD, NIH, Taking Care of Your Voice (cập nhật 2025-06-11), https://www.nidcd.nih.gov/health/taking-care-your-voice .
 * - Khản tiếng, cổ vũ quá sức là một nguyên nhân; đi khám khi quá 3 tuần, khám sớm khi khó nuốt, đau lúc nói hay nuốt, có cục ở cổ, khó thở, ho ra máu, mất hẳn tiếng quá vài ngày: NIDCD, Hoarseness (2017-03-06), https://www.nidcd.nih.gov/health/hoarseness .
 *   Lưỡi và môi nặn tiếng thành lời: NIDCD, https://www.nidcd.nih.gov/news/multimedia/how-does-human-body-produce-voice-and-speech-text-version .
 * - Khoảng 110 lần một giây ở đàn ông, 180 đến 220 ở phụ nữ, khoảng 300 ở trẻ em; khí đẩy hé ra rồi khép lại, không phải bị gảy như dây đàn; khép không kín thì khí lọt, giọng thều thào: The Voice Foundation,
 *   https://voicefoundation.org/health-science/voice-disorders/anatomy-physiology-of-voice-production/understanding-voice-production/ .
 * - Độ cao tuỳ chiều dài, khối lượng, độ căng; hơi mạnh thì dây thanh bật ra xa hơn, tiếng to hơn: HyperPhysics, Georgia State University, https://hyperphysics.gsu.edu/hbase/music/voice.html .
 *   Giọng mỗi người khác nhau vì dây thanh khác chiều dài, độ dày, độ căng; há miệng to thì tiếng to hơn: MyHealth Alberta (2026-05-20), https://myhealth.alberta.ca/speech-language-hearing/voice-and-resonance/how-your-voice-works .
 * - Nói to, la hét thì hai dây thanh ép vào nhau mạnh hơn khi chạm, quá sức thì viêm, ứ dịch; khép không kín thì khí lọt: Zhang, The Physical Aspects of Vocal Health (2021), https://pmc.ncbi.nlm.nih.gov/articles/PMC8758045 .
 *   Dùng giọng quá nhiều làm dây thanh sưng, khép không khít, rung không đều, không ngân được lâu như trước: InformedHealth.org, IQWiG (2024-03-25), https://www.ncbi.nlm.nih.gov/books/NBK534635/ .
 *   Dây thanh trẻ em rung khoảng 300 lần một giây, rung gắng sức thì đỏ, sưng; đừng gọi nhau từ phòng này sang phòng kia: Great Ormond Street Hospital (2019-08), https://www.gosh.nhs.uk/conditions-and-treatments/procedures-and-treatments/encouraging-your-child-produce-healthy-voice/ .
 * - Âm s không có dây thanh rung, âm z thì có: Britannica, https://www.britannica.com/topic/voice-phonetics .
 * - Thường tự hết sau 1 đến 2 tuần, quá 2 tuần chưa đỡ thì khám, đừng nói to hay nói thầm, tránh khói bụi, khó thở thì gọi cấp cứu: NHS, Laryngitis (2024-01-17), https://www.nhs.uk/conditions/laryngitis/ .
 * - Trẻ em khản quá 1 tuần, người lớn quá 2 đến 3 tuần thì khám; khó thở, khó nuốt, trẻ nhỏ chảy dãi, trẻ dưới 3 tháng thì liên hệ bác sĩ ngay: MedlinePlus (2024-10-28), https://medlineplus.gov/ency/article/003054.htm .
 * - Việt Nam: khản tiếng thường tự hết sau vài ngày, quá 2 tuần (có chỗ ghi 3 tuần) thì đi khám: Bệnh viện Đa khoa Tâm Anh (cập nhật 2025-06-01), https://tamanhhospital.vn/benh/khan-tieng/ .
 *   Mốc mỗi nơi mỗi khác (AAO-HNS, https://www.enthealth.org/conditions/hoarseness/ : 4 tuần). Bài dạy mốc sớm nhất, 1 tuần cho trẻ em và 2 tuần cho người lớn, nên an toàn theo mọi nơi.
 * - Ho ra máu: vài vệt nhỏ thì khám gấp, nhiều hơn hay kèm khó thở thì gọi cấp cứu: NHS (2024-06-13), https://www.nhs.uk/symptoms/coughing-up-blood/ . Bài dạy trẻ gọi người lớn và 115 ngay, sớm hơn mức ấy.
 * - Lại gần mà nói, vỗ tay hoặc dùng đồ phát tiếng thay cho hét, dùng micro: Children's Wisconsin (2023-01), https://childrenswi.org/publications/teaching-sheet/speech-language/1345-vocal-hygiene .
 *   Ồn thì ta tự nói to lên, nên tắt tivi; nhấp nước thay cho hắng giọng: Frimley Health NHS (2024-09-27), https://www.fhft.nhs.uk/patients-and-visitors/patient-information-library/voice-care-children .
 * - Máy tạo rung đặt ở cổ, miệng, lưỡi, môi nặn thành lời: NYU Langone Health, https://nyulangone.org/conditions/laryngeal-cancer/treatments/voice-restoration-for-laryngeal-cancer .
 * Tên, chuyện và số đo của các bạn trong bài là giả sử. Hình vẽ để hiểu, không theo tỉ lệ thật. Bài không thay bác sĩ, không nêu tên thuốc. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-voice/voice-lab'].model.draw, lungs = D.lungs, above = D.above, section = D.section, mouth = D.mouth, wave = D.wave;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', AIR = '#0369a1', SKIN = '#f5d0b0', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (000)(?!\d)/g, '$1' + NB + '$2').replace(/(\d) (lần|giây|phút|ngày|tuần|tuổi|times|seconds|minutes|minute|days|weeks|week)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, r, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  var ROUND = ' stroke-linecap="round" stroke-linejoin="round"';

  /* Head and shoulders, centre of the head 0,0. look: smile, yell, sad. */
  function body(shirt, look, skin) {
    var m = look === 'yell' ? '<ellipse cx="0" cy="19" rx="11" ry="12" fill="#7f1d1d" stroke="' + LINE + '" stroke-width="2.5"/>' : path(look === 'sad' ? 'M-9,23 Q0,15 9,23' : 'M-9,18 Q0,26 9,18', INK, 3);
    return shape('M-46,92 Q-46,46 0,46 Q46,46 46,92 Z', shirt) + box(-11, 30, 22, 22, 5, skin || SKIN, skin || SKIN) + '<circle cx="0" cy="4" r="34" fill="' + (skin || SKIN) + '" stroke="' + LINE + '" stroke-width="2.5"/><path d="M-34,0 Q-36,-36 0,-36 Q36,-36 34,0 Q0,-18 -34,0 Z" fill="#292524"/>' + dot(-12, 4, 3, INK, INK) + dot(12, 4, 3, INK, INK) + m;
  }
  /* Head from the side with the airway inside: mouth, throat, voice box, windpipe going down. Facing right, about 130 wide, 170 high. */
  function side() {
    return shape('M-46,-46 Q-40,-84 6,-84 Q44,-82 46,-48 L60,-24 L48,-18 L50,-4 L40,2 L46,12 Q44,28 14,28 L14,86 H-44 L-40,20 Q-52,-10 -46,-46 Z', SKIN) + shape('M-46,-34 Q-52,-92 8,-90 Q42,-88 46,-60 Q10,-72 -8,-50 Q-10,-22 -24,-14 L-42,-6 Q-48,-20 -46,-34 Z', '#292524') + path('M46,0 H8 Q-10,0 -12,18 V86', AIR, 10, ' stroke-linejoin="round"') + shape('M12,12 Q26,4 40,8 Q36,18 14,18 Z', '#fb7185', '#be123c', 2) + dot(16, -44, 4, INK, INK) +
      box(-26, 44, 28, 20, 4, '#fef3c7', '#9f1239') + path('M-24,54 H-14 M0,54 H-10', '#9f1239', 5);
  }
  function drum(x, y, k) { return put(x, y, k, '<ellipse cx="0" cy="22" rx="30" ry="10" fill="#dc2626" stroke="' + LINE + '" stroke-width="2.5"/>' + '<rect x="-30" y="-14" width="60" height="36" fill="#dc2626" stroke="#dc2626" stroke-width="1"/>' + path('M-30,-14 V22 M30,-14 V22 M-30,-8 L-10,26 L10,-4 L30,20', '#fde68a', 3) + '<ellipse cx="0" cy="-14" rx="30" ry="10" fill="#fff7ed" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M-34,-44 L-8,-16 M34,-44 L8,-16', '#a16207', 5, ROUND)); }
  function mic(x, y, k) { return put(x, y, k, shape('M-7,8 H7 L4,54 H-4 Z', '#475569') + '<circle cx="0" cy="-6" r="17" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M-15,-10 H15 M-15,0 H15 M-6,-20 V8 M6,-20 V8', '#475569', 1.5)); }
  function glass(x, y, k) { return put(x, y, k, shape('M-20,-32 H20 L14,32 H-14 Z', '#f8fafc') + shape('M-17,-12 H17 L13,30 H-13 Z', '#7dd3fc', AIR, 1.5)); }
  function noSmoke(x, y, k) { return put(x, y, k, box(-26, 4, 40, 10, 2, '#fff7ed') + shape('M14,4 H24 V14 H14 Z', '#f97316') + path('M22,-4 q-8,-8 0,-15 q7,-7 0,-13', '#64748b', 4) + '<circle cx="0" cy="0" r="38" fill="none" stroke="#dc2626" stroke-width="6"/>' + path('M-27,-27 L27,27', '#dc2626', 6)); }
  function days(x, y, n, red, hue) { var s = '', i; for (i = 0; i < n; i++) s += '<rect class="day" x="' + (x + (i % 7) * 23) + '" y="' + (y + Math.floor(i / 7) * 27) + '" width="19" height="22" rx="4" fill="' + (i < red ? hue : '#ffffff') + '" stroke="' + LINE + '" stroke-width="2"/>'; return s; }
  function doctor(x, y, k) { return put(x, y, k, body('#ffffff', 'smile', '#e8b98d') + path('M-16,52 Q-14,78 2,78 Q18,78 16,52', BLUE, 4) + dot(2, 82, 6, '#cbd5e1')); }

  var figHook = card(put(108, 70, 1.05, body('#dc2626', 'yell')) + path('M58,56 q-12,14 0,28 M46,48 q-18,22 0,44 M158,56 q12,14 0,28 M170,48 q18,22 0,44', '#f59e0b', 4) + put(302, 70, 1.05, body('#bfdbfe', 'sad')) + path('M346,82 h6 M358,80 h5 M370,84 h4', '#94a3b8', 4, ROUND) + path('M210,14 V166', '#cbd5e1', 2) + lab(108, 196, 'hôm qua', 'yesterday') + lab(302, 196, 'sáng nay', 'this morning'), 230);
  var figWhere = card(put(112, 96, 1.02, side()) + '<circle cx="100" cy="151" r="24" fill="none" stroke="' + INK + '" stroke-width="3"/>' + path('M118,136 L236,62 M118,168 L236,130', '#94a3b8', 2.5) + put(292, 82, 0.95, above('open')) + lab(292, 168, 'dây thanh', 'vocal folds', RED), 210);
  var figOpenShut = card(put(104, 74, 1.05, above('open')) + put(296, 74, 1.05, above('shut')) + lab(104, 164, 'lúc thở', 'breathing', GREEN) + lab(296, 164, 'lúc nói', 'speaking', BLUE), 200);
  var figCycle = card(put(64, 78, 0.85, section(0.8, 18, 8)) + S.arrow(122, 78, 142, 78, LINE, 4) + put(200, 78, 0.85, section(10, 18, 8)) + S.arrow(258, 78, 278, 78, LINE, 4) + put(336, 78, 0.85, section(0.8, 18, 8)) + lab(64, 170, 'khép', 'shut') + lab(200, 170, 'hé ra', 'apart', AIR) + lab(336, 170, 'khép', 'shut'), 206);
  var figPitch = card(put(76, 66, 0.86, section(3, 8, 7)) + wave(150, 66, 230, 11, 17, BLUE) + put(76, 212, 0.86, section(3, 32, 7)) + wave(150, 212, 230, 4, 17, RED) + lab(265, 116, 'căng, mỏng: cao', 'tight, thin: high', BLUE) + lab(265, 262, 'chùng, dày: trầm', 'slack, thick: low', RED), 296);
  var figLoud = card(put(76, 66, 0.86, section(4, 18, 5)) + wave(150, 66, 230, 6, 9, LINE) + put(76, 212, 0.86, section(12, 18, 16)) + wave(150, 206, 230, 6, 30, '#c2410c') + lab(265, 112, 'hơi nhẹ: nhỏ', 'soft breath: quiet', LINE) + lab(265, 266, 'hơi mạnh: to', 'strong breath: loud', '#c2410c'), 298);
  function bubble(x, y, s) { return box(x - 40, y - 24, 80, 44, 14, '#ffffff') + same(x, y + 6, s, BLUE, 24); }
  var figWords = card(put(72, 72, 0.9, section(3, 18, 7)) + wave(12, 154, 120, 7, 9, LINE) + S.arrow(138, 72, 160, 72, LINE) + put(216, 74, 1, mouth(13)) + S.arrow(274, 74, 298, 74, LINE) + bubble(348, 48, 'A') + bubble(348, 108, 'O') + lab(72, 190, 'tiếng ù ù', 'a buzz') + lab(270, 190, 'miệng, lưỡi, môi', 'mouth, tongue, lips', RED), 224);
  var figHit = card(put(92, 82, 1.1, section(1, 18, 5)) + put(296, 82, 1.1, section(1, 20, 17)) + path('M262,60 l-12,-12 M330,60 l12,-12 M296,44 V26', '#f59e0b', 6, ROUND) + lab(92, 182, 'nói thường', 'talking', GREEN) + lab(296, 182, 'hét', 'yelling', RED), 218);
  var figSwell = card(put(104, 74, 1.05, above('shut')) + S.arrow(172, 74, 226, 74, LINE) + put(296, 74, 1.05, above('sore')) + lab(104, 164, 'khoẻ', 'healthy', GREEN) + lab(296, 164, 'sưng', 'swollen', RED), 200);
  var figRest = card(put(76, 66, 0.98, body('#bbf7d0', 'smile')) + glass(200, 66, 1.15) + noSmoke(320, 66, 1.15) + lab(76, 184, 'nghỉ giọng', 'rest it', GREEN) + lab(200, 184, 'nước', 'water', AIR) + lab(320, 184, 'tránh khói', 'no smoke', RED), 220);
  var figNear = card(put(66, 62, 0.9, body('#fde68a', 'smile')) + put(156, 62, 0.9, body('#bfdbfe', 'smile', '#e8b98d')) + path('M210,14 V166', '#cbd5e1', 2) + put(282, 62, 0.9, body('#bbf7d0', 'smile')) + mic(346, 82, 1.1) + path('M328,96 L318,130', '#bbf7d0', 13, ROUND) + lab(110, 182, 'lại gần', 'come closer', GREEN) + lab(304, 182, 'dùng micro', 'use a mic', BLUE), 218);
  var figTime = card(days(20, 20, 7, 7, '#fdba74') + lab(20, 74, 'trẻ em: 1 tuần', 'child: 1 week', RED, 'start') + days(20, 116, 14, 14, '#fdba74') + lab(20, 200, 'người lớn: 2 tuần', 'adult: 2 weeks', RED, 'start') + S.arrow(220, 100, 262, 100, LINE) + doctor(326, 86, 1.05) + lab(326, 210, 'đi khám', 'see a doctor', BLUE), 244);
  var figEarly = card(put(70, 66, 0.98, body('#fed7aa', 'sad')) + path('M52,102 l10,8 M88,102 l-10,8 M70,96 v10', RED, 5, ROUND) + put(200, 66, 0.98, body('#ddd6fe', 'yell')) + path('M180,118 L220,146 M220,118 L180,146', RED, 6, ROUND) + S.arrow(256, 74, 278, 74, LINE) + doctor(336, 66, 0.98) + lab(70, 184, 'khó nuốt', 'swallowing', RED) + lab(200, 184, 'mất tiếng', 'no voice', RED) + lab(336, 184, 'khám sớm', 'go early', BLUE), 220);
  var figSummary = card(put(78, 66, 0.8, lungs()) + S.arrow(140, 66, 162, 66, LINE) + put(206, 68, 0.72, section(4, 18, 8)) + S.arrow(252, 66, 274, 66, LINE) + put(330, 66, 0.92, mouth(12)) + lab(78, 138, 'hơi', 'air', AIR) + lab(206, 138, 'rung', 'vibration', RED) + lab(330, 138, 'thành chữ', 'words', BLUE) + path('M20,178 H380', '#94a3b8', 2) +
    put(74, 250, 0.9, above('sore')) + lab(74, 336, 'hét: sưng', 'yelling', RED) + S.arrow(134, 250, 160, 250, LINE) + glass(212, 250, 1.15) + lab(212, 336, 'nghỉ', 'rest', GREEN) + S.arrow(254, 250, 280, 250, LINE) + doctor(328, 232, 0.86) + lab(328, 336, 'lâu: khám', 'doctor', BLUE), 374);

  /* p2: air in the lungs while Mi reads aloud. Part 1 up fast (0-1), part 2 flat (1-2.2), part 3 slowly down (2.2-6). */
  var figAir = card(path('M50,24 V196 H380', INK, 3) + '<path class="air" d="M60,166 L110,56 L170,56 L356,166" fill="none" stroke="' + AIR + '" stroke-width="6" stroke-linejoin="round"/>' + path('M110,56 V196 M170,56 V196', '#94a3b8', 2, ' stroke-dasharray="6 6"') + same(88, 188, '1', RED, 26) + same(140, 188, '2', RED, 26) + same(250, 188, '3', RED, 26) + lab(286, 40, 'khí trong phổi', 'air in the lungs', AIR) + lab(330, 222, 'thời gian', 'time'), 256);

  var altPitch = q('Hai cặp dây thanh. Cặp căng và mỏng cho sóng dày sát nhau. Cặp chùng và dày cho sóng thưa.', 'Two pairs of folds. The tight, thin pair makes closely packed waves. The slack, thick pair makes widely spaced waves.');
  var altCycle = q('Ba hình nối tiếp: hai dây thanh khép, bị khí đẩy hé ra, rồi lại khép.', 'Three pictures in a row: the folds are shut, pushed apart by air, then shut again.');
  var altWords = q('Dây thanh làm ra tiếng ù ù, đi qua miệng thành chữ A và chữ O.', 'The folds make a buzz, which leaves the mouth as “A” and “O”.');
  var altSwell = q('Bên trái, hai dây thanh khép khít. Bên phải, hai dây thanh sưng đỏ, mép gồ lên, còn khe hở.', 'Left: two folds close neatly. Right: two red, swollen folds with bumpy edges and gaps.');
  var altRest = q('Một bạn ngồi im, một cốc nước, một biển cấm khói thuốc.', 'A child keeping quiet, a glass of water and a no-smoking sign.');
  var altTime = q('Bảy ô ngày cho trẻ em, mười bốn ô ngày cho người lớn, rồi tới bác sĩ.', 'Seven day boxes for a child, fourteen for an adult, then a doctor.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-voice',
    version: 1,
    minutes: 30,
    summary: q('Tiếng nói từ đâu mà có? Vì sao có hôm giọng con nghe lạ hẳn, và con chăm giọng thế nào? Đây là bài mở rộng của phần hệ hô hấp.', 'Where does your voice come from? Why does it sound so strange on some days, and how do you look after it? This lesson goes beyond the respiratory system unit.'),
    terms: [q('thanh quản', 'larynx (voice box)'), q('dây thanh', 'vocal folds (vocal cords)'), q('rung (dao động)', 'to vibrate'), q('khản tiếng (khàn tiếng)', 'hoarseness'), q('độ cao của tiếng', 'pitch'), q('độ to của tiếng', 'loudness'), q('bác sĩ tai mũi họng', 'ear, nose and throat doctor')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thám tử dịch tễ - Dr Hoàn', verified: '2026-12-26', title: q('Cơ chế hình thành âm thanh khi nói', 'How speech sounds are made (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Ya3Mzb1nBOI' },
      { kind: 'video', lang: 'vi', source: 'BỆNH VIỆN ĐA KHOA AN VIỆT', verified: '2026-12-26', title: q('VTV2: Hạt xơ dây thanh, vì sao khàn tiếng kéo dài', 'VTV2: Vocal fold nodules and long-lasting hoarseness (Vietnamese)'), url: 'https://www.youtube.com/watch?v=WsggeXA15jc' },
      { kind: 'video', lang: 'en', source: 'National Institutes of Health (NIH)', verified: '2026-12-26', title: q('Cơ thể tạo ra giọng nói thế nào (tiếng Anh)', 'How Does the Human Body Produce Voice and Speech?'), url: 'https://www.youtube.com/watch?v=JF8rlKuSoFM' }
    ],
    steps: {
      hook: {
        scenario: q('Hôm qua lớp Nam đá chung kết. Nam đứng ngoài sân hét khản cả cổ suốt trận. Sáng nay Nam mở miệng chào mẹ, tiếng nghe ồm ồm, rè rè, có chữ chẳng thành tiếng.', 'Yesterday Nam’s class played in the final, and Nam yelled from the touchline the whole match. This morning Nam says hello to Mum and the voice comes out low and scratchy. Some words make no sound at all.'),
        prompt: q('Tiếng nói được làm ra ở hai dải mềm trong cổ, gọi là dây thanh. Hai dây thanh của Nam đang thế nào?', 'The voice is made by two soft bands in the throat called the vocal folds. What has happened to Nam’s?'),
        figure: { svg: figHook, alt: q('Hôm qua Nam há to miệng hét. Sáng nay Nam buồn, tiếng ra đứt quãng.', 'Yesterday Nam yelled with a wide open mouth. This morning Nam looks sad and the voice comes in bits.') },
        options: [
          { text: q('Bị kéo giãn nên mỏng đi, như dây chun dùng lâu', 'Stretched thin, like an old rubber band') },
          { text: q('Bị sưng nên dày lên, không còn rung đều nữa', 'Swollen and thicker, no longer vibrating evenly') },
          { text: q('Vẫn như thường, chỉ là phổi Nam đã cạn hơi', 'Just as usual; Nam’s lungs have run out of air') }
        ],
        answer: 1,
        reveal: q('Hai dây thanh của Nam đã sưng lên. Nghỉ giọng vài ngày thì thường sẽ đỡ. Mà lạ ở chỗ, trong cổ đâu có ai gảy hay gõ gì, chỉ có hơi thở đi qua. Vậy hơi thở làm ra tiếng bằng cách nào?', 'Nam’s two vocal folds are swollen. A few days of rest usually help. But here is the odd thing: nothing plucks or taps them in there. Only breath goes past. So how does breath make a sound?')
      },
      explore: {
        intro: q('Các chuyện dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The stories below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-voice/voice-lab',
        tasks: [
          { id: 'b8vo-t1', auto: true, text: q('Mở Giọng đổi thế nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does the voice change? Get 4 cases right on the first guess.') },
          { id: 'b8vo-t2', auto: true, text: q('Mở Bộ phận nào làm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part does it? Get 4 cases right on the first guess.') },
          { id: 'b8vo-t3', auto: false, text: q('Đặt nhẹ hai ngón tay lên trước cổ rồi ngân “ừm” khe khẽ. Tay con thấy gì? Thấy rồi thì đánh dấu.', 'Rest two fingers lightly on the front of your neck and hum softly. What do your fingers feel? Tick when you have felt it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ hơi thở tới tiếng nói', 'From breath to voice'),
            items: [
              { svg: figWhere, alt: q('Đầu nhìn nghiêng, đường khí từ miệng xuống cổ. Chỗ thanh quản được phóng to, thấy hai dây thanh.', 'A head from the side with the airway from mouth to neck. The voice box is enlarged to show two vocal folds.'), text: q('Khí từ phổi lên phải đi qua thanh quản ở trước cổ. Trong đó có hai dải mềm là hai dây thanh.', 'Air from the lungs has to pass the larynx at the front of the neck. Inside are two soft bands, the vocal folds.') },
              { svg: figOpenShut, alt: q('Nhìn từ trên xuống. Lúc thở, hai dây thanh tách thành hình chữ V ngược. Lúc nói, chúng khép sát.', 'Seen from above. When breathing, the folds are wide apart. When speaking, they are close together.'), text: q('Lúc con thở, hai dây thanh mở ra cho khí đi êm. Lúc con nói, chúng khép lại, chắn ngang đường khí.', 'When you breathe, the folds open and air slips by quietly. When you speak, they close across its path.') },
              { svg: figCycle, alt: altCycle, text: q('Khí dồn bên dưới đẩy hai dây thanh hé ra, rồi chúng khép lại ngay. Cứ thế khoảng 100 đến 300 lần mỗi giây.', 'Air builds up below and pushes the folds apart, then they snap shut. This happens about 100 to 300 times a second.') },
              { svg: figPitch, alt: altPitch, text: q('Dây thanh căng và mỏng thì rung nhanh, tiếng cao. Dây thanh chùng và dày thì rung chậm, tiếng trầm.', 'Tight, thin folds vibrate fast and sound high. Slack, thick folds vibrate slowly and sound low.') },
              { svg: figLoud, alt: q('Hơi nhẹ thì sóng thấp. Hơi mạnh thì dây thanh mở rộng hơn và sóng cao.', 'A soft breath makes low waves. A strong breath opens the folds wider and makes tall waves.'), text: q('Hơi đẩy lên mạnh thì hai dây thanh bật ra xa hơn, tiếng to hơn.', 'A stronger push of air throws the folds further apart, and the voice gets louder.') },
              { svg: figWords, alt: altWords, text: q('Dây thanh chỉ làm ra một tiếng ù ù. Họng, miệng, lưỡi và môi nặn nó thành từng chữ.', 'The folds only make a buzz. The throat, mouth, tongue and lips shape it into words.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Dây thanh giống dây đàn, có gì gảy thì mới kêu? Không. Hơi thở đi qua làm chúng rung.', 'Are vocal folds like guitar strings that something has to pluck? No. Passing breath makes them vibrate.') },
          { type: 'check', question: mc('b8vo-c1', 'explain',
            q('Con đặt tay lên cổ. Kêu “zzz” thật dài thì tay thấy rung. Xì “sss” thật dài thì tay không thấy gì. Lúc xì “sss”, hai dây thanh đang thế nào?', 'Put a hand on your neck. With a long “zzz” your hand feels a buzz. With a long “sss” it feels nothing. What are your vocal folds doing during “sss”?'), [
              [q('Khép chặt vào nhau và rung rất nhanh', 'Pressed together and vibrating very fast'), q('Nếu đang rung nhanh thì tay con đặt ở cổ phải thấy gì?', 'If they were vibrating fast, what would your hand feel?')],
              [q('Tách ra cho khí đi qua mà không rung', 'Apart, letting air past without vibrating'), q('Không có rung ở cổ thì tiếng xì phải sinh ra ở chỗ khác.', 'With no buzz in the neck, the hiss must come from somewhere else.'), true],
              [q('Khép kín hẳn, không cho chút khí nào qua', 'Shut tight, letting no air past at all'), q('Con để tay trước miệng lúc xì “sss” xem có hơi ra không.', 'Hold a hand in front of your mouth during “sss”. Is any air coming out?')],
              [q('Căng hết cỡ nên tiếng cao quá tai không nghe', 'Stretched so tight that the sound is too high to hear'), q('Con vẫn nghe rõ tiếng “sss” đấy thôi.', 'But you do hear the “sss” quite clearly.')]
            ], q('Tiếng “sss” là do khí lách qua khe hẹp giữa lưỡi và răng. Tiếng “zzz” cũng có khe ấy, thêm hai dây thanh rung nữa. Con đổi qua đổi lại “sss, zzz” để thấy cổ lúc rung lúc không.', 'The “sss” comes from air squeezing between tongue and teeth. The “zzz” uses the same gap plus the vibrating folds. Switch between “sss” and “zzz” and feel your neck turn on and off.')) },
          {
            type: 'chain',
            title: q('Khản tiếng và cách chăm giọng', 'Hoarseness and voice care'),
            items: [
              { svg: figHit, alt: q('Nói thường thì hai dây thanh chạm nhẹ. Hét thì hơi rất mạnh, hai dây thanh đập vào nhau.', 'In normal talk the folds touch lightly. In a yell the air is very strong and the folds slam together.'), text: q('Khi con hét, hai dây thanh đập vào nhau mạnh hơn nhiều. Hét lâu thì chúng đỏ và sưng lên.', 'When you yell, the folds hit each other much harder. Yell for long and they become red and swollen.') },
              { svg: figSwell, alt: altSwell, text: q('Dây thanh sưng thì dày và nặng hơn, lại khép không khít. Giọng thành trầm, rè, có lúc thều thào.', 'Swollen folds are thicker and heavier, and do not close neatly. The voice turns low, scratchy, sometimes breathy.') },
              { svg: figRest, alt: altRest, text: q('Khản rồi thì cho giọng nghỉ, nói ít thôi. Con nhấp nước đều trong ngày và tránh chỗ có khói.', 'Once hoarse, rest your voice and talk little. Sip water through the day and stay away from smoke.') },
              { svg: figNear, alt: q('Hai bạn đứng gần nhau nói chuyện. Một bạn nói qua micro.', 'Two children stand close and talk. Another speaks into a microphone.'), text: q('Muốn nói với ai thì tới gần người ấy. Phải nói cho cả hội trường nghe thì dùng micro.', 'To talk to someone, walk up to them. To talk to a whole hall, use a microphone.') },
              { svg: figTime, alt: altTime, text: q('Khản tiếng thường vài ngày là đỡ. Trẻ em quá 1 tuần, người lớn quá 2 tuần chưa đỡ thì nên đi khám.', 'Hoarseness usually eases in a few days. If not, a child should see a doctor after 1 week, an adult after 2 weeks.') },
              { svg: figEarly, alt: q('Một người khó nuốt, một người há miệng mà không ra tiếng. Cả hai đi gặp bác sĩ.', 'One person finds it hard to swallow, another opens the mouth but no sound comes. Both go to the doctor.'), text: q('Có dấu hiệu lạ đi kèm thì khám sớm, như khó nuốt, đau khi nói, hay mất hẳn tiếng mấy ngày liền.', 'Go early if there are other odd signs, such as trouble swallowing, pain when speaking, or no voice at all for days.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Khó thở, hay ho ra máu thì gọi người lớn và gọi 115 ngay, đừng chờ. Em bé khản tiếng mà chảy dãi nhiều cũng phải đi khám ngay.', 'Trouble breathing or coughing up blood? Get an adult and call 115 at once. A hoarse small child who is drooling also needs a doctor straight away.') },
          { type: 'callout', kind: 'myth', text: q('Giọng cứ trầm xuống là hỏng dây thanh? Không hẳn. Ở tuổi dậy thì, giọng trầm dần là chuyện lớn lên bình thường.', 'Does a deeper voice always mean damaged folds? No. During puberty a voice that slowly deepens is a normal part of growing up.') },
          { type: 'callout', kind: 'tip', text: q('Có người nói nhờ máy, có người nói bằng tay. Con nhìn vào mắt họ, chờ họ nói hết, và đừng nhại giọng ai.', 'Some people talk with a device, some with their hands. Look at them, let them finish, and never mimic anyone’s voice.') },
          { type: 'check', question: mc('b8vo-c2', 'real-world',
            q('Sáng nay con khản tiếng. Tiết sau, nhóm con ngồi bàn bài với nhau. Cách nào đỡ mệt cho hai dây thanh nhất?', 'You are hoarse this morning. Next lesson your group has to discuss a task. Which way is easiest on your vocal folds?'), [
              [q('Nói thầm suốt buổi, thều thào càng nhẹ càng tốt', 'Whisper the whole time, as softly and breathily as you can'), q('Con thử nói thầm một câu dài xem cổ có phải gắng không.', 'Whisper one long sentence. Does your throat have to strain?')],
              [q('Hắng giọng thật mạnh trước mỗi câu cho trong tiếng', 'Clear your throat hard before every sentence'), q('Hắng giọng cũng làm hai dây thanh va vào nhau. Mỗi câu một lần thì cả buổi mấy lần?', 'That also bangs the folds together. Once per sentence makes how many in a lesson?')],
              [q('Ráng nói to như mọi hôm cho giọng quen dần', 'Speak as loudly as usual so that the voice gets used to it'), q('Chân đang bong gân mà cứ chạy cho quen thì sao?', 'Would you run on a sprained ankle to get it used to running?')],
              [q('Viết ra giấy là chính, cần lắm mới nói nhẹ nhàng', 'Mostly write things down, and speak gently only when needed'), q('Càng ít rung thì chỗ sưng càng được nghỉ.', 'The less they vibrate, the more rest the swollen part gets.'), true]
            ], q('Nhiều người tưởng nói thầm là nghỉ giọng. Các cơ quan y tế của Mỹ và Anh đều dặn đừng nói thầm khi khản, vì nói thầm cũng làm giọng phải gắng.', 'Many people think whispering rests the voice. Health services in the US and the UK advise against it when you are hoarse, because whispering strains the voice too.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hàng trên: hơi từ phổi, dây thanh rung, miệng nặn thành chữ. Hàng dưới: hét làm dây thanh sưng, nghỉ giọng và uống nước, lâu không đỡ thì đi khám.', 'Top row: air from the lungs, vibrating folds, mouth making words. Bottom row: yelling swells the folds, rest and water help, see a doctor if it lasts.') },
        keyPoints: [
          { svg: figCycle, alt: altCycle, text: q('Hơi thở làm hai dây thanh rung rất nhanh.', 'Breath makes the two vocal folds vibrate very fast.') },
          { svg: figPitch, alt: altPitch, text: q('Căng, mỏng thì tiếng cao. Chùng, dày thì tiếng trầm.', 'Tight and thin sounds high. Slack and thick sounds low.') },
          { svg: figWords, alt: altWords, text: q('Họng, miệng, lưỡi, môi nặn tiếng thành chữ.', 'Throat, mouth, tongue and lips shape sound into words.') },
          { svg: figSwell, alt: altSwell, text: q('Hét nhiều làm dây thanh sưng, nên khản tiếng.', 'Too much yelling swells the folds, so you go hoarse.') },
          { svg: figRest, alt: altRest, text: q('Khản thì nói ít, nhấp nước, tránh khói.', 'When hoarse, talk little, sip water and avoid smoke.') },
          { svg: figTime, alt: altTime, text: q('Lâu không đỡ thì đi khám. Khó thở thì gọi 115.', 'Not getting better? See a doctor. Trouble breathing? Call 115.') }
        ],
        links: [
          { lesson: 'b8-breathing', note: q('Hơi để nói lấy từ đâu, phổi đẩy khí ra thế nào.', 'Where the breath for speaking comes from and how the lungs push it out.') },
          { lesson: 'p7-sound', note: q('Rung nhanh hay chậm, mạnh hay nhẹ thì tiếng khác nhau ra sao.', 'How fast or slow, strong or weak vibrations change a sound.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8vo-p1', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử Lan thuyết trình 3 phút. Có lúc ngừng, lúc lấy hơi, nên dây thanh chỉ rung trong một nửa thời gian ấy. Khi rung, chúng chạm nhau 200 lần mỗi giây. Cả bài, chúng chạm nhau bao nhiêu lần?', 'Suppose Lan gives a 3 minute talk. With pauses and breaths, the vocal folds vibrate for only half of that time. While vibrating, they touch 200 times a second. How many times do they touch in the whole talk?'),
            answer: 18000, tolerance: 0, unit: { vi: 'lần', en: 'times' },
            commonErrors: [
              { value: 36000, feedback: q('Con đã tính như thể Lan nói không nghỉ chút nào.', 'You worked it out as if Lan never paused.') },
              { value: 300, feedback: q('200 lần là trong một giây. Thời gian nói đang tính bằng gì?', 'The 200 is for one second. What unit is the talking time in?') }
            ],
            wrongFeedback: q('Con đổi thời gian ra giây, tìm xem dây thanh rung bao nhiêu giây, rồi mới tính số lần chạm.', 'Change the time into seconds, find for how many seconds the folds vibrate, then work out the touches.'),
            explain: q('3 phút là 180 giây, một nửa là 90 giây. 90 × 200 = 18 000 lần. Mới một bài nói ngắn mà đã nhiều như vậy, nên cả buổi hò hét thì hai dây thanh rất dễ mệt.', '3 minutes is 180 seconds, and half of that is 90 seconds. 90 × 200 = 18,000 times. That is just one short talk, so it is easy to see how a whole match of yelling tires the folds.')
          },
          mc('b8vo-p2', 'connect',
            q('Nối với bài Hô hấp: phổi nở ra thì khí vào, nhỏ lại thì khí ra. Hình vẽ lượng khí trong phổi Mi khi Mi lấy hơi rồi đọc to một câu. Giọng Mi vang lên ở đoạn nào?', 'Link to the breathing lesson: air enters as the lungs expand and leaves as they shrink. The graph shows the air in Mi’s lungs as Mi takes a breath and reads one sentence aloud. In which part do we hear Mi’s voice?'), [
              [q('Đoạn 1, vì muốn nói thì phải có thật nhiều khí vào', 'Part 1, as speaking needs plenty of air going in'), q('Con thử vừa hít vào vừa đọc một câu xem có thấy dễ không.', 'Try reading a sentence while breathing in. Is it easy?')],
              [q('Đoạn 2, vì lúc này trong phổi đang nhiều khí nhất', 'Part 2, as the lungs hold the most air then'), q('Lượng khí ở đoạn này không đổi. Vậy có hơi nào đi qua dây thanh không?', 'The amount does not change here. So is any air passing the folds?')],
              [q('Đoạn 3, vì khí đang từ phổi đi ra qua thanh quản', 'Part 3, as air is leaving the lungs past the larynx'), q('Có hơi đi lên thì hai dây thanh mới rung.', 'The folds vibrate only when air is coming up.'), true],
              [q('Cả ba đoạn, vì lúc nào trong phổi cũng có khí', 'All three, as there is always some air in the lungs'), q('Có khí nằm yên và có khí đi qua dây thanh là hai chuyện khác nhau.', 'Air sitting still and air passing the folds are two different things.')]
            ], q('Lúc nói, con thở ra chậm và dài, nên đường đi xuống thoải thoải. Đọc hết hơi thì phải ngừng để lấy hơi mới. Dấu phẩy, dấu chấm là chỗ lấy hơi rất tiện.', 'While speaking you breathe out slowly, so the line slopes down gently. When the air runs low you must stop for more. Commas and full stops are handy places to do it.'),
            { svg: figAir, alt: q('Đồ thị khí trong phổi theo thời gian. Đoạn 1 đi lên nhanh, đoạn 2 nằm ngang, đoạn 3 đi xuống từ từ.', 'Graph of air in the lungs against time. Part 1 rises fast, part 2 is flat, part 3 falls slowly.') }),
          mc('b8vo-p3', 'find-error',
            q('Bình hò hét cả buổi hôm qua. Nay giọng Bình thều thào, đọc nửa câu đã hết hơi, nhưng leo ba tầng lầu vẫn khoẻ. Bình bảo: “Phổi tớ yếu đi rồi.” Bình nhầm ở đâu?', 'Binh yelled all day yesterday. Today the voice is breathy and Binh runs out of air halfway through a sentence, yet climbs three floors with ease. Binh says, “My lungs have gone weak.” What is the mistake?'), [
              [q('Phổi vẫn khoẻ, hơi lọt mất qua khe giữa hai dây thanh', 'The lungs are fine; air leaks through a gap between the folds'), q('Leo ba tầng vẫn khoẻ là bằng chứng tốt cho hai lá phổi.', 'Climbing three floors is good evidence for the lungs.'), true],
              [q('Phổi vẫn khoẻ, chỉ có khí quản đã sưng gần bịt kín', 'The lungs are fine; the windpipe has swollen almost shut'), q('Khí quản gần bịt kín thì Bình leo cầu thang nổi không?', 'With the windpipe nearly blocked, could Binh climb those stairs?')],
              [q('Phổi vẫn khoẻ, nhưng lưỡi và môi mỏi nên tốn hơi hơn', 'The lungs are fine; a tired tongue and lips use up more air'), q('Lưỡi và môi mỏi thì chữ sẽ nghe thế nào? Bình có nói ngọng không?', 'How would words sound with a tired tongue? Is Binh slurring?')],
              [q('Phổi yếu là đúng, vì hét đã dùng cạn khí của mấy ngày', 'The lungs are weak, as yelling used up several days of air'), q('Mỗi nhịp thở con lại có khí mới. Phổi có để dành khí cho mấy ngày không?', 'Every breath brings new air. Do lungs store several days of it?')]
            ], q('Hai dây thanh sưng nên khép không khít. Mỗi lần rung lại có hơi thoát ra vô ích, nên câu nào cũng mau hết hơi, tiếng nghe xì xì.', 'The swollen folds do not meet neatly. With each vibration some air slips out unused, so every sentence runs short and sounds breathy.')),
          mc('b8vo-p4', 'real-world',
            q('Trận chung kết dài 60 phút, lớp có 30 bạn cổ vũ. Cách nào vừa giữ được không khí sôi nổi vừa đỡ hại giọng nhất?', 'The final lasts 60 minutes and 30 classmates are cheering. Which plan keeps the mood lively and is kindest to their voices?'), [
              [q('Cả lớp hét hết sức 10 phút đầu rồi nghỉ hẳn', 'Everyone yells flat out for 10 minutes, then stops'), q('Mười phút hét hết sức thì hai dây thanh va nhau mạnh hay nhẹ?', 'In ten minutes of all-out yelling, do the folds meet hard or gently?')],
              [q('Chia nhóm thay nhau hô, xen với trống và vỗ tay', 'Take turns in groups, mixed with drums and clapping'), q('Trống và bàn tay làm ồn thay cho cổ.', 'Drums and hands make the noise instead of throats.'), true],
              [q('Mỗi bạn ngậm một viên kẹo rồi hò hét như mọi khi', 'Everyone sucks a sweet and yells as usual'), q('Kẹo nằm trong miệng. Nó có làm hai dây thanh bớt đập vào nhau không?', 'The sweet stays in the mouth. Does it stop the folds from slamming?')],
              [q('Cả lớp gằn giọng từ trong cổ ra cho tiếng vang xa', 'Everyone growls from the throat to be heard further away'), q('Gằn giọng là ép hai dây thanh lại. Chúng được nhẹ đi hay nặng thêm?', 'Growling squeezes the folds. Does that make it easier or harder for them?')]
            ], q('Mỗi nhóm hô một lúc rồi nghỉ, nên ai cũng có thời gian cho giọng hồi lại. Nhớ mang nước theo. Thấy cổ rát thì chuyển sang vỗ tay.', 'Each group shouts for a while and then rests, so every voice gets a break. Bring water. If your throat feels sore, switch to clapping.')),
          mc('b8vo-p5', 'what-if',
            q('Bữa tối nào nhà Hoa cũng mở tivi rất to. Ai nói gì cũng phải gào, bà hay bị khản tiếng. Nếu tối nay tắt tivi mà không dặn gì ai, giọng cả nhà dễ thành thế nào?', 'Every evening Hoa’s family eats with the TV on very loud. Everyone has to shout, and Grandma often goes hoarse. If the TV is switched off tonight and nobody is told anything, what will probably happen to their voices?'), [
              [q('Vẫn to như cũ, vì cả nhà đã quen gào', 'They stay as loud, as everyone is used to shouting'), q('Con nhớ lại lúc đang nói to mà nhạc bỗng tắt. Con làm gì ngay sau đó?', 'Think of a time when loud music stopped while you were talking. What did you do next?')],
              [q('Còn to hơn, vì phòng im thì khó nghe', 'Even louder, as it is hard to hear in a quiet room'), q('Phòng im thì tiếng nói bị lấp đi hay nổi lên?', 'In a quiet room, is a voice covered up or easier to pick out?')],
              [q('Giọng bà trong lại ngay trong bữa cơm ấy', 'Grandma’s voice turns clear during that very meal'), q('Chỗ sưng cần bao lâu mới xẹp?', 'How long does swelling take to go down?')],
              [q('Tự nhỏ bớt, vì không phải át tiếng tivi', 'Softer by themselves, with no TV to talk over'), q('Bớt tiếng ồn là giúp giọng của cả nhà cùng lúc.', 'Less noise helps every voice at once.'), true]
            ], q('Ở chỗ ồn, ai cũng tự nói to lên mà không để ý. Vì thế bớt tiếng ồn thường hiệu quả hơn nhắc nhau “nói nhỏ thôi”. Lớp học hay quán ăn cũng vậy.', 'In a noisy place we all raise our voices without noticing. That is why cutting the noise often works better than telling people to be quiet. The same goes for classrooms and restaurants.')),
          mc('b8vo-p6', 'find-error',
            q('Tuấn 13 tuổi, khản tiếng từ ngày 3 sau một trận hò hét. Hôm nay là ngày 13, giọng vẫn rè y như hôm đầu. Tuấn bảo: “Có đau đâu mà khám.” Tuấn nhầm ở đâu?', 'Tuan is 13 and has been hoarse since the 3rd, after a lot of yelling. Today is the 13th and the voice is as scratchy as on the first day. Tuan says, “It doesn’t hurt, so why see a doctor?” What is the mistake?'), [
              [q('Khản lâu thế mà không đỡ thì nên khám, dù không đau', 'Hoarse this long with no change means a check-up, even without pain'), q('Con đếm số ngày rồi so với mốc dành cho trẻ em.', 'Count the days and compare with the limit for children.'), true],
              [q('Chờ là đúng, nhưng phải chờ cho đủ một tháng mới biết', 'Waiting is right, but it takes a full month to be sure'), q('Mốc cho trẻ em có dài tới vậy không?', 'Is the limit for children really that long?')],
              [q('Không cần khám, chỉ cần tập hét dần cho dây thanh khoẻ', 'No doctor needed; just practise yelling to make the folds stronger'), q('Thứ gì đã làm giọng Tuấn khản từ đầu?', 'What made Tuan hoarse in the first place?')],
              [q('Không cần khám, cứ lấy thuốc ho còn thừa ra uống là đỡ', 'No doctor needed; leftover cough medicine will sort it out'), q('Thuốc ấy kê cho ai, cho bệnh gì? Mà Tuấn có ho đâu.', 'Who was it for, and for what illness? Tuan is not even coughing.')]
            ], q('Mười ngày là đã quá 1 tuần. Bác sĩ tai mũi họng có thể đưa một ống soi nhỏ vào xem dây thanh. Nhiều khi chỉ cần nghỉ giọng và học lại cách nói, nhưng phải xem mới biết.', 'Ten days is more than 1 week. An ear, nose and throat doctor can look at the folds with a small scope. Often rest and learning to use the voice better are enough, but someone has to look first.'))
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định.', 'Three real tasks are waiting for your decision.'),
        questions: [
          mc('b8vo-a1', 'real-world',
            q('Bác Ba phải mổ bỏ thanh quản để chữa bệnh. Muốn nói, bác áp một máy nhỏ vào cổ, máy rung truyền vào họng. Bác cử động miệng, con nghe ra từng chữ. Máy làm thay bộ phận nào?', 'Uncle Ba had the larynx removed to treat an illness. To talk, Uncle Ba holds a small device to the neck and its buzz passes into the throat. Uncle Ba moves the mouth and you hear words. Which part does the device stand in for?'), [
              [q('Hai lá phổi, vì máy bơm hơi từ cổ lên miệng', 'The lungs, as it pumps air from the neck to the mouth'), q('Con đọc lại xem máy đưa vào họng thứ gì. Có phải hơi không?', 'Read again what the device sends into the throat. Is it air?')],
              [q('Lưỡi và môi, vì máy phát ra sẵn từng chữ rõ', 'The tongue and lips, as it plays ready-made words'), q('Nếu máy phát sẵn chữ thì bác cử động miệng để làm gì?', 'If the device played words, why would Uncle Ba move the mouth?')],
              [q('Hai dây thanh, vì máy tạo ra chỗ rung thành tiếng', 'The vocal folds, as it makes the vibration for the sound'), q('Còn miệng của bác vẫn làm phần việc quen thuộc.', 'The mouth still does its usual share.'), true],
              [q('Đôi tai, vì máy làm cho bác nghe rõ tiếng mình', 'The ears, as it lets Uncle Ba hear the voice better'), q('Con đang nghĩ tới máy trợ thính. Máy này áp vào đâu?', 'You are thinking of a hearing aid. Where is this device held?')]
            ], q('Rung tới họng rồi, miệng, lưỡi và môi của bác nặn nó thành chữ. Lúc đầu giọng có thể nghe lạ tai. Con ngồi chỗ yên tĩnh, nhìn bác nói, nghe một lát là quen.', 'Once the vibration reaches the throat, Uncle Ba’s mouth, tongue and lips shape it into words. The voice may sound strange at first. Sit somewhere quiet, watch as Uncle Ba speaks, and you soon get used to it.')),
          mc('b8vo-a2', 'real-world',
            q('Cô Lan bán hàng ngoài chợ, khản tiếng mới 4 ngày. Cô không bị cảm, vẫn thở bình thường, nhưng ăn cơm thấy khó nuốt. Cô bảo: “Người lớn thì đủ hai tuần mới phải khám.” Con khuyên cô thế nào?', 'Lan sells at the market and has been hoarse for only 4 days. Lan has no cold and breathes normally, but finds it hard to swallow rice. Lan says, “Adults needn’t go until two weeks are up.” What do you advise?'), [
              [q('Cô chờ thêm mười ngày nữa cho đủ hai tuần', 'Wait ten more days until the two weeks are up'), q('Mốc hai tuần dành cho người chỉ khản tiếng. Cô Lan còn thấy gì nữa?', 'Two weeks is for people who are only hoarse. What else does Lan feel?')],
              [q('Cô đi khám sớm, đừng tính theo mốc hai tuần', 'See a doctor soon and forget the two week limit'), q('Khó nuốt là dấu hiệu đi kèm, không phải chuyện nói nhiều.', 'Trouble swallowing is an extra sign, not just too much talking.'), true],
              [q('Cô gọi 115 ngay bây giờ, chậm chút là nguy', 'Call 115 right now, as any delay is dangerous'), q('Con xem lại dấu hiệu nào mới phải gọi 115. Cô Lan thở thế nào?', 'Check which signs call for 115. How is Lan breathing?')],
              [q('Cô ăn cháo loãng, hết vướng thì coi như xong', 'Eat thin rice soup; no trouble then means it is over'), q('Ăn cháo thì dễ nuốt hơn, nhưng thứ làm cô khó nuốt có mất đi không?', 'Soup goes down more easily, but does it remove the cause?')]
            ], q('Khó nuốt, đau khi nói hay sờ thấy cục ở cổ thì khám sớm, dù mới khản vài ngày. Bác sĩ cần xem mới biết do đâu. Nếu cô thấy khó thở thì mới phải gọi 115 ngay.', 'Trouble swallowing, pain when speaking or a lump in the neck means going early, even after a few days. A doctor has to look to find out why. If breathing becomes hard, that is the time to call 115.')),
          {
            id: 'b8vo-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thân nhắn: “Tớ khản đặc rồi mà mai còn trận cuối. Đội trưởng bảo ai không hét là không có tinh thần đồng đội. Chắc tớ uống cốc nước rồi hét tiếp.” Con trả lời bạn thế nào?', 'Your best friend writes: “I’m really hoarse and the last match is tomorrow. The captain says anyone who doesn’t yell has no team spirit. I guess I’ll drink some water and keep yelling.” What do you write back?'),
            points: [
              q('Nói vì sao hét tiếp dễ nặng thêm, dù có uống nước: dây thanh sưng lại va mạnh vào nhau.', 'Say why more yelling can make it worse, water or not: the swollen folds slam together again.'),
              q('Nghĩ ra một cách cổ vũ không cần hét, như đánh trống, vỗ tay, cầm biểu ngữ.', 'Suggest a way to cheer without yelling, such as drumming, clapping or holding a banner.'),
              q('Nói khi nào bạn nên đi khám, và giúp bạn nói với đội trưởng.', 'Say when your friend should see a doctor, and offer to help talk to the captain.')
            ],
            model: q('Đừng hét nữa cậu ơi. Dây thanh của cậu đang sưng, mai hét tiếp thì dễ nặng thêm. Uống nước là tốt, nhưng vẫn phải nghỉ giọng. Mai cậu cầm trống nhé, tớ hô thay cho. Để tớ nói với đội trưởng, đánh trống cũng là cổ vũ mà. Quá một tuần chưa đỡ thì cậu rủ mẹ đi khám nha.', 'Please stop yelling. Your vocal folds are swollen, and more yelling tomorrow could make it worse. Water is good, but you still need to rest your voice. You take the drum and I’ll do the shouting. I’ll talk to the captain; drumming is cheering too. If it isn’t better after a week, ask your mum to take you to a doctor.'),
            explain: q('Tinh thần đồng đội không đo bằng độ to của giọng. Đội trưởng hiểu chuyện sẽ muốn bạn khoẻ. Và nếu giọng bạn nghe buồn cười, con cũng đừng trêu.', 'Team spirit is not measured by how loud you are. A good captain wants you well. And if your friend’s voice sounds funny, do not tease.')
          }
        ],
        mission: q('Một buổi tối, con đếm xem cả nhà gọi nhau từ phòng này sang phòng kia mấy lần. Rồi cùng nhà chọn một cách thay cho gọi to, như tới tận nơi hoặc rung chuông nhỏ. Tối sau đếm lại xem bớt được mấy lần.', 'One evening, count how often your family calls out from room to room. Then agree on something to do instead, such as walking over or ringing a small bell. Count again the next evening and see how many calls you saved.')
      },
      review: {
        cards: [
          { id: 'b8vo-r1', front: q('Hơi thở làm ra tiếng bằng cách nào?', 'How does breath make a sound?'), back: q('Hai dây thanh khép lại, khí từ phổi đẩy chúng hé ra rồi chúng lại khép. Cứ thế khoảng 100 đến 300 lần mỗi giây.', 'The two folds close, air from the lungs pushes them apart, and they close again, about 100 to 300 times a second.') },
          { id: 'b8vo-r2', front: q('Tiếng cao hay trầm, to hay nhỏ là do đâu?', 'What makes a voice high or low, loud or soft?'), back: q('Dây thanh căng, mỏng thì cao, chùng, dày thì trầm. Hơi đẩy mạnh thì to, hơi nhẹ thì nhỏ.', 'Tight, thin folds sound high; slack, thick folds sound low. A strong breath is loud, a gentle one is soft.') },
          { id: 'b8vo-r3', front: q('Vì sao hét nhiều thì khản tiếng?', 'Why does a lot of yelling make you hoarse?'), back: q('Hai dây thanh đập mạnh vào nhau nên sưng. Chúng dày, nặng, khép không khít, nên giọng trầm, rè, thều thào.', 'The folds slam together and swell. Thicker, heavier and no longer closing neatly, they sound low, rough and breathy.') },
          { id: 'b8vo-r4', front: q('Khản tiếng thì chăm giọng thế nào?', 'How do you look after a hoarse voice?'), back: q('Nói ít, nhấp nước, tránh khói. Đừng hét, đừng nói thầm lâu, đừng hắng giọng mạnh. Tới gần mà nói, đông người thì dùng micro.', 'Talk little, sip water, avoid smoke. No yelling, long whispering or hard throat clearing. Walk closer, or use a microphone for a crowd.') },
          { id: 'b8vo-r5', front: q('Khản tiếng khi nào thì đi khám, khi nào gọi 115?', 'When does hoarseness need a doctor, and when 115?'), back: q('Trẻ em quá 1 tuần, người lớn quá 2 tuần chưa đỡ. Khó nuốt, đau khi nói thì khám sớm. Khó thở hay ho ra máu thì gọi 115 ngay.', 'Not better after 1 week for a child, 2 weeks for an adult. Go early if swallowing or speaking hurts or is hard. Trouble breathing or coughing blood: call 115 at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
