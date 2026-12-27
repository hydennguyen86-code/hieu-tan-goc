/* Lesson: c11-functional-groups — Hợp chất hữu cơ, nhóm chức, phổ hồng ngoại (Hoá học 11, Chương 3, Bài 10). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-functional-groups/group-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function big(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function two(x, y, v, e, fill, size) { return S.t(x, y, v, e, { size: size || 24, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function flame(x, y) { return '<path d="M' + x + ',' + y + ' Q' + (x - 26) + ',' + (y - 18) + ' ' + (x - 4) + ',' + (y - 46) + ' Q' + (x + 26) + ',' + (y - 22) + ' ' + x + ',' + y + ' Z" fill="#f97316" stroke="#b91c1c" stroke-width="3"/>'; }
  function wave(x, y, n, c) { var d = 'M' + x + ',' + y, i; for (i = 0; i < n; i++) d += ' Q' + (x + i * 20 + 5) + ',' + (y - 14) + ' ' + (x + i * 20 + 10) + ',' + y + ' Q' + (x + i * 20 + 15) + ',' + (y + 14) + ' ' + (x + i * 20 + 20) + ',' + y; return path(d, c || '#dc2626', 4); }
  function spring(x, y) { return path('M' + x + ',' + y + ' L' + (x + 8) + ',' + (y - 12) + ' L' + (x + 20) + ',' + (y + 12) + ' L' + (x + 32) + ',' + (y - 12) + ' L' + (x + 44) + ',' + (y + 12) + ' L' + (x + 52) + ',' + y, INK, 4); }
  var OH = { OH: true, CO: false }, CO = { OH: false, CO: true }, ACID = { OH: true, CO: true };
  function frame(x, y, w, h) { return path('M' + x + ',' + y + ' V' + (y + h) + ' H' + (x + w), INK, 3); }
  function spec(b, x, y, w, h, c) { return frame(x, y, w, h) + M.ir(b, x + 4, y + 12, w - 6, h - 24, c); }

  var figHook = card(tile(20, 34, 116, 56, '#e2e8f0') + path('M136,62 H164', INK, 9) + wave(40, 62, 4) + go(180, 62, 230, 62, INK) + frame(250, 18, 130, 90) + path('M254,32 H274 L280,64 L286,32 H346 L353,92 L360,32 H376', '#7c3aed', 5), 122);

  /* learning part 1 */
  var figOrg = card(tile(20, 50, 90, 46, '#fde68a') + big(65, 82, 'C, H', INK, 24) + flame(150, 96) + path('M200,14 V108', '#94a3b8', 3) + tile(236, 30, 130, 64, '#e2e8f0') + big(301, 71, 'NaCl', INK, 28), 122);
  var figTwo = card(tile(16, 20, 174, 60, '#fef9c3') + big(103, 60, 'C₂H₆', INK, 28) + tile(210, 20, 174, 60, '#dcfce7') + big(297, 60, 'C₂H₅–Cl', INK, 27), 100);
  var figGroup = card(tile(40, 26, 140, 62, '#fef9c3') + big(110, 67, 'C₂H₅', INK, 30) + path('M180,57 H214', INK, 6) + tile(214, 26, 130, 62, '#fecaca') + big(279, 67, 'OH', RED, 34), 112);

  /* learning part 2 */
  var figSpring = card(dot(70, 56, 24, '#334155') + spring(94, 56) + dot(162, 56, 16, '#ef4444') + path('M200,14 V98', '#94a3b8', 3) + dot(250, 56, 24, '#334155') + spring(274, 56) + dot(334, 56, 9, '#38bdf8'), 112);
  var figDip = card(wave(16, 58, 4) + tile(112, 30, 70, 56, '#ddd6fe') + go(194, 58, 236, 58, INK) + spec(CO, 254, 16, 126, 88), 118);
  var figMap = card(spec(ACID, 30, 12, 340, 86) + big(100, 128, 'O–H', RED, 26) + big(256, 128, 'C=O', BLUE, 26), 140);

  /* learning part 3 */
  var figLimit = card(big(100, 40, 'C₂H₅–OH', INK, 26) + big(300, 40, 'C₄H₉–OH', INK, 26) + spec(OH, 30, 56, 146, 66) + spec(OH, 230, 56, 146, 66), 134);
  var figFinger = card(frame(24, 12, 352, 92) + path('M28,26 H64 Q90,130 116,26 H240 L252,74 L262,30 L274,88 L286,34 L296,64 L306,28 L320,92 L332,30 L344,58 L354,26 H370', '#7c3aed', 5) + path('M232,108 H374', RED, 7), 122);

  /* questions */
  var figC1 = card(big(76, 66, 'C₂H₆', INK, 30) + go(122, 56, 162, 56, INK) + big(260, 66, 'C₂H₅–COOH', INK, 25) + path('M360,24 V96', '#a78bfa', 16), 116);
  var figC2 = card(spec(OH, 24, 14, 160, 84) + spec(OH, 220, 14, 160, 84, '#0891b2') + big(104, 130, 'C₂H₅OH', INK, 24) + big(300, 130, 'C₃H₇OH', INK, 24), 142);
  var figP1 = card(tile(24, 26, 160, 60, '#fef9c3') + big(104, 66, 'C₂H₅–OH', INK, 26) + tile(216, 26, 160, 60, '#dbeafe') + big(296, 66, 'NaOH', INK, 28), 112);
  var figP2 = card('<path d="M30,24 H92 Q92,72 61,76 Q30,72 30,24 Z" fill="#be123c" stroke="' + INK + '" stroke-width="3"/>' + path('M61,76 V108 M40,108 H82', INK, 4) + go(110, 60, 160, 60, INK) + frame(184, 16, 190, 88) + big(280, 76, '?', RED, 40), 122);
  var figP3 = card('<rect x="50" y="24" width="90" height="84" rx="6" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + [70, 94, 118].map(function (x) { return dot(x, 34, 7, '#facc15'); }).join('') + path('M200,14 V112', '#94a3b8', 3) + '<rect x="260" y="24" width="90" height="84" rx="6" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + [[278, 42], [306, 60], [332, 44], [284, 86], [326, 90]].map(function (p) { return dot(p[0], p[1], 7, '#facc15'); }).join(''), 122);
  var figP4 = card(big(88, 66, 'C₃H₅(OH)₃', INK, 25) + big(196, 66, '+ Na', INK, 25) + go(244, 56, 286, 56, INK) + big(336, 66, 'H₂ ?', RED, 30), 100);
  var figP5 = card(tile(20, 28, 56, 60, '#ddd6fe') + wave(100, 58, 3) + spec(OH, 186, 20, 90, 76) + tile(304, 20, 78, 76, '#fff') + path('M314,40 H372 M314,58 H372 M314,76 H372', '#64748b', 5), 114);
  var figP6 = card(tile(20, 28, 86, 58, '#fecaca') + big(63, 67, 'HO', RED, 30) + path('M106,57 H136', INK, 6) + tile(136, 28, 110, 58, '#fef9c3') + big(191, 67, 'C₂H₄', INK, 28) + path('M246,57 H272', INK, 6) + tile(272, 28, 112, 58, '#fecaca') + big(328, 67, 'COOH', RED, 28), 110);
  var figA1 = card(['#fef3c7', '#fef3c7'].map(function (c, i) { var x = 90 + i * 150; return '<path d="M' + (x - 10) + ',12 H' + (x + 10) + ' V40 L' + (x + 26) + ',56 V108 H' + (x - 26) + ' V56 L' + (x - 10) + ',40 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }).join('') + big(340, 80, '?', RED, 50), 122);
  var figA2 = card(tile(24, 40, 110, 36, '#f59e0b') + path('M134,58 H200', '#64748b', 9) + go(226, 58, 268, 58, INK) + tile(292, 14, 30, 30, '#94a3b8') + '<circle cx="307" cy="92" r="15" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5"/>' + '<path d="M350,40 L376,40 L363,64 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5"/>', 118);
  var figA3 = card([80, 210].map(function (x) { return '<path d="M' + (x - 46) + ',92 Q' + x + ',24 ' + (x + 46) + ',92 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>'; }).join('') + big(326, 88, '?', RED, 50), 108);
  var figSummary = card(tile(16, 24, 76, 52, '#fef9c3') + big(54, 60, 'C, H', INK, 23) + path('M92,50 H112', INK, 6) + tile(112, 24, 80, 52, '#fecaca') + big(152, 60, 'OH', RED, 27) + go(204, 50, 240, 50, INK) + spec(OH, 258, 12, 120, 76), 102);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-functional-groups',
    version: 1,
    minutes: 40,
    summary: q('Hàng triệu chất hữu cơ, nhưng chỉ vài chục nhóm nguyên tử quyết định cách chúng phản ứng. Con học tìm nhóm ấy trong công thức và bằng tia hồng ngoại.', 'There are millions of organic substances, but a few dozen groups of atoms decide how they react. Learn to spot them in formulas and with infrared light.'),
    terms: [q('hợp chất hữu cơ', 'organic compound'), q('hydrocarbon và dẫn xuất', 'hydrocarbons and derivatives'), q('nhóm chức', 'functional group'), q('phổ hồng ngoại', 'infrared spectrum')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Hóa Đến Chết', verified: '2026-12-27', title: q('Hoá 11, Bài 10: Hợp chất hữu cơ và hoá học hữu cơ', 'Grade 11 chemistry: organic compounds (Vietnamese)'), url: 'https://www.youtube.com/watch?v=S3vk2I-nE0Y' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Nhóm chức là gì (tiếng Anh)', 'The functional group concept explained'), url: 'https://www.youtube.com/watch?v=nMTQKBn2Iss' }
    ],
    steps: {
      hook: {
        scenario: q('Cảnh sát giao thông dùng một loại máy đo nồng độ cồn trong hơi thở. Bên trong máy không có mũi, chỉ có một chùm tia hồng ngoại chiếu qua hơi thở.', 'Traffic police use a machine that measures alcohol on the breath. It has no nose inside, only a beam of infrared light shining through the breath.'),
        prompt: q('Làm sao tia sáng biết trong đó có cồn?', 'How can light tell that alcohol is there?'),
        figure: { svg: figHook, alt: q('Tia chiếu qua hơi thở, đường ghi bị lõm hai chỗ.', 'Light passes through breath and the trace dips in two places.') },
        options: [
          { text: q('Tia làm cồn phát sáng', 'The beam makes alcohol glow') },
          { text: q('Tia đẩy cồn dạt sang một bên', 'The beam pushes alcohol aside') },
          { text: q('Cồn hút mất vài loại tia', 'Alcohol soaks up certain rays') }
        ],
        answer: 2,
        reveal: q('Liên kết giữa các nguyên tử rung như lò xo, mỗi loại một nhịp, và hút đúng tia hồng ngoại trùng nhịp. Máy thấy tia nào yếu đi thì biết có liên kết nào. Hơi thở có nhiều nước, nên máy chọn những nhịp mà nước không hút.', 'Bonds between atoms vibrate like springs, each kind at its own beat, and absorb infrared that matches. The machine sees which rays weaken. Breath is full of water, so it picks beats that water does not absorb.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-functional-groups/group-lab',
        tasks: [
          { id: 'c11fg-t1', auto: true, text: q('Mở Tìm nhóm chức. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Spot the group. Get 4 cases right on the first guess.') },
          { id: 'c11fg-t2', auto: true, text: q('Mở Đọc phổ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Read the spectrum. Get 4 cases right on the first guess.') },
          { id: 'c11fg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: chữ H trong CHO và chữ H trong OH khác nhau ở đâu?', 'Answer for yourself, then tick: how does the H in CHO differ from the H in OH?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Phần quyết định của phân tử', 'The part that decides'),
            items: [
              { svg: figOrg, alt: q('Chất hữu cơ cháy, muối ăn thì không.', 'Organic matter burns, salt does not.'), text: q('Hợp chất hữu cơ chứa carbon. Phần lớn dễ cháy, dễ bay hơi, ít tan trong nước và phản ứng chậm.', 'Organic compounds contain carbon. Most burn and evaporate easily, dissolve poorly in water and react slowly.') },
              { svg: figTwo, alt: q('C₂H₆ là hydrocarbon, C₂H₅–Cl là dẫn xuất.', 'C₂H₆ is a hydrocarbon, C₂H₅–Cl a derivative.'), text: q('Chỉ có C và H là hydrocarbon. Thay H bằng O, N, Cl… thì thành dẫn xuất của hydrocarbon.', 'With only C and H it is a hydrocarbon. Swap H for O, N, Cl… and it is a derivative.') },
              { svg: figGroup, alt: q('Mạch C₂H₅ gắn nhóm OH.', 'A C₂H₅ chain holding an OH group.'), text: q('**Nhóm chức** là nguyên tử hoặc nhóm nguyên tử gây ra phản ứng đặc trưng của phân tử.', 'A **functional group** is the atom or group of atoms that causes the molecule’s typical reactions.') }
            ]
          },
          { type: 'check', question: mc('c11fg-c1', 'predict',
            q('Khí ethane chẳng làm gì quỳ tím ẩm. Thay một H của nó bằng nhóm COOH. Cho chất mới gặp quỳ tím ẩm thì sao?', 'Ethane gas does nothing to damp litmus. Replace one of its H with a COOH group. What does the new substance do to damp litmus?'),
            [
              [q('Vẫn không đổi, vì mạch carbon như cũ', 'Still nothing, as the carbon chain is the same'), q('Phần nào của phân tử gây ra phản ứng?', 'Which part of a molecule causes reactions?')],
              [q('Quỳ hoá đỏ', 'It turns red'), q('Nhóm COOH nhả được H⁺ trong nước.', 'A COOH group can release H⁺ in water.'), true],
              [q('Quỳ hoá xanh', 'It turns blue'), q('Giấm cũng có nhóm này. Giấm làm quỳ ra màu gì?', 'Vinegar has this group too. What colour does it give?')],
              [q('Quỳ mất màu hẳn', 'It is bleached'), q('Chất nào mới tẩy màu, acid hay Cl₂?', 'What bleaches: an acid, or Cl₂?')]
            ],
            q('Một chỗ thay đổi nhỏ mà tính chất đổi hẳn. Người làm thuốc dựa vào đó: giữ khung, đổi nhóm.', 'One small swap changes everything. Drug makers use this: keep the frame, change the group.'),
            { svg: figC1, alt: q('C₂H₆ thành C₂H₅–COOH rồi gặp giấy quỳ.', 'C₂H₆ becomes C₂H₅–COOH and meets litmus paper.') }) },
          {
            type: 'chain',
            title: q('Nghe nhịp của liên kết', 'Hear the beat of a bond'),
            items: [
              { svg: figSpring, alt: q('Hai cặp nguyên tử nối bằng lò xo.', 'Two pairs of atoms joined by springs.'), text: q('Hai nguyên tử nối nhau rung như hai quả nặng gắn lò xo. Nguyên tử nhẹ hoặc liên kết bền thì rung nhanh.', 'Two joined atoms vibrate like weights on a spring. Light atoms or strong bonds vibrate faster.') },
              { svg: figDip, alt: q('Tia đi qua mẫu, phổ có chỗ lõm.', 'Rays pass a sample and the spectrum dips.'), text: q('Tia hồng ngoại trùng nhịp thì bị hút. Trên **phổ hồng ngoại**, chỗ bị hút hiện thành chỗ lõm.', 'Infrared that matches the beat is absorbed. On an **infrared spectrum** it shows as a dip.') },
              { svg: figMap, alt: q('Phổ có chỗ lõm rộng O–H và chỗ lõm hẹp C=O.', 'A spectrum with a wide O–H dip and a narrow C=O dip.'), text: q('O–H của alcohol lõm rộng gần 3300 cm⁻¹. C=O lõm hẹp, sâu, gần 1700 cm⁻¹. Thấy cả hai thì nghĩ tới acid.', 'Alcohol O–H dips widely near 3300 cm⁻¹. C=O dips narrow and deep near 1700 cm⁻¹. Both together suggest an acid.') }
            ]
          },
          { type: 'check', question: mc('c11fg-c2', 'explain',
            q('Hai loại cồn khác nhau, một mạch dài, một mạch ngắn, lại có chỗ lõm rộng nằm cùng một nơi. Vì sao?', 'Two different alcohols, one with a longer chain, show a wide dip in the same place. Why?'),
            [
              [q('Vì chúng có cùng khối lượng mol', 'Because they have the same molar mass'), q('Thêm một nhóm CH₂ thì khối lượng ra sao?', 'What does one more CH₂ do to the mass?')],
              [q('Vì máy chỉ đo được chất lỏng', 'Because the machine only measures liquids'), q('Hơi thở trong máy đo cồn có phải chất lỏng không?', 'Is the breath in a breath tester a liquid?')],
              [q('Vì lò xo O–H ở hai chất rung như nhau', 'Because their O–H springs vibrate alike'), q('Nhịp do liên kết ấy quyết định, mạch ở xa hầu như không can thiệp.', 'The bond sets the beat; the distant chain hardly interferes.'), true],
              [q('Vì hai chất có màu giống nhau', 'Because they are the same colour'), q('Tia hồng ngoại có nhìn thấy bằng mắt không?', 'Can eyes see infrared?')]
            ],
            q('Nhờ vậy chỉ cần nhớ vài con số là đọc được phổ của rất nhiều chất.', 'So remembering a few numbers lets you read the spectra of a great many substances.'),
            { svg: figC2, alt: q('Hai phổ có cùng chỗ lõm rộng.', 'Two spectra with the same wide dip.') }) },
          {
            type: 'chain',
            title: q('Phổ chưa nói hết', 'What a spectrum leaves out'),
            items: [
              { svg: figLimit, alt: q('Hai cồn khác mạch, phổ giống nhau ở chỗ O–H.', 'Two alcohols with different chains look alike at O–H.'), text: q('Phổ cho biết có nhóm nào, chưa cho biết mạch dài bao nhiêu. Muốn biết phải đo thêm khối lượng phân tử.', 'A spectrum tells which groups are present, not how long the chain is. For that, measure the molecule’s mass too.') },
              { svg: figFinger, alt: q('Phần bên phải của phổ rất rối.', 'The right-hand part of a spectrum is crowded.'), text: q('Phần dưới 1500 cm⁻¹ rất rối, khó đọc từng chỗ. Nhưng mỗi chất một kiểu rối, như dấu vân tay.', 'Below 1500 cm⁻¹ the dips crowd together and are hard to read. Yet each substance has its own pattern, like a fingerprint.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Phổ ở đây đã vẽ gọn. Phổ thật còn nhiều chỗ lõm khác, như C–H gần 2900, và O–H của acid lõm rất rộng.', 'These spectra are simplified. Real ones have more dips, such as C–H near 2900, and an acid’s O–H dip is very wide.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Mạch carbon gắn nhóm OH và phổ của nó.', 'A carbon chain with an OH group and its spectrum.') },
        keyPoints: [
          { svg: figTwo, alt: q('Hydrocarbon và dẫn xuất.', 'A hydrocarbon and a derivative.'), text: q('Hợp chất hữu cơ: hydrocarbon và dẫn xuất của chúng.', 'Organic compounds: hydrocarbons and their derivatives.') },
          { svg: figGroup, alt: q('Nhóm chức gắn vào mạch.', 'A functional group on a chain.'), text: q('Nhóm chức quyết định phản ứng đặc trưng.', 'The functional group decides the typical reactions.') },
          { svg: figMap, alt: q('Phổ hồng ngoại.', 'An infrared spectrum.'), text: q('Phổ hồng ngoại cho biết có liên kết nào.', 'An infrared spectrum shows which bonds are there.') }
        ],
        links: [
          { lesson: 'c11-ph', note: q('Nhóm COOH nhả H⁺, nên dung dịch có pH thấp.', 'A COOH group releases H⁺, so the solution has a low pH.') },
          { lesson: 'c9-organic-alkanes', note: q('Lớp 9 con đã gặp hydrocarbon và mạch carbon.', 'In grade 9 you met hydrocarbons and carbon chains.') }
        ]
      },
      practice: {
        questions: [
          mc('c11fg-p1', 'find-error',
            q('Duy nói: “Cồn có nhóm OH, xút NaOH cũng có OH, vậy cồn cũng là base.” Duy nhầm ở đâu?', 'Duy says: “Alcohol has OH, caustic soda NaOH has OH too, so alcohol is a base.” What is the mistake?'),
            [
              [q('Cồn không hề có nguyên tử O', 'Alcohol has no O atom at all'), q('Đọc lại công thức trong hình.', 'Read the formula in the figure again.')],
              [q('NaOH mới là chất hữu cơ', 'NaOH is the organic one'), q('NaOH có carbon không?', 'Does NaOH contain carbon?')],
              [q('Cồn là base nhưng quá loãng', 'Alcohol is a base, only too dilute'), q('Cồn nguyên chất có làm quỳ hoá xanh không?', 'Does pure alcohol turn litmus blue?')],
              [q('Trong cồn, OH không tách ra thành ion', 'In alcohol the OH does not leave as an ion'), q('Trong NaOH thì Na⁺ và OH⁻ rời nhau khi gặp nước.', 'In NaOH, Na⁺ and OH⁻ part when they meet water.'), true]
            ],
            q('Cùng hai chữ OH mà kiểu liên kết khác nhau: một bên góp chung electron với C, một bên là ion.', 'The same letters OH, but bonded differently: one shares electrons with C, the other is an ion.'),
            { svg: figP1, alt: q('C₂H₅–OH bên cạnh NaOH.', 'C₂H₅–OH next to NaOH.') }),
          mc('c11fg-p2', 'what-if',
            q('Rượu vang để hở lâu ngày, cồn biến thành acid của giấm. Mỗi tuần lấy ra, tách bỏ nước rồi chụp phổ. Phổ sẽ thay đổi thế nào?', 'Wine is left open and its alcohol turns into the acid in vinegar. Each week a sample is dried and scanned. How will the spectrum change?'),
            [
              [q('Mọi chỗ lõm biến mất dần', 'All the dips slowly vanish'), q('Acid có còn liên kết nào hút tia không?', 'Has the acid no bonds left to absorb?')],
              [q('Không đổi, vì vẫn chỉ là C, H, O', 'No change, as it is still C, H and O'), q('Phổ đọc nguyên tố hay đọc liên kết?', 'Does a spectrum read elements or bonds?')],
              [q('Hiện thêm chỗ lõm hẹp của C=O', 'One more dip, for C=O, shows up'), q('Cồn không có liên kết đôi này, acid thì có.', 'Alcohol lacks this double bond; the acid has it.'), true],
              [q('Chỗ lõm rộng nhảy sang phải', 'The wide dip jumps to the right'), q('Trong nhóm COOH còn liên kết O–H không?', 'Is there still an O–H in a COOH group?')]
            ],
            q('Chỗ lõm ấy sâu dần theo tuần, nên người ta còn dùng nó để theo dõi phản ứng đi tới đâu.', 'That dip deepens week by week, so people also use it to follow how far a reaction has gone.'),
            { svg: figP2, alt: q('Ly rượu vang và một phổ chưa biết.', 'A glass of wine and an unknown spectrum.') }),
          mc('c11fg-p3', 'explain',
            q('Ethane hầu như không tan trong nước. Ethanol chỉ thêm một nguyên tử O mà tan bao nhiêu cũng được. Vì sao?', 'Ethane hardly dissolves in water. Ethanol has just one more O atom, yet mixes with water in any amount. Why?'),
            [
              [q('Vì ethanol nhẹ hơn ethane', 'Because ethanol is lighter than ethane'), q('Thêm một O thì nặng lên hay nhẹ đi?', 'Does one more O add weight or remove it?')],
              [q('Vì nhóm OH bắt tay được với nước', 'Because its OH can hold on to water'), q('Đó là liên kết hydrogen, giống nước với nước.', 'That is hydrogen bonding, as water does with water.'), true],
              [q('Vì ethanol phản ứng hết với nước', 'Because ethanol reacts fully with water'), q('Chưng cất có lấy lại được ethanol không?', 'Can you get the ethanol back by distilling?')],
              [q('Vì ethanol tách thành ion', 'Because ethanol splits into ions'), q('Nước pha cồn có dẫn điện như nước muối không?', 'Does watered alcohol conduct like salt water?')]
            ],
            q('Nhưng mạch càng dài thì phần không ưa nước càng lấn át: cồn tám C gần như không tan.', 'But the longer the chain, the more its water-shy part wins: an eight-C alcohol barely dissolves.'),
            { svg: figP3, alt: q('Một cốc chất nổi trên mặt nước, một cốc chất tan đều.', 'In one glass it floats on the water, in the other it spreads evenly.') }),
          {
            id: 'c11fg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cứ hai nhóm OH gặp sodium dư thì cho ra một phân tử H₂. Có 0,4 mol glycerol C₃H₅(OH)₃ phản ứng hết. Thu được bao nhiêu mol H₂?', 'With excess sodium, every two OH groups give one H₂ molecule. If 0.4 mol of glycerol C₃H₅(OH)₃ reacts fully, how many moles of H₂ form?'),
            figure: { svg: figP4, alt: q('C₃H₅(OH)₃ gặp Na cho H₂.', 'C₃H₅(OH)₃ and Na give H₂.') },
            answer: 0.6, tolerance: 0.001, unit: q('mol H₂', 'mol of H₂'),
            commonErrors: [
              { value: 1.2, feedback: q('Đó là số mol nhóm OH. Mấy nhóm mới ra một H₂?', 'That is moles of OH groups. How many make one H₂?') },
              { value: 0.2, feedback: q('Mỗi phân tử glycerol có mấy nhóm OH?', 'How many OH groups are on each glycerol?') }
            ],
            wrongFeedback: q('Đếm nhóm OH trước, rồi mới tính H₂.', 'Count the OH groups first, then work out H₂.'),
            hint: q('0,4 mol phân tử mang bao nhiêu mol nhóm OH?', 'How many moles of OH do 0.4 mol of molecules carry?'),
            explain: q('0,4 × 3 = 1,2 mol nhóm OH, chia 2 được 0,6 mol H₂. Đo lượng H₂ là một cách để đếm số nhóm OH.', '0.4 × 3 = 1.2 mol of OH; divide by 2 for 0.6 mol of H₂. Measuring the H₂ is one way to count OH groups.')
          },
          {
            id: 'c11fg-p5', type: 'order', kind: 'predict',
            prompt: q('Có một chất lỏng lạ. Xếp các bước để biết nó mang nhóm chức nào.', 'You have an unknown liquid. Order the steps to find its functional group.'),
            figure: { svg: figP5, alt: q('Mẫu, tia, phổ và bảng số.', 'A sample, rays, a spectrum and a table.') },
            items: [
              { text: q('Làm khô mẫu', 'Dry the sample') },
              { text: q('Chiếu dải tia hồng ngoại qua nó', 'Shine a range of infrared through it') },
              { text: q('Tìm các chỗ lõm trên đường ghi', 'Find the dips on the trace') },
              { text: q('Tra bảng xem ứng với liên kết nào', 'Look up which bonds they match') }
            ],
            wrongFeedback: q('Nước cũng có liên kết O–H. Vậy việc gì phải làm sớm nhất?', 'Water has O–H bonds too. So what must be done earliest?'),
            hint: q('Chưa có đường ghi thì tra bảng bằng gì?', 'With no trace, what would you look up?'),
            explain: q('Quên bước đầu là mắc bẫy: nước lẫn vào tạo chỗ lõm rộng, chất nào trông cũng như alcohol.', 'Skip the start and you are trapped: stray water makes a wide dip, and everything looks like an alcohol.')
          },
          mc('c11fg-p6', 'compute',
            q('Lactic acid trong sữa chua gồm khung C₂H₄, một nhóm OH và một nhóm COOH. Khối lượng mol của nó là bao nhiêu? (C = 12, H = 1, O = 16)', 'Lactic acid in yoghurt is a C₂H₄ frame with one OH group and one COOH group. What is its molar mass? (C = 12, H = 1, O = 16)'),
            [
              [q('90 g/mol', '90 g/mol'), q('28 + 17 + 45 vừa đúng.', '28 + 17 + 45 fits.'), true],
              [q('73 g/mol', '73 g/mol'), q('Đã cộng đủ cả hai nhóm chưa?', 'Did you add both groups?')],
              [q('62 g/mol', '62 g/mol'), q('Nhóm COOH có thêm gì so với OH?', 'What does COOH have beyond OH?')],
              [q('118 g/mol', '118 g/mol'), q('Có mấy nhóm COOH?', 'How many COOH groups are there?')]
            ],
            q('Nhờ có hai nhóm chức, các phân tử lactic acid nối tay nhau thành chuỗi dài: nhựa PLA của ống hút và chỉ khâu tự tiêu.', 'With two groups, lactic acid molecules can link into long chains: the PLA plastic in straws and dissolving stitches.'),
            { svg: figP6, alt: q('HO nối C₂H₄ nối COOH.', 'HO joined to C₂H₄ joined to COOH.') })
        ]
      },
      apply: {
        intro: q('Chai rượu lậu, hộp tua vít, hai lọ bột trắng: con dùng nhóm chức để suy luận.', 'Bootleg liquor, a screwdriver set, two white powders: use functional groups to reason.'),
        questions: [
          mc('c11fg-a1', 'real-world',
            q('Rượu lậu có thể pha methanol, uống vào mù mắt. Methanol và ethanol đều là alcohol, chỗ lõm O–H giống nhau. Người kiểm nghiệm nên so chỗ nào của phổ?', 'Bootleg liquor may contain methanol, which blinds. Methanol and ethanol are both alcohols with the same O–H dip. Which part of the spectrum should a tester compare?'),
            [
              [q('Phần rối ở bên phải, dưới 1500', 'The crowded part on the right, below 1500'), q('Mỗi chất rối theo một kiểu riêng.', 'Each substance is crowded in its own way.'), true],
              [q('Chỗ lõm O–H, vì nó to nhất', 'The O–H dip, as it is the biggest'), q('Chỗ ấy ở hai chất có khác nhau không?', 'Does that dip differ between them?')],
              [q('Chỗ lõm của C=O ở giữa phổ', 'The C=O dip in the middle'), q('Methanol và ethanol có liên kết đôi này không?', 'Do methanol and ethanol have this double bond?')],
              [q('Không cần phổ, ngửi là biết', 'No spectrum needed, just smell it'), q('Hai chất này mùi có khác nhau rõ không?', 'Do these two smell clearly different?')]
            ],
            q('Nhìn, ngửi hay nếm đều không phân biệt được methanol. Chỉ phòng kiểm nghiệm mới chắc, nên tuyệt đối không uống rượu không rõ nguồn.', 'Looking, smelling or tasting cannot reveal methanol. Only a lab can be sure, so never drink liquor of unknown origin.'),
            { svg: figA1, alt: q('Hai chai trông giống hệt nhau.', 'Two bottles that look the same.') }),
          mc('c11fg-a2', 'connect',
            q('Bộ tua vít có một cán và nhiều đầu thay được. Đầu nào thì vặn được ốc ấy. Trong một phân tử hữu cơ, phần nào giống cái đầu?', 'A screwdriver set has one handle and many swappable tips. The tip decides which screws it turns. In an organic molecule, which part is like the tip?'),
            [
              [q('Toàn bộ mạch carbon', 'The whole carbon chain'), q('Mạch thường trơ. Nó giống cán hay giống đầu?', 'The chain is mostly idle. Is it the handle or the tip?')],
              [q('Các nguyên tử H ở hai đầu mạch', 'The H atoms at the chain’s ends'), q('Ethane cũng có H ở hai đầu. Nó phản ứng mạnh không?', 'Ethane has those too. Is it reactive?')],
              [q('Số nguyên tử trong phân tử', 'The number of atoms'), q('Hai chất cùng số nguyên tử có luôn phản ứng giống nhau không?', 'Do equal numbers always react alike?')],
              [q('Nhóm chức gắn trên mạch', 'The functional group on the chain'), q('Đổi nhóm là đổi việc nó làm được.', 'Swap the group and you swap what it can do.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cán tua vít không ảnh hưởng gì, còn mạch dài hay ngắn vẫn đổi độ tan và nhiệt độ sôi.', 'The picture breaks at one point: a handle has no effect, but chain length does change solubility and boiling point.'),
            { svg: figA2, alt: q('Một cán tua vít và ba đầu khác nhau.', 'One screwdriver handle and three different tips.') }),
          {
            id: 'c11fg-a3', type: 'open', kind: 'explain',
            prompt: q('Hai lọ mất nhãn, một lọ muối ăn, một lọ đường, đều là bột trắng. Không nếm. Cùng người lớn, con làm cách nào để biết lọ nào là chất hữu cơ, và vì sao?', 'Two unlabelled jars, one of salt and one of sugar, both white powders. No tasting. With an adult, how would you tell which is organic, and why?'),
            figure: { svg: figA3, alt: q('Hai đống bột trắng giống nhau.', 'Two similar heaps of white powder.') },
            points: [
              q('Đun nóng một ít mỗi loại trong thìa kim loại, người lớn làm cùng.', 'Heat a little of each in a metal spoon, with an adult.'),
              q('Đường chảy ra rồi cháy đen thành than, vì nó chứa carbon.', 'Sugar melts, then chars black, because it contains carbon.'),
              q('Muối không cháy, vẫn trắng, vì nó là chất ion vô cơ.', 'Salt does not burn and stays white, as it is ionic and inorganic.')
            ],
            model: q('Con nhờ người lớn đun một ít mỗi loại trong thìa kim loại. Lọ nào chảy ra rồi cháy đen thành than là đường, vì đường là chất hữu cơ, chứa carbon. Lọ vẫn trắng, không cháy là muối, một chất ion vô cơ.', 'With an adult, heat a little of each in a metal spoon. The one that melts, then chars black is sugar: it is organic and contains carbon. The one that stays white and does not burn is salt, an inorganic ionic substance.'),
            explain: q('Chất đen còn lại chính là carbon. Bánh mì cháy, giấy cháy, thịt cháy cũng đen vì lẽ ấy.', 'The black stuff left behind is carbon. Burnt toast, paper and meat go black for the same reason.')
          }
        ],
        mission: q('Đọc nhãn dầu gội, kem đánh răng, nước rửa tay bằng tiếng Anh. Tên đuôi “-ol” thường có nhóm OH, tên có chữ “acid” thường có COOH. Con tìm được mấy chất?', 'Read the labels of shampoo, toothpaste and hand wash. Names ending in “-ol” often have OH, and names with “acid” often have COOH. How many can you find?')
      },
      review: {
        cards: [
          { id: 'c11fg-r1', front: q('Nhóm chức là gì?', 'What is a functional group?'), back: q('Nguyên tử hoặc nhóm nguyên tử gây ra phản ứng đặc trưng.', 'The atom or group of atoms causing the typical reactions.') },
          { id: 'c11fg-r2', front: q('Hydrocarbon khác dẫn xuất của nó ở đâu?', 'How do hydrocarbons differ from their derivatives?'), back: q('Hydrocarbon chỉ có C và H. Dẫn xuất có thêm O, N, Cl…', 'Hydrocarbons have only C and H. Derivatives also have O, N, Cl…') },
          { id: 'c11fg-r3', front: q('Vì sao có chỗ lõm trên phổ hồng ngoại?', 'Why are there dips in an infrared spectrum?'), back: q('Liên kết rung và hút tia trùng nhịp với nó.', 'Bonds vibrate and absorb the rays that match their beat.') },
          { id: 'c11fg-r4', front: q('Chỗ lõm hẹp, sâu gần 1700 cm⁻¹ là liên kết nào?', 'Which bond gives a narrow, deep dip near 1700 cm⁻¹?'), back: q('C=O, có trong aldehyde, ketone, acid, ester.', 'C=O, found in aldehydes, ketones, acids and esters.') },
          { id: 'c11fg-r5', front: q('Vì sao cồn có OH mà không phải base?', 'Why is alcohol, with its OH, not a base?'), back: q('OH gắn với C bằng liên kết cộng hoá trị, không tách thành ion.', 'Its OH is covalently bonded to C and does not leave as an ion.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
