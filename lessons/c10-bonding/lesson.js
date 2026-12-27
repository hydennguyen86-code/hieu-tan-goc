/* Lesson: c10-bonding — Quy tắc octet, liên kết ion, liên kết cộng hoá trị (Hoá học 10, Chương 3, Bài 10–12). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-bonding/bond-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (amu|°C|electron|kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function big(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 34, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** Rock salt: small + and large − in turn. */
  function salt(x, y, cols, rows, shift) { var s = '', i, j; for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) { var p = (i + j + (shift || 0)) % 2; s += dot(x + i * 34, y + j * 34, p ? 17 : 12, p ? '#86efac' : '#fdba74') + path('M' + (x + i * 34 - 6) + ',' + (y + j * 34) + ' h12' + (p ? '' : ' m-6,-6 v12'), INK, 2.5); } return s; }
  function bond(x1, x2, y, n) { return M.lines(x1, x2, y, n); }
  function lp(x, y, dx, dy) { return M.lone(x, y, dx, dy); }

  var figHook = card(salt(40, 44, 4, 3) + lab(92, 156, 'muối: 801 °C', 'salt: 801 °C', RED) + tile(250, 40, 90, 74, '#fff') + dot(275, 66, 7, '#fde68a') + dot(312, 60, 7, '#fde68a') + dot(290, 94, 7, '#fde68a') + dot(324, 92, 7, '#fde68a') + lab(300, 156, 'đường: 186 °C', 'sugar: 186 °C', BLUE), 192);

  /* learning part 1: who gets the electrons */
  var figOctet = card(big(70, 82, 'Na') + M.cloud(70, 70, 1) + big(170, 82, 'Cl') + M.cloud(170, 70, 7) + big(330, 82, 'Ne', GREEN) + M.cloud(330, 70, 8) + lab(120, 146, 'chưa đủ', 'not full') + lab(330, 146, 'đủ 8', 'full 8', GREEN), 182);
  var figZones = card([[30, 50, '#bbf7d0'], [80, 140, '#fef08a'], [220, 150, '#fecaca']].map(function (z) { return '<rect x="' + z[0] + '" y="70" width="' + z[1] + '" height="34" fill="' + z[2] + '"/>'; }).join('') + lab(80, 134, '0,4', '0.4') + lab(220, 134, '1,7', '1.7') + lab(52, 38, 'đều', 'even', GREEN) + lab(150, 38, 'lệch', 'uneven', ORANGE) + lab(296, 38, 'nhường hẳn', 'handed over', RED), 164);

  /* learning part 2: ionic */
  var figGive = card(big(80, 84, 'Na') + dot(136, 72, 6, '#2563eb') + go(152, 72, 214, 72, BLUE) + big(270, 84, 'Cl') + M.cloud(270, 72, 7) + same(80, 142, 'Na⁺', ORANGE, 26) + same(270, 142, 'Cl⁻', GREEN, 26), 162);
  var figLattice = card(salt(30, 36, 6, 4) + lab(308, 66, 'hút tứ phía', 'pulled all over', RED) + same(320, 130, 'NaCl', INK, 26), 176);
  var figBreak = card(salt(40, 100, 5, 2) + salt(74, 32, 5, 2) + go(16, 32, 50, 32, RED) + lab(320, 70, 'cùng dấu', 'like charges') + lab(320, 122, 'đẩy nhau', 'repel', RED), 166);

  /* learning part 3: covalent */
  var figMulti = card(big(60, 58, 'H', INK, 28) + bond(78, 112, 48, 1) + big(130, 58, 'H', INK, 28) + big(230, 58, 'O', INK, 28) + bond(250, 288, 48, 2) + big(308, 58, 'O', INK, 28) + big(130, 128, 'N', INK, 28) + bond(150, 196, 118, 3) + big(216, 128, 'N', INK, 28), 154);
  var figDative = card(big(110, 92, 'N') + lp(110, 80, 1, 0) + go(222, 80, 170, 80, '#94a3b8') + big(256, 92, 'H⁺', RED) + big(40, 92, 'H') + bond(60, 88, 80, 1) + big(110, 40, 'H', INK, 26) + path('M110,46 V62', RED, 4) + big(110, 146, 'H', INK, 26) + path('M110,98 V122', RED, 4) + same(340, 88, 'NH₄⁺', INK, 24), 164);
  function lobe(x, y, rx, ry, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '" fill-opacity="0.75" stroke="' + INK + '" stroke-width="2"/>'; }
  var figSigma = card(lobe(70, 70, 34, 18, '#93c5fd') + lobe(124, 70, 34, 18, '#93c5fd') + same(97, 130, 'σ', BLUE, 28) + lobe(264, 46, 17, 26, '#fdba74') + lobe(264, 98, 17, 26, '#fdba74') + lobe(292, 46, 17, 26, '#fdba74') + lobe(292, 98, 17, 26, '#fdba74') + same(278, 158, 'π', ORANGE, 28), 176);

  /* questions */
  var figC1 = card(big(90, 76, 'Mg') + big(290, 76, 'Cl') + lab(90, 112, '1,31', '1.31', ORANGE) + lab(290, 112, '3,16', '3.16', GREEN) + same(190, 78, '?', RED, 32), 144);
  var WOOD = '#92400e';
  var figC2 = card(salt(60, 70, 5, 3) + tile(110, 8, 44, 30, '#94a3b8') + path('M156,23 H226', WOOD, 8) + go(320, 40, 320, 120, RED), 166);
  var figP1 = card(big(70, 90, 'O') + lp(70, 78, 0, -1) + lp(70, 78, 0, 1) + lp(70, 78, -1, 0) + bond(96, 174, 78, 1) + big(200, 90, 'C') + bond(226, 304, 78, 1) + big(330, 90, 'O') + lp(330, 78, 0, -1) + lp(330, 78, 0, 1) + lp(330, 78, 1, 0), 150);
  var figP2 = card(salt(60, 44, 3, 3) + same(94, 150, 'Na⁺ Cl⁻') + salt(256, 44, 3, 3, 0) + same(290, 150, 'Mg²⁺ O²⁻', RED), 168);
  var figP3 = card(dot(70, 50, 13, '#fca5a5') + dot(92, 50, 13, '#fca5a5') + dot(150, 104, 13, '#fca5a5') + dot(172, 104, 13, '#fca5a5') + dot(60, 118, 13, '#fca5a5') + dot(82, 118, 13, '#fca5a5') + salt(270, 40, 3, 3) + same(110, 160, 'O₂') + same(304, 160, 'NaCl'), 176);
  var figP4 = card([90, 180, 270].map(function (x) { return big(x, 98, 'C') + big(x, 40, 'H', GREY, 26) + big(x, 156, 'H', GREY, 26); }).join('') + big(26, 98, 'H', GREY, 26) + big(334, 98, 'H', GREY, 26), 172);
  var figP5 = card(['H', 'I', 'Br', 'Cl', 'F'].map(function (k, i) { var v = String(M.EN[k]); return tile(12 + i * 76, 20, 72, 110, i ? '#f0fdf4' : '#fee2e2') + same(47 + i * 76, 58, k, INK, 26) + S.t(47 + i * 76, 88, v.replace('.', ','), v === '2.2' ? '2.2' : v, { size: 22, weight: 700, fill: BLUE }); }).join(''), 150);
  var figP6 = card(big(80, 70, 'X³⁺', RED) + big(200, 70, 'O²⁻', BLUE) + same(140, 124, 'X₂O₃', INK, 28) + same(320, 90, '102', ORANGE, 30), 146);
  /** Every inner atom has exactly four bonds. */
  function net() { var s = '', i, j; for (j = 0; j < 4; j++) s += path('M20,' + (30 + j * 36) + ' H260', RED, 3); for (i = 0; i < 5; i++) s += path('M' + (48 + i * 46) + ',10 V158', RED, 3); for (j = 0; j < 4; j++) for (i = 0; i < 5; i++) s += dot(48 + i * 46, 30 + j * 36, 10, '#64748b'); return s; }
  var figA1 = card(net() + same(330, 94, 'C', INK, 40), 168);
  var figA2 = card(big(70, 60, 'N', INK, 30) + bond(92, 148, 50, 3) + big(170, 60, 'N', INK, 30) + path('M320,150 V70', '#16a34a', 6) + '<ellipse cx="300" cy="80" rx="22" ry="11" fill="#86efac" stroke="' + INK + '" stroke-width="2"/><ellipse cx="342" cy="66" rx="22" ry="11" fill="#86efac" stroke="' + INK + '" stroke-width="2"/>' + path('M250,150 H390', WOOD, 5) + same(120, 128, 'N₂: 78%', BLUE), 166);
  function cup(x) { return '<rect x="' + x + '" y="50" width="130" height="80" fill="#bae6fd"/>' + path('M' + x + ',34 V130 H' + (x + 130) + ' V34', INK, 4); }
  function plus(x, y, p) { return dot(x, y, 11, p ? '#fdba74' : '#86efac') + path('M' + (x - 5) + ',' + y + ' h10' + (p ? ' m-5,-5 v10' : ''), INK, 2.5); }
  var figA3 = card(cup(40) + plus(66, 72, true) + plus(100, 108, false) + plus(140, 74, false) + plus(148, 110, true) + cup(230) + [[260, 74], [312, 100], [330, 68], [270, 112]].map(function (p) { return tile(p[0] - 10, p[1] - 8, 24, 16, '#fef9c3'); }).join('') + lab(105, 158, 'nước muối', 'salt water') + lab(295, 158, 'nước đường', 'sugar water'), 194);
  var figSummary = card(salt(40, 44, 3, 3) + lab(74, 156, 'ion', 'ionic', RED) + big(220, 90, 'O') + bond(244, 306, 78, 2) + big(330, 90, 'O') + lab(276, 156, 'cộng hoá trị', 'covalent', BLUE), 192);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-bonding',
    version: 1,
    minutes: 35,
    summary: q('Con dùng độ âm điện để đoán loại liên kết, viết công thức Lewis, và giải thích vì sao muối cứng mà giòn.', 'Use electronegativity to predict the type of bond, draw Lewis structures, and explain why salt is hard yet brittle.'),
    terms: [q('liên kết ion', 'ionic bond'), q('liên kết cộng hoá trị', 'covalent bond'), q('quy tắc octet', 'octet rule'), q('công thức Lewis', 'Lewis structure')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tech12h', verified: '2026-12-27', title: q('Liên kết cộng hoá trị, Hoá học 10', 'Covalent bonds, grade 10 chemistry (Vietnamese)'), url: 'https://www.youtube.com/watch?v=p-zQOukpnx4' },
      { kind: 'video', lang: 'en', source: 'London Jenks', verified: '2026-12-27', title: q('Độ âm điện và các loại liên kết (tiếng Anh)', 'Electronegativity and Chemical Bond Types'), url: 'https://www.youtube.com/watch?v=tbrDv_cc_fE' }
    ],
    steps: {
      hook: {
        scenario: q('Muối và đường đều là hạt trắng. Đường chảy ngay trên bếp ở khoảng 186 °C. Muối phải tới 801 °C mới chảy.', 'Salt and sugar are both white grains. Sugar melts on a stove at about 186 °C. Salt melts only at 801 °C.'),
        prompt: q('Vì sao muối khó chảy đến thế?', 'Why is salt so hard to melt?'),
        figure: { svg: figHook, alt: q('Mạng ion của muối và các phân tử đường rời nhau.', 'The ion lattice of salt and separate sugar molecules.') },
        options: [
          { text: q('Vì hạt muối to và nặng hơn', 'Salt grains are bigger and heavier') },
          { text: q('Vì hạt trong muối mang điện, hút nhau rất mạnh', 'Its particles are charged and pull hard') },
          { text: q('Vì muối không chứa nước', 'Salt contains no water') }
        ],
        answer: 1,
        reveal: q('Muối là một khối ion dương và âm xếp xen kẽ, mỗi ion bị hút từ mọi phía. Đường gồm các phân tử trung hoà, chỉ níu nhau nhẹ. Tất cả bắt đầu từ một câu hỏi: hai nguyên tử gặp nhau thì nhường hẳn hay góp chung electron?', 'Salt is a block of positive and negative ions in turn, each pulled from every side. Sugar is made of neutral molecules that cling lightly. It all starts with one question: when two atoms meet, do they hand over electrons or share them?')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-bonding/bond-lab',
        tasks: [
          { id: 'c10bo-t1', auto: true, text: q('Mở Chia hay nhường? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Share or give? Get 4 cases right on the first guess.') },
          { id: 'c10bo-t2', auto: true, text: q('Mở Đếm chấm electron. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Count the dots. Get 4 cases right on the first guess.') },
          { id: 'c10bo-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: hai bạn cùng cần một quyển sách, khi nào cho hẳn, khi nào dùng chung?', 'Answer for yourself, then tick: two friends need one book. When do you give it away, and when do you share?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ai được electron?', 'Who gets the electrons?'),
            items: [
              { svg: figOctet, alt: q('Sodium 1 chấm, chlorine 7 chấm, neon đủ 8 chấm.', 'Sodium has 1 dot, chlorine 7, neon a full 8.'), text: q('**Quy tắc octet**: khi liên kết, nguyên tử hướng tới 8 electron ngoài cùng như khí hiếm. Hydrogen chỉ cần 2.', 'The **octet rule**: when bonding, atoms head for 8 outer electrons like a noble gas. Hydrogen needs just 2.') },
              { svg: figZones, alt: q('Thang độ chênh: dưới 0,4 chia đều; tới 1,7 chia lệch; từ 1,7 nhường hẳn.', 'Scale of the gap: below 0.4 even, up to 1.7 uneven, from 1.7 handed over.'), text: q('Lấy hiệu hai độ âm điện. Nhỏ thì dùng chung đều, vừa thì dùng chung nhưng lệch, từ 1,7 trở lên thì nhường hẳn.', 'Take the gap in electronegativity. Small means even sharing, medium means uneven, and from 1.7 up the electron is handed over.') }
            ]
          },
          { type: 'check', question: mc('c10bo-c1', 'predict',
            q('Magnesium có độ âm điện 1,31, chlorine 3,16. Hai nguyên tố này liên kết theo kiểu nào?', 'Magnesium has an electronegativity of 1.31 and chlorine 3.16. How do they bond?'),
            [
              [q('Dùng chung đều nhau', 'They share evenly'), q('Hai số ấy có gần bằng nhau không?', 'Are the two numbers close?')],
              [q('Bằng liên kết ion', 'By ionic bonds'), q('Chênh 1,85: magnesium nhường electron cho hai chlorine.', 'A gap of 1.85: magnesium gives its electrons to two chlorines.'), true],
              [q('Dùng chung nhưng lệch', 'They share unevenly'), q('Hiệu của chúng nằm ở vùng nào trên thang?', 'Which zone of the scale is their gap in?')],
              [q('Không liên kết được', 'They cannot bond'), q('Magnesium dư 2 electron, mỗi chlorine thiếu 1. Có hợp nhau không?', 'Magnesium has 2 to spare and each chlorine needs 1. Do they suit each other?')]
            ],
            q('Công thức là MgCl₂, có trong nước biển và làm đậu phụ đông lại.', 'The formula is MgCl₂. It is in sea water and is used to set tofu.'),
            { svg: figC1, alt: q('Mg 1,31 và Cl 3,16 với dấu hỏi ở giữa.', 'Mg 1.31 and Cl 3.16 with a question mark between.') }) },
          {
            type: 'chain',
            title: q('Nhường hẳn: hợp chất ion', 'Handing over: ionic compounds'),
            items: [
              { svg: figGive, alt: q('Electron của sodium sang chlorine, tạo Na⁺ và Cl⁻.', 'The sodium electron moves to chlorine, making Na⁺ and Cl⁻.'), text: q('Sodium trao electron ngoài cùng cho chlorine. Cả hai đều đạt vỏ khí hiếm và mang điện trái dấu.', 'Sodium passes its outer electron to chlorine. Both reach a noble gas shell and carry opposite charges.') },
              { svg: figLattice, alt: q('Mạng ion dương và âm xếp xen kẽ.', 'A lattice of positive and negative ions in turn.'), text: q('Ion không đi từng đôi mà xếp thành **mạng tinh thể**. Quanh mỗi ion đều là ion trái dấu, nên khó tách ra.', 'Ions do not go in pairs but build a **crystal lattice**. Opposite ions surround each one, so they are very hard to separate.') },
              { svg: figBreak, alt: q('Hai lớp ion trượt đi, ion cùng dấu nằm cạnh nhau.', 'Two layers slip and like ions end up side by side.'), text: q('Đẩy lệch một lớp là các ion cùng dấu đứng cạnh nhau. Chúng đẩy nhau và tinh thể nứt ra: cứng nhưng **giòn**.', 'Push one layer aside and like ions face each other. They repel and the crystal cracks: hard but **brittle**.') }
            ]
          },
          { type: 'check', question: mc('c10bo-c2', 'explain',
            q('Đập búa vào dây đồng thì dây bẹp ra. Đập vào hạt muối thì hạt vỡ vụn. Vì sao muối vỡ?', 'Hammer a copper wire and it flattens. Hammer a grain of salt and it shatters. Why does salt shatter?'),
            [
              [q('Vì lực hút giữa các ion trong muối quá yếu', 'Because the pull between its ions is too weak'), q('Lực yếu thì muối có cần tới 801 °C mới chảy không?', 'If it were weak, would salt need 801 °C to melt?')],
              [q('Vì muối nhẹ hơn đồng', 'Because salt is lighter than copper'), q('Giấy còn nhẹ hơn nữa. Đập giấy có vỡ vụn không?', 'Paper is lighter still. Does it shatter?')],
              [q('Vì ion cùng dấu bị đẩy lại sát nhau', 'Because like ions are pushed together'), q('Lớp ion trượt đi một nấc là lực hút thành lực đẩy.', 'When a layer slips by one step, pull turns into push.'), true],
              [q('Vì búa làm các electron văng ra khỏi muối', 'Because the hammer knocks electrons out of the salt'), q('Búa có tách được electron khỏi ion không?', 'Can a hammer strip electrons from ions?')]
            ],
            q('Trong đồng, electron chạy tự do giữa các ion dương nên lớp trượt đi vẫn được giữ lại.', 'In copper, free electrons flow between the positive ions, so layers can slip and still hold.'),
            { svg: figC2, alt: q('Chiếc búa đập xuống mạng tinh thể muối.', 'A hammer striking a salt lattice.') }) },
          {
            type: 'chain',
            title: q('Góp chung: liên kết cộng hoá trị', 'Sharing: covalent bonds'),
            items: [
              { svg: figMulti, alt: q('H–H một vạch, O=O hai vạch, N≡N ba vạch.', 'H–H with one line, O=O with two, N≡N with three.'), text: q('Mỗi vạch là một cặp electron dùng chung. Thiếu bao nhiêu góp bấy nhiêu: có liên kết đơn, đôi và ba.', 'Each line is a shared pair. Atoms share as many as they lack: bonds are single, double or triple.') },
              { svg: figDative, alt: q('Cặp electron riêng của N trong NH₃ dùng chung với H⁺.', 'The lone pair of N in NH₃ is shared with H⁺.'), text: q('Đôi khi một bên góp cả cặp, gọi là liên kết **cho – nhận**. NH₃ dùng cặp riêng để giữ H⁺, thành NH₄⁺.', 'Sometimes one side supplies the whole pair: a **coordinate** bond. NH₃ uses its lone pair to hold H⁺ and becomes NH₄⁺.') },
              { svg: figSigma, alt: q('Hai orbital chạm đầu tạo σ; chạm hai bên tạo π.', 'Orbitals meeting head-on make σ; side by side they make π.'), text: q('Orbital chạm đầu nhau tạo liên kết **σ**, chắc hơn. Chạm bên sườn tạo **π**. Liên kết đôi gồm một σ, một π.', 'Orbitals meeting head-on make a strong **σ** bond. Side by side they make a weaker **π**. A double bond has one of each.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Vẽ công thức Lewis xong, con đếm quanh từng nguyên tử: cặp dùng chung tính cho cả hai bên. Phải đủ 8, riêng H đủ 2.', 'After drawing a Lewis structure, count around each atom. A shared pair counts for both sides. You need 8, or 2 for H.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Mạng ion bên trái, phân tử O₂ có liên kết đôi bên phải.', 'An ion lattice on the left and an O₂ molecule with a double bond on the right.') },
        keyPoints: [
          { svg: figZones, alt: q('Thang độ chênh độ âm điện.', 'The scale of electronegativity gaps.'), text: q('Chênh lệch độ âm điện cho biết loại liên kết.', 'The electronegativity gap tells the type of bond.') },
          { svg: figLattice, alt: q('Mạng tinh thể ion.', 'An ion lattice.'), text: q('Hợp chất ion: khó nóng chảy, cứng mà giòn.', 'Ionic compounds: hard to melt, hard yet brittle.') },
          { svg: figMulti, alt: q('Liên kết đơn, đôi, ba.', 'Single, double and triple bonds.'), text: q('Cộng hoá trị: góp chung cho đủ 8 electron.', 'Covalent: sharing until each has 8.') }
        ],
        links: [
          { lesson: 'c10-trends', note: q('Độ âm điện ở bài trước giờ quyết định loại liên kết.', 'The electronegativity of the last lesson now decides the bond.') },
          { lesson: 'c7-bonds', note: q('NaCl, H₂ và H₂O ở lớp 7 là ba ví dụ đầu tiên.', 'NaCl, H₂ and H₂O from grade 7 were your first examples.') }
        ]
      },
      practice: {
        questions: [
          mc('c10bo-p1', 'find-error',
            q('Thảo vẽ CO₂ là O–C–O với hai vạch đơn, mỗi oxygen có ba cặp electron riêng. Hình vẽ sai ở đâu?', 'Thao draws CO₂ as O–C–O with two single lines and three lone pairs on each oxygen. What is wrong with the drawing?'),
            [
              [q('Oxygen không bao giờ có cặp electron riêng', 'Oxygen never keeps any lone pairs of electrons'), q('Trong nước, oxygen có hai cặp riêng đấy.', 'In water, oxygen has two lone pairs.')],
              [q('Hai oxygen phải nối thẳng với nhau, carbon ở ngoài', 'The oxygens must be joined, with carbon outside'), q('Nguyên tử nào cần góp nhiều electron nhất? Nó thường ở giữa.', 'Which atom must share the most? It usually sits in the middle.')],
              [q('CO₂ phải là hợp chất ion', 'CO₂ must be ionic'), q('C 2,55 và O 3,44 chênh nhau bao nhiêu?', 'What is the gap between C at 2.55 and O at 3.44?')],
              [q('Carbon mới có 4 electron, chưa đủ 8', 'Carbon has just 4 electrons, not 8'), q('Hai vạch đơn là 4 electron. Phải là O=C=O.', 'Two single lines make 4 electrons. It should be O=C=O.'), true]
            ],
            q('Thấy carbon chưa đủ, con chuyển một cặp riêng của mỗi oxygen thành cặp dùng chung.', 'When carbon is short, turn one lone pair of each oxygen into a shared pair.'),
            { svg: figP1, alt: q('Hình vẽ sai: O–C–O với vạch đơn.', 'The wrong drawing: O–C–O with single lines.') }),
          mc('c10bo-p2', 'what-if',
            q('MgO có mạng tinh thể giống NaCl, nhưng ion mang điện 2+ và 2−. NaCl chảy ở 801 °C. MgO chảy ở khoảng nào?', 'MgO has the same lattice as NaCl, but its ions are 2+ and 2−. NaCl melts at 801 °C. Where does MgO melt?'),
            [
              [q('Gần như bằng NaCl, vì mạng giống nhau', 'About the same as NaCl, as the lattice is alike'), q('Cách xếp giống nhau. Điện tích của ion có giống không?', 'The pattern is alike. Are the charges alike?')],
              [q('Thấp hơn, vì ion Mg²⁺ nhỏ hơn Na⁺', 'Lower, as Mg²⁺ is smaller than Na⁺'), q('Ion nhỏ thì đứng gần nhau hơn. Lực hút mạnh lên hay yếu đi?', 'Smaller ions sit closer. Does the pull get stronger or weaker?')],
              [q('Cao hơn nhiều, trên 2\u00a0000 °C', 'Far higher, above 2,000 °C'), q('Điện tích gấp đôi ở cả hai bên, lực hút tăng khoảng bốn lần.', 'Doubling both charges makes the pull about four times as strong.'), true],
              [q('Không bao giờ chảy', 'It never melts'), q('Nóng tới một mức nào đó thì mọi mạng ion đều rã ra.', 'At some temperature, any ion lattice falls apart.')]
            ],
            q('MgO chảy ở khoảng 2\u00a0850 °C, nên người ta dùng nó làm gạch lót lò luyện thép.', 'MgO melts at about 2,850 °C, so it is made into bricks that line steel furnaces.'),
            { svg: figP2, alt: q('Hai mạng giống nhau: Na⁺ Cl⁻ và Mg²⁺ O²⁻.', 'Two equal lattices: Na⁺ Cl⁻ and Mg²⁺ O²⁻.') }),
          mc('c10bo-p3', 'explain',
            q('Ở nhiệt độ phòng, O₂ và CO₂ là chất khí, còn mọi loại muối đều là chất rắn. Vì sao?', 'At room temperature O₂ and CO₂ are gases, while every salt is a solid. Why?'),
            [
              [q('Vì liên kết trong phân tử O₂ rất yếu', 'Because the bonds inside O₂ are very weak'), q('Khi O₂ bay hơi, hai nguyên tử O có tách nhau ra không?', 'When O₂ is a gas, have its two atoms come apart?')],
              [q('Vì các phân tử chỉ hút nhau rất nhẹ', 'Because the molecules attract each other only lightly'), q('Liên kết trong phân tử thì bền, nhưng giữa các phân tử gần như không có gì níu.', 'Bonds inside are strong, but almost nothing holds one molecule to another.'), true],
              [q('Vì oxygen là phi kim', 'Because oxygen is a nonmetal'), q('Kim cương cũng là phi kim, mà cứng nhất.', 'Diamond is a nonmetal too, and the hardest of all.')],
              [q('Vì muối nặng nên bị trọng lực kéo dính chặt vào nhau', 'Because salt is heavy, so gravity pulls it tightly together'), q('Trọng lực giữa hai hạt nhỏ gần như bằng 0. Lực nào giữ các ion?', 'Gravity between tiny grains is almost 0. Which force holds ions?')]
            ],
            q('Bài sau nói kĩ về những lực nhẹ giữa các phân tử ấy.', 'The next lesson is about those light forces between molecules.'),
            { svg: figP3, alt: q('Ba phân tử O₂ xa nhau và mạng tinh thể NaCl.', 'Three O₂ molecules far apart and a lattice of NaCl.') }),
          {
            id: 'c10bo-p4', type: 'numeric', kind: 'compute',
            prompt: q('Khí gas có propane C₃H₈: ba carbon nối thành chuỗi, mọi liên kết đều đơn. Phân tử có tất cả bao nhiêu cặp electron dùng chung?', 'Cooking gas contains propane, C₃H₈: three carbons in a chain, all bonds single. How many shared pairs does the molecule have in all?'),
            figure: { svg: figP4, alt: q('Ba C thành hàng và tám H xung quanh, chưa vẽ vạch.', 'Three C in a row with eight H around, no lines drawn.') },
            answer: 10, tolerance: 0, unit: q('cặp', 'pairs'),
            commonErrors: [
              { value: 20, feedback: q('Đó là số electron. Mỗi cặp có hai electron.', 'That is the number of electrons. A pair has two.') },
              { value: 8, feedback: q('Con mới đếm các vạch C–H. Các carbon nối với nhau bằng gì?', 'You counted just the C–H lines. What joins the carbons?') }
            ],
            wrongFeedback: q('Vẽ vạch cho từng H, rồi vẽ vạch giữa các C, đếm lại.', 'Draw a line for each H, then lines between the C atoms, and count again.'),
            hint: q('Mỗi C góp 4 electron, mỗi H góp 1. Cộng hết rồi chia đôi.', 'Each C shares 4 electrons and each H shares 1. Add up, then halve.'),
            explain: q('(3 × 4 + 8 × 1) : 2 = 10, gồm 8 vạch C–H và 2 vạch C–C.', '(3 × 4 + 8 × 1) : 2 = 10: 8 lines C–H and 2 lines C–C.')
          },
          {
            id: 'c10bo-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp các liên kết theo độ phân cực (độ lệch của đôi electron), từ ít tới nhiều.', 'Order the bonds by polarity (how unevenly the pair is shared), least first.'),
            figure: { svg: figP5, alt: q('Độ âm điện: H 2,2; I 2,66; Br 2,96; Cl 3,16; F 3,98.', 'Electronegativity: H 2.2, I 2.66, Br 2.96, Cl 3.16, F 3.98.') },
            items: [
              { text: q('H–I', 'H–I') },
              { text: q('H–Br', 'H–Br') },
              { text: q('H–Cl', 'H–Cl') },
              { text: q('H–F', 'H–F') }
            ],
            wrongFeedback: q('Lấy độ âm điện của nguyên tử kia trừ đi 2,2.', 'Take 2.2 from the electronegativity of the other atom.'),
            hint: q('Bên kia hút càng mạnh, đôi electron càng lệch xa hydrogen.', 'The harder the other side pulls, the farther the pair leans from hydrogen.'),
            explain: q('Độ chênh lần lượt là 0,46; 0,76; 0,96 và 1,78.', 'The gaps are 0.46, 0.76, 0.96 and 1.78 in turn.')
          },
          mc('c10bo-p6', 'compute',
            q('Kim loại X tạo ion X³⁺. Oxide của nó gồm X³⁺ và O²⁻, mỗi đơn vị công thức nặng 102 amu (O = 16). Nguyên tử khối của X là bao nhiêu?', 'Metal X forms the ion X³⁺. Its oxide is made of X³⁺ and O²⁻, and one formula unit is 102 amu (O = 16). What is the atomic mass of X?'),
            [
              [q('27 amu', '27 amu'), q('X₂O₃: (102 − 3 × 16) : 2.', 'X₂O₃: (102 − 3 × 16) : 2.'), true],
              [q('54 amu', '54 amu'), q('Trong công thức có mấy nguyên tử X?', 'How many X atoms are in the formula?')],
              [q('86 amu', '86 amu'), q('Một O²⁻ có bù hết một X³⁺ không?', 'Does one O²⁻ balance one X³⁺?')],
              [q('35 amu', '35 amu'), q('Con ghép hai O với hai X. Kiểm lại tổng điện tích.', 'You matched two O with two X. Check the total charge.')]
            ],
            q('Đó là aluminium. Đá ruby và sapphire cũng là oxide này, lẫn chút kim loại khác tạo màu.', 'It is aluminium. Ruby and sapphire are this oxide too, coloured by traces of other metals.'),
            { svg: figP6, alt: q('X³⁺ và O²⁻ ghép thành X₂O₃ nặng 102.', 'X³⁺ and O²⁻ join into X₂O₃ of mass 102.') })
        ]
      },
      apply: {
        intro: q('Mũi khoan kim cương, phân đạm cho lúa, nước biển dẫn điện: tất cả đều do cách electron được chia.', 'Diamond drills, nitrogen for rice, sea water that conducts: all come down to how electrons are shared out.'),
        questions: [
          mc('c10bo-a1', 'real-world',
            q('Mũi khoan đá gắn kim cương. Trong kim cương, mỗi carbon nối với bốn carbon khác, cứ thế khắp viên. Vì sao kim cương cứng nhất?', 'Rock drills are tipped with diamond. In diamond each carbon is bonded to four others, right through the stone. Why is it so hard?'),
            [
              [q('Muốn phá phải bẻ rất nhiều liên kết bền cùng lúc', 'You must break a great many strong bonds at once'), q('Cả viên giống như một phân tử khổng lồ.', 'The whole stone is like one giant molecule.'), true],
              [q('Vì carbon là nguyên tố nặng nhất', 'Because carbon is the heaviest element'), q('Carbon chỉ nặng 12 amu. So với sắt thì sao?', 'Carbon is only 12 amu. How does iron compare?')],
              [q('Vì các ion trong đó hút nhau rất mạnh', 'Because the ions in it pull each other hard'), q('Toàn carbon với nhau, độ chênh độ âm điện bằng bao nhiêu?', 'It is carbon with carbon. What is the electronegativity gap?')],
              [q('Vì nó trong suốt nên không có chỗ hở', 'Because it is clear, so it has no gaps'), q('Kính cũng trong suốt mà vỡ được.', 'Glass is clear too, and it breaks.')]
            ],
            q('Than chì cũng chỉ có carbon, nhưng nối thành từng tấm rời nên mềm, viết được lên giấy.', 'Graphite is also pure carbon, but in loose sheets, so it is soft enough to write with.'),
            { svg: figA1, alt: q('Mạng các nguyên tử carbon nối với nhau khắp nơi.', 'A net of carbon atoms bonded together everywhere.') }),
          mc('c10bo-a2', 'connect',
            q('Không khí có 78% là N₂, vậy mà lúa vẫn thiếu đạm nếu không bón phân. Dựa vào công thức Lewis của N₂, vì sao?', 'Air is 78% N₂, yet rice runs short of nitrogen without fertiliser. Look at the Lewis structure of N₂. Why?'),
            [
              [q('N₂ là chất độc với cây', 'N₂ is poisonous to plants'), q('Cây sống giữa không khí đầy N₂ cả đời.', 'Plants live in air full of N₂ all their lives.')],
              [q('N₂ nặng nên chìm hết xuống dưới đất', 'N₂ is heavy, so it all sinks into the ground'), q('Nếu vậy thì rễ cây càng dễ lấy chứ?', 'Would that not make it easier for roots?')],
              [q('Lá lúa không có lỗ để khí đi vào', 'Rice leaves have no holes for gas to enter'), q('Lá vẫn hút CO₂ vào bằng đường nào?', 'How do leaves take in CO₂ then?')],
              [q('Liên kết ba quá bền, cây không bẻ nổi', 'The triple bond is too strong for plants to break'), q('Phải nhờ vi khuẩn, tia sét hoặc nhà máy phân bón.', 'It takes bacteria, lightning or a fertiliser factory.'), true]
            ],
            q('Rễ cây họ đậu nuôi những vi khuẩn bẻ được N₂. Vì thế nhà nông hay trồng đậu xen với lúa.', 'Bean roots house bacteria that can split N₂. That is why farmers grow beans in turn with rice.'),
            { svg: figA2, alt: q('Phân tử N₂ có liên kết ba, bên cạnh là một cây non.', 'An N₂ molecule with a triple bond beside a young plant.') }),
          {
            id: 'c10bo-a3', type: 'open', kind: 'explain',
            prompt: q('Nước muối dẫn điện tốt, nước đường gần như không dẫn. Con hãy giải thích bằng loại hạt có trong mỗi cốc.', 'Salt water conducts electricity well; sugar water hardly does. Explain this by the kind of particle in each cup.'),
            figure: { svg: figA3, alt: q('Cốc nước muối có các ion dương và âm; cốc nước đường có các phân tử trung hoà.', 'A cup of salt water with positive and negative ions; a cup of sugar water with neutral molecules.') },
            points: [
              q('Muối tan ra thành ion dương và ion âm.', 'Salt dissolves into positive and negative ions.'),
              q('Ion chuyển động được nên mang điện đi trong nước.', 'The ions can move, so they carry charge through the water.'),
              q('Đường tan thành phân tử trung hoà, không mang điện.', 'Sugar dissolves into neutral molecules with no charge.')
            ],
            model: q('Muối là hợp chất ion. Khi tan, Na⁺ và Cl⁻ rời nhau và chạy được trong nước, mang điện từ cực này sang cực kia. Đường gồm các phân tử cộng hoá trị. Khi tan, chúng vẫn là phân tử trung hoà nên không mang điện đi được.', 'Salt is ionic. As it dissolves, Na⁺ and Cl⁻ come apart and move through the water, carrying charge from one end to the other. Sugar is made of covalent molecules. Dissolved, they are still neutral, so they carry no charge.'),
            explain: q('Vì vậy không bao giờ chạm vào đồ điện khi tay ướt: nước máy và mồ hôi đều có ion.', 'So never touch electrical things with wet hands: tap water and sweat both contain ions.')
          }
        ],
        mission: q('Dùng đất nặn làm nguyên tử, tăm làm vạch, dựng H₂O, NH₃, CH₄ và CO₂. Kiểm lại: mỗi C bốn tăm, mỗi N ba, mỗi O hai, mỗi H một.', 'Use clay for atoms and toothpicks for lines to build H₂O, NH₃, CH₄ and CO₂. Check: each C has four picks, each N three, each O two, each H one.')
      },
      review: {
        cards: [
          { id: 'c10bo-r1', front: q('Quy tắc octet nói gì?', 'What does the octet rule say?'), back: q('Khi liên kết, nguyên tử hướng tới 8 electron ngoài cùng như khí hiếm.', 'When bonding, atoms head for 8 outer electrons like a noble gas.') },
          { id: 'c10bo-r2', front: q('Khi nào hai nguyên tử tạo liên kết ion?', 'When do two atoms form an ionic bond?'), back: q('Khi độ âm điện chênh nhau từ khoảng 1,7 trở lên.', 'When their electronegativities differ by about 1.7 or more.') },
          { id: 'c10bo-r3', front: q('Vì sao tinh thể ion giòn?', 'Why are ionic crystals brittle?'), back: q('Lớp trượt đi thì ion cùng dấu gặp nhau và đẩy nhau.', 'When a layer slips, like ions meet and repel.') },
          { id: 'c10bo-r4', front: q('Một vạch trong công thức Lewis là gì?', 'What is one line in a Lewis structure?'), back: q('Một cặp electron dùng chung.', 'One shared pair of electrons.') },
          { id: 'c10bo-r5', front: q('Liên kết σ và π khác nhau thế nào?', 'How do σ and π bonds differ?'), back: q('σ do orbital chạm đầu, chắc hơn; π do chạm bên sườn, yếu hơn.', 'In σ the orbitals meet head-on and hold better; in π they meet side by side.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
