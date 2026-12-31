/* Lesson: b8-fig-wasp — Trái sung: hoa ở đâu, sao có ong bên trong? /
 * The cluster fig: where are its flowers, and why are wasps inside?
 * Bài mở rộng phần Quần thể và quần xã sinh vật (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-sg-why: b8sg-c1 b8sg-p1 b8sg-p2 b8sg-p3 b8sg-a1
 * - b8-sg-act: b8sg-c2 b8sg-p4 b8sg-p5 b8sg-p6 b8sg-a2 b8sg-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * liên kết web đầy đủ nằm trong PROMPT-NC-NEON-KHTN8-170.md):
 * - Cook và West 2005, Current Biology [đọc]: hoa sung nằm kín trong túi; ong cái vào thụ phấn và đẻ trứng;
 *   ong đực không cánh, đục đường ra; hai loài phụ thuộc nhau để sinh sản; có loài ong khác đẻ ké từ ngoài vỏ.
 * - Wang và cộng sự 2015 [trích]: cây sung ở Vân Nam, mỗi trái khoảng 5 700 tới 8 300 hoa cái,
 *   21% tới 54% bỏ trống; mỗi trái thường có 1 tới 30 ong cái.
 * - Wang và cộng sự 2009, PMC2771911 [trích]: trái ngoài tự nhiên có 1 tới 78 ong cái,
 *   hơn nửa số trái có 1 tới 9 con; cây hay mọc gần nước.
 * - Đại học Maryland [trích]: ong cái trưởng thành chỉ sống một hai ngày, được gió đưa đi xa.
 * - Đại học bang Arizona, Ask A Biologist [đọc]: ong cái chen qua lỗ thì rụng cánh và râu; ong đực đào lỗ cho ong cái bay ra.
 * - Bí Ẩn Khu Rừng (YouTube, id q1mmCohTIp8) [xem, tiếng Việt]
 * - Bảo tàng Lịch sử Tự nhiên London (YouTube, id j-Hsqb3hzHg) [xem, tiếng Anh]
 *
 * Quy ước số liệu & lưu ý: bài nói về cây sung ta (khác một số giống sung Mỹ trồng ăn không cần ong);
 * số hoa đo ở Vân Nam, chưa đo ở Việt Nam; mọi số liệu trong tình huống câu hỏi và Phòng thử ghi rõ giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    PEEL = '#22c55e', PEEL_ST = '#15803d',
    FLESH = '#fbcfe8', HOLLOW = '#fff1f2', FLOWER = '#db2777',
    TRUNK = '#92400e', SEED = '#78350f', POLLEN = '#facc15',
    MALE = '#b45309', WING = '#cbd5e1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|m|cây|con|trái|hoa|hạt|tháng|câu|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|m|trees?|wasps?|figs?|flowers?|seeds?|months?|sentences?|times?)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || AMBER, w || 3.2); }

  function figCut(cx, cy, r, opts) {
    var o = opts || {};
    var peel = o.wither ? '#a3a3a3' : PEEL;
    var peelSt = o.wither ? '#525252' : PEEL_ST;
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + peel + '" stroke="' + peelSt + '" stroke-width="2"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 6) + '" fill="' + FLESH + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 14) + '" fill="' + HOLLOW + '"/>';
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      var x1 = (cx + Math.cos(a) * (r - 14)).toFixed(1), y1 = (cy + Math.sin(a) * (r - 14)).toFixed(1);
      var x2 = (cx + Math.cos(a) * (r - 20)).toFixed(1), y2 = (cy + Math.sin(a) * (r - 20)).toFixed(1);
      s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + FLOWER + '" stroke-width="1.8"/>';
    }
    s += '<rect x="' + (cx - 4) + '" y="' + (cy + r - 11) + '" width="8" height="13" fill="' + HOLLOW + '"/>';
    if (o.waspIn) s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="5" ry="3" fill="' + INK + '"/>';
    if (o.pollen) s += '<circle cx="' + (cx - 8) + '" cy="' + (cy - 5) + '" r="2.5" fill="' + POLLEN + '"/><circle cx="' + (cx + 8) + '" cy="' + (cy + 4) + '" r="2.5" fill="' + POLLEN + '"/>';
    if (o.seeds) s += '<circle cx="' + (cx - 7) + '" cy="' + (cy - 5) + '" r="2.8" fill="' + SEED + '"/><circle cx="' + (cx + 7) + '" cy="' + (cy + 5) + '" r="2.8" fill="' + SEED + '"/>';
    return s;
  }

  function femaleWasp(cx, cy, big) {
    var rx = big ? 14 : 6, ry = big ? 7 : 3.5;
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + INK + '"/>' +
      '<ellipse cx="' + (cx - rx * 0.35) + '" cy="' + (cy - ry - 3) + '" rx="' + (rx * 0.65) + '" ry="' + (ry * 0.6) + '" fill="' + WING + '" stroke="' + SLATE + '" stroke-width="1"/>' +
      '<ellipse cx="' + (cx + rx * 0.35) + '" cy="' + (cy - ry - 3) + '" rx="' + (rx * 0.65) + '" ry="' + (ry * 0.6) + '" fill="' + WING + '" stroke="' + SLATE + '" stroke-width="1"/>';
  }

  function maleWasp(cx, cy) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="12" ry="6.5" fill="' + MALE + '" stroke="' + INK + '" stroke-width="1.2"/>';
  }

  function figTree(cx, yBot, figs) {
    var s = rect(cx - 8, yBot - 52, 16, 52, TRUNK) +
      '<circle cx="' + cx + '" cy="' + (yBot - 66) + '" r="26" fill="' + PEEL + '" stroke="' + PEEL_ST + '" stroke-width="1.6"/>';
    if (figs) {
      s += '<circle cx="' + (cx - 12) + '" cy="' + (yBot - 22) + '" r="5" fill="' + PEEL + '" stroke="' + PEEL_ST + '" stroke-width="1.2"/>' +
        '<circle cx="' + (cx + 12) + '" cy="' + (yBot - 30) + '" r="5" fill="' + PEEL + '" stroke="' + PEEL_ST + '" stroke-width="1.2"/>';
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    figCut(136, 66, 40, { waspIn: true }) +
    femaleWasp(268, 56, true) +
    lab(268, 92, 'phóng to', 'zoomed', SLATE, 22) +
    lab(200, 148, 'hoa ở đâu, sao có ong?', 'where are flowers & wasps?', RED, 22) +
    same(200, 196, '?', RED, 26),
    220
  );

  var figPouch = card(
    figCut(112, 66, 40, { pollen: true }) +
    go(164, 66, 228, 66, AMBER, 3) +
    figCut(288, 66, 40, { waspIn: true, seeds: true }) +
    lab(106, 148, 'túi chứa hoa', 'flower pouch', FLOWER, 22) +
    lab(294, 148, 'lỗ đáy · hạt', 'slit & seeds', GREEN, 22),
    186
  );

  var figWasps = card(
    femaleWasp(112, 58, true) +
    maleWasp(288, 64) +
    lab(112, 102, 'phóng to', 'zoomed', SLATE, 22) +
    lab(288, 102, 'phóng to', 'zoomed', SLATE, 22) +
    lab(106, 152, 'cái có cánh', 'winged female', INK, 22) +
    lab(294, 152, 'đực không cánh', 'wingless male', MALE, 22),
    190
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo ở cây sung Vân Nam', 'Counts in Yunnan figs', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Hoa: 6 000–8 000 / trái', 'Flowers: 6 000–8 000 / fig', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 154, 'Ong cái vào: 1–9 con', 'Females in: 1–9', AMBER, 22),
    208
  );

  var figSummary = card(
    figCut(110, 58, 36, { waspIn: true, seeds: true }) +
    femaleWasp(290, 56, true) +
    path('M200,114 V224', '#cbd5e1', 2) +
    lab(98, 148, 'hoa trong túi', 'inner flowers', FLOWER, 22) +
    lab(302, 148, 'ong mang phấn', 'brings pollen', INK, 22) +
    lab(98, 198, 'cùng sinh sản', 'both breed', GREEN, 22) +
    lab(302, 198, 'cộng sinh', 'mutualism', BLUE, 22),
    236
  );

  var figC1 = card(
    figCut(106, 62, 36, { waspIn: true }) +
    figCut(294, 66, 26, { wither: true }) +
    lab(100, 142, 'A: có ong', 'A: has wasp', GREEN, 22) +
    lab(300, 142, 'B: rụng non', 'B: drops early', AMBER, 22) +
    lab(200, 194, 'vì sao trái B rụng non?', 'why does fig B drop?', RED, 22),
    228
  );

  var figC2 = card(
    rect(46, 32, 114, 74, '#e2e8f0', LINE, 1.8, 8) +
    figCut(103, 70, 22) +
    rect(240, 32, 114, 74, '#e2e8f0', LINE, 1.8, 8) +
    '<circle cx="297" cy="70" r="18" fill="#94a3b8" stroke="' + SLATE + '" stroke-width="1.4"/>' +
    lab(100, 142, 'hộp trái non', 'young-fig box', GREEN, 22) +
    lab(300, 142, 'hộp bi nhựa', 'plastic-bead box', SLATE, 22) +
    lab(200, 194, 'cách kiểm nào chắc nhất?', 'which test is best?', RED, 22),
    228
  );

  var figP1 = card(
    figTree(86, 108, true) + figTree(200, 108, true) + figTree(314, 108, true) +
    lab(200, 142, 'các cây ra trái lệch tháng', 'trees fruit in staggered months', BLUE, 22) +
    lab(200, 194, 'giúp gì cho quần thể ong?', 'how does it help wasps?', RED, 22),
    228
  );

  var figP2 = card(
    rect(12, 18, 376, 130, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Thấy ong là bị sâu rồi,', 'Wasps mean pests—spray', INK, 22) +
    lab(200, 102, 'phun thuốc mới nhiều hạt!', 'for more seeds!', BLUE, 22) +
    lab(200, 184, 'Bạn Đạt sai ở đâu?', 'Where is Dat wrong?', RED, 22),
    224
  );

  var figP3 = card(
    '<ellipse cx="200" cy="96" rx="136" ry="22" fill="#fde68a" stroke="#ca8a04" stroke-width="1.5"/>' +
    figTree(200, 94, true) +
    lab(200, 142, 'đảo xa · có cây, không ong', 'far island · tree, no wasps', BLUE, 22) +
    lab(200, 194, 'vài chục năm sau ra sao?', 'what after decades?', RED, 22),
    228
  );

  var figP4 = card(
    rect(10, 16, 380, 148, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, '6 000 hoa · 40% bỏ trống', '6 000 flowers · 40% empty', INK, 22) +
    lab(200, 110, 'Còn lại: 1 ong, 2 hạt', 'Rest: 1 wasp, 2 seeds', BLUE, 22) +
    lab(200, 194, 'có bao nhiêu hạt?', 'how many seeds?', RED, 22),
    236
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356], s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 68, 54, 62, '#dbeafe', BLUE, 2.4, 10) + same(cx, 108, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 99, xs[i + 1] - 30, 99, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '25', '5'],
      ['B', '3', '12'],
      ['C', '14', '11'],
      ['D', '6', '7']
    ];
    var s = lab(56, 28, 'Khoảnh', 'Plot', SLATE, 22) +
      lab(176, 28, 'Số cây', 'Trees', SLATE, 22) +
      lab(318, 28, 'Tháng trái', 'Months', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-plot="' + r[0] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(176, y0 + 24, r[1], INK, 22) +
        same(318, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≥ 10 cây · ≥ 11 tháng: ?', '≥ 10 trees · ≥ 11 months: ?', RED, 22), 392);
  })();

  var figA1 = card(
    figTree(106, 108, false) +
    '<circle cx="88" cy="108" r="4" fill="#a3a3a3"/><circle cx="122" cy="108" r="4" fill="#a3a3a3"/>' +
    figTree(294, 108, true) +
    lab(100, 142, 'cây trái', 'left tree', AMBER, 22) +
    lab(300, 142, 'cây phải', 'right tree', GREEN, 22) +
    lab(200, 194, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    228
  );

  var figA2 = card(
    figTree(200, 114, true) +
    '<circle cx="182" cy="54" r="5" fill="' + PEEL + '" stroke="' + PEEL_ST + '" stroke-width="1.2"/>' +
    '<circle cx="218" cy="56" r="5" fill="' + PEEL + '" stroke="' + PEEL_ST + '" stroke-width="1.2"/>' +
    lab(100, 142, 'sát gốc', 'near trunk', AMBER, 22) +
    lab(300, 142, 'cành cao', 'high branch', BLUE, 22) +
    lab(200, 194, 'so sao cho công bằng?', 'how to compare fairly?', RED, 22),
    228
  );

  var figA3 = card(
    rect(10, 18, 380, 132, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Trong trái sung có ong,', 'There are wasps in the', INK, 22) +
    lab(200, 104, 'ghê quá, vứt hết đi!', 'figs—throw them out!', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altFig = q('Trái sung bổ đôi vỏ xanh lá, ruột hồng nhạt, giữa rỗng có sợi hoa hồng đậm và ong sung nhỏ.', 'Cut fig with green peel, pink flesh, hollow centre with dark pink flowers and tiny fig wasps.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  /* ===== LESSON DATA ===== */
  KL.registerLesson({
    id: 'b8-fig-wasp',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Quần thể & Quần xã: trái sung không thấy hoa nở ngoài cành, sao bên trong lại có ong tí hon?',
      'Populations & communities extension: fig trees show no open blooms—why are tiny wasps inside the fruit?'
    ),
    terms: [
      q('quần thể', 'population'),
      q('quần xã', 'community'),
      q('cộng sinh', 'mutualism'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('thụ phấn', 'pollination'),
      q('môi trường sống', 'habitat'),
      q('lưới thức ăn', 'food web')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bí Ẩn Khu Rừng', verified: '2026-12-31', title: q('Bên trong trái sung có gì?', 'What is inside a fig? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=q1mmCohTIp8' },
      { kind: 'video', lang: 'en', source: 'Natural History Museum', verified: '2026-12-31', title: q('Có xác ong trong trái sung không? (tiếng Anh)', 'Are there dead wasps in figs?'), url: 'https://www.youtube.com/watch?v=j-Hsqb3hzHg' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Bà ngoại hái rổ sung bên bờ ao để chấm mắm. Con hỏi bà cây này nở hoa hồi nào mà chưa ai thấy. Bà bổ đôi một trái đã ửng đỏ: bên trong rỗng, viền quanh là cả ngàn sợi li ti, và có mấy con đen đen nhỏ hơn hạt mè bò ra rồi bay mất.',
          'Grandma picks a basket of figs by the pond. You ask when this tree ever bloomed. She splits a reddening fig: hollow inside, lined with thousands of tiny threads, and a few black specks smaller than sesame seeds crawl out and fly off.'
        ),
        prompt: q(
          'Hoa sung nằm ở đâu, còn mấy con nhỏ hơn hạt mè kia chui vào trái sung để làm gì?',
          'Where are the fig flowers, and why did those tiny insects crawl inside the fig?'
        ),
        figure: { svg: figHook, alt: q('Trái sung bổ đôi có hoa hồng đậm bên trong và ong sung đen phóng to, hỏi hoa ở đâu sao có ong.', 'Cut fig showing inner pink flowers and a zoomed black fig wasp, asking where flowers are and why wasps enter.') },
        options: [
          { text: q('Cây sung không có hoa như cây khác; mấy con đen kia là sâu đục vỏ chui vào ăn phần ruột trái', 'Fig trees have no flowers at all; those black bugs are borers chewing through the skin to eat flesh') },
          { text: q('Hoa sung giấu kín trong lòng trái; ong sung chui qua lỗ đáy để thụ phấn và đẻ trứng', 'Fig flowers hide inside the fig; fig wasps enter a bottom slit to pollinate and lay eggs') },
          { text: q('Hoa sung chỉ nở lúc nửa đêm rồi rụng ngay sáng sớm; kiến đen chui vào trái tìm nước ngọt uống', 'Fig flowers only bloom at midnight and drop by dawn; black ants crawl inside looking for sweet sap') }
        ],
        answer: 1,
        reveal: q(
          'Trái sung thật ra là một cái túi kín giấu cả ngàn bông hoa tí hon bên trong. Mấy con bé hơn hạt mè là ong sung (không phải ong mật, không chích người) chui qua lỗ đáy để thụ phấn và đẻ trứng.',
          'A fig is really a closed pouch hiding thousands of tiny flowers inside. Those sesame-sized insects are fig wasps (not honeybees, they do not sting) entering a tiny slit to pollinate and lay eggs.'
        )
      },

      explore: {
        intro: q(
          'Cây mẫu giả sử: trái non mở lỗ, trời mát gió nhẹ, quanh đó có 10 cây sung, trung bình 12 ong cái vào mỗi trái. Đoán trước rồi xem.',
          'Supposed baseline: young figs opening slits, mild breeze, 10 nearby fig trees, 12 female wasps per fig. Guess first.'
        ),
        widget: 'b8-fig-wasp/lab',
        tasks: [
          { id: 'b8sg-t1', auto: true, text: q('Mở Ong vào trái nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do more or fewer wasps enter the fig? Get 4 cases right on the first guess.') },
          { id: 'b8sg-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8sg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong trò 1, hai ca nào số ong gần như cũ, và vì sao?', 'Answer, then tick: in game 1, which two cases leave the wasp count about the same, and why?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Túi hoa kín và vị khách dài hai mi-li-mét', 'A closed flower pouch and a two-millimetre guest'),
            items: [
              { svg: figPouch, alt: q('Trái sung bổ đôi vỏ xanh ruột hồng có ngàn sợi hoa hồng đậm quay vào lòng rỗng và lỗ nhỏ ở đáy.', 'Cut fig showing green peel, pink flesh, dark pink inner flowers facing the hollow centre, and a tiny bottom slit.'),
                text: q('Trái sung ta là cái túi kín chứa cả ngàn bông hoa tí hon mọc quay vào lòng túi.', 'A cluster fig is a closed pouch holding thousands of tiny flowers facing inward.') },
              { svg: figRealNum, alt: q('Số đo ở cây sung Vân Nam: 6 000 tới 8 000 hoa cái mỗi trái; thường 1 tới 9 ong cái chui vào.', 'Yunnan fig counts: 6 000 to 8 000 female flowers per fig; mostly 1 to 9 female wasps enter.'),
                text: q('Đếm ở Vân Nam, mỗi trái có 6 000–8 000 hoa cái và thường có 1–9 ong cái chui vào.', 'Yunnan counts show 6 000–8 000 female flowers per fig, with mostly 1–9 wasps entering.') },
              { svg: figPouch, alt: altFig,
                text: q('Ong sung cái dài chừng 2 mm chen qua lỗ nhỏ đáy trái, thường rụng luôn cánh; nó không chích người.', 'A 2 mm female fig wasp squeezes through the bottom slit, losing her wings; she never stings.') },
              { svg: figPouch, alt: altFig,
                text: q('Ong rắc phấn mang theo để **thụ phấn** hoa rồi đẻ trứng; hoa có trứng nuôi ong con, hoa kia thành hạt.', 'She spreads pollen for **pollination** and lays eggs; egg flowers raise larvae while others make seeds.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cây sung không có hoa? Không: hoa sung vẫn có, chỉ là cả ngàn bông tí hon giấu kín trong lòng trái.', 'Do fig trees lack flowers? No: thousands of tiny flowers are hidden right inside each fig.') },
          {
            type: 'check',
            question: mc('b8sg-c1', 'explain',
              q('Giả sử bổ hai trái sung cùng chùm, cùng tuổi: trái A có xác ong cái và đang lớn, trái B không có con ong nào, héo và rụng non. Vì sao trái B rụng?',
                'Suppose two figs from the same cluster are split: fig A has a female wasp and is growing, while fig B has no wasp, shrivels, and drops early. Why?'),
              [
                [q('Trái B nằm khuất bóng lá hơn nên không nhận đủ nắng để vỏ chuyển sang màu xanh đậm', 'Fig B stayed shaded under leaves and lacked enough sunlight to keep its peel dark green'),
                  q('Hai trái mọc trên cùng một chùm sát nhau — sự khác biệt rõ nhất bên trong lòng hai trái là gì?', 'Both grew in the same cluster—what key difference showed up inside the two figs?')],
                [q('Không có ong cái đem phấn vào nên hoa bên trong không được thụ phấn và cây bỏ trái', 'No female wasp brought pollen inside, so inner flowers went unpollinated and the tree shed it'),
                  q('Thiếu ong sung đem phấn vào thì hoa trong lòng trái B không kết hạt được nên cây bỏ trái sớm.', 'Without a wasp bringing pollen, fig B’s inner flowers cannot set seed, so the tree drops it.'), true],
                [q('Trái B bị thiếu mủ trắng ở cuống nên tự tách rời khỏi thân cây trước khi kịp lớn', 'Fig B lacked white sap in its stem and snapped off the trunk before it could swell'),
                  q('Cả hai trái cùng chùm chung cuống cây — điều gì có ở trái A mà thiếu ở trái B?', 'Both figs share the same branch—what was present in fig A yet missing in fig B?')],
                [q('Bên trong trái B không có ong ăn bớt ruột nên túi hoa quá chật khiến trái tự héo', 'Without wasps eating space inside fig B, the pouch grew too crowded and shrivelled'),
                  q('Trái A có ong vào mà vẫn lớn. Vậy con ong đem gì vào trái, ngoài chuyện đẻ trứng?', 'Fig A had a wasp and still grew. Besides laying eggs, what does a wasp carry in?')]
              ],
              q('Hoa sung nằm kín trong túi nên chỉ nhờ ong sung đem phấn vào mới thụ phấn được. Trái B không có ong vào nên hoa không kết hạt, cây tự bỏ trái non.',
                'Hidden inside a closed pouch, fig flowers rely on fig wasps for pollen. With no wasp entering fig B, its flowers could not set seed, so the tree shed it.'),
              { svg: figC1, alt: q('Trái A bên trái có ong cái và đang lớn, trái B bên phải trống rỗng và héo, hỏi vì sao trái B rụng non.', 'Fig A on left with wasp growing vs empty shrivelled fig B on right, asking why fig B drops.') })
          },
          {
            type: 'chain',
            title: q('Hai loài gắn chặt với nhau', 'Two species closely tied'),
            items: [
              { svg: figWasps, alt: q('Ong sung cái đen có cánh phóng to bên trái và ong sung đực vàng nâu không cánh phóng to bên phải.', 'Zoomed black winged female fig wasp on left and tan wingless male fig wasp on right.'),
                text: q('Ong đực không có cánh, ở suốt trong trái; ong cái mới bay đi và chỉ sống một hai ngày.', 'Wingless males stay inside the fig; winged females fly out and live only one or two days.') },
              { svg: figSummary, alt: altFig,
                text: q('Cây sung và ong sung là **nhân tố hữu sinh** của nhau trong **quần xã** và **lưới thức ăn**.', 'Fig trees and wasps act as **biotic factors** for each other in the **community** and **food web**.') },
              { svg: figSummary, alt: altFig,
                text: q('Cây cho ong chỗ đẻ trứng, ong đem phấn cho cây; cả hai cùng có lợi: quan hệ **cộng sinh**.', 'The tree gives a nursery, the wasp brings pollen; both gain: this is **mutualism**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ong cái vào trái rồi lại bay ra? Không: cánh thường đã rụng ở lỗ đáy, nó ở lại luôn trong trái.', 'Does the female fly out again? No: her wings usually tore off at the slit, so she stays inside the fig.') },
          {
            type: 'check',
            question: mc('b8sg-c2', 'real-world',
              q('Giả sử nhóm con muốn biết ong sung tìm trái non bằng mùi hay bằng mắt. Cách kiểm nào chắc nhất?',
                'Suppose your group wants to test whether fig wasps find young figs by scent or by sight. Which test is best?'),
              [
                [q('Hai hộp kín giống hệt có lỗ thoát mùi, một đựng trái non, một đựng bi nhựa, đổi chỗ đếm ong', 'Two identical closed boxes with scent holes, one with young figs, one with beads, swapped and counted'),
                  q('Hộp kín che tầm nhìn chỉ cho mùi thoát ra và đổi chỗ nhiều lần giúp tách riêng vai trò của mùi.', 'Closed boxes block sight while letting scent out, and swapping positions isolates scent clearly.'), true],
                [q('Treo một chùm trái nhựa sơn màu giống hệt trái sung thật lên cành rồi đứng đếm ong một lần', 'Hang a cluster of painted plastic figs matching real ones on a branch and count wasps once'),
                  q('Chỉ treo trái nhựa không có đối chứng với mùi trái thật thì sao phân biệt được mắt với mùi?', 'Using only plastic figs without comparing against hidden real scent cannot separate sight from smell.')],
                [q('Chọn một cây sung đang sai trái nhất bờ ao rồi đếm xem có bao nhiêu con ong bay quanh tán', 'Pick the heaviest-fruiting fig tree by the pond and count how many wasps fly around its crown'),
                  q('Trái sung trên cây có cả hình dáng lẫn mùi hương — đếm vậy có tách riêng được hai yếu tố không?', 'Real figs on a tree give both sight and smell—how could counting them tell which cue works?')],
                [q('Hỏi cô bán sung ngoài chợ xem cô thấy ong thường tìm tới cây sung vào buổi nào trong ngày', 'Ask a fig vendor at the market what time of day wasps usually show up around fig trees'),
                  q('Lời kể về giờ bay có cho bằng chứng thực nghiệm phân biệt tìm bằng mùi hay bằng mắt không?', 'Does knowing what time wasps fly prove whether they use scent or sight?')]
              ],
              q('Dùng hai hộp kín giống hệt nhau có lỗ thoát mùi (một hộp đựng trái non mở lỗ, một hộp đựng bi nhựa cùng cỡ), đổi chỗ nhiều lần rồi đếm ong đậu mới kiểm được vai trò của mùi.',
                'Use two identical closed boxes with scent vents (one holding young figs, one holding same-sized plastic beads), swap positions repeatedly, and count landing wasps.'),
              { svg: figC2, alt: q('Hai hộp kín có lỗ: hộp trái đựng trái sung non, hộp phải đựng bi nhựa cùng cỡ, hỏi cách kiểm chắc nhất.', 'Two closed vented boxes: left holds young fig, right holds plastic bead, asking which test is best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không trèo cây sung vì cành giòn và hay mọc sát ao; mủ trắng dễ gây ngứa, dính da thì rửa xà bông; nhờ người lớn hái và bổ trái.', 'Never climb fig trees—branches snap and grow by ponds; white sap can itch, so wash with soap; have adults pick and cut figs.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: hoa trong túi, ong mang phấn, hai loài cùng sinh sản, quan hệ cộng sinh.', 'Summary of four points: inner flowers, wasp brings pollen, both breed, mutualism.') },
        keyPoints: [
          { svg: figPouch, alt: altFig,
            text: q('Trái sung là túi kín giấu 6 000–8 000 hoa bên trong.', 'A cluster fig is a closed pouch hiding 6 000–8 000 tiny flowers.') },
          { svg: figWasps, alt: altFig,
            text: q('Ong cái 2 mm không chích người, chen lỗ đáy rụng cánh.', 'A 2 mm female wasp never stings and loses wings entering.') },
          { svg: figSummary, alt: altFig,
            text: q('Ong thụ phấn hoa và đẻ trứng; hai loài cộng sinh.', 'She pollinates flowers and lays eggs; both species rely on mutualism.') },
          { svg: figRealNum, alt: altFig,
            text: q('Ong đực không cánh ở trong trái; ong cái sống một hai ngày.', 'Wingless males stay inside; winged females live only one or two days.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Nối Quần thể & quần xã: quần thể ong sung và quần thể sung ta gắn bó trong quan hệ cộng sinh.', 'Links to Populations & communities: fig trees and fig wasps form a tight mutualism.') },
          { lesson: 'b8-ecosystem', note: q('Nối Hệ sinh thái: cây sung, ong sung và chim ăn trái nối với nhau trong lưới thức ăn.', 'Links to Ecosystem: fig trees, fig wasps, and fruit-eating birds connect in a food web.') }
        ]
      },

      practice: {
        questions: [
          mc('b8sg-p1', 'connect',
            q('Nối Quần thể: ong cái sống một hai ngày. Giả sử các cây sung trong vùng ra trái lệch nhau nên tháng nào cũng có trái non. Sao quần thể ong sung giữ được quanh năm?',
              'Link to Populations: adult female wasps live one or two days. Suppose local fig trees fruit in staggered months so young figs appear year-round. Why does the wasp population survive?'),
            [
              [q('Ong sung cái có thể ngủ đông dưới lớp lá rụng nhiều tháng để chờ tới mùa trái năm sau', 'Female wasps hibernate under fallen leaves for months waiting for next year’s fig crop'),
                q('Đề vừa nêu ong cái chỉ sống một hai ngày — liệu nó có ngủ chờ nổi mấy tháng không?', 'The prompt notes females live only one or two days—could they wait out several months?')],
              [q('Các cây ra trái lệch nhau làm nhiệt độ vùng đó mát đều quanh năm giúp ong sống lâu hơn', 'Staggered fruiting keeps local air cool all year so adult wasps live far longer'),
                q('Vòng đời ong cái trưởng thành vẫn chỉ một hai ngày — điều gì luôn có sẵn mỗi khi lứa ong mới bay ra?', 'Adult female lifespan stays one or two days—what is always available whenever a new wave emerges?')],
              [q('Lứa ong cái nào bay ra cũng gặp cây có trái non đúng lúc để chui vào đẻ trứng kịp', 'Every emerging wave of short-lived females finds a tree with young figs in time to lay eggs'),
                q('Vì tháng nào cũng có cây mang trái non, lứa ong sống ngắn ngày luôn có nơi sinh sản nối tiếp quanh năm.', 'With young figs present every month, short-lived females always find a place to breed year-round.'), true],
              [q('Khi không có trái sung non, ong sung cái chuyển sang hút mật hoa nhãn để duy trì đàn', 'When young figs are scarce, female fig wasps switch to longan blossoms to keep their colony going'),
                q('Ong sung cái có sinh sản được ở hoa cây khác ngoài cây sung không?', 'Can female fig wasps reproduce inside flowers of trees other than figs?')]
            ],
            q('Vì ong cái chỉ sống một hai ngày, nếu tất cả cây cùng hết trái non thì cả quần thể ong sẽ chết hết. Cây ra trái lệch tháng giúp lứa ong nào bay ra cũng kịp có trái non để đẻ trứng.',
              'Because adult females live only one or two days, a gap with no young figs would wipe out the population. Staggered fruiting ensures every wave finds young figs to breed in.'),
            { svg: figP1, alt: q('Ba cây sung ra trái lệch nhau qua các tháng trong năm, hỏi giúp gì cho quần thể ong sung.', 'Three fig trees fruiting in staggered months, asking how this helps the wasp population.') }),
          mc('b8sg-p2', 'find-error',
            q('Bạn Đạt nói: "Bổ trái sung thấy ong là cây bị sâu, phải phun thuốc cho sạch thì trái mới nhiều hạt." Đạt sai ở đâu?',
              'Dat says: "Wasps inside a fig mean pests—spray insecticide to wipe them out so figs grow more seeds." Where is Dat wrong?'),
            [
              [q('Phun thuốc sâu không làm chết ong sung vì vỏ trái sung dày ngăn được mọi loại thuốc', 'Insecticide never harms fig wasps because thick fig skin blocks all sprays completely'),
                q('Ong sung cái phải bay ngoài trời để tìm trái non. Lúc đó thuốc phun có chạm tới nó không?', 'Female fig wasps fly outdoors to find young figs. Would spray reach them then?')],
              [q('Trái sung có hạt nhờ ong mật bay vào hút mật chứ không liên quan gì tới ong sung nhỏ', 'Fig seeds come from honeybees visiting for nectar rather than tiny fig wasps'),
                q('Ong mật có chui vừa qua lỗ nhỏ xíu ở đáy trái sung để thụ phấn hoa bên trong không?', 'Can honeybees squeeze through the tiny bottom slit to pollinate inner fig flowers?')],
              [q('Đạt nên bắt hết ong trong trái bằng tay trước khi hái thay vì tốn tiền mua thuốc phun', 'Dat should pick wasps out by hand before harvesting instead of spending money on spray'),
                q('Bắt ong hay phun thuốc đều là coi nó như sâu. Nhìn lại phần giảng: con ong làm gì với mấy bông hoa?', 'Picking or spraying both treat it as a pest. Look back: what does the wasp do to the flowers?')],
              [q('Ong sung không phải sâu hại mà là loài thụ phấn; diệt sạch ong thì hoa không kết hạt được', 'Fig wasps are pollinators, not pests; wiping them out stops flowers from forming seeds'),
                q('Cây sung ta cần ong sung đem phấn vào mới tạo hạt; phun thuốc diệt ong sẽ làm mất hạt chứ không tăng.', 'Cluster figs need fig wasps to bring pollen; spraying to kill wasps prevents seeds instead of adding them.'), true]
            ],
            q('Ong sung không phải sâu làm hư trái mà là loài duy nhất chui vào thụ phấn cho hoa sung. Nếu phun thuốc diệt sạch ong sung, hoa không được thụ phấn nên trái càng không tạo được hạt.',
              'Fig wasps are not pests—they are the pollinators that bring pollen inside. Spraying to kill them stops pollination, so the figs cannot produce seeds.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Đạt đòi phun thuốc diệt ong sung để trái nhiều hạt, hỏi Đạt sai ở đâu.', 'Box quoting Dat wanting to spray fig wasps for more seeds, asking where Dat is wrong.') }),
          mc('b8sg-p3', 'what-if',
            q('Giả sử người ta đem cây sung ta trồng ở một hòn đảo xa, đất tốt, đủ nước, mà không đem theo ong sung. Vài chục năm sau trên đảo ra sao?',
              'Suppose people plant a cluster fig tree on a remote island with good soil and water, but bring no fig wasps. What happens after a few decades?'),
            [
              [q('Cây sung vẫn sống khoẻ, nhưng không có hạt nảy mầm nên không mọc thêm cây con mới', 'The tree lives on, yet without fertile seeds no new fig saplings sprout on the island'),
                q('Đất tốt đủ nước giúp cây mẹ sống bình thường, nhưng thiếu ong thụ phấn nên không có hạt mọc cây con.', 'Good soil and water keep the parent tree alive, yet without wasps it sets no fertile seeds for saplings.'), true],
              [q('Cây sung sẽ chết khô ngay trong năm đầu vì không có ong sung làm thức ăn nuôi rễ', 'The fig tree dries out and dies in year one because it needs fig wasps to feed its roots'),
                q('Cây sung tự quang hợp lấy dinh dưỡng từ đất và nước — nó cần ong sung để sống hay để sinh sản?', 'Fig trees photosynthesise using soil and water—do they need wasps to stay alive or to reproduce?')],
              [q('Vài năm sau cây sung tự mở vỏ ra ngoài như hoa bình thường để gió thổi phấn tạo rừng cây con', 'After a few years the fig opens outward like normal blooms so wind pollinates a whole forest'),
                q('Cấu tạo túi hoa kín của cây sung có tự đổi sang thụ phấn nhờ gió trong vài năm được không?', 'Can a fig tree’s closed flower pouch suddenly switch to wind pollination in a few years?')],
              [q('Cây sung tự sinh ra ong sung mới từ trong ruột trái nên rừng sung vẫn lan rộng khắp đảo', 'The fig tree generates new fig wasps inside its fruit so a fig forest spreads across the island'),
                q('Cây có tự sinh ra côn trùng được không, hay ong sung phải có bố mẹ từ trước bay tới?', 'Can a plant create insects out of nowhere, or must wasps come from parent wasps?')]
            ],
            q('Cây sung đã trồng vẫn sống nhờ đất tốt và đủ nước. Tuy nhiên, không có ong sung thụ phấn thì hoa không tạo hạt nảy mầm được, nên vài chục năm sau trên đảo không có cây sung con.',
              'With good soil and water the planted tree survives. Without fig wasps to pollinate its hidden flowers, however, no fertile seeds form and no new saplings appear decades later.'),
            { svg: figP3, alt: q('Cây sung mọc trên hòn đảo xa không có ong sung, hỏi vài chục năm sau trên đảo ra sao.', 'Fig tree on a remote island with no fig wasps, asking what happens after decades.') }),
          {
            id: 'b8sg-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử một trái sung có 6 000 hoa cái; 40% bỏ trống, không thành gì; trong số còn lại, cứ 3 hoa thì 1 hoa nuôi ong con, 2 hoa thành hạt. Trái đó có bao nhiêu hạt?',
              'Suppose one fig holds 6 000 female flowers; 40% stay empty; of the rest, every 3 flowers give 1 wasp larva and 2 seeds. How many seeds does the fig have?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 6 000 hoa cái, 40% bỏ trống, còn lại cứ 3 hoa có 1 nuôi ong và 2 thành hạt, hỏi bao nhiêu hạt.', 'Box showing 6 000 flowers, 40% empty, rest 1 wasp and 2 seeds per 3 flowers, asking how many seeds.') },
            answer: 2400, tolerance: 0, unit: q('hạt', 'seeds'),
            commonErrors: [
              { value: 1200, feedback: q('1 200 là số hoa nuôi ong con (1 phần trong 3 phần) — số hoa thành hạt chiếm 2 phần thì gấp mấy lần?', '1 200 is the wasp-raising third (1 of 3 parts)—seeds take 2 parts, so how many times larger?') },
              { value: 1600, feedback: q('Con đang lấy nhầm 40% là phần bỏ trống để chia — phần còn lại không bỏ trống chiếm bao nhiêu phần trăm?', 'You split the 40% empty share by mistake—what percentage of flowers are NOT empty?') },
              { value: 4000, feedback: q('4 000 là lấy 2 phần 3 của cả 6 000 hoa — con đã trừ đi 40% hoa bỏ trống trước chưa?', '4 000 is two-thirds of all 6 000 flowers—did you subtract the 40% empty flowers first?') }
            ],
            wrongFeedback: q('Chưa khớp. Con vẽ một thanh dài là 6 000 hoa rồi chia phần theo đề. Phần nào phải bỏ ra trước?', 'Not matching yet. Draw a bar for 6,000 flowers and split it as told. Which part comes off first?'),
            hint: q('Câu "cứ 3 hoa" trong đề nói về số hoa nào: cả trái, hay chỉ những hoa còn lại?', 'Which flowers does "every 3 flowers" refer to: the whole fig, or only those remaining?'),
            explain: q('Số hoa còn lại: 6 000 × 60% = 3 600 hoa. Số hoa thành hạt: 3 600 : 3 × 2 = 2 400 hạt.',
              'Remaining flowers: 6 000 × 60% = 3 600. Seeds formed: 3 600 ÷ 3 × 2 = 2 400 seeds.')
          },
          {
            id: 'b8sg-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc trái sung còn non cho tới khi lứa ong mới bay đi.',
              'Put the 5 stages from a young fig to the new wasps flying away in the right order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Ong cái chen qua lỗ nhỏ vào lòng trái', 'A female wasp squeezes through the tiny slit inside') },
              { text: q('Hoa nhận phấn và một số hoa có trứng ong', 'Flowers receive pollen and some hold wasp eggs') },
              { text: q('Ong con lớn lên trong hoa', 'Young wasps grow inside the flowers') },
              { text: q('Ong đực đục một đường xuyên vỏ trái', 'Male wasps chew a tunnel through the fig skin') },
              { text: q('Ong cái mới mang phấn bay đi', 'New female wasps carry pollen and fly away') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Với mỗi chặng, con hỏi: phải có chuyện gì xảy ra trước thì chặng này mới có được?', 'Not the right order yet. For each stage, ask: what must have happened before it could happen?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Ong cái chen vào -> hoa nhận phấn và có trứng -> ong con lớn lên -> ong đực đục đường xuyên vỏ -> ong cái mới mang phấn bay đi.',
              'Female enters -> flowers get pollen and eggs -> young wasps grow -> males chew exit tunnel -> new females fly off with pollen.')
          },
          mc('b8sg-p6', 'real-world',
            q('Bảng bốn khoảnh rừng giả sử định giữ cây sung và ong sung: cần ít nhất 10 cây sung và ít nhất 11 tháng có trái non. Chọn khoảnh nào?',
              'Table of four supposed forest plots to keep figs and wasps: need at least 10 fig trees and at least 11 months with young figs. Which plot?'),
            [
              [q('Khoảnh A, vì có tới 25 cây sung là nhiều cây nhất bảng', 'Plot A, because 25 fig trees is the largest count in the table'),
                q('Khoảnh A có 25 cây đạt, nhưng chỉ 5 tháng có trái non có đủ ít nhất 11 tháng không?', 'Plot A passes the 10-tree rule, yet does 5 months meet at least 11 months?')],
              [q('Khoảnh B, vì có đủ 12 tháng trong năm mang trái non', 'Plot B, because young figs appear in all 12 months of the year'),
                q('Khoảnh B có 12 tháng đạt, nhưng chỉ 3 cây sung có đạt mức ít nhất 10 cây không?', 'Plot B passes the 11-month rule, yet does 3 trees meet at least 10 trees?')],
              [q('Khoảnh C, vì có 14 cây sung và 11 tháng có trái non', 'Plot C, because it has 14 fig trees and 11 months with young figs'),
                q('Khoảnh C đạt cả hai yêu cầu: 14 cây (≥ 10) và 11 tháng có trái non (≥ 11).', 'Plot C meets both rules: 14 trees (≥ 10) and 11 months with young figs (≥ 11).'), true],
              [q('Khoảnh D, vì có 6 cây sung và 7 tháng có trái non đều ở mức trung bình', 'Plot D, because 6 trees and 7 months sit right in the middle'),
                q('So cả 6 cây và 7 tháng của Khoảnh D với mức ≥ 10 cây và ≥ 11 tháng xem có đạt mục nào không?', 'Check 6 trees and 7 months for Plot D against ≥ 10 and ≥ 11—does either pass?')]
            ],
            q('Chỉ Khoảnh C đạt cả hai điều kiện: 14 cây sung (≥ 10) và 11 tháng có trái non (≥ 11). Khoảnh A thiếu tháng (5), B thiếu cây (3), D thiếu cả hai.',
              'Only Plot C meets both rules: 14 trees (≥ 10) and 11 months (≥ 11). Plot A lacks months (5), B lacks trees (3), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn khoảnh rừng giả sử: A 25 cây 5 tháng; B 3 cây 12 tháng; C 14 cây 11 tháng; D 6 cây 7 tháng.', 'Table of four supposed plots: A 25 trees 5 months; B 3 & 12; C 14 & 11; D 6 & 7.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử ngoài đời: hai cây sung cách nhau 200 m, so trái sát gốc với cành cao và lời em nhỏ chê trái sung có ong.',
          'Three supposed real-life cases: two fig trees 200 m apart, low versus high figs, and a child upset about wasps inside figs.'
        ),
        questions: [
          mc('b8sg-a1', 'real-world',
            q('Giả sử hai cây sung cùng tuổi, cách nhau 200 m: cây trái sát vườn rau phun thuốc mỗi tuần rụng hơn nửa trái non, không ong; cây phải đầy trái có ong. Nghi gì, kiểm sao?',
              'Suppose two same-age fig trees stand 200 m apart: the left by a weekly-sprayed plot drops half its figs with no wasps; the right stays full. Suspect and test?'),
            [
              [q('Nghi cây trái bị thiếu nắng buổi sáng; chặt bớt cành cây phải cho hai bên giống nhau rồi xem', 'Suspect the left tree gets less morning sun; trim the right tree’s branches to match and watch'),
                q('Hai cây cách nhau có 200 m, nắng gần như nhau. Đề còn nêu điều gì chỉ cây trái mới có?', 'The trees are only 200 m apart with similar sun. What else does only the left tree have?')],
              [q('Nghi thuốc diệt ong sung; nhờ hoãn phun một lứa trái non rồi đếm lại trái rụng ở cả hai cây', 'Suspect spray kills wasps; ask to pause spraying for one fruiting batch and recount drops on both'),
                q('Hoãn phun thuốc trong lứa trái non kế và đếm lại trái rụng ở cả hai cây sẽ kiểm chứng rõ tác động của thuốc.', 'Pausing spray for the next young-fig batch and recounting drops on both trees tests the pesticide link directly.'), true],
              [q('Nghi cây trái đã quá già nên rụng trái; đổ thêm nhiều phân hoá học quanh gốc cây trái xem sao', 'Suspect the left tree is too old; dump extra chemical fertiliser around its trunk to see'),
                q('Đề đã cho hai cây cùng tuổi và trái cây trái không có ong — bón phân có đưa ong sung quay lại không?', 'Both trees are the same age and left figs lacked wasps—would fertiliser bring wasps back?')],
              [q('Nghi vườn rau hút hết nước ao; chỉ cần tưới thật đẫm cho cây trái mà không cần đếm trái rụng nữa', 'Suspect the vegetables drank all pond water; just soak the left tree without recounting dropped figs'),
                q('Tưới thêm nước có giải thích được vì sao bổ trái cây trái ra không thấy con ong sung nào không?', 'Would extra water explain why splitting the left tree’s figs showed zero wasps inside?')]
            ],
            q('Nghi thuốc trừ sâu từ vườn rau đã giết ong sung trước khi kịp chui vào trái non. Kiểm bằng cách nhờ chủ vườn hoãn phun trong lứa trái non kế tiếp rồi đếm lại trái rụng ở cả hai cây.',
              'Suspect pesticide drift killed fig wasps before they entered young figs. Ask the grower to pause spraying during the next young-fig wave and recount dropped figs on both trees.'),
            { svg: figA1, alt: q('Cây trái sát vườn rau có trái rụng dưới gốc, cây phải đầy trái, hỏi nghi gì và kiểm sao.', 'Left tree by farm with dropped figs vs full right tree, asking what to suspect and test.') }),
          mc('b8sg-a2', 'real-world',
            q('Giả sử nhóm con muốn biết trái mọc sát gốc hay trái trên cành cao có nhiều ong hơn. So thế nào cho công bằng?',
              'Suppose your group wants to know whether figs near the trunk or on high branches hold more wasps. How do you compare fairly?'),
            [
              [q('Hái 20 trái chín đỏ sát gốc của cây A rồi so với 20 trái non xanh trên cành cao của cây B', 'Pick 20 ripe red trunk figs from tree A and compare with 20 green high figs from tree B'),
                q('Đổi cả cây lẫn độ chín của trái thì sao biết sự khác biệt là do vị trí sát gốc hay cành cao?', 'Mixing different trees and ripeness levels makes it impossible to isolate height alone.')],
              [q('Chỉ bổ đúng 2 trái sát gốc và 2 trái cành cao trên một cây rồi lấy kết quả đó kết luận chung', 'Split just 2 trunk figs and 2 high figs on one tree and draw a general conclusion'),
                q('Số lượng ong mỗi trái biến động lớn (1 tới 9 con hoặc hơn) — chỉ đếm 2 trái có đủ tin cậy không?', 'Wasp counts vary widely per fig—is a sample of just 2 figs reliable?')],
              [q('Đếm trái sát gốc vào buổi sáng trời nắng rồi tuần sau mới hái trái cành cao vào ngày mưa', 'Count trunk figs on a sunny morning and pick high-branch figs on a rainy day next week'),
                q('Khác ngày, khác lứa trái và khác thời tiết thì có công bằng khi so hai vị trí không?', 'Different weeks, crops, and weather prevent a fair comparison between positions.')],
              [q('Cùng cây, cùng lứa, mỗi chỗ 20 trái, người lớn hái, bổ đếm cùng một ngày; lặp lại ở vài cây', 'Same tree, same batch, 20 figs each picked by adults, counted the same day; repeat on several trees'),
                q('Giữ giống cây, lứa trái, ngày đếm, số mẫu đủ 20 trái và lặp ở vài cây (người lớn hái bổ) mới công bằng và an toàn.', 'Matching tree, batch, and day with 20 figs per spot across several trees (picked by adults) is fair and safe.'), true]
            ],
            q('So công bằng cần cùng cây, cùng lứa trái, mỗi chỗ 20 trái, nhờ người lớn hái và bổ ra đếm cùng một ngày, rồi lặp lại ở vài cây khác nhau.',
              'Compare fairly using the same tree and batch, 20 figs from each spot picked and cut by adults on the same day, repeated across several trees.'),
            { svg: figA2, alt: q('Cây sung có chùm trái sát gốc và chùm trái trên cành cao, hỏi so sao cho công bằng.', 'Fig tree with figs near trunk and on high branches, asking how to compare fairly.') }),
          {
            id: 'b8sg-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Trong trái sung có ong, ghê quá, vứt hết đi!" Con trả lời em thế nào?',
              'A younger child says: "There are wasps inside the figs, gross—throw them all away!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi vứt hết trái sung vì có ong, hỏi con trả lời sao.', 'Neutral frame quoting a child wanting to throw away figs because of wasps, asking how you reply.') },
            points: [
              q('Ong sung nhỏ hơn hạt mè, không phải ong mật và không chích người.', 'Fig wasps are smaller than sesame seeds, not honeybees, and never sting.'),
              q('Nhờ ong sung thụ phấn thì cây sung mới có hạt và ra trái được.', 'Fig wasps pollinate the hidden flowers so figs can form seeds and grow.'),
              q('Bổ ra coi, rửa sạch; không thích thì thôi, đừng vứt cả rổ bà hái.', 'Cut and rinse them; skip eating if you dislike them, don’t waste Grandma’s basket.')
            ],
            model: q(
              'Đừng vứt cả rổ em ơi! Mấy con đó là ong sung, nhỏ hơn hạt mè và không chích người đâu. Nhờ nó mang phấn vào thì trái sung mới có hạt. Mình bổ ra coi rồi rửa sạch; em không thích ăn thì thôi chứ đừng vứt hay chê đồ bà làm nhé.',
              'Don’t throw the basket out! Those are fig wasps, smaller than sesame seeds, and they never sting. They bring pollen so figs can make seeds. We can cut and rinse them—you don’t have to eat them, just don’t waste what Grandma picked.'
            ),
            explain: q('Câu trả lời tốt nêu đủ ba ý: ong sung rất bé và không chích; nhờ nó thụ phấn nên sung mới có hạt; bổ ra coi và rửa sạch, không thích thì thôi chứ không vứt cả rổ.',
              'A strong reply covers three points: fig wasps are tiny and harmless, they pollinate the figs so seeds form, and we can cut and rinse them without wasting the whole basket.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: cùng người lớn mua hay xin 5 trái sung (không có thì dùng trái sung Mỹ hoặc trái vả), nhờ người lớn bổ đôi; con nhìn bằng kính lúp, đếm trái có lỗ nhỏ ở đáy, trái có lỗ tròn trên vỏ, trái có ong; vẽ một trái bổ đôi có ghi chỗ hoa; viết 2 câu nói hoa nằm ở đâu và có gì trong trái.',
          'At-home task: with an adult, get 5 local figs (or store figs if unavailable) and have the adult cut them in half; use a magnifying glass to count figs with a bottom slit, a round skin hole, or wasps; sketch one halved fig labelling the flowers; write 2 sentences on where the flowers are and what is inside.'
        )
      },

      review: {
        cards: [
          { id: 'b8sg-r1', front: q('Hoa của cây sung ta nằm ở đâu?', 'Where are the flowers of a cluster fig tree?'),
            back: q('Trái sung là một túi kín; cả ngàn bông hoa tí hon (6 000–8 000 hoa cái) mọc quay vào trong lòng túi.', 'A fig is a closed pouch; thousands of tiny flowers (6 000–8 000 female flowers) face inward inside it.') },
          { id: 'b8sg-r2', front: q('Ong sung cái vào trái bằng đường nào và để làm gì?', 'How does a female fig wasp enter a fig, and why?'),
            back: q('Ong cái dài chừng 2 mm (không chích người) chen qua lỗ nhỏ ở đáy trái, thường rụng cánh, để thụ phấn hoa và đẻ trứng.', 'A 2 mm harmless female squeezes through the bottom slit, often losing her wings, to pollinate flowers and lay eggs.') },
          { id: 'b8sg-r3', front: q('Vì sao quan hệ giữa cây sung và ong sung là cộng sinh?', 'Why is the fig-and-wasp relationship mutualism?'),
            back: q('Cây cho ong chỗ đẻ trứng, ong đem phấn cho cây: đó là cộng sinh.', 'The tree gives a nursery, the wasp brings pollen: that is mutualism.') },
          { id: 'b8sg-r4', front: q('Ong sung đực khác ong sung cái ở điểm nào?', 'How do male fig wasps differ from females?'),
            back: q('Ong đực không có cánh, ở suốt trong trái và đục đường xuyên vỏ; ong cái có cánh, mang phấn bay đi và chỉ sống một hai ngày.', 'Males are wingless, stay inside, and chew exit tunnels; winged females carry pollen away and live only one or two days.') },
          { id: 'b8sg-r5', front: q('Cần nhớ quy tắc an toàn nào khi quan sát cây sung và trái sung?', 'What safety rules apply when observing fig trees and figs?'),
            back: q('Không trèo cây sung vì cành giòn và hay mọc sát ao; rửa sạch mủ trắng bằng xà bông nếu dính da; để người lớn hái và bổ trái.', 'Never climb fig trees (brittle branches near ponds); wash white sap off skin with soap; let adults pick and cut figs.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
