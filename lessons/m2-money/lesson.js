/* [Gemini] m2-money · Làm quen với tiền Việt Nam (grade 2, Toán).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Đo lường" lớp 2.
 * Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu với sách giáo khoa Toán 2 (Kết nối tri thức).
 * Phạm vi: chỉ các mệnh giá tập đếm 100, 200, 500 và 1 000 đồng, tổng không quá 1 000 đồng; nêu rõ ngoài đời
 * hiện nay thường gặp tờ mệnh giá lớn hơn; dùng cửa hàng đồ chơi giấy trong lớp thay vì giá hàng thật.
 * Hình tờ tiền vẽ cách điệu (hình chữ nhật màu nhạt, số to, chữ "đồng", "tiền tập đếm"), không vẽ giống tiền thật.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var A = KL.widgets['m2-money/wallet'].art;
  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', ORANGE = '#ea580c', PURPLE = '#7c3aed';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }

  function person(x, y, s, opts) {
    var sc = s || 1;
    var o = opts || {};
    var shirt = o.shirt || '#2563eb';
    var hair = o.hair || '#1e293b';
    var skin = o.skin || '#fde68a';
    var pants = o.pants || '#334155';
    var extra = o.longHair
      ? '<path d="M-15,-22 Q-18,-6 -13,2 L13,2 Q18,-6 15,-22 Z" fill="' + hair + '"/>'
      : '';
    var cls = o.cls ? ' class="' + o.cls + '"' : '';
    return '<g' + cls + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      extra +
      '<rect x="-9" y="20" width="7" height="16" rx="3" fill="' + pants + '"/>' +
      '<rect x="2" y="20" width="7" height="16" rx="3" fill="' + pants + '"/>' +
      '<path d="M-13,-2 L-22,12" stroke="' + shirt + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<path d="M13,-2 L22,12" stroke="' + shirt + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<circle cx="-22" cy="13" r="3.5" fill="' + skin + '"/>' +
      '<circle cx="22" cy="13" r="3.5" fill="' + skin + '"/>' +
      '<rect x="-14" y="-5" width="28" height="28" rx="8" fill="' + shirt + '" stroke="#1e293b" stroke-width="1.8"/>' +
      '<circle cx="0" cy="-19" r="14" fill="' + skin + '" stroke="#1e293b" stroke-width="1.8"/>' +
      '<path d="M-14,-21 A14,14 0 0,1 14,-21 Q7,-29 0,-27 Q-7,-29 -14,-21 Z" fill="' + hair + '"/>' +
      '<circle cx="-5" cy="-19" r="1.9" fill="#1e293b"/>' +
      '<circle cx="5" cy="-19" r="1.9" fill="#1e293b"/>' +
      '<path d="M-4.5,-13 Q0,-9.5 4.5,-13" fill="none" stroke="#1e293b" stroke-width="1.8" stroke-linecap="round"/>' +
      '</g>';
  }

  function paperBoat(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<polygon points="-34,12 34,12 22,28 -22,28" fill="#ffffff" stroke="#0284c7" stroke-width="2.6"/>' +
      '<polygon points="0,-24 22,12 -22,12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.6"/>' +
      '<line x1="0" y1="-24" x2="0" y2="12" stroke="#0284c7" stroke-width="2"/>' +
      '</g>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: An (2 x 100) vs Binh (1 x 500) - neutral borders & text colours
  var figHook = card(
    '<rect x="16" y="16" width="176" height="184" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>' +
    T(104, 44, 'An · 2 tờ', 'An · 2 notes', { size: 22, weight: 800, fill: INK }) +
    A.noteArt(44, 76, 120, 50, 100, { numSize: 26 }) +
    A.noteArt(44, 134, 120, 50, 100, { numSize: 26 }) +
    '<rect x="208" y="16" width="176" height="184" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>' +
    T(296, 44, 'Bình · 1 tờ', 'Binh · 1 note', { size: 22, weight: 800, fill: INK }) +
    A.noteArt(236, 94, 120, 56, 500, { numSize: 28 }), 216);

  // Why Chain 1: Four practice denominations (100, 200, 500, 1 000 đồng) + note about real life
  var chainFour = card(
    A.noteArt(18, 16, 174, 76, 100, { numSize: 28, showTag: true }) +
    A.noteArt(208, 16, 174, 76, 200, { numSize: 28, showTag: true }) +
    A.noteArt(18, 104, 174, 76, 500, { numSize: 28, showTag: true }) +
    A.noteArt(208, 104, 174, 76, 1000, { numSize: 28, showTag: true }) +
    T(200, 212, 'Tiền tập đếm (đơn vị: đồng)', 'Practice notes (unit: dong)', { size: 22, weight: 800, fill: INK }), 250);

  var chainReadNum = card(
    A.noteArt(26, 36, 160, 74, 100, { numSize: 28, showTag: true }) +
    A.noteArt(236, 38, 130, 70, 500, { numSize: 28, showTag: true }) +
    T(200, 152, 'Đọc số: 500 lớn hơn 100', 'Read number: 500 beats 100', { size: 22, weight: 800, fill: BLUE }), 184);

  // Check 1 (w-read): Two practice notes (a wide 100 and a compact 500) to test reading number vs length
  var figCheckRead = card(
    A.noteArt(20, 42, 184, 76, 100, { numSize: 28, showTag: true }) +
    A.noteArt(236, 44, 138, 72, 500, { numSize: 28, showTag: true }), 160);

  // Why Chain 2: Equal-value exchange (2 x 100 = 200) & real-life note
  var chainSwap = card(
    A.noteArt(20, 24, 140, 58, 100, { numSize: 26 }) +
    A.noteArt(20, 92, 140, 58, 100, { numSize: 26 }) +
    T(196, 94, '=', '=', { size: 38, weight: 800, fill: INK }) +
    A.noteArt(226, 56, 154, 68, 200, { numSize: 28, showTag: true }) +
    T(200, 188, '100 + 100 = 200 đồng', '100 + 100 = 200 dong', { size: 22, weight: 800, fill: GREEN }), 226);

  var chainReal = card(
    A.noteArt(28, 30, 154, 72, 1000, { numSize: 28, showTag: true }) +
    T(292, 48, 'Dùng tập đếm', 'For practice', { size: 22, weight: 800, fill: BLUE }) +
    T(292, 104, 'Ngoài đời dùng', 'Real life uses', { size: 22, weight: 800, fill: INK }) +
    T(292, 158, 'tờ lớn hơn', 'bigger notes', { size: 22, weight: 800, fill: INK }), 196);

  // Check 2 (w-swap): One 1 000 note with arrow to '?' of 500 notes
  var figCheckSwap = card(
    A.noteArt(26, 54, 156, 72, 1000, { numSize: 28, showTag: true }) +
    T(212, 98, '=', '=', { size: 38, weight: 800, fill: INK }) +
    '<rect x="242" y="44" width="132" height="92" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.4"/>' +
    T(308, 98, '? × 500', '? × 500', { size: 26, weight: 800, fill: INK }), 176);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>'; };
    var s = b(14, 14) + A.noteArt(44, 48, 120, 56, 500, { numSize: 26 }) + T(104, 150, 'Đơn vị: đồng', 'Unit: dong', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + A.noteArt(236, 48, 120, 56, 200, { numSize: 26 }) + T(296, 150, 'Đọc số trên tờ', 'Read the number', { size: 22, weight: 800, fill: BLUE });
    s += b(14, 204) + A.noteArt(24, 222, 58, 38, 500, { numSize: 22 }) + A.noteArt(24, 268, 58, 38, 500, { numSize: 22 }) + T(97, 274, '=', '=', { size: 28, weight: 800, fill: INK }) + A.noteArt(112, 243, 76, 42, 1000, { numSize: 22 }) + T(104, 340, 'Đổi ngang giá', 'Equal swap', { size: 22, weight: 800, fill: GREEN });
    s += b(206, 204) + person(264, 266, 0.78, { shirt: '#ea580c', longHair: true }) + person(326, 276, 0.62, { shirt: '#2563eb' }) + T(296, 340, 'Đưa người lớn', 'Tell adults', { size: 22, weight: 800, fill: ORANGE });
    return card(s, 396);
  })();

  var kpUnit = card(A.noteArt(24, 58, 146, 72, 1000, { numSize: 28, showTag: true }) + T(286, 74, 'Tiền Việt Nam', 'Vietnam money', { size: 24, weight: 800, fill: BLUE }) + T(286, 138, 'đơn vị là đồng', 'unit is dong', { size: 24, weight: 800, fill: INK }), 190);
  var kpRead = card(A.noteArt(24, 58, 146, 72, 500, { numSize: 28, showTag: true }) + T(286, 74, 'Đọc mệnh giá,', 'Read the value,', { size: 24, weight: 800, fill: ORANGE }) + T(286, 138, 'không đếm số tờ', 'not note count', { size: 24, weight: 800, fill: INK }), 190);
  var kpSwap = card(A.noteArt(22, 34, 128, 52, 500, { numSize: 24 }) + A.noteArt(22, 100, 128, 52, 500, { numSize: 24 }) + T(286, 74, '2 tờ 500 đồng', 'Two 500 notes', { size: 24, weight: 800, fill: GREEN }) + T(286, 138, 'bằng 1 000 đồng', 'equal 1,000', { size: 24, weight: 800, fill: INK }), 190);
  var kpSafe = card(person(68, 98, 0.9, { shirt: '#ea580c', longHair: true }) + person(134, 110, 0.72, { shirt: '#2563eb' }) + T(288, 74, 'Nhặt được tiền,', 'Found money:', { size: 24, weight: 800, fill: PURPLE }) + T(288, 138, 'đưa người lớn', 'give to adults', { size: 24, weight: 800, fill: INK }), 190);

  // Practice 1 (find-error): Ha has 4 x 100 vs 1 x 500
  var figP1 = card(
    A.noteArt(22, 54, 112, 60, 500, { numSize: 30 }) + A.noteArt(144, 54, 112, 60, 100, { numSize: 30 }) + A.noteArt(266, 54, 112, 60, 100, { numSize: 30 }) +
    T(200, 160, 'Hà: 300 đồng', 'Ha: 300 dong', { size: 28, weight: 800, fill: INK }), 204);

  // Practice 2 (what-if): 500 + 200 (700) + 200 = 900
  var figP2 = card(
    A.noteArt(18, 56, 108, 54, 500, { numSize: 26 }) +
    A.noteArt(136, 56, 108, 54, 200, { numSize: 26 }) +
    T(262, 90, '+', '+', { size: 32, weight: 800, fill: INK }) +
    A.noteArt(280, 56, 102, 54, 200, { numSize: 26 }), 164);

  // Practice 3 (connect): One 500 note to exchange
  var figP3 = card(
    A.noteArt(114, 42, 172, 80, 500, { numSize: 32, showTag: true }) +
    T(200, 158, 'Đổi sang tờ nhỏ', 'Swap for smaller notes', { size: 22, weight: 800, fill: INK }), 188);

  // Practice 4 (compute): Box A (3 x 200) vs Box B (1 x 500)
  var figP4 = card(
    '<rect x="14" y="14" width="184" height="210" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>' +
    T(106, 38, 'Hộp A · 3 tờ', 'Box A · 3', { size: 22, weight: 800, fill: INK }) +
    A.noteArt(46, 70, 120, 44, 200, { numSize: 24 }) +
    A.noteArt(46, 120, 120, 44, 200, { numSize: 24 }) +
    A.noteArt(46, 170, 120, 44, 200, { numSize: 24 }) +
    '<rect x="208" y="14" width="178" height="210" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>' +
    T(297, 38, 'Hộp B · 1 tờ', 'Box B · 1', { size: 22, weight: 800, fill: INK }) +
    A.noteArt(236, 108, 122, 56, 500, { numSize: 28 }), 236);

  // Apply 1 (real-world): Classroom paper toy shop, paper boat priced 800 đồng
  var figA1 = card(
    '<rect x="24" y="148" width="352" height="14" rx="5" fill="#cbd5e1"/>' +
    paperBoat(126, 120, 1.15) +
    '<rect x="218" y="52" width="144" height="88" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.6"/>' +
    T(290, 94, '800 đồng', '800 dong', { size: 26, weight: 800, fill: INK }), 184);

  // Apply 2 (real-world): Child and teacher standing on schoolyard floor near a lost note
  var figA2 = card(
    '<rect x="16" y="168" width="368" height="28" rx="6" fill="#dcfce7"/>' +
    person(130, 130, 1.1, { cls: 'obj-person', shirt: '#2563eb' }) +
    A.noteArt(236, 134, 96, 42, 500, { numSize: 24 }), 206);

  /* ---------- Option Pictures (160 x 120, matching captions, NO '?' or '+1') ---------- */
  var optAn2 = pic(A.noteArt(30, 18, 100, 38, 100, { numSize: 20, cls: false }) + A.noteArt(30, 64, 100, 38, 100, { numSize: 20, cls: false }));
  var optEqual = pic(A.noteArt(12, 40, 56, 38, 100, { numSize: 18, cls: false }) + T(80, 66, '=', '=', { size: 28, weight: 800, fill: INK }) + A.noteArt(92, 40, 56, 38, 500, { numSize: 18, cls: false }));
  var optBinh1 = pic(A.noteArt(26, 34, 108, 52, 500, { numSize: 26, cls: false }));

  var optReadNum = pic(A.noteArt(24, 34, 112, 52, 500, { numSize: 28, cls: false }));
  var optRuler = pic('<rect x="20" y="44" width="120" height="32" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="2.4"/><line x1="40" y1="44" x2="40" y2="58" stroke="#78350f" stroke-width="2"/><line x1="60" y1="44" x2="60" y2="54" stroke="#78350f" stroke-width="2"/><line x1="80" y1="44" x2="80" y2="60" stroke="#78350f" stroke-width="2"/><line x1="100" y1="44" x2="100" y2="54" stroke="#78350f" stroke-width="2"/><line x1="120" y1="44" x2="120" y2="58" stroke="#78350f" stroke-width="2"/>');
  var optPalette = pic('<circle cx="52" cy="60" r="18" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><circle cx="80" cy="60" r="18" fill="#fce7f3" stroke="#be185d" stroke-width="2"/><circle cx="108" cy="60" r="18" fill="#e0e7ff" stroke="#4338ca" stroke-width="2"/>');

  var optOne500 = pic(A.noteArt(28, 36, 104, 48, 500, { numSize: 26, cls: false }));
  var optTwo500 = pic(A.noteArt(28, 16, 104, 40, 500, { numSize: 22, cls: false }) + A.noteArt(28, 64, 104, 40, 500, { numSize: 22, cls: false }));
  var optFive500 = pic(
    A.noteArt(14, 16, 62, 28, 500, { numSize: 16, cls: false }) + A.noteArt(84, 16, 62, 28, 500, { numSize: 16, cls: false }) +
    A.noteArt(14, 48, 62, 28, 500, { numSize: 16, cls: false }) + A.noteArt(84, 48, 62, 28, 500, { numSize: 16, cls: false }) +
    A.noteArt(49, 80, 62, 28, 500, { numSize: 16, cls: false })
  );

  var optAll100 = pic([0, 1, 2].map(function (i) { return A.noteArt(7 + i * 50, 41, 46, 38, 100, { numSize: 18, cls: false }); }).join(''));
  var optMiss500 = pic([0, 1].map(function (i) { return A.noteArt(32 + i * 50, 41, 46, 38, 100, { numSize: 18, cls: false }); }).join(''));
  var optExtra100 = pic(A.noteArt(34, 14, 92, 38, 500, { numSize: 22, cls: false }) + [0, 1, 2].map(function (i) { return A.noteArt(7 + i * 50, 64, 46, 38, 100, { numSize: 18, cls: false }); }).join(''));

  var opt700 = pic(T(80, 74, '700', '700', { size: 44, weight: 800, fill: INK }));
  var opt800 = pic(T(80, 74, '800', '800', { size: 44, weight: 800, fill: INK }));
  var opt900 = pic(T(80, 74, '900', '900', { size: 44, weight: 800, fill: INK }));

  var opt2x200 = pic(A.noteArt(28, 16, 104, 40, 200, { numSize: 22, cls: false }) + A.noteArt(28, 64, 104, 40, 200, { numSize: 22, cls: false }));
  var opt2x200_1x100 = pic(
    A.noteArt(14, 22, 62, 34, 200, { numSize: 18, cls: false }) + A.noteArt(84, 22, 62, 34, 200, { numSize: 18, cls: false }) +
    A.noteArt(49, 64, 62, 34, 100, { numSize: 18, cls: false })
  );
  var opt3x200_1x100 = pic(
    A.noteArt(14, 18, 62, 34, 200, { numSize: 18, cls: false }) + A.noteArt(84, 18, 62, 34, 200, { numSize: 18, cls: false }) +
    A.noteArt(14, 64, 62, 34, 200, { numSize: 18, cls: false }) + A.noteArt(84, 64, 62, 34, 100, { numSize: 18, cls: false })
  );

  var optBoxA = pic(
    A.noteArt(34, 12, 92, 28, 200, { numSize: 18, cls: false }) +
    A.noteArt(34, 46, 92, 28, 200, { numSize: 18, cls: false }) +
    A.noteArt(34, 80, 92, 28, 200, { numSize: 18, cls: false })
  );
  var optBoxB = pic(A.noteArt(26, 36, 108, 48, 500, { numSize: 26, cls: false }));
  var optBoxEq = pic(T(80, 74, 'A = B', 'A = B', { size: 36, weight: 800, fill: INK }));

  var opt500_2x200 = pic(
    A.noteArt(34, 14, 92, 38, 500, { numSize: 22, cls: false }) +
    A.noteArt(12, 64, 64, 38, 200, { numSize: 20, cls: false }) + A.noteArt(84, 64, 64, 38, 200, { numSize: 20, cls: false })
  );
  var opt500_3x100 = pic(
    A.noteArt(34, 14, 92, 34, 500, { numSize: 20, cls: false }) +
    A.noteArt(10, 62, 44, 34, 100, { numSize: 16, cls: false }) +
    A.noteArt(58, 62, 44, 34, 100, { numSize: 16, cls: false }) +
    A.noteArt(106, 62, 44, 34, 100, { numSize: 16, cls: false })
  );

  var optPocket = pic('<rect x="44" y="28" width="72" height="66" rx="12" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.6"/><line x1="44" y1="44" x2="116" y2="44" stroke="#1d4ed8" stroke-width="2.4" stroke-dasharray="5 3"/>');
  var optGiveTeacher = pic(person(56, 60, 0.82, { shirt: '#0d9488', longHair: true }) + person(106, 70, 0.64, { shirt: '#2563eb' }));
  var optLeave = pic('<rect x="10" y="74" width="140" height="24" rx="6" fill="#dcfce7"/>' + A.noteArt(46, 44, 68, 38, 500, { numSize: 20, cls: false }));

  var lesson = {
    id: 'm2-money',
    version: 1,
    minutes: 15,
    summary: q('Tiền Việt Nam có đơn vị là đồng; đọc số trên tờ để biết giá trị và đổi nhiều tờ nhỏ lấy tờ lớn ngang giá.', 'Vietnamese money uses dong; read the number on each note to know its value and swap smaller notes for a bigger one.'),
    terms: [
      { vi: 'đồng', en: 'dong', note: q('Đơn vị tiền tệ của Việt Nam.', 'The unit of money used in Vietnam.') },
      { vi: 'mệnh giá', en: 'denomination', note: q('Số ghi trên tờ tiền cho biết giá trị của tờ tiền đó.', 'The printed number showing how much a note is worth.') },
      { vi: 'đổi tiền ngang giá', en: 'equal exchange', note: q('Đổi nhiều tờ nhỏ lấy tờ lớn hơn mà tổng số tiền không đổi.', 'Swapping smaller notes for a larger note of the exact same value.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Tiền Việt Nam lớp 2 Toán 2', 'Vietnamese money Grade 2 (Vietnamese)'), url: searchUrl('toán lớp 2 tiền việt nam 100 200 500 1000 đồng') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tập đếm và đổi tiền cho trẻ em (tiếng Anh)', 'Counting and swapping money for kids grade 2'), url: searchUrl('counting money values and exchanging notes grade 2') }
    ],
    steps: {
      hook: {
        scenario: q('An có 2 tờ 100 đồng, Bình có 1 tờ 500 đồng.', 'An has two 100 dong notes, and Binh has one 500 dong note.'),
        figure: { svg: figHook, alt: q('Bên trái An có 2 tờ tập đếm 100 đồng, bên phải Bình có 1 tờ tập đếm 500 đồng.', 'Left: An has two 100 practice notes. Right: Binh has one 500 practice note.') },
        prompt: q('Ai có số tiền tập đếm nhiều hơn?', 'Who has more practice money?'),
        options: [
          { text: q('An vì có nhiều tờ hơn', 'An with more notes'), svg: optAn2, alt: q('Hai tờ tiền tập đếm 100 đồng.', 'Two 100 dong practice notes.') },
          { text: q('Hai bạn có bằng nhau', 'Both have the same'), svg: optEqual, alt: q('Tờ 100 đồng và tờ 500 đồng có dấu bằng ở giữa.', '100 note and 500 note with an equals sign.') },
          { text: q('Bình vì tờ 500 lớn hơn', 'Binh with the 500 note'), svg: optBinh1, alt: q('Một tờ tiền tập đếm 500 đồng.', 'One 500 dong practice note.') }
        ],
        answer: 2,
        reveal: q('Bình nhiều hơn. Hai tờ 100 đồng mới là 200 đồng, còn một tờ 500 đồng lớn hơn 200 đồng.', 'Binh has more. Two 100 notes make 200 dong, while one 500 note is worth more.')
      },
      explore: {
        intro: q('Con ghép tiền tập đếm đủ tổng, rồi đoán ví nào nhiều hơn.', 'Build the target amount with practice notes, then predict which wallet has more.'),
        widget: 'm2-money/wallet',
        tasks: [
          { id: 'build-700', text: q('Ghép đủ 700 đồng vào ví (cách nào cũng được) rồi bấm Kiểm tra.', 'Build 700 dong in your wallet any way you like, then tap Check.'), auto: true },
          { id: 'predict-wallet', text: q('Mục Đoán trước: so sánh Ví A và Ví B rồi bấm Đếm thử.', 'Predict tab: compare Wallet A and Wallet B, then tap Count.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bốn mệnh giá tập đếm và cách đọc', 'Four practice notes and reading value'), items: [
            { text: q('Bốn tờ tập đếm: 100, 200, 500, 1 000 đồng.', 'Four practice notes: 100, 200, 500, 1,000 dong.'), svg: chainFour, alt: q('Bốn tờ tiền tập đếm cách điệu ghi 100, 200, 500 và 1 000 đồng.', 'Four stylised practice notes showing 100, 200, 500 and 1,000 dong.') },
            { text: q('Xem số in trên tờ, không xem to nhỏ.', 'Value comes from the printed number, not size.'), svg: chainReadNum, alt: q('Tờ 100 vẽ rộng hơn tờ 500 nhưng 500 vẫn lớn hơn 100.', 'A wider 100 note beside a smaller 500 note: 500 is still worth more.') }
          ] },
          { type: 'check', question: {
            id: 'w-read', type: 'mcq',
            prompt: q('Muốn biết tờ tiền tập đếm có giá trị bao nhiêu, con nhìn vào đâu?', 'How do you know the value of a practice note?'),
            figure: { svg: figCheckRead, alt: q('Tờ tập đếm 100 đồng vẽ dài hơn cạnh tờ 500 đồng vẽ gọn hơn.', 'A longer 100 practice note beside a compact 500 practice note.') },
            options: [
              { text: q('Đọc số ghi trên tờ tiền', 'Read the printed number'), svg: optReadNum, alt: q('Tờ tiền tập đếm hiển thị rõ số 500.', 'Practice note clearly showing the number 500.'), correct: true, feedback: q('Đúng rồi. Mệnh giá là con số ghi trên tờ tiền, không phụ thuộc kích thước to hay nhỏ.', 'Right. The printed number tells the value, regardless of the note size.') },
              { text: q('Đo xem tờ nào dài hơn', 'Measure which is longer'), svg: optRuler, alt: q('Một chiếc thước kẻ đo độ dài.', 'A ruler measuring length.'), feedback: q('Tờ 100 trong hình vẽ dài hơn tờ 500. Vậy tờ dài hơn có nhiều tiền hơn không?', 'The 100 note is drawn longer than 500. Does being longer mean worth more?') },
              { text: q('Đếm xem có mấy màu sắc', 'Count all the colours'), svg: optPalette, alt: q('Ba hình tròn màu sắc khác nhau.', 'Three coloured circles.'), feedback: q('Màu sắc chỉ giúp phân biệt dễ nhìn. Chi tiết nào mới cho biết đúng giá trị tiền?', 'Colours only help tell notes apart. Which detail gives the exact value?') }
            ],
            explain: q('Mỗi tờ tiền ghi rõ mệnh giá; luôn đọc con số trên tờ để biết giá trị.', 'Every note prints its denomination; always read the number to know its value.')
          } },
          { type: 'callout', kind: 'myth', text: q('Nhiều tờ hơn chưa chắc nhiều tiền hơn. Con cộng giá trị từng tờ rồi mới so sánh.', 'More notes does not always mean more money. Always add the note values before comparing.') },
          { type: 'chain', title: q('Đổi tiền ngang giá và lưu ý thực tế', 'Equal exchange and real-life note'), items: [
            { text: q('Hai tờ 100 đồng đổi được 1 tờ 200 đồng.', 'Two 100 notes swap for one 200 note.'), svg: chainSwap, alt: q('Hai tờ 100 đồng bằng một tờ 200 đồng.', 'Two 100 dong notes equal one 200 dong note.') },
            { text: q('Ngoài đời thường dùng tờ mệnh giá lớn hơn.', 'Real life today uses larger banknote values.'), svg: chainReal, alt: q('Tờ 1 000 đồng tập đếm kèm lời nhắc ngoài đời hay gặp tờ lớn hơn.', 'Practice 1,000 note explaining real life uses bigger notes.') }
          ] },
          { type: 'check', question: {
            id: 'w-swap', type: 'mcq',
            prompt: q('Một tờ 1 000 đồng đổi được mấy tờ 500 đồng?', 'How many 500 dong notes equal one 1,000 dong note?'),
            figure: { svg: figCheckSwap, alt: q('Một tờ tập đếm 1 000 đồng đặt cạnh dấu bằng và ô hỏi mấy tờ 500 đồng.', 'One 1,000 practice note equal to how many 500 notes.') },
            options: [
              { text: q('Một tờ 500 đồng', 'One 500 note'), svg: optOne500, alt: q('Một tờ tiền tập đếm 500 đồng.', 'One 500 dong practice note.'), feedback: q('Một tờ 500 đồng mới được 500. Con cần thêm bao nhiêu nữa để đủ 1 000 đồng?', 'One 500 note is only 500. How much more is needed to reach 1,000?') },
              { text: q('Hai tờ 500 đồng', 'Two 500 notes'), svg: optTwo500, alt: q('Hai tờ tiền tập đếm 500 đồng.', 'Two 500 dong practice notes.'), correct: true, feedback: q('Đúng rồi. 500 cộng 500 bằng 1 000 đồng nên hai tờ 500 đồng bằng một tờ 1 000 đồng.', 'Right. 500 plus 500 equals 1,000, so two 500 notes equal one 1,000 note.') },
              { text: q('Năm tờ 500 đồng', 'Five 500 notes'), svg: optFive500, alt: q('Năm tờ tiền tập đếm 500 đồng.', 'Five 500 dong practice notes.'), feedback: q('Cộng thử hai tờ 500 trước xem đã đủ 1 000 chưa nhé.', 'Try adding just two 500 notes first: does that already reach 1,000?') }
            ],
            explain: q('500 + 500 = 1 000 nên 1 tờ 1 000 đồng đổi ngang giá được 2 tờ 500 đồng.', '500 + 500 = 1,000, so one 1,000 note swaps evenly for two 500 notes.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: đơn vị đồng, đọc số trên tờ, đổi tiền ngang giá và nhặt được tiền đưa người lớn.', 'Four boxes: unit dong, read the number, equal exchange, give found money to adults.') },
        keyPoints: [
          { text: q('Đơn vị tiền là đồng.', 'The money unit is dong.'), svg: kpUnit, alt: q('Tờ tập đếm 1 000 đồng.', '1,000 dong practice note.') },
          { text: q('Đọc số, không đếm tờ.', 'Read numbers, not note count.'), svg: kpRead, alt: q('Tờ tập đếm 500 đồng.', '500 dong practice note.') },
          { text: q('Hai tờ 500 bằng 1 000.', 'Two 500s equal 1,000.'), svg: kpSwap, alt: q('Hai tờ 500 đồng xếp thẳng.', 'Two 500 dong notes.') },
          { text: q('Nhặt được tiền đưa người lớn.', 'Give found money to adults.'), svg: kpSafe, alt: q('Bé đưa đồ cho người lớn.', 'Child handing to a grown-up.') }
        ],
        links: [
          { lesson: 'm2-add-sub-100', note: q('Cộng các tờ 100, 200, 500 đồng giống như cộng các số tròn trăm quen thuộc.', 'Adding 100, 200 and 500 dong notes works just like adding round hundreds.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Hà đếm ba tờ này được 300 đồng. Hà nhầm ở đâu?', 'Ha counts these three notes as 300 dong. Where did Ha go wrong?'),
            figure: { svg: figP1, alt: q('Một tờ 500 đồng và hai tờ 100 đồng. Hà nói là 300 đồng.', 'One 500 note and two 100 notes. Ha says 300 dong.') },
            options: [
              { text: q('Coi tờ nào cũng là 100', 'Took every note as 100'), svg: optAll100, alt: q('Ba tờ 100 đồng.', 'Three 100 notes.'), correct: true, feedback: q('Đúng rồi. Có ba tờ, Hà cứ đếm 100, 200, 300. Tờ 500 phải tính là 500.', 'Right. Ha counted 100, 200, 300 for three notes. The 500 note is worth 500.') },
              { text: q('Bỏ sót, không đếm tờ 500', 'Missed out the 500 note'), svg: optMiss500, alt: q('Hai tờ 100 đồng.', 'Two 100 notes.'), feedback: q('Nếu bỏ tờ 500 thì còn hai tờ 100. Cộng lại có ra 300 không?', 'Without the 500 note, two 100 notes are left. Do they make 300?') },
              { text: q('Đếm thừa một tờ 100', 'Counted an extra 100 note'), svg: optExtra100, alt: q('Một tờ 500 đồng và ba tờ 100 đồng.', 'One 500 note and three 100 notes.'), feedback: q('Riêng tờ 500 đã hơn 300 rồi. Đếm thừa thì kết quả lớn lên hay nhỏ đi?', 'The 500 note alone is over 300. Would an extra note make the answer bigger or smaller?') }
            ],
            explain: q('Cộng giá trị từng tờ: 500 + 100 + 100 = 700 đồng, không đếm số tờ.', 'Add the value of each note: 500 + 100 + 100 = 700 dong. Do not just count notes.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu ví có 700 đồng thêm một tờ 200 thì được mấy đồng?', 'If a wallet with 700 dong gets one more 200 note, how much is there?'),
            figure: { svg: figP2, alt: q('Một tờ 500 đồng và một tờ 200 đồng cộng thêm một tờ 200 đồng.', 'One 500 note and one 200 note plus another 200 note.') },
            options: [
              { text: q('700 đồng', '700 dong'), svg: opt700, alt: q('Số 700.', 'Number 700.'), feedback: q('700 đồng là số tiền lúc đầu. Con nhớ cộng thêm tờ 200 đồng mới bỏ vào nhé.', '700 dong was the starting amount. Remember to add the new 200 note as well.') },
              { text: q('800 đồng', '800 dong'), svg: opt800, alt: q('Số 800.', 'Number 800.'), feedback: q('700 cộng 100 mới ra 800. Tờ mới bỏ thêm có mệnh giá là bao nhiêu nhỉ?', '700 plus 100 makes 800. What is the value of the extra note added?') },
              { text: q('900 đồng', '900 dong'), svg: opt900, alt: q('Số 900.', 'Number 900.'), correct: true, feedback: q('Đúng rồi. 700 cộng 200 bằng 900 đồng.', 'Right. 700 plus 200 equals 900 dong.') }
            ],
            explain: q('Cộng thêm tờ mới vào số tiền sẵn có: 700 + 200 = 900 đồng.', 'Add the new note to the starting amount: 700 + 200 = 900 dong.') },
          { id: 'p-swap2', type: 'mcq', kind: 'connect',
            prompt: q('Nhóm tờ tiền nào có tổng giá trị bằng đúng 1 tờ 500 đồng?', 'Which group of notes equals exactly one 500 dong note?'),
            figure: { svg: figP3, alt: q('Một tờ tiền tập đếm 500 đồng cần đổi sang các tờ nhỏ.', 'One 500 dong practice note to swap into smaller notes.') },
            options: [
              { text: q('Hai tờ 200 đồng', 'Two 200 notes'), svg: opt2x200, alt: q('Hai tờ 200 đồng.', 'Two 200 notes.'), feedback: q('200 cộng 200 mới bằng 400 đồng. Đã bằng 500 đồng chưa nhỉ?', '200 plus 200 is 400 dong. Does that reach 500 dong yet?') },
              { text: q('Hai tờ 200, một tờ 100', 'Two 200 and one 100'), svg: opt2x200_1x100, alt: q('Hai tờ 200 đồng và một tờ 100 đồng.', 'Two 200 notes and one 100 note.'), correct: true, feedback: q('Đúng rồi. 200 cộng 200 cộng 100 bằng đúng 500 đồng.', 'Right. 200 plus 200 plus 100 equals exactly 500 dong.') },
              { text: q('Ba tờ 200, một tờ 100', 'Three 200 and one 100'), svg: opt3x200_1x100, alt: q('Ba tờ 200 đồng và một tờ 100 đồng.', 'Three 200 notes and one 100 note.'), feedback: q('Ba tờ 200 đã là 600 đồng rồi, thêm 100 nữa là 700 đồng, có vượt quá 500 không?', 'Three 200 notes already make 600 dong, plus 100 is 700. Is that over 500?') }
            ],
            explain: q('Hai tờ 200 đồng và một tờ 100 đồng có tổng đúng bằng 500 đồng.', 'Two 200 notes and one 100 note total exactly 500 dong.') },
          { id: 'p-compare', type: 'mcq', kind: 'compute',
            prompt: q('Hộp A có 3 tờ 200, hộp B có 500 đồng. Hộp nào hơn?', 'Box A has three 200 notes; Box B has 500 dong. Which has more?'),
            figure: { svg: figP4, alt: q('Hộp A có 3 tờ 200 đồng, hộp B có 1 tờ 500 đồng.', 'Box A has three 200 practice notes and Box B has one 500 practice note.') },
            options: [
              { text: q('Hộp A có nhiều hơn', 'Box A has more'), svg: optBoxA, alt: q('Ba tờ 200 đồng trong hộp A.', 'Three 200 notes in Box A.'), correct: true, feedback: q('Đúng rồi. Hộp A có 200 cộng 200 cộng 200 bằng 600 đồng, nhiều hơn 500 đồng ở hộp B.', 'Right. Box A totals 600 dong, which is more than Box B\'s 500 dong.') },
              { text: q('Hộp B có nhiều hơn', 'Box B has more'), svg: optBoxB, alt: q('Một tờ 500 đồng trong hộp B.', 'One 500 note in Box B.'), feedback: q('Một tờ 500 hơn một tờ 200, nhưng hộp A có tới 3 tờ 200. Con cộng cả 3 tờ lại nhé.', '500 is bigger than one 200, but Box A has three 200 notes. Add all three first.') },
              { text: q('Hai hộp có bằng nhau', 'Both boxes are equal'), svg: optBoxEq, alt: q('Chữ A bằng B.', 'Letters A equals B.'), feedback: q('Con tính lại tổng hộp A: 200, 400 rồi thêm 200 nữa là mấy trăm?', 'Add Box A again: 200, 400, plus 200 more makes how much?') }
            ],
            explain: q('Hộp A có 200 + 200 + 200 = 600 đồng, lớn hơn 500 đồng của hộp B.', 'Box A has 200 + 200 + 200 = 600 dong, which is more than Box B\'s 500 dong.') }
        ]
      },
      apply: {
        intro: q('Vận dụng cách đếm tiền tập đếm trong cửa hàng giấy và đời sống.', 'Use practice money in the classroom paper shop and in everyday life.'),
        questions: [
          { id: 'a-toyshop', type: 'mcq', kind: 'real-world',
            prompt: q('Trò bán hàng ở lớp: thuyền giấy giá 800 đồng. Nhóm nào vừa đủ?', 'At the class paper shop, a paper boat is 800 dong. Which pays exactly?'),
            figure: { svg: figA1, alt: q('Chiếc thuyền giấy gấp đặt trên bàn cạnh thẻ giá 800 đồng.', 'A folded paper boat on a table beside an 800 dong tag.') },
            options: [
              { text: q('Một tờ 500, hai tờ 200', 'One 500 and two 200'), svg: opt500_2x200, alt: q('Một tờ 500 đồng và hai tờ 200 đồng.', 'One 500 note and two 200 notes.'), feedback: q('500 cộng 200 rồi cộng 200 nữa là mấy trăm? Con so với 800 nhé.', 'What is 500 plus 200 plus 200? Compare it with 800.') },
              { text: q('Ba tờ 200, một tờ 100', 'Three 200 and one 100'), svg: opt3x200_1x100, alt: q('Ba tờ 200 đồng và một tờ 100 đồng.', 'Three 200 notes and one 100 note.'), feedback: q('Ba tờ 200 là 600 đồng, thêm 100 là 700 đồng. Đã đủ 800 đồng chưa?', 'Three 200 notes make 600, plus 100 is 700. Does that reach 800 dong?') },
              { text: q('Một tờ 500, ba tờ 100', 'One 500 and three 100'), svg: opt500_3x100, alt: q('Một tờ 500 đồng và ba tờ 100 đồng.', 'One 500 note and three 100 notes.'), correct: true, feedback: q('Đúng rồi. 500 cộng 300 bằng đúng 800 đồng để trả cho chiếc thuyền giấy.', 'Right. 500 plus 300 equals exactly 800 dong for the paper boat.') }
            ],
            explain: q('500 + 100 + 100 + 100 = 800 đồng, vừa đủ giá chiếc thuyền giấy trong lớp.', '500 + 100 + 100 + 100 = 800 dong, the exact price of the paper boat.') },
          { id: 'a-found', type: 'mcq', kind: 'real-world',
            prompt: q('Nếu con nhặt được tờ tiền rơi trên sân trường, con nên làm gì?', 'If you find a lost banknote in the schoolyard, what should you do?'),
            figure: { svg: figA2, alt: q('Bé đứng trên sân trường, cạnh một tờ tiền rơi.', 'Child in the schoolyard next to a dropped note.') },
            options: [
              { text: q('Cất riêng vào túi của mình', 'Keep it in your pocket'), svg: optPocket, alt: q('Chiếc túi áo màu xanh.', 'A blue pocket.'), feedback: q('Tờ tiền đó có phải của mình không? Người đánh rơi chắc đang tìm đấy.', 'Does that money belong to you? Whoever dropped it may be looking for it.') },
              { text: q('Đưa ngay cho thầy cô giữ', 'Hand it to a teacher'), svg: optGiveTeacher, alt: q('Bé đứng cạnh cô giáo để đưa lại tờ tiền nhặt được.', 'Child standing beside a teacher to hand over the note.'), correct: true, feedback: q('Đúng rồi. Nhặt được tiền thì đưa ngay cho thầy cô hoặc người lớn để trả lại người mất.', 'Right. Always hand found money to a teacher or grown-up to return it.') },
              { text: q('Để yên đó rồi đi tiếp', 'Leave it and walk on'), svg: optLeave, alt: q('Tờ tiền nằm trên sân.', 'A note lying on the ground.'), feedback: q('Để đó thì gió thổi mất. Ai có thể giúp tìm người đánh rơi?', 'It could blow away. Who could help find the person who dropped it?') }
            ],
            explain: q('Khi nhặt được tiền rơi, cần đưa cho thầy cô, bố mẹ hoặc người lớn để tìm trả lại người mất.', 'Always give found money to a teacher, parent or trusted grown-up so it can be returned.') }
        ],
        mission: q('Ở nhà con hãy cùng bố mẹ xem thử vài tờ tiền thật để đọc số mệnh giá lớn hơn ngoài đời nhé.', 'At home, look at real banknotes with Mum or Dad and practise reading their larger numbers.')
      },
      review: {
        cards: [
          { id: 'c-unit', front: q('Đơn vị tiền của Việt Nam gọi là gì?', 'What is the unit of Vietnamese money?'), back: q('Đồng.', 'Dong.'), figure: { svg: kpUnit, alt: q('Tờ tập đếm 1 000 đồng.', '1,000 dong practice note.') } },
          { id: 'c-read', front: q('Làm sao biết tờ tiền nào có giá trị lớn hơn?', 'How do you tell which note is worth more?'), back: q('Đọc số mệnh giá in trên tờ, không dựa vào to nhỏ hay số tờ.', 'Read the printed denomination, not size or how many notes.'), figure: { svg: kpRead, alt: q('Đọc số trên tờ tiền.', 'Read the printed number.') } },
          { id: 'c-swap', front: q('Đổi tiền ngang giá nghĩa là gì?', 'What does equal exchange mean?'), back: q('Đổi nhiều tờ nhỏ lấy tờ lớn hơn mà tổng số tiền không đổi.', 'Swapping smaller notes for a bigger one with the same total value.'), figure: { svg: kpSwap, alt: q('Đổi tiền ngang giá.', 'Equal money exchange.') } },
          { id: 'c-real-note', front: q('Các tờ 100, 200, 500 đồng trong bài dùng để làm gì?', 'Why do we use 100, 200 and 500 dong in this lesson?'), back: q('Để tập đếm và đổi tiền; ngoài đời nay hay dùng tờ mệnh giá lớn hơn.', 'For counting and swapping practice; real life today uses larger notes.') },
          { id: 'c-found-rule', front: q('Nhặt được tiền rơi ở trường hoặc ngoài đường thì làm sao?', 'What should you do if you find dropped money?'), back: q('Đưa ngay cho thầy cô, bố mẹ hoặc người lớn.', 'Hand it straight to a teacher, parent or grown-up.'), figure: { svg: kpSafe, alt: q('Đưa cho người lớn.', 'Give to a grown-up.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
