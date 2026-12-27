/* Lesson: c8-iron-water — Nước giếng trong veo, để một lúc lại vàng: sắt đã tan trong nước ngầm gặp oxygen thành iron(III) hydroxide không tan; làm thoáng, lắng, lọc cát; khi nào phải xét nghiệm
 * (KHTN 8, Chương II, base, oxide và muối; phần mở rộng, không phải một bài trong sách). */
/* Sách học chỉ dùng để xem phạm vi và thuật ngữ; lời, hình và số là của app. Nguồn đã mở và đọc ngày 2026-12-26 (chỗ nào chỉ đọc đoạn trích hoặc tóm tắt thì ghi rõ):
 * - Nước ngầm không có oxygen có thể chứa vài mg iron(II) mỗi lít mà lúc vừa bơm lên vẫn trong; muối iron(II) kém bền, tách ra thành iron(III) hydroxide không tan, lắng xuống như bùn màu gỉ; trên 0,3 mg/L thì ố quần áo, đồ sứ:
 *   WHO, Iron in Drinking-water (tài liệu nền, đọc tệp PDF), https://cdn.who.int/media/docs/default-source/wash-documents/wash-chemicals/iron-bd.pdf .
 * - Nước ngầm sâu, thiếu oxygen: sắt ở dạng iron(II) tan, nước trong; ra vòi gặp không khí thành hạt nâu đỏ: Kentucky Geological Survey (tóm tắt), https://uknowledge.uky.edu/kgs_ic/11 .
 *   Nước ngầm nhiều sắt chảy ra mặt đất thì iron(III) hydroxide tách ra: USGS, nghiên cứu ở Yellowstone (đoạn trích), https://pubs.usgs.gov/publication/70232791 .
 * - Hạt nâu xuất hiện khoảng 10–15 phút sau khi bơm, nhiều lên trong 30 phút; sơ đồ giếng, giàn phun mưa, bể lọc, bể chứa; cát vàng hoặc nước khó chảy thì vệ sinh, thay lớp cát trên; ít vệ sinh thì nước có mùi tanh; giếng ở đó có 1–45 mg sắt mỗi lít:
 *   Nguyễn Mạnh Khải và cs., Tạp chí Khoa học ĐHQGHN 27 (2011) 22–29, xã Trung Châu, Đan Phượng, Hà Nội (đọc tệp PDF), https://js.vnu.edu.vn/NST/article/download/1307/1271 .
 * - Thổi khí cho sắt thành hạt rồi lọc; sắt gặp trà, cà phê thì sẫm màu; chất tẩy có chlorine làm vết ố nặng thêm: Virginia Tech Extension 442-656, https://pubs.ext.vt.edu/442/442-656/442-656.html .
 * - 43 bể lọc cát hộ gia đình ở đồng bằng sông Hồng: sắt giảm hơn 99%, arsenic giảm trung bình 80%, chỉ 40% số bể đưa arsenic xuống dưới 0,01 mg/L; cần nhiều sắt so với arsenic (từ khoảng 250 lần):
 *   Berg và cs. 2006 (tóm tắt trên PubMed), https://doi.org/10.1021/es060144z . Có nơi arsenic hầu như không giảm: Ilmiawati và cs. 2016 (tóm tắt), https://doi.org/10.2166/wh.2016.254 .
 *   Vi khuẩn coliform có thể tăng trong lúc lọc và trữ, nên nước lọc cát vẫn cần diệt mầm bệnh trước khi uống: Nitzsche và cs. 2015 (tóm tắt), https://doi.org/10.1016/j.scitotenv.2014.09.055 .
 * - Arsenic có trong nước ngầm nhiều nơi ở đồng bằng sông Hồng và sông Cửu Long: Eawag, https://www.eawag.ch/en/department/wut/main-focus/contaminant-hydrology/groundwater-pollution-red-river-deltavietnam/ ;
 *   rất độc khi có nhiều, Việt Nam nằm trong danh sách, phải dùng nguồn nước khác hoặc xử lý: WHO, Arsenic, https://www.who.int/news-room/fact-sheets/detail/arsenic .
 * - Không màu, không mùi, không vị; chỉ xét nghiệm mới biết; đun sôi không bỏ được mà có thể làm đậm thêm; không pha sữa cho em bé: Oregon State University Extension EM 9401, https://extension.oregonstate.edu/catalog/pub/em-9401-arsenic-your-drinking-water ;
 *   US EPA, https://www.epa.gov/dwreginfo/chemical-contaminant-rules ; Minnesota Department of Health (giếng gần nhau vẫn khác nhau: đoạn trích), https://www.health.mn.gov/communities/environment/water/wells/waterquality/arsenic.html .
 * - Giới hạn nước sạch sinh hoạt: sắt 0,3 mg/L, arsenic 0,01 mg/L: QCVN 01-1:2024/BYT, Bộ Y tế, https://luatvietnam.vn/y-te/quy-chuan-qcvn-01-12024-byt-chat-luong-nuoc-sach-su-dung-cho-muc-dich-sinh-hoat-383277-d3.html .
 * - Phương trình 4Fe(HCO₃)₂ + O₂ + 2H₂O → 4Fe(OH)₃ + 8CO₂ là cách viết gọn thường dùng; số nguyên tử hai vế được kiểm lại trong bài thử. Phèn chua là muối kép của nhôm và potassium: kiến thức chung.
 * Các gia đình, lượng sắt và arsenic, thời gian lắng trong trò và câu hỏi là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, arrow = S.arrow, D = KL.widgets['c8-iron-water/iron-lab'].model.draw;
  var path = D.path, shape = D.shape, dot = D.dot, box = D.box, put = D.put, tank = D.tank;
  var INK = '#0f172a', RED = '#9a3412', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', CLEAR = '#dbeafe', YELLOW = '#fde68a', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + NB).replace(/(\d) (mg|lít|litres|phút|minutes|lần)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }

  /* ---------- from clear to brown ---------- */
  var deepPic = card(box(12, 44, 376, 44, '#d6a56b', '#92400e') + box(12, 88, 376, 84, CLEAR, BLUE) + [[40, 108], [92, 150], [142, 112], [250, 148], [296, 108], [350, 146], [60, 148], [350, 108]].map(function (p) { return dot(p[0], p[1], 11, '#cbd5e1', '#64748b'); }).join('') +
    [[66, 116], [118, 134], [166, 142], [236, 112], [270, 128], [322, 130], [322, 158], [120, 104]].map(function (p) { return D.iron(p[0], p[1], 'tan'); }).join('') + box(190, 18, 20, 130, '#f8fafc', LINE, 0, 'pipe') + lab(200, 198, 'Dưới sâu: rất ít oxygen', 'Deep down: little oxygen', BLUE), 234);
  var clearPic = card(put(96, 132, 1, tank({ w: 104, H: 108, water: 92, tan: 8 })) + lab(278, 56, 'Mắt thấy: trong', 'You see: clear', BLUE) + lab(278, 112, 'Vẫn có sắt tan', 'Iron is dissolved', '#0f766e'), 158);
  var oxyPic = card(put(82, 132, 1, tank({ w: 104, H: 96, water: 80, tan: 8 })) + arrow(152, 90, 240, 90, LINE) + same(196, 72, '+ O₂', RED) + put(316, 132, 1, tank({ w: 104, H: 96, water: 80, hat: 8, color: YELLOW })) +
    lab(100, 162, 'Muối iron(II)', 'Iron(II) salt') + same(316, 162, 'Fe(OH)₃', RED), 196);
  var eqPic = card(same(200, 44, '4Fe(HCO₃)₂ + O₂ + 2H₂O', INK, 24) + arrow(200, 60, 200, 92, LINE) + same(200, 122, '4Fe(OH)₃ + 8CO₂', RED, 24) + lab(200, 162, 'tan → không tan', 'soluble → insoluble', RED), 198);
  var timePic = card([[200, 4, 4, '#fef3c7', 15], [330, 0, 8, YELLOW, 30]].map(function (p) { return put(p[0], 116, 1, tank({ w: 92, H: 88, water: 72, tan: p[1], hat: p[2], color: p[3] })) + lab(p[0], 146, p[4] + ' phút', p[4] + ' min'); }).join('') +
    put(70, 116, 1, tank({ w: 92, H: 88, water: 72, tan: 8 })) + lab(70, 146, 'Vừa bơm', 'Just now'), 182);

  /* ---------- taking the iron out ---------- */
  function pipeTo(x, y1, y2) { return path('M' + x + ',' + y1 + ' V' + y2, '#3b82f6', 6); }
  var missPic = card(pipeTo(92, 14, 40) + put(92, 142, 1, D.sand()) + [[62, 72], [112, 72], [76, 100], [118, 104]].map(function (p) { return D.iron(p[0], p[1], 'tan'); }).join('') + arrow(166, 132, 220, 132, LINE) + put(300, 142, 1, tank({ w: 108, H: 88, water: 66, tan: 8 })) +
    lab(92, 172, 'Bể cát', 'Sand') + lab(300, 172, 'Còn sắt tan', 'Iron still in', RED), 206);
  var rainPic = card(put(116, 34, 1.4, D.tray()) + put(116, 158, 1, tank({ w: 170, H: 58, water: 38, hat: 8, color: YELLOW })) + arrow(376, 66, 226, 66, '#0f766e') + same(300, 50, 'O₂', '#0f766e') + lab(304, 118, 'Giọt nhỏ', 'Small drops'), 178);
  var settlePic = card(put(94, 122, 1, tank({ w: 124, H: 100, water: 84, hat: 8, color: YELLOW })) + arrow(170, 78, 230, 78, LINE) + put(306, 122, 1, tank({ w: 124, H: 100, water: 84, day: 8 })) + lab(94, 152, 'Mới vào bể', 'Just in') + lab(306, 152, 'Đứng yên lâu', 'Left still'), 188);
  var sandPic = card(put(112, 156, 1.25, D.sand({ day: 8, color: YELLOW })) + lab(294, 60, 'Giữ lại hạt', 'Grains stay', RED) + arrow(200, 140, 262, 140, BLUE) + lab(322, 146, 'Trong', 'Clear', BLUE), 180);
  var cleanPic = card(put(112, 146, 1.2, D.sand({ day: 8, color: YELLOW })) + path('M196,52 L142,76', '#92400e', 7) + shape('M150,64 L128,72 L134,86 L158,78 Z', '#94a3b8') + lab(294, 56, 'Cát ngả vàng', 'Sand turns yellow', RED) + lab(294, 112, 'Nước chảy yếu', 'Weak flow', RED), 168);

  /* ---------- fit to drink? ---------- */
  function shirt() { return shape('M-22,-34 L-52,-18 L-42,6 L-30,0 V44 H30 V0 L42,6 L52,-18 L22,-34 Q0,-20 -22,-34 Z', '#ffffff', LINE) + shape('M-14,8 q12,-12 24,0 q8,12 -6,18 q-22,4 -18,-18 Z', '#fdba74', '#c2410c', 2, 'stain'); }
  function cup(fill) { return shape('M-34,-44 H34 L26,20 H-26 Z', '#ffffff', LINE) + shape('M-31,-30 H31 L25,16 H-25 Z', fill, fill, 2, 'tea') + path('M33,-34 q24,2 16,24 q-6,12 -20,10', LINE, 4); }
  var stainPic = card(put(100, 58, 1.05, shirt()) + put(296, 76, 1.2, cup('#3f2a1d')) + lab(100, 136, 'Áo ố nâu', 'Brown stains') + lab(296, 136, 'Trà sẫm đen', 'Dark tea'), 172);
  var asPic = card(put(104, 116, 1, tank({ w: 104, H: 96, water: 78 })) + put(296, 116, 1, tank({ w: 104, H: 96, water: 78 })) + lab(104, 146, 'Không arsenic', 'No arsenic', GREEN) + lab(296, 146, 'Có arsenic', 'With arsenic', RED), 182);
  var labPic = card(put(124, 116, 1.35, D.lab()) + lab(314, 60, 'Đo rồi', 'Measure', BLUE) + lab(314, 112, 'mới biết', 'to know', BLUE), 154);
  /** Ten household filters: 4 in 10 brought arsenic below 0.01 mg/L (Berg et al. 2006). */
  var partPic = card(Array.from({ length: 10 }, function (_, i) { var ok = i < 4, x = 38 + 36 * i; return box(x - 14, 26, 28, 54, ok ? '#bbf7d0' : '#fecaca', ok ? GREEN : RED, 4, ok ? 'ok' : 'over') + (ok ? path('M' + (x - 7) + ',54 l5,7 l10,-15', GREEN, 4) : path('M' + (x - 7) + ',46 l14,14 M' + (x + 7) + ',46 l-14,14', RED, 4)); }).join('') +
    lab(92, 112, '4 bể đạt', '4 pass', GREEN) + lab(272, 112, '6 bể chưa đạt', '6 do not', RED), 148);

  /* ---------- summary, hook, questions ---------- */
  function tile(y, fill, stroke, vi, en) { return box(12, y, 376, 58, fill, stroke, 12) + lab(200, y + 26, vi, en); }
  var summaryPic = card(tile(12, CLEAR, BLUE, 'Dưới sâu: sắt còn tan', 'Deep down: iron is dissolved') + arrow(200, 72, 200, 92, LINE) + tile(96, YELLOW, '#a16207', 'Gặp oxygen: hạt nâu đỏ', 'Meets oxygen: brown grains') + arrow(200, 156, 200, 176, LINE) +
    tile(180, '#fef3c7', '#a16207', 'Lắng, lọc cát: nước trong', 'Settle, sand: clear again') + arrow(200, 240, 200, 260, LINE) + tile(264, '#dcfce7', GREEN, 'Xét nghiệm rồi mới uống', 'Test it before drinking'), 336);
  var hookPic = card(put(96, 152, 1.35, D.pump()) + path('M158,92 V118', '#3b82f6', 7) + shape('M128,120 H292 L272,154 H148 Z', '#ffffff', LINE) + shape('M134,128 H286 L274,148 H146 Z', CLEAR, '#93c5fd', 2) + same(340, 104, '?', RED, 44) + path('M20,156 H380', '#65a30d', 5), 176);
  var threePic = card(shape('M20,96 H156 L146,122 H30 Z', CLEAR, LINE) + shape('M200,122 V64 L222,44 V28 H242 V44 L264,64 V122 Z', CLEAR, LINE) + box(296, 48, 80, 74, CLEAR, LINE, 6) + box(318, 32, 36, 16, '#64748b', LINE, 3, 'lid') + lab(88, 154, 'Khay A', 'Tray A') + lab(232, 154, 'Chai B', 'Bottle B') + lab(336, 154, 'Can C', 'Jug C'), 190);
  /** Iron in mg/L at four places (made up): [dissolved, grains]; 10 px for each mg. */
  var STAGES = [[10, 0], [7, 3], [6, 1], [6, 0]];
  var stagePic = card(STAGES.map(function (p, i) {
    var x = 54 + 98 * i, base = 142;
    return box(x - 24, base - 10 * p[0], 48, 10 * p[0], '#ffffff', '#0f766e', 0, 'st-tan') + (p[1] ? box(x - 24, base - 10 * (p[0] + p[1]), 48, 10 * p[1], '#c2410c', '#431407', 0, 'st-hat') : '') + same(x, base - 10 * p[0] / 2 + 8, String(p[0]), '#0f766e') + (p[1] ? same(x, base - 10 * (p[0] + p[1]) - 10, '+ ' + p[1], RED) : '');
  }).join('') + path('M12,142 H388', LINE, 3) + lab(54, 170, 'Giếng', 'Well') + lab(152, 170, 'Mưa', 'Tray') + lab(250, 170, 'Lắng', 'Settle') + lab(348, 170, 'Cát', 'Sand') +
    box(20, 212, 22, 18, '#ffffff', '#0f766e') + lab(54, 228, 'đã tan', 'dissolved', '#0f766e', 'start') + box(206, 212, 22, 18, '#c2410c', '#431407') + lab(240, 228, 'hạt nâu', 'grains', RED, 'start'), 262);
  /** Rows: name, look, iron, arsenic in mg/L (made up); last row = QCVN 01-1:2024/BYT. */
  var WELLS = [['A', 0.2, 0.04], ['B', 6, 0.05], ['C', 9, 0.004]], LIMIT = [0.3, 0.01];
  function dec(v) { var s = String(v); return s.indexOf('.') < 0 ? same : function (x, y, _, f) { return lab(x, y, s.replace('.', ','), s, f); }; }
  var wellPic = card(same(210, 34, 'Fe') + same(326, 34, 'As') + path('M14,66 H386', LINE, 3) + WELLS.map(function (w, i) { var y = 96 + 52 * i; return lab(72, y, 'Giếng ' + w[0], 'Well ' + w[0]) + dec(w[1])(210, y, String(w[1])) + dec(w[2])(326, y, String(w[2])) + path('M14,' + (y + 28) + ' H386', '#cbd5e1', 2); }).join('') +
    lab(72, 252, 'Tối đa', 'Limit', BLUE) + lab(210, 252, '0,3', '0.3', BLUE) + lab(326, 252, '0,01', '0.01', BLUE), 288);

  function mc(id, kind, place, prompt, correct, good, distractors, explain, figure) {
    var options = distractors.map(function (o) { return { text: o[0], feedback: o[1] }; });
    options.splice(place, 0, { text: correct, correct: true, feedback: good });
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options };
    if (figure) out.figure = figure;
    return out;
  }
  var deepAlt = q('Mặt cắt lòng đất. Ống giếng cắm xuống lớp cát ngậm nước, trong nước có các chấm rỗng là sắt đã tan.', 'A slice through the ground. A well pipe reaches wet sand; hollow dots in the water are dissolved iron.');
  var oxyAlt = q('Cốc nước trong có tám chấm rỗng. Gặp oxygen, cốc thành vàng đục với tám hạt nâu Fe(OH)₃.', 'A clear glass with eight hollow dots. After meeting oxygen it is cloudy yellow with eight brown grains of Fe(OH)₃.');
  var rainAlt = q('Ống có nhiều lỗ, nước rơi thành giọt nhỏ qua không khí xuống bể.', 'A pipe with many holes. Water falls through the air in small drops into a tank.');
  var sandAlt = q('Bể cát: hạt nâu nằm lại trên mặt cát, nước chảy ra trong.', 'A sand bed: brown grains stay on top of the sand and clear water runs out.');
  var asAlt = q('Hai cốc nước trông y hệt nhau, một cốc không có arsenic, một cốc có.', 'Two glasses that look exactly alike, one without arsenic and one with it.');
  var labAlt = q('Chai mẫu nước và giá ống nghiệm ở nơi xét nghiệm.', 'A bottle with a water sample and a rack of test tubes at the laboratory.');

  KL.registerLesson({
    id: 'c8-iron-water', version: 1, minutes: 25,
    summary: q('Chậu nước giếng hứng buổi sáng, tới trưa đã khác màu. Con tìm xem điều gì xảy ra trong nước, rồi giúp mấy gia đình chọn cách xử lý.',
      'A basin of well water drawn in the morning has changed colour by noon. Find out what happens in the water, then help some families choose what to do about it.'),
    terms: [q('nước ngầm', 'groundwater'), q('muối iron(II)', 'iron(II) salt'), { vi: 'iron(III) hydroxide', en: 'iron(III) hydroxide' }, q('làm thoáng, giàn mưa', 'aeration, rain tray'), q('bể lắng', 'settling tank'), q('arsenic (thạch tín)', 'arsenic'), q('xét nghiệm nước', 'water testing')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Xử Lý Nước Hồng Phúc', verified: '2026-12-26', title: q('Nước giếng mới bơm và nước giếng đã gặp không khí', 'Well water just pumped and after meeting the air'), url: 'https://www.youtube.com/watch?v=oqKZr1Mbp_k' },
      { kind: 'video', lang: 'vi', source: 'ANTV - Truyền hình Công an Nhân dân', verified: '2026-12-26', title: q('Cảnh báo nguồn nước ngầm nhiễm asen', 'A warning about arsenic in groundwater'), url: 'https://www.youtube.com/watch?v=BGpGcxbI_qQ' },
      { kind: 'video', lang: 'en', source: 'Mid Atlantic Water', verified: '2026-12-26', title: q('Sắt tan và sắt dạng hạt trong nước giếng', 'Dissolved iron and solid iron in well water'), url: 'https://www.youtube.com/watch?v=49EKTCKzwqc' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà bà ngoại Mai mới khoan giếng. Mai hứng nước vào chậu nhựa trắng, nước trong veo. Gần một giờ sau quay lại, nước đã ngả vàng, dù không ai đụng vào chậu.',
          'Mai’s grandmother has a new well. Mai fills a white plastic basin and the water is perfectly clear. Almost an hour later the water has turned yellow, though nobody has touched the basin.'),
        figure: { svg: hookPic, alt: q('Bơm tay chảy nước vào một chậu nhựa trắng. Nước trong chậu đang trong. Bên cạnh có dấu hỏi.', 'A hand pump fills a white plastic basin. The water in it is clear. There is a question mark beside it.') },
        prompt: q('Con đoán xem, màu vàng ấy từ đâu ra?', 'Where do you think the yellow colour comes from?'),
        options: [{ text: q('Từ bụi trong không khí rơi vào chậu', 'From dust in the air that fell in') }, { text: q('Từ nhựa của chậu, ngâm lâu thì ra màu', 'From the plastic, which slowly loses colour') }, { text: q('Từ một chất đã có sẵn trong nước trong', 'From something already in the clear water') }],
        answer: 2,
        reveal: q('Nước giếng ấy có **sắt đã tan**, mắt không nhìn thấy. Lên khỏi mặt đất, sắt gặp oxygen rồi dần thành chất rắn màu nâu đỏ. Vậy làm sao lấy sắt ra? Và nước đã trong rồi thì uống được chưa?',
          'That well water holds **dissolved iron**, which you cannot see. Above the ground the iron meets oxygen and slowly becomes a red-brown solid. So how can we take it out? And once the water is clear, is it fit to drink?')
      },
      explore: {
        intro: q('Có hai trò, chuyện trong trò là giả sử. **Sắt đang ở đâu?**: con xem sắt còn tan hay đã thành hạt. **Làm gì tiếp?**: con chọn việc cần làm cho từng nhà. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games with made-up stories. **Where is the iron?**: decide whether the iron is dissolved or in grains. **What next?**: choose what each family should do. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c8-iron-water/iron-lab',
        tasks: [
          { id: 'c8iw-t1', auto: true, text: q('Trò **Sắt đang ở đâu?**: đoán đúng ngay lần đầu ở 4 câu.', 'Game **Where is the iron?**: guess 4 cases right the first time.') },
          { id: 'c8iw-t2', auto: true, text: q('Trò **Làm gì tiếp?**: đoán đúng ngay lần đầu ở 4 câu.', 'Game **What next?**: guess 4 cases right the first time.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao nước đang trong lại đổi màu?', 'Why does clear water change colour?'), items: [
            { svg: deepPic, alt: deepAlt, text: q('Nước ngầm ngấm qua đất đá có sắt. Dưới sâu rất ít oxygen, nên sắt cứ tan trong nước ở dạng muối iron(II).', 'Groundwater seeps through soil and rock that contain iron. With almost no oxygen down there, the iron stays dissolved as iron(II) salts.') },
            { svg: clearPic, alt: q('Một cốc nước trong, có tám chấm rỗng là sắt đã tan.', 'A clear glass of water with eight hollow dots for dissolved iron.'), text: q('Muối đã tan thì mắt không thấy. Nước vừa bơm lên có thể rất trong mà vẫn nhiều sắt.', 'You cannot see a dissolved salt. Water just pumped up can be very clear and still hold a lot of iron.') },
            { svg: oxyPic, alt: oxyAlt, text: q('Lên mặt đất, muối iron(II) gặp oxygen, dần thành iron(III) hydroxide. Chất này màu nâu đỏ và không tan trong nước.', 'Above the ground iron(II) salts meet oxygen and slowly become iron(III) hydroxide. It is red-brown and insoluble in water.') },
            { svg: eqPic, alt: q('Phương trình: 4Fe(HCO₃)₂ + O₂ + 2H₂O → 4Fe(OH)₃ + 8CO₂. Chất tan thành chất không tan.', 'The equation: 4Fe(HCO₃)₂ + O₂ + 2H₂O → 4Fe(OH)₃ + 8CO₂. A soluble substance becomes an insoluble one.'), text: q('Một muối iron(II) hay gặp là Fe(HCO₃)₂. Từ một muối tan, ta được một base không tan.', 'A common iron(II) salt is Fe(HCO₃)₂. A soluble salt has turned into an insoluble base.') },
            { svg: timePic, alt: q('Ba cốc: vừa bơm thì trong, sau 15 phút hơi vàng với vài hạt nâu, sau 30 phút vàng đục.', 'Three glasses: clear when just pumped, slightly yellow with a few grains after 15 minutes, cloudy yellow after 30.'), text: q('Ở một xã ngoại thành Hà Nội, hạt nâu bắt đầu hiện ra khoảng 10 đến 15 phút sau khi bơm, rồi nhiều dần.', 'In one village near Hanoi, brown grains began to show about 10 to 15 minutes after pumping, and then there were more and more.') }
          ] },
          { type: 'check', question: mc('c8iw-c1', 'explain', 1, q('Mai hứng nước vừa bơm vào hai chai. Một chai đầy tới miệng, vặn chặt nắp. Chai kia vơi một nửa, lắc mạnh rồi để mở. Sau một giờ, hai chai thế nào?', 'Mai fills two bottles at the pump. One is full to the brim and tightly closed. The other is half full, shaken hard and left open. What are they like after an hour?'),
            q('Chai vơi vàng rõ, còn chai đầy thì gần như trong', 'Half-full one yellow, full one almost clear'), q('Chai đầy hầu như không có không khí ở trong.', 'The full bottle has almost no air inside.'), [
              [q('Chai đầy vàng rõ hơn, vì có nhiều nước hơn', 'Full one more yellow, as it has more water'), q('Nhiều nước thì nhiều sắt. Nhưng sắt ở chai ấy lấy oxygen ở đâu?', 'More water does mean more iron. But where would that iron get oxygen?')],
              [q('Hai chai vàng như nhau, vì cùng một thứ nước', 'Both equally yellow, as the water is the same'), q('Nước thì giống nhau. Còn thứ mà nước được gặp trong mỗi chai thì sao?', 'The water is the same. What about the thing it meets in each bottle?')]
            ], q('Lúc hứng, nước vẫn kịp gặp một ít không khí, nên chai đầy cũng có thể hơi ngả vàng. Lắc và để hở thì oxygen vào nước nhiều hơn hẳn.', 'Water meets a little air while the bottle is being filled, so the full one may turn very slightly yellow. Shaking and leaving it open lets in far more oxygen.')) },
          { type: 'callout', kind: 'myth', text: q('“Nước phèn” là nước có pha phèn chua? Không. Nhiều nơi gọi nước giếng có sắt như vậy. Phèn chua là muối của nhôm, một chất khác.', 'Is iron in well water the same thing as alum? No. Vietnamese uses one word for both, but alum is an aluminium salt, a different substance.') },
          { type: 'chain', title: q('Lấy sắt ra khỏi nước bằng cách nào?', 'How do we take the iron out?'), items: [
            { svg: missPic, alt: q('Nước vừa bơm chảy qua bể cát. Các chấm rỗng đi theo nước xuống tận cốc ở dưới.', 'Water straight from the pump runs through sand. The hollow dots go with it into the glass.'), text: q('Cho nước vừa bơm qua cát ngay thì chưa ăn thua. Sắt còn đang tan nên lọt qua cát cùng với nước.', 'Sand alone does little for water straight from the pump. The iron is still dissolved, so it passes through with the water.') },
            { svg: rainPic, alt: rainAlt, text: q('Vì vậy nhiều nhà lắp giàn mưa. Nước rơi thành giọt nhỏ, gặp nhiều không khí, sắt thành hạt nhanh hơn.', 'So many homes put in a rain tray. The water falls in small drops through the air, and the iron turns into grains faster.') },
            { svg: settlePic, alt: q('Bể mới có nước thì vàng đục. Đứng yên lâu thì nước trong, tám hạt nâu nằm dưới đáy.', 'A freshly filled tank is cloudy yellow. Left still, the water is clear and eight brown grains lie on the bottom.'), text: q('Nước đứng yên trong bể lắng thì hạt to chìm dần xuống đáy.', 'In a settling tank the water stands still and the bigger grains sink to the bottom.') },
            { svg: sandPic, alt: sandAlt, text: q('Cuối cùng nước chảy qua cát. Hạt nào còn lơ lửng thì mắc lại ở đó.', 'Last, the water runs through sand. Any grains still floating get caught there.') },
            { svg: cleanPic, alt: q('Lớp cát trên đã vàng, có cái xẻng nhỏ để hớt đi. Nước chảy yếu.', 'The top layer of sand has turned yellow and a small shovel lifts it off. The flow is weak.'), text: q('Dùng lâu, lớp cát trên ngả vàng, nước chảy yếu. Khi đó người lớn phải thay lớp cát ấy.', 'After long use the top sand turns yellow and the flow gets weak. Then an adult has to replace that layer.') }
          ] },
          { type: 'chain', title: q('Nước trong rồi thì uống được chưa?', 'Now it is clear, can we drink it?'), items: [
            { svg: stainPic, alt: q('Áo trắng có vết ố nâu và một tách trà sẫm đen.', 'A white shirt with a brown stain and a cup of very dark tea.'), text: q('Nước nhiều sắt có mùi tanh, làm ố chậu, ố áo, làm trà sẫm màu. Trà sẫm là một dấu hiệu có sắt.', 'Water with a lot of iron smells metallic, stains basins and clothes, and turns tea dark. Dark tea is a hint of iron.') },
            { svg: asPic, alt: asAlt, text: q('Có giếng chứa arsenic (thạch tín) rất độc, không màu, không mùi, không vị. Hai đồng bằng lớn đều có giếng như vậy.', 'Some wells also hold arsenic, which is very poisonous and has no colour, smell or taste. Both big deltas have such wells.') },
            { svg: labPic, alt: labAlt, text: q('Muốn biết có arsenic hay không thì phải đem mẫu nước tới nơi xét nghiệm.', 'The only way to know about arsenic is to send a water sample to a laboratory.') },
            { svg: partPic, alt: q('Mười bể lọc cát: bốn bể đánh dấu đạt, sáu bể chưa đạt.', 'Ten sand filters: four are marked as passing and six are not.'), text: q('Hạt nâu giữ được một phần arsenic. Một nghiên cứu ở đồng bằng sông Hồng thấy 10 bể thì khoảng 4 bể đạt.', 'Brown grains hold back part of the arsenic. In one Red River Delta study only about 4 filters in 10 got below today’s limit.') }
          ] },
          { type: 'check', question: mc('c8iw-c2', 'explain', 2, q('Giếng nhà Hà vừa có kết quả: arsenic cao gấp 5 lần mức cho phép (giả sử). Nước trong, không mùi. Trong lúc chờ lắp cách xử lý, nhà Hà nên làm gì?', 'The result for Ha’s well has come: arsenic is 5 times the limit (made up). The water is clear and has no smell. What should the family do while waiting for a treatment system?'),
            q('Lấy nước khác để nấu ăn và uống', 'Get other water for cooking and drinking'), q('Chất độc chưa ra khỏi nước thì đừng đưa nước ấy vào miệng.', 'While the poison is still in the water, keep that water out of your mouth.'), [
              [q('Đun thật sôi rồi vẫn dùng để uống', 'Boil it very well and go on drinking it'), q('Nồi nước sôi mất đi hơi nước. Chất đã tan trong nồi có bay theo không?', 'A boiling pot loses water vapour. Does what is dissolved in it fly away too?')],
              [q('Để qua đêm cho arsenic chìm xuống', 'Let it stand so the arsenic sinks'), q('Hạt rắn thì chìm được. Arsenic trong nước trong này đang ở dạng nào?', 'Solid grains can sink. What form is the arsenic in, in this clear water?')]
            ], q('Có thể dùng nước máy, nước mưa hứng sạch hoặc nước từ giếng đã xét nghiệm đạt. Nấu cơm, nấu canh cũng tính như uống.', 'Tap water, clean rain water or water from a well that passed its test will do. Cooking rice or soup counts as drinking.')) },
          { type: 'callout', kind: 'myth', text: q('Đun sôi là nước giếng nào cũng an toàn? Không. Đun sôi diệt mầm bệnh, còn arsenic ở lại, nước cạn bớt thì lại đậm hơn.', 'Does boiling make any well water safe? No. Boiling kills germs, but arsenic stays, and gets stronger as the water boils down.') },
          { type: 'callout', kind: 'warning', text: q('Giếng chưa xét nghiệm thì đừng lấy nước uống, nấu ăn hay pha sữa cho em. Con cũng đừng tự mở nắp giếng hay trèo lên bể.', 'Do not drink, cook or mix baby milk with water from an untested well. Never open a well cover or climb on a tank yourself.') }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Bốn bước nối tiếp: dưới sâu sắt tan nên nước trong; gặp oxygen thì thành hạt nâu đỏ; để lắng và lọc cát thì nước trong lại; phải xét nghiệm rồi mới uống.', 'Four steps in a row: deep down the iron is dissolved and the water clear; with oxygen it becomes red-brown grains; settling and sand make the water clear again; test before drinking.') },
        keyPoints: [
          { svg: deepPic, alt: deepAlt, text: q('Dưới sâu ít oxygen, sắt tan trong nước, nước vẫn trong.', 'Deep down there is little oxygen: iron stays dissolved, water stays clear.') },
          { svg: oxyPic, alt: oxyAlt, text: q('Gặp oxygen, sắt dần thành iron(III) hydroxide không tan.', 'With oxygen the iron slowly becomes insoluble iron(III) hydroxide.') },
          { svg: rainPic, alt: rainAlt, text: q('Giàn mưa giúp nước gặp nhiều không khí.', 'A rain tray lets water meet plenty of air.') },
          { svg: sandPic, alt: sandAlt, text: q('Lắng và lọc cát chỉ giữ được hạt rắn.', 'Settling and sand hold back only solid grains.') },
          { svg: asPic, alt: asAlt, text: q('Nước trong, không mùi vẫn có thể có arsenic.', 'Clear water without a smell can still hold arsenic.') },
          { svg: labPic, alt: labAlt, text: q('Xét nghiệm rồi mới biết nước uống được chưa.', 'Only a test tells whether it is fit to drink.') }
        ],
        links: [
          { lesson: 'c8-salts', note: q('Ở đó con tra xem chất nào tan, chất nào không. Ở đây một muối tan biến thành một base không tan, nên nước đổi màu.', 'There you looked up which substances dissolve. Here a soluble salt turns into an insoluble base, so the water changes colour.') },
          { lesson: 'c6-separation', note: q('Lắng và lọc tách được chất rắn không tan. Muốn dùng hai cách ấy với sắt thì phải cho sắt thành hạt trước.', 'Settling and filtering separate insoluble solids. To use them on iron, the iron must first become grains.') }
        ]
      },
      practice: {
        questions: [
          mc('c8iw-p1', 'connect', 0, q('Nối với bài Tốc độ phản ứng, diện tích tiếp xúc càng lớn thì phản ứng càng nhanh. Ba đồ trong hình đựng cùng lượng nước vừa bơm. Can C đậy nắp. Nước ở đâu ngả vàng sớm nhất?', 'Linked to Reaction rate: the larger the contact area, the faster the reaction. The three containers hold the same amount of water, just pumped. Jug C has its lid on. Where does the water turn yellow first?'),
            q('Khay A', 'Tray A'), q('Mặt nước rộng, lớp nước lại mỏng, nên oxygen vào nước nhanh.', 'A wide surface and a thin layer let oxygen in quickly.'), [
              [q('Chai B', 'Bottle B'), q('Chai để mở, đúng. Con so mặt nước trong chai với hai đồ kia.', 'The bottle is open, true. Compare its water surface with the other two.')],
              [q('Can C', 'Jug C'), q('Con nhìn lại miệng can. Không khí mới vào bằng đường nào?', 'Look at the top of the jug. How would fresh air get in?')]
            ], q('Cùng một lượng nước, trải càng rộng thì càng nhiều nước chạm vào không khí. Giàn mưa cũng dựa vào ý này, vì vô số giọt nhỏ có tổng bề mặt rất lớn.', 'The more widely the same water is spread, the more of it touches air. A rain tray uses the same idea: countless small drops have a very large total surface.'),
            { svg: threePic, alt: q('Khay A rộng, nông và để hở. Chai B cao, miệng nhỏ, để hở. Can C đậy nắp.', 'Tray A is wide, shallow and open. Bottle B is tall with a small open mouth. Jug C has a lid on.') }),
          mc('c8iw-p2', 'find-error', 1, q('Nhà Nam dùng ống thép cũ. Sáng mở vòi, nước vàng chừng một phút rồi trong. Nam hứng nước trong ấy vào xô, để cả ngày vẫn trong. Nam bảo: “Nước giếng nhà mình nhiều sắt tan.” Nam sai ở đâu?', 'Nam’s house has old steel pipes. In the morning the tap runs yellow for a minute, then clear. Nam keeps a bucket of the clear water all day and it stays clear. Nam says: “Our well has a lot of dissolved iron.” What is wrong?'),
            q('Màu vàng là gỉ trong ống bị nước cuốn ra', 'The yellow is rust washed out of the pipes'), q('Xô nước để hở cả ngày không vàng, vậy nước giếng ít sắt tan.', 'The open bucket stays clear all day, so the well has little dissolved iron.'), [
              [q('Một ngày chưa đủ để xô nước ngả vàng', 'One day is too short for the bucket to turn'), q('Con nhớ lại chậu nước nhà bà Mai. Nó đổi màu sau bao lâu?', 'Think of the basin at Mai’s grandmother’s. How long did that take?')],
              [q('Nước trong xô hết sắt vì sắt bay đi mất', 'The iron in the bucket has flown away'), q('Nếu có sắt thì khi gặp không khí nó thành gì? Chất ấy có bay được không?', 'If there were iron, what would it become in air? Can that fly away?')]
            ], q('Cùng là nước vàng mà có hai nguyên nhân. Muốn phân biệt, con hứng nước lúc đã chảy trong rồi để yên. Vàng dần là do sắt tan từ giếng, vẫn trong thì nên xem lại đường ống.', 'Yellow water can have two causes. To tell them apart, collect water once it runs clear and let it stand. If it slowly turns yellow, the iron comes from the well. If it stays clear, look at the pipes.')),
          mc('c8iw-p3', 'what-if', 0, q('Nước tẩy có chlorine cũng biến sắt đã tan thành hạt nâu, giống oxygen. Áo trắng đang ngâm trong nước giếng nhiều sắt vừa bơm. Nếu mẹ đổ nước tẩy vào chậu thì áo dễ ra sao?', 'Chlorine bleach also turns dissolved iron into brown grains, as oxygen does. A white shirt is soaking in fresh well water with a lot of iron. What is likely to happen to the shirt if bleach is poured in?'),
            q('Bị ố nâu nhiều hơn', 'It gets more brown stains'), q('Hạt nâu sinh ra ngay trong chậu rồi bám vào vải.', 'Brown grains form right in the basin and cling to the cloth.'), [
              [q('Trắng hơn, vì đã có nước tẩy', 'It gets whiter, thanks to the bleach'), q('Nước tẩy làm mất nhiều loại màu. Nhưng nó làm gì với sắt trong chậu này?', 'Bleach removes many colours. But what does it do to the iron in this basin?')],
              [q('Vẫn như cũ, vì nước trong', 'No change, as the water is clear'), q('Nước trong thì chắc là không có gì tan ở trong đó chưa?', 'Does clear water always mean that nothing is dissolved in it?')]
            ], q('Muốn giặt đồ trắng thì nên dùng nước đã bớt sắt. Nước tẩy là hoá chất mạnh, để người lớn dùng theo nhãn, không trộn với chất khác.', 'For white clothes, use water with less iron in it. Bleach is a strong chemical: leave it to adults, who should follow the label and never mix it with anything else.')),
          { id: 'c8iw-p4', type: 'order', kind: 'explain',
            prompt: q('Nhà Tú vừa khoan giếng, định dùng nước để ăn uống. Con xếp các việc theo thứ tự.', 'Tu’s family has just drilled a well and wants to use the water for food and drink. Put the jobs in order.'),
            items: [{ text: q('Nhờ người có chuyên môn hướng dẫn lấy mẫu nước giếng', 'Get trained people to show how to take a sample') }, { text: q('Gửi mẫu tới nơi xét nghiệm', 'Send the sample to a laboratory') }, { text: q('So từng con số nhận về với mức cho phép', 'Compare each number that comes back with its limit') }, { text: q('Chọn và lắp cách xử lý hợp với chất đang vượt mức', 'Choose and install a treatment for whatever is too high') }, { text: q('Đo lại nước đã xử lý, đạt thì mới dùng', 'Measure the treated water and use it only if it passes') }],
            wrongFeedback: q('Ở mỗi bước con hỏi: muốn làm việc này thì phải biết điều gì trước?', 'At each step ask: what must be known before this can be done?'),
            explain: q('Lắp máy trước rồi mới đo thì dễ mua nhầm, vì mỗi chất cần một cách xử lý. Lần đo cuối cho biết hệ thống có chạy đúng không.', 'If you install first and measure later, you may buy the wrong thing, since each substance needs its own treatment. The last measurement shows whether the system really works.') },
          { id: 'c8iw-p5', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi phút có 20 lít nước vào bể lắng, và cũng từng ấy nước chảy sang bể cát. Thợ dặn mỗi phần nước phải ở lại bể lắng ít nhất 45 phút (giả sử). Bể phải chứa ít nhất bao nhiêu lít?', 'Every minute 20 litres enter a settling tank and the same amount leaves for the sand. The builder says water must stay in the tank at least 45 minutes (made up). How many litres must the tank hold, at least?'),
            answer: 900, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 65, feedback: q('Con đã cộng lít mỗi phút với phút. Sau một phút, bể nhận bao nhiêu lít?', 'You added litres per minute to minutes. How many litres come in during one minute?') },
              { value: 1800, feedback: q('Dòng ra không làm bể phải to gấp đôi. Con theo dõi riêng một phần nước từ lúc vào tới lúc ra.', 'The outflow does not double the size. Follow one part of the water from the moment it enters until it leaves.') },
              { value: 1200, feedback: q('Con đã tính cho cả một giờ. Đề cho bao nhiêu phút?', 'You worked it out for a whole hour. How many minutes are given?') }
            ],
            wrongFeedback: q('Con tưởng tượng phần nước vừa vào. Trước khi tới lượt nó ra, bao nhiêu lít nữa đã kịp vào sau nó?', 'Picture the water that has just come in. Before its turn to leave, how many more litres have come in behind it?'),
            explain: q('Trong 45 phút có 45 · 20 = 900 lít nước chảy vào. Bể chứa được từng ấy thì phần nước vào đầu tiên mới kịp nằm đủ lâu. Bể nhỏ hơn thì nước đi ra khi hạt chưa kịp chìm.', 'In 45 minutes 45 · 20 = 900 litres flow in. Only a tank that holds this much keeps the first water long enough. In a smaller one the water leaves before the grains can sink.') },
          mc('c8iw-p6', 'explain', 3, q('Hình ghi lượng sắt nhà cô Lan đo ở giếng, sau giàn mưa, sau bể lắng, sau bể cát, tính bằng mg/L (giả sử). Nước cuối cùng trong mà để lâu lại vàng. Cô nên sửa gì trước?', 'The picture shows the iron Lan measured at the well, after the rain tray, after settling and after sand, in mg/L (made up). The final water is clear but turns yellow later. What should Lan fix first?'),
            q('Thêm lỗ cho ống để nước rơi thành nhiều giọt hơn', 'Add holes to the pipe so that many more drops fall'), q('Phần sắt còn sót toàn là sắt đã tan, tức là chưa gặp đủ oxygen.', 'All the iron left over is dissolved, so it has not met enough oxygen.'), [
              [q('Đổ thêm cát để bể lọc dày gấp đôi lúc này', 'Add sand until the bed is twice as thick as now'), q('Con xem cột cuối. Cát còn để lọt hạt nâu nào không?', 'Look at the last bar. Is the sand still letting any brown grains through?')],
              [q('Xây bể lắng to hơn để nước đứng yên lâu hơn', 'Build a bigger tank so that water stands longer'), q('Để lâu thì hạt chìm. Phần sắt còn sót trong hình là hạt hay là sắt đã tan?', 'Standing lets grains sink. Is the iron left over in the picture grains or dissolved?')],
              [q('Làm nắp thật kín cho bể chứa nước đã lọc xong', 'Put a tight lid on the tank for the filtered water'), q('Nắp ngăn bụi và muỗi. Lượng sắt trong nước có vì thế mà bớt đi không?', 'A lid keeps out dust and mosquitoes. Does it take any iron out of the water?')]
            ], q('Con đọc từng khâu xem nó làm được gì. Cát đã giữ hết hạt. Khâu đầu chỉ biến 3 trong 10 phần sắt thành hạt, nên sửa ở đó mới có ích.', 'Read what each stage achieves. The sand already holds back every grain. The first stage turns only 3 parts of iron in 10 into grains, so that is where a change helps.'),
            { svg: stagePic, alt: q('Bốn cột. Giếng: 10 đã tan. Sau giàn mưa: 7 đã tan và 3 ở dạng hạt. Sau bể lắng: 6 đã tan và 1 ở dạng hạt. Sau bể cát: 6 đã tan.', 'Four bars. Well: 10 dissolved. After the rain tray: 7 dissolved and 3 in grains. After settling: 6 dissolved and 1 in grains. After sand: 6 dissolved.') })
        ]
      },
      apply: {
        intro: q('Giờ con đi xem mấy chỗ có nước ngầm ngoài đời.', 'Now look at some real places with groundwater.'),
        questions: [
          mc('c8iw-a1', 'real-world', 1, q('Ở chân đồi có chỗ nước ngầm rỉ ra. Ngay chỗ rỉ, nước trong và đá xám. Chảy đi vài mét, đá dưới suối phủ một lớp nâu đỏ. Vì sao lớp ấy không nằm ngay chỗ nước rỉ ra?', 'Groundwater seeps out at the foot of a hill. Right there the water is clear and the stones are grey. A few metres downstream the stones wear a red-brown coat. Why is the coat not right where the water comes out?'),
            q('Phải mất một lúc sắt mới thành hạt', 'It takes a while for the iron to form grains'), q('Trong lúc phản ứng xảy ra thì nước đã chảy đi một đoạn.', 'While the reaction goes on, the water has already moved along.'), [
              [q('Đá ở xa chứa sắt nên bị gỉ khi ướt', 'Stones further away hold iron and rust when wet'), q('Cùng một chân đồi, đá giống nhau. Thứ gì đã đổi khi nước chảy đi?', 'It is the same hill with the same stones. What changes as the water runs on?')],
              [q('Sắt nặng nên nước phải chảy xa mới thả ra', 'Iron is heavy, so water drops it only far away'), q('Ở chỗ rỉ, sắt đang ở dạng hạt hay dạng tan? Dạng ấy có chìm được không?', 'Where the water comes out, is the iron in grains or dissolved? Can that form sink?')]
            ], q('Chỗ có lớp nâu cho biết nước đã gặp không khí được bao lâu. Hệ thống ở nhà cũng vậy, sau giàn mưa vẫn cần thời gian để hạt hình thành và chìm xuống.', 'The brown coat shows how long the water has been in the air. A home system is the same: after the rain tray, grains still need time to form and sink.')),
          mc('c8iw-a2', 'real-world', 2, q('Ba giếng đã xét nghiệm. Hình ghi sắt (Fe) và arsenic (As), tính bằng mg/L (giả sử). Nhà con chỉ có giàn mưa và bể cát. Nên chọn giếng nào để xử lý rồi dùng?', 'Three wells have been tested. The picture gives iron (Fe) and arsenic (As) in mg/L (made up). Your family has only a rain tray and a sand bed. Which well should you treat and use?'),
            q('Giếng C', 'Well C'), q('Chất vượt mức ở đây chính là chất mà hệ thống này lấy ra tốt.', 'What is too high here is exactly what this system takes out well.'), [
              [q('Giếng A', 'Well A'), q('Nước giếng này ít vàng nhất. Con so cột As với mức tối đa xem.', 'This water turns yellow least. Now compare the As column with the limit.')],
              [q('Giếng B', 'Well B'), q('Bể cát giữ được một phần arsenic. Con có chắc một phần ấy là đủ không?', 'Sand holds back part of the arsenic. Are you sure that part is enough?')],
              [q('Cả ba giếng', 'All three'), q('Con so từng số với hàng cuối. Số nào vượt mà nhà mình khó xử lý?', 'Compare each number with the last row. Which one is too high and hard for your family to treat?')]
            ], q('Giếng C nhiều sắt nên dễ vàng, trông đáng ngại nhất mà lại dễ xử lý nhất. Lọc xong vẫn phải đo lại, và đun sôi trước khi uống vì bể cát không diệt hết mầm bệnh.', 'Well C has a lot of iron and turns yellow quickly. It looks the worst but is the easiest to treat. Still measure again after filtering, and boil before drinking, as sand does not kill all germs.'),
            { svg: wellPic, alt: q('Bảng mg/L. Giếng A: sắt 0,2; arsenic 0,04. Giếng B: sắt 6; arsenic 0,05. Giếng C: sắt 9; arsenic 0,004. Tối đa: sắt 0,3; arsenic 0,01.', 'A table in mg/L. Well A: iron 0.2; arsenic 0.04. Well B: iron 6; arsenic 0.05. Well C: iron 9; arsenic 0.004. Limit: iron 0.3; arsenic 0.01.') }),
          { id: 'c8iw-a3', type: 'open', kind: 'real-world',
            prompt: q('Bác Sáu kể: “Nước qua giàn mưa, bể cát, giờ trong veo. Pha trà không sẫm nên chắc chẳng có arsenic. Giếng hàng xóm xét nghiệm đạt rồi. Cháu cứ múc uống luôn.” Con chỉ ra ba chỗ chưa ổn và cách sửa.', 'Sau says: “After the rain tray and sand our water is clear. Tea stays light, so there is no arsenic. My neighbour’s well passed its test. Just scoop some up and drink.” Point out three problems and how to fix them.'),
            points: [
              q('Trà chỉ gợi ý về sắt, không nói gì về arsenic.', 'Tea only hints at iron. It says nothing about arsenic.'),
              q('Giếng gần nhau vẫn có thể khác nhau. Phải xét nghiệm nước nhà mình, cả nước sau khi lọc.', 'Wells close together can still differ. Test your own water, after the filter too.'),
              q('Bể cát không diệt hết mầm bệnh. Nước đã xét nghiệm đạt vẫn nên đun sôi rồi mới uống.', 'Sand does not kill all germs. Even water that passed its test should be boiled before drinking.')
            ],
            model: q('Bác ơi, trà không sẫm chỉ cho thấy nước ít sắt, chứ không báo được arsenic. Giếng hàng xóm đạt chưa chắc giếng mình đạt, bác gửi mẫu nước đã lọc đi xét nghiệm nhé. Lúc chờ thì mình lấy nước khác để ăn uống. Kết quả đạt rồi vẫn nên đun sôi, vì cát không diệt hết mầm bệnh.',
              'Light tea only shows there is little iron; it cannot warn you about arsenic. A neighbour’s good result says little about yours, so please have your filtered water tested. Use other water for food and drink while you wait. Even after a good result, boil it, as sand does not kill all germs.'),
            explain: q('Bài làm tốt tách riêng ba chuyện: sắt làm nước vàng, arsenic phải đo mới biết, mầm bệnh thì đun sôi.', 'A good answer keeps three things apart: iron turns water yellow, arsenic must be measured, and germs are killed by boiling.') }
        ],
        mission: q('Con hứng một cốc nước đang dùng ở nhà, đặt lên tờ giấy trắng. Con nhìn màu nước ngay lúc ấy, sau 30 phút và sau một ngày, rồi ghi lại, đừng uống cốc nước này. Sau đó con hỏi người lớn: nước nhà mình từ đâu tới, lần gần nhất xét nghiệm là khi nào?',
          'Fill a glass with the water you use at home and put it on white paper. Look at its colour at once, after 30 minutes and after a day, and write it down. Do not drink that glass. Then ask an adult: where does our water come from, and when was it last tested?')
      },
      review: {
        cards: [
          { id: 'c8iw-r1', front: q('Vì sao nước ngầm nhiều sắt vừa bơm lên vẫn trong?', 'Why is groundwater with a lot of iron clear when just pumped?'), back: q('Dưới sâu hầu như không có oxygen nên sắt còn tan ở dạng muối iron(II).', 'There is almost no oxygen deep down, so the iron is still dissolved as iron(II) salts.') },
          { id: 'c8iw-r2', front: q('Chất nào làm nước giếng để lâu có màu vàng nâu? Nó tan không?', 'What makes standing well water yellow-brown? Does it dissolve?'), back: q('Iron(III) hydroxide Fe(OH)₃, một base không tan.', 'Iron(III) hydroxide, Fe(OH)₃, an insoluble base.') },
          { id: 'c8iw-r3', front: q('Vì sao phải có giàn mưa trước bể cát?', 'Why does a rain tray come before the sand?'), back: q('Để sắt gặp oxygen, thành hạt rắn. Cát chỉ giữ được hạt.', 'So that iron meets oxygen and becomes solid grains. Sand holds back only grains.') },
          { id: 'c8iw-r4', front: q('Nước giếng trong, không mùi. Vì sao vẫn phải xét nghiệm?', 'The well water is clear with no smell. Why test it?'), back: q('Vì arsenic không màu, không mùi, không vị. Chỉ đo mới biết.', 'Because arsenic has no colour, smell or taste. Only measuring shows it.') },
          { id: 'c8iw-r5', front: q('Đun sôi làm được gì và không làm được gì với nước giếng?', 'What can boiling do for well water, and what can it not do?'), back: q('Diệt mầm bệnh, nhưng không bỏ được arsenic.', 'It kills germs, but it does not remove arsenic.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
