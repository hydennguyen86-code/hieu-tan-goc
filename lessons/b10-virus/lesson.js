/* Lesson: b10-virus — Virus: nhân lên và phòng chống (Sinh học 10, Chương 7, Bài 24–25). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-virus/cycle-lab'].model, D = M.draw;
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
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  var virus = M.virus, TEAL = '#0e7490';
  function cell(x, y, rx, ry, c, dash) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + (ry || rx) + '" fill="' + (c || '#ecfeff') + '" stroke="' + TEAL + '" stroke-width="4"' + (dash ? ' stroke-dasharray="20 12"' : '') + '/>'; }
  function rna(x, y, k) { return path('M' + x + ',' + y + ' q' + 8 * k + ',' + -18 * k + ' ' + 16 * k + ',0 q' + 8 * k + ',' + 18 * k + ' ' + 16 * k + ',0', '#1d4ed8', 5); }
  function jab(x, y) { return '<rect x="' + x + '" y="' + y + '" width="54" height="18" rx="4" fill="#e0f2fe" stroke="' + INK + '" stroke-width="2.5"/>' + path('M' + (x + 54) + ',' + (y + 9) + ' h26 M' + (x - 14) + ',' + (y + 9) + ' h14 M' + (x - 14) + ',' + y + ' v18', INK, 3); }
  function person(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + (c || '#fde68a') + '" stroke="' + INK + '" stroke-width="2.5"/><path d="M' + (x - 20) + ',' + (y + 42) + ' q0,-26 20,-26 q20,0 20,26 Z" fill="' + (c || '#fde68a') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }

  var figHook = card(jab(34, 22) + jab(34, 52) + jab(34, 82) + big(146, 72, '…', INK, 30) + jab(254, 38) + jab(254, 72) + lab(100, 134, 'cúm: mỗi năm', 'flu: every year', RED) + lab(296, 134, 'sởi: hai mũi', 'measles: twice', GREEN), 170);

  /* learning part 1 */
  var figParts = card(virus(96, 74, 38) + go(232, 40, 142, 48, INK) + go(214, 104, 118, 78, INK) + lab(306, 40, 'vỏ và gai', 'coat, spikes', RED) + lab(300, 118, 'DNA hay RNA', 'DNA or RNA', '#1d4ed8'), 156);
  var figLock = card(path('M20,116 H150 v-26 l14,14 l14,-14 v26 H250 v-20 h32 v20 H380', TEAL, 7) + '<path d="M152,30 h24 v34 l-12,14 l-12,-14 Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="2.5"/>' + virus(164, 24, 13) + virus(266, 44, 13) + path('M252,66 l28,28 M280,66 l-28,28', RED, 6) + lab(94, 146, 'thụ thể khớp', 'receptor fits', GREEN) + lab(300, 146, 'không khớp', 'no fit', RED), 182);
  var figFive = card(cell(200, 86, 186, 56) + virus(48, 22, 11) + big(86, 28, '1', RED, 24) + go(48, 38, 66, 64, INK) + rna(74, 88, 1) + big(92, 120, '2', RED, 24) + dot(156, 74, 7, '#fca5a5') + dot(174, 90, 7, '#fca5a5') + rna(148, 104, 0.8) + big(200, 84, '3', RED, 24) + virus(250, 86, 13) + big(286, 96, '4', RED, 24) + go(320, 74, 344, 38, INK) + virus(352, 20, 11) + big(320, 28, '5', RED, 24), 150);

  /* learning part 2 */
  var figExit = card(cell(90, 68, 62, 50, '#ecfeff', true) + virus(66, 56, 11) + virus(104, 48, 11) + virus(92, 88, 11) + virus(156, 30, 11) + cell(296, 74, 60, 44) + virus(296, 20, 12) + virus(280, 80, 11) + path('M278,34 q0,-28 18,-28 q18,0 18,28', TEAL, 4) + lab(90, 146, 'phá vỡ', 'burst', RED) + lab(296, 146, 'nảy chồi', 'budding', '#1d4ed8'), 182);
  var figSleep = card(cell(130, 72, 110, 58) + path('M50,72 h160', '#94a3b8', 9) + path('M112,72 h42', RED, 9) + lab(320, 60, 'DNA virus', 'virus DNA', RED) + go(246, 54, 160, 66, RED), 144);
  var figHiv = card(virus(46, 62, 16) + go(74, 62, 108, 62, INK) + cell(156, 62, 36, 36, '#ddd6fe') + big(156, 72, 'T', '#6d28d9', 32) + go(200, 62, 236, 62, INK) + cell(284, 62, 36, 36, '#f1f5f9', true) + big(284, 72, 'T', '#94a3b8', 32) + lab(156, 128, 'chỉ huy', 'commander', '#6d28d9') + lab(288, 128, 'chết dần', 'dying off', RED), 164);

  /* learning part 3 */
  var figMut = card(virus(46, 60, 18, '#fca5a5') + go(76, 60, 104, 60, INK) + virus(136, 60, 18, '#fdba74') + go(166, 60, 194, 60, INK) + virus(226, 60, 18, '#fde047') + go(256, 60, 284, 60, INK) + virus(320, 60, 18, '#c4b5fd') + lab(190, 122, 'chép sai, đổi áo', 'copy slips, new coat', RED), 158);
  var figVac = card(jab(30, 50) + go(118, 60, 152, 60, INK) + path('M176,82 V60 L160,42 M176,60 L192,42 M222,82 V60 L206,42 M222,60 L238,42', '#7c3aed', 6) + go(252, 60, 284, 60, INK) + virus(330, 60, 18, '#e5e7eb') + path('M330,28 l-8,-12 M330,28 l8,-12 M330,92 l-8,12 M330,92 l8,12', '#7c3aed', 5) + lab(200, 122, 'kháng thể', 'antibodies', '#7c3aed'), 158);

  /* questions */
  var figC1 = card(tile(60, 40, 280, 84, '#fef9c3') + [[100, 66], [150, 98], [196, 64], [250, 96], [300, 70]].map(function (p) { return virus(p[0], p[1], 10); }).join('') + lab(200, 148, 'chỉ có đường và nước', 'just sugar and water'), 184);
  var figC2 = card('<path d="M40,66 q30,-28 56,-10 q26,-18 56,10 q-56,54 -112,0 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>' + dot(128, 50, 6, '#fef3c7') + dot(138, 58, 6, '#fef3c7') + dot(126, 62, 5, '#fef3c7') + go(178, 62, 226, 62, INK) + '<circle cx="300" cy="62" r="34" fill="none" stroke="' + INK + '" stroke-width="4"/>' + path('M320,34 a34,34 0 0 1 14,30 l10,-8 M334,64 l-12,-8', INK, 4) + lab(96, 126, 'rộp môi', 'a cold sore', RED) + lab(292, 126, 'tái đi tái lại', 'comes back'), 162);
  var figP1 = card(person(80, 40, '#fecaca') + jab(140, 58) + big(262, 82, '?', RED, 42) + virus(330, 64, 18) + lab(80, 112, 'đang ốm', 'already ill', RED), 148);
  var figP2 = card(path('M20,100 H90 v-24 l14,14 l14,-14 v24 H180', TEAL, 7) + path('M220,100 H380', TEAL, 7) + virus(104, 40, 15) + virus(300, 50, 15) + lab(100, 132, 'người thường', 'most people') + lab(300, 132, 'không thụ thể', 'no receptor', GREEN), 168);
  var figP3 = card(person(60, 34) + '<path d="M50,24 q10,-14 20,0" fill="none" stroke="' + INK + '" stroke-width="3"/>' + path('M110,110 H330', '#cbd5e1', 12) + path('M110,110 H190', RED, 12) + virus(196, 110, 12) + '<path d="M326,86 q-6,-40 26,-40 q34,2 26,40 Z" fill="#fbcfe8" stroke="' + INK + '" stroke-width="3"/>' + lab(230, 66, 'vài tuần', 'weeks', RED) + lab(110, 146, 'vết cắn', 'the bite') + lab(346, 146, 'não', 'brain'), 182);
  var figP4 = card(big(56, 72, '50', INK, 34) + cell(56, 106, 22, 15) + go(94, 66, 128, 66, INK) + big(190, 72, '× 100', RED, 32) + go(250, 66, 284, 66, INK) + big(338, 72, '1/20', '#1d4ed8', 32) + lab(318, 108, 'gặp tế bào', 'meet a cell', '#1d4ed8'), 146);
  function step(x, l, inner) { return tile(x - 45, 14, 90, 106, '#f8fafc') + big(x, 146, l, INK, 27) + path('M' + (x - 45) + ',52 h90', TEAL, 5) + inner; }
  var figP5 = card(step(54, 'A', dot(38, 76, 7, '#fca5a5') + dot(60, 70, 7, '#fca5a5') + dot(76, 84, 7, '#fca5a5') + rna(32, 104, 0.9)) + step(151, 'B', virus(151, 34, 10)) + step(248, 'C', virus(230, 32, 9) + virus(266, 32, 9) + virus(248, 84, 10)) + step(345, 'D', path('M333,30 h24', '#b91c1c', 4) + rna(329, 82, 1)), 162);
  var figP6 = card(person(46, 44, '#fca5a5') + go(80, 64, 116, 64, INK) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(function (i) { return dot(150 + (i % 5) * 32, 34 + (i / 5 | 0) * 34, 12, '#fde68a'); }).join('') + big(350, 62, '80%', GREEN, 28) + lab(336, 142, 'đã tiêm', 'jabbed', GREEN), 178);
  var figA1 = card(virus(76, 66, 26) + go(116, 66, 160, 66, INK) + [[186, 40], [206, 62], [184, 88], [214, 96], [222, 38]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="12" fill="#e0f2fe" fill-opacity="0.8" stroke="#0284c7" stroke-width="2.5"/>'; }).join('') + go(246, 66, 286, 66, INK) + path('M306,48 q16,-14 30,-4 M352,56 q14,18 0,34 M330,98 q-22,2 -28,-18', '#b91c1c', 5) + rna(318, 74, 0.8) + lab(200, 142, 'xà phòng', 'soap', '#0284c7'), 178);
  var figA2 = card(virus(86, 60, 26) + tile(224, 22, 120, 70, '#1e293b') + '<rect x="270" y="92" width="28" height="14" fill="#64748b"/><rect x="246" y="106" width="76" height="8" fill="#64748b"/>' + path('M250,44 l14,12 l-14,12 M274,70 h24', '#4ade80', 5) + lab(86, 132, 'virus cúm', 'flu virus', RED) + lab(284, 144, 'virus máy tính', 'computer virus'), 180);
  var figA3 = card(person(80, 36, '#fde68a') + person(140, 36, '#fca5a5') + person(200, 36, '#bbf7d0') + path('M100,72 h20 M160,72 h20', INK, 5) + lab(140, 112, 'chơi, ăn chung', 'play, eat together', GREEN) + '<path d="M326,20 q30,44 0,62 q-30,-18 0,-62 Z" fill="#dc2626" stroke="' + INK + '" stroke-width="3"/>' + lab(326, 112, 'máu', 'blood', RED), 148);
  var figSummary = card(virus(60, 60, 18) + go(88, 60, 126, 60, INK) + cell(196, 60, 60, 44) + rna(150, 62, 0.8) + virus(214, 60, 12) + go(264, 60, 300, 60, INK) + virus(330, 34, 12) + virus(366, 60, 12) + virus(330, 88, 12) + lab(196, 130, 'mượn xưởng tế bào', 'borrows the cell', TEAL), 166);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-virus',
    version: 1,
    minutes: 40,
    summary: q('Con kể được năm bước virus nhân lên, biết thuốc và vaccine chặn ở đâu, và hiểu đúng về HIV.', 'Tell the five steps by which a virus multiplies, see where drugs and vaccines block it, and get HIV right.'),
    terms: [q('thụ thể', 'receptor'), q('chu trình nhân lên', 'replication cycle'), q('biến thể', 'variant'), q('kháng thể', 'antibody')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kênh chia sẻ kiến thức Sinh học THPT', verified: '2026-12-27', title: q('Khái niệm, cấu tạo và chu trình nhân lên của virus', 'Viruses: what they are and how they multiply (Vietnamese)'), url: 'https://www.youtube.com/watch?v=QfdT8kUMKaQ' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Virus (tiếng Anh)', 'Viruses (Updated)'), url: 'https://www.youtube.com/watch?v=8FqlTslU22s' }
    ],
    steps: {
      hook: {
        scenario: q('Tiêm hai mũi vaccine sởi thì gần như yên tâm cả đời. Còn vaccine cúm thì năm nào bác sĩ cũng khuyên tiêm lại.', 'Two measles jabs protect you for almost your whole life. But doctors advise a flu jab again every single year.'),
        prompt: q('Vì sao vaccine cúm phải tiêm lại mỗi năm?', 'Why must the flu jab be repeated every year?'),
        figure: { svg: figHook, alt: q('Cúm: nhiều mũi tiêm; sởi: hai mũi.', 'Flu: many jabs; measles: two.') },
        options: [
          { text: q('Thuốc cúm làm kém nên mau hết hạn', 'Flu vaccine is badly made and goes off') },
          { text: q('Virus cúm thay áo liên tục', 'The flu virus keeps changing its coat') },
          { text: q('Cơ thể quên mất bệnh cúm sau một mùa đông', 'The body forgets flu after one winter') }
        ],
        answer: 1,
        reveal: q('Vaccine dạy cơ thể nhận mặt virus qua các gai trên áo của nó. Áo virus sởi hầu như không đổi. Virus cúm chép gene rất ẩu, mỗi mùa lại có một chiếc áo hơi khác, nên cơ thể phải học lại. Để hiểu vì sao, ta theo một con virus chui vào tế bào.', 'A vaccine teaches your body to know a virus by the spikes on its coat. The measles coat hardly changes. The flu virus copies its genes carelessly, so each season its coat is slightly new and the body must learn again. To see why, let us follow one virus into a cell.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-virus/cycle-lab',
        tasks: [
          { id: 'b10vi-t1', auto: true, text: q('Mở Một thành mấy? Đoán đúng ngay lần đầu ở 4 câu.', 'Open One becomes how many? Get 4 cases right on the first guess.') },
          { id: 'b10vi-t2', auto: true, text: q('Mở Thuốc chặn ở đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does the drug block? Get 4 cases right on the first guess.') },
          { id: 'b10vi-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: virus không ăn, không thở, không lớn lên. Con có gọi nó là sinh vật không?', 'Answer for yourself, then tick: a virus does not eat, breathe or grow. Would you call it alive?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vào tế bào và chiếm xưởng', 'Getting in and taking over'),
            items: [
              { svg: figParts, alt: q('Virus có vỏ với gai, bên trong là DNA hoặc RNA.', 'A virus has a coat with spikes and DNA or RNA inside.'), text: q('Virus chỉ là một bản lệnh bọc trong vỏ protein. Vài loại khoác thêm **vỏ ngoài** bằng lipid lấy từ tế bào.', 'A virus is just a set of orders in a protein coat. Some wear an extra lipid **envelope** taken from a cell.') },
              { svg: figLock, alt: q('Gai khớp thụ thể thì bám; không khớp thì trượt.', 'If the spike fits the receptor it holds; if not it slips off.'), text: q('Gai phải khớp **thụ thể** trên mặt tế bào. Vì vậy virus cúm vào phổi, virus viêm gan vào gan.', 'A spike must fit a **receptor** on the cell. So flu enters the airways and hepatitis enters the liver.') },
              { svg: figFive, alt: q('Năm bước đánh số từ lúc bám tới lúc thoát.', 'Five numbered steps from holding on to leaving.'), text: q('Năm bước: 1 **bám**, 2 **vào**, 3 **làm phụ tùng**, 4 **ráp**, 5 **thoát**. Bước 3 mượn ribosome, ATP của tế bào.', 'Five steps: 1 **attach**, 2 **enter**, 3 **make parts**, 4 **assemble**, 5 **release**. Step 3 uses the cell’s ribosomes and ATP.') }
            ]
          },
          { type: 'check', question: mc('b10vi-c1', 'predict',
            q('Thả virus vào đĩa có đủ đường, muối khoáng và nước, để ấm một ngày. Trong đĩa không có tế bào nào. Số virus sẽ ra sao?', 'Put viruses in a dish with sugar, minerals and water, and keep it warm for a day. There are no cells in the dish. What happens to their number?'),
            [
              [q('Tăng gấp đôi cứ mỗi giờ', 'It doubles every hour'), q('Đó là vi khuẩn. Virus có tự chia đôi được không?', 'That is bacteria. Can a virus split itself?')],
              [q('Không thêm được con nào', 'Not a single one is added'), q('Không có ribosome và ATP của tế bào thì bản lệnh nằm im.', 'Without a cell’s ribosomes and ATP, orders just lie there.'), true],
              [q('Virus lớn lên thành vi khuẩn', 'They grow into bacteria'), q('Thêm đường thì cái vỏ protein có thành tế bào được không?', 'Can sugar turn a protein coat into a cell?')],
              [q('Virus ăn hết đường rồi mới chết', 'They eat all the sugar, then die'), q('Virus có enzyme để hô hấp không?', 'Has a virus the enzymes for respiration?')]
            ],
            q('Vì vậy muốn nuôi virus làm vaccine, người ta phải nuôi trong trứng gà hoặc trong tế bào.', 'That is why viruses for vaccines are grown in hens’ eggs or in cells.'),
            { svg: figC1, alt: q('Đĩa chỉ có đường, nước và vài virus.', 'A dish with just sugar, water and a few viruses.') }) },
          {
            type: 'chain',
            title: q('Ra ồn ào hay nằm im', 'A noisy exit or a quiet stay'),
            items: [
              { svg: figExit, alt: q('Một tế bào vỡ tung; một tế bào có virus nảy chồi.', 'One cell bursts; from another a virus buds.'), text: q('Có loại **phá vỡ** tế bào để ra ồ ạt. Có loại **nảy chồi**, mang theo một mảnh màng làm áo.', 'Some **burst** the cell and pour out. Others **bud** off, taking a piece of membrane as a coat.') },
              { svg: figSleep, alt: q('Đoạn DNA virus nằm chen trong DNA tế bào.', 'A stretch of virus DNA sits inside the cell’s DNA.'), text: q('Có loại chèn gene vào DNA tế bào rồi **ngủ yên**. Tế bào chia thì gene virus cũng được chép theo.', 'Some slip their genes into the cell’s DNA and **sleep**. When the cell divides, the virus genes are copied too.') },
              { svg: figHiv, alt: q('HIV vào tế bào T chỉ huy, tế bào T chết dần.', 'HIV enters commander T cells, which slowly die off.'), text: q('**HIV** nhắm vào tế bào T, bên chỉ huy hệ miễn dịch. Mất chúng thì bệnh nhẹ cũng thành nặng: **AIDS**.', '**HIV** targets T cells, the commanders of immunity. Once they are lost, even mild illness turns serious: **AIDS**.') }
            ]
          },
          { type: 'check', question: mc('b10vi-c2', 'explain',
            q('Vết rộp ở môi do virus herpes đã lành hẳn. Vài tháng sau, đợt thi mệt mỏi, nó lại mọc đúng chỗ cũ. Vì sao?', 'A cold sore on the lip, caused by a herpes virus, has healed. Months later, during tiring exams, it returns in the same spot. Why?'),
            [
              [q('Vì lúc thi con lại bị lây từ một người khác', 'Because you caught it again from someone during exams'), q('Lây mới thì sao lần nào cũng đúng chỗ cũ?', 'Would a new infection hit the same spot each time?')],
              [q('Vì sách vở có chứa virus', 'Because books carry the virus'), q('Ngoài tế bào thì virus sống được bao lâu?', 'How long does a virus last outside a cell?')],
              [q('Vì virus nằm im trong tế bào thần kinh', 'Because it was sleeping in nerve cells'), q('Khi miễn dịch yếu đi, nó thức dậy đi ra môi.', 'When immunity is low it wakes and travels to the lip.'), true],
              [q('Vì da ở môi không bao giờ thay tế bào mới', 'Because lip skin never makes any new cells'), q('Nếu vậy thì lúc đầu vết rộp có lành được không?', 'Then how did the sore heal at first?')]
            ],
            q('Thuỷ đậu cũng vậy: khỏi rồi virus vẫn ngủ, mấy chục năm sau có thể gây bệnh zona.', 'Chickenpox does this too: it sleeps on, and decades later may cause shingles.'),
            { svg: figC2, alt: q('Môi có vết rộp, lành rồi lại mọc.', 'A lip with a cold sore that heals and returns.') }) },
          {
            type: 'chain',
            title: q('Chúng đổi áo, ta học mặt', 'They change coats, we learn faces'),
            items: [
              { svg: figMut, alt: q('Virus đổi màu áo qua từng lần chép.', 'A virus changes coat colour with each copy.'), text: q('Virus RNA chép gene mà không soát lỗi. Lỗi tích lại thành **biến thể**, áo khác đi một chút.', 'RNA viruses copy their genes without checking. Slips add up to a **variant** with a slightly different coat.') },
              { svg: figVac, alt: q('Tiêm vaccine, có kháng thể, kháng thể khoá virus.', 'A jab gives antibodies, which lock the virus.'), text: q('**Vaccine** cho cơ thể xem trước chiếc gai, không kèm virus sống khoẻ. Khi virus thật tới, **kháng thể** đã sẵn sàng.', 'A **vaccine** shows the body the spike in advance, without the full-strength virus. When the real one comes, **antibodies** are ready.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('HIV lây qua máu, quan hệ tình dục và từ mẹ sang con. Bắt tay, ăn chung, muỗi đốt đều không lây.', 'HIV spreads by blood, by sex and from mother to baby. Shaking hands, eating together and mosquito bites do not spread it.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Một virus vào tế bào, nhiều virus đi ra.', 'One virus enters a cell; many leave.') },
        keyPoints: [
          { svg: figFive, alt: q('Năm bước.', 'Five steps.'), text: q('Bám, vào, làm phụ tùng, ráp, thoát.', 'Attach, enter, make parts, build, leave.') },
          { svg: figLock, alt: q('Gai khớp thụ thể.', 'Spike fits receptor.'), text: q('Gai khớp thụ thể mới vào được.', 'No fit with a receptor, no entry.') },
          { svg: figVac, alt: q('Kháng thể khoá virus.', 'Antibodies lock the virus.'), text: q('Vaccine dạy trước, thuốc chặn từng bước.', 'Vaccines teach early; drugs block steps.') }
        ],
        links: [
          { lesson: 'b10-cell', note: q('Ribosome của tế bào bị virus mượn để làm phụ tùng.', 'The virus borrows the cell’s ribosomes to make its parts.') },
          { lesson: 'b10-microbes', note: q('Vi khuẩn tự chia đôi; virus phải nhờ xưởng của tế bào.', 'Bacteria split by themselves; a virus needs a cell’s workshop.') },
          { lesson: 'b6-viruses', note: q('Lớp 6 con biết hình dạng virus; nay theo nó vào tận trong tế bào.', 'In grade 6 you saw its shape; now you follow it right into the cell.') }
        ]
      },
      practice: {
        questions: [
          mc('b10vi-p1', 'find-error',
            q('Hùng nói: “Vaccine là thuốc chữa bệnh. Khi nào bị sởi con mới cần đi tiêm.” Hùng sai ở đâu?', 'Hung says: “A vaccine is a cure. I need the measles jab just when I have measles.” What is wrong?'),
            [
              [q('Vaccine chỉ dành cho người già', 'Vaccines are just for old people'), q('Sổ tiêm của em bé có những mũi nào?', 'What jabs are in a baby’s record?')],
              [q('Bệnh sởi không có vaccine', 'There is no measles vaccine'), q('Xem lại chuyện mở đầu bài.', 'Look back at the story that opened the lesson.')],
              [q('Vaccine diệt virus thẳng tay nên tiêm lúc nào cũng kịp', 'A vaccine kills viruses directly, so any time will do'), q('Thứ gì trong cơ thể mới khoá virus?', 'What in the body does the locking?')],
              [q('Cơ thể cần vài tuần tập trước khi gặp virus', 'The body needs weeks to train beforehand'), q('Tiêm lúc đã ốm nặng thì tập không kịp nữa.', 'Once you are very ill it is too late to train.'), true]
            ],
            q('Trước khi có vaccine, mỗi năm sởi làm hơn hai triệu người chết, phần lớn là trẻ em.', 'Before the vaccine, measles killed over two million people a year, mostly children.'),
            { svg: figP1, alt: q('Người đang ốm và mũi tiêm có dấu hỏi.', 'A sick person and a jab with a question mark.') }),
          mc('b10vi-p2', 'what-if',
            q('Muốn vào tế bào T, nhiều chủng HIV phải bám vào một thụ thể tên là CCR5. Vài người sinh ra đã thiếu hẳn thụ thể này. Nếu HIV vào máu họ thì sao?', 'To enter a T cell, many HIV strains must hold a receptor called CCR5. A few people are born without it. What if HIV gets into their blood?'),
            [
              [q('Họ bệnh nặng hơn vì thiếu một bộ phận', 'They get more ill, as a part is missing'), q('Bộ phận bị thiếu là cửa vào hay là vũ khí?', 'Is the missing part a door or a weapon?')],
              [q('Virus đổi ngay sang sống trong nước tiểu', 'The virus at once moves to living in urine'), q('Trong nước tiểu có xưởng nào cho nó mượn không?', 'Is there a workshop to borrow there?')],
              [q('Virus không có cửa vào nên họ rất khó nhiễm', 'With no door to use, it can hardly infect them'), q('Chặn từ bước đầu thì các bước sau không xảy ra.', 'Block the first step and the rest never happen.'), true],
              [q('Không khác gì người thường', 'No different from anyone else'), q('Gai không có chỗ bám thì sao vào?', 'How would it enter with nothing to hold?')]
            ],
            q('Vài bệnh nhân đã khỏi HIV sau khi ghép tuỷ từ những người như vậy.', 'A few patients have been cured of HIV after a bone marrow transplant from such people.'),
            { svg: figP2, alt: q('Tế bào có thụ thể và tế bào không có thụ thể.', 'A cell with the receptor and one without.') }),
          mc('b10vi-p3', 'explain',
            q('Bị chó dại cắn rồi mới tiêm vaccine dại vẫn cứu được, nếu tiêm ngay. Vì sao với bệnh dại, tiêm sau khi nhiễm vẫn kịp?', 'After a bite from a rabid dog, a rabies vaccine still saves you if given at once. Why is there still time with rabies?'),
            [
              [q('Vì virus dại rất yếu, tự chết trong vài giờ', 'Because the rabies virus is weak and dies in hours'), q('Nếu yếu thế thì cần gì phải tiêm?', 'If it is so weak, why have the jab?')],
              [q('Vì virus dại bò rất chậm lên não', 'Because rabies creeps slowly to the brain'), q('Nó đi theo dây thần kinh, mất vài tuần. Kháng thể kịp ra trận.', 'It follows nerves for weeks, so antibodies come in time.'), true],
              [q('Vì vaccine dại là một loại kháng sinh mạnh', 'Because the rabies vaccine is a strong antibiotic'), q('Kháng sinh có tác dụng với virus không?', 'Do antibiotics work on viruses?')],
              [q('Vì chó dại chỉ truyền bệnh khi cắn đến lần thứ hai', 'Because a rabid dog passes it on just at its second bite'), q('Nước bọt vào vết thương ngay từ lần nào?', 'At which bite does saliva enter the wound?')]
            ],
            q('Bị chó, mèo cắn: rửa vết thương bằng xà phòng 15 phút rồi đi tiêm ngay. Khi đã phát bệnh thì hầu như không cứu được.', 'If a dog or cat bites: wash the wound with soap for 15 minutes and go for the jab at once. Once symptoms start, hardly anyone survives.'),
            { svg: figP3, alt: q('Virus đi chậm từ vết cắn lên não.', 'The virus moves slowly from the bite to the brain.') }),
          {
            id: 'b10vi-p4', type: 'numeric', kind: 'compute',
            prompt: q('Có 50 tế bào bị nhiễm, mỗi tế bào thả ra 100 virus. Cứ 20 virus mới thì chỉ 1 con gặp được tế bào lành. Vòng sau có bao nhiêu tế bào bị nhiễm?', '50 cells are infected and each frees 100 viruses. Just 1 in every 20 new viruses finds a healthy cell. How many cells are infected in the next round?'),
            figure: { svg: figP4, alt: q('50 tế bào, nhân 100, một phần 20 gặp tế bào.', '50 cells, times 100, one in 20 meets a cell.') },
            answer: 250, tolerance: 0, unit: q('tế bào', 'cells'),
            commonErrors: [
              { value: 5000, feedback: q('Đó là tổng số virus mới. Bao nhiêu trong số đó gặp tế bào?', 'That is all the new viruses. How many of them meet a cell?') },
              { value: 100000, feedback: q('Con đã nhân 20. Cứ 20 con mới được 1 thì nhân hay chia?', 'You multiplied by 20. If 1 in 20 succeeds, multiply or divide?') }
            ],
            wrongFeedback: q('Tính tổng số virus thả ra trước, rồi mới xét phần may mắn.', 'Find all the viruses freed first, then the lucky share.'),
            hint: q('50 × 100 = 5000. Chia thành các nhóm 20.', '50 × 100 = 5000. Split them into groups of 20.'),
            explain: q('5000 : 20 = 250, gấp 5 lần vòng trước. Thuốc và kháng thể làm phần may mắn ấy nhỏ lại.', '5000 : 20 = 250, which is 5 times the round before. Drugs and antibodies shrink that lucky share.')
          },
          {
            id: 'b10vi-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn hình vẽ cùng một virus ở bốn lúc. Đường xanh là màng tế bào, phía dưới là bên trong. Xếp theo thứ tự thời gian.', 'Four pictures show one virus at four moments. The blue-green line is the cell membrane, with the inside below. Put them in time order.'),
            figure: { svg: figP5, alt: q('A: phụ tùng nằm rời trong tế bào. B: virus đậu trên màng. C: nhiều virus ở ngoài và trong. D: chỉ có sợi gene bên trong.', 'A: loose parts inside. B: a virus sitting on the membrane. C: several viruses outside and in. D: just the thread of genes inside.') },
            items: [
              { text: q('Hình B', 'Picture B') },
              { text: q('Hình D', 'Picture D') },
              { text: q('Hình A', 'Picture A') },
              { text: q('Hình C', 'Picture C') }
            ],
            wrongFeedback: q('Lúc đầu virus ở phía nào của màng? Có phụ tùng rồi mới ráp được.', 'On which side does it begin? Parts must exist before they are put together.'),
            hint: q('Ở ngoài, gene vào trong, có phụ tùng, rồi có virus mới.', 'Outside, genes go in, parts appear, then new viruses.'),
            explain: q('Có một lúc trong tế bào không thấy con virus nào cả, chỉ có gene và phụ tùng rời.', 'For a while there is no whole virus in the cell at all, just genes and loose parts.')
          },
          mc('b10vi-p6', 'compute',
            q('Một người bệnh sởi gặp 15 người, ai chưa miễn dịch đều bị lây. Nếu 80% số đó đã tiêm và miễn dịch, bao nhiêu người bị lây?', 'A person with measles meets 15 people; anyone not immune catches it. If 80% of them have been vaccinated and are immune, how many catch it?'),
            [
              [q('3 người', '3 people'), q('Còn 20% chưa miễn dịch, tức một phần năm của 15.', '20% are not immune, one fifth of 15.'), true],
              [q('12 người', '12 people'), q('Đó là số người được bảo vệ.', 'That is how many are protected.')],
              [q('15 người', '15 people'), q('Người đã miễn dịch có bị lây không?', 'Do immune people catch it?')],
              [q('8 người', '8 people'), q('80% là 80 trong 100, không phải 8 trong 15.', '80% is 80 in 100, not 8 in 15.')]
            ],
            q('3 vẫn lớn hơn 1 nên dịch còn lan. Với sởi, cần khoảng 95% người tiêm thì dịch mới tắt.', '3 is still more than 1, so it goes on spreading. Measles needs about 95% vaccinated to die out.'),
            { svg: figP6, alt: q('Một người bệnh gặp 15 người, 80% đã tiêm.', 'One sick person meets 15 people, 80% vaccinated.') })
        ]
      },
      apply: {
        intro: q('Bánh xà phòng, chiếc máy tính, một người bạn cùng lớp: hiểu virus giúp con xử sự đúng.', 'A bar of soap, a computer, a classmate: knowing viruses helps you act rightly.'),
        questions: [
          mc('b10vi-a1', 'real-world',
            q('Rửa tay bằng xà phòng 20 giây phá được virus cúm, dù xà phòng không phải là thuốc. Nó làm bằng cách nào?', 'Washing with soap for 20 seconds destroys flu viruses, though soap is not a medicine. How does it work?'),
            [
              [q('Xà phòng xé rách lớp áo lipid của virus', 'Soap tears open its lipid envelope'), q('Áo rách thì gai mất chỗ đứng, virus hết vào được tế bào.', 'With no envelope the spikes have no hold and it cannot enter cells.'), true],
              [q('Xà phòng thơm nên virus không chịu được mùi', 'It smells nice and viruses cannot stand the scent'), q('Virus có mũi không? Xà phòng không mùi có tác dụng không?', 'Has a virus a nose? Does unscented soap work?')],
              [q('Xà phòng làm tay lạnh đi', 'Soap makes hands cold'), q('Virus giữ được lâu hơn ở chỗ lạnh hay chỗ nóng?', 'Do viruses last longer in the cold or the heat?')],
              [q('Xà phòng làm virus lớn lên rồi nổ tung ra', 'Soap makes viruses grow until they explode'), q('Virus có lớn lên bao giờ không?', 'Do viruses ever grow?')]
            ],
            q('Một đầu phân tử xà phòng ưa dầu, chui vào lớp lipid; đầu kia ưa nước, kéo nó ra.', 'One end of a soap molecule loves oil and digs into the lipid; the other loves water and pulls it apart.'),
            { svg: figA1, alt: q('Virus gặp bọt xà phòng, áo vỡ ra.', 'A virus meets soap bubbles and its envelope breaks.') }),
          mc('b10vi-a2', 'connect',
            q('Đoạn mã độc trong máy tính cũng được gọi là “virus”. Người ta chọn tên ấy vì hai thứ giống nhau ở điểm nào?', 'Harmful code in a computer is also called a “virus”. The name was chosen because the two are alike in what way?'),
            [
              [q('Cả hai đều rất nhỏ', 'Both are very small'), q('Bức ảnh nhỏ trong máy có bị gọi là virus không?', 'Is a small picture file called a virus?')],
              [q('Cả hai đều chết khi gặp nước xà phòng', 'Both die in soapy water'), q('Rửa máy tính bằng xà phòng có hết mã độc không?', 'Would washing a computer remove the code?')],
              [q('Cả hai đều do vi khuẩn trong không khí tạo ra', 'Both are made by germs floating in the air'), q('Ai viết ra mã độc?', 'Who writes harmful code?')],
              [q('Là bản lệnh phải mượn máy khác để tự chép', 'Orders copied by another’s machine'), q('Để yên một mình thì cả hai đều vô hại.', 'Left alone, both are harmless.'), true]
            ],
            q('Phần mềm diệt virus cũng nhận mặt mã độc như kháng thể, và cũng phải cập nhật luôn.', 'Antivirus software knows bad code by its face, as antibodies do, and needs updating too.'),
            { svg: figA2, alt: q('Virus cúm cạnh một máy tính chạy mã lệnh.', 'A flu virus next to a computer running code.') }),
          {
            id: 'b10vi-a3', type: 'open', kind: 'explain',
            prompt: q('Lớp con có một bạn sống chung với HIV, bạn uống thuốc đều. Vài phụ huynh muốn bạn nghỉ học. Con giải thích vì sao các bạn khác vẫn an toàn.', 'A classmate lives with HIV and takes medicine every day. Some parents want the child to leave school. Explain why the others are safe.'),
            figure: { svg: figA3, alt: q('Các bạn chơi, ăn chung; bên cạnh là giọt máu.', 'Children playing and eating together; beside them a drop of blood.') },
            points: [
              q('HIV chỉ lây qua máu, tình dục, và từ mẹ sang con.', 'HIV spreads just by blood, sex, and from mother to child.'),
              q('Học, chơi, ăn chung, ôm nhau đều không lây.', 'Studying, playing, eating together and hugging do not spread it.'),
              q('Thuốc giữ virus ở mức rất thấp; bạn cần được đi học như mọi người.', 'Medicine keeps the virus very low, and the child has a right to school.')
            ],
            model: q('HIV ra ngoài cơ thể thì mau hỏng, chỉ lây qua máu, tình dục và từ mẹ sang con. Ngồi học, chơi, ăn chung hay ôm nhau không lây. Bạn uống thuốc đều nên virus rất ít. Có ai chảy máu thì đeo găng rồi băng lại. Bạn cần được đi học và có bạn bè.', 'HIV is soon ruined outside the body. It spreads just by blood, sex and from mother to child. Studying, playing, eating together or hugging is safe. With daily medicine the virus is very low. If anyone bleeds, wear gloves and cover the cut. Our classmate needs school and friends.'),
            explain: q('Kể chuyện bệnh của người khác khi họ chưa cho phép là không nên, và pháp luật cũng bảo vệ điều đó.', 'Do not tell others about someone’s illness without their leave; the law protects this too.')
          }
        ],
        mission: q('Xoa một ít kim tuyến hoặc bột màu lên tay, rồi chạm vào tay nắm cửa, cốc, bàn. Đi tìm xem nó đã tới đâu. Rửa bằng nước không, rồi rửa bằng xà phòng: cách nào sạch hơn?', 'Rub a little glitter or coloured powder on your hands, then touch a door handle, a cup, a table. Track where it has gone. Rinse with water, then wash with soap: which cleans better?')
      },
      review: {
        cards: [
          { id: 'b10vi-r1', front: q('Kể năm bước nhân lên của virus.', 'Name the five steps of virus replication.'), back: q('Bám, vào, sinh tổng hợp, lắp ráp, phóng thích.', 'Attachment, entry, synthesis, assembly, release.') },
          { id: 'b10vi-r2', front: q('Vì sao mỗi virus chỉ nhiễm vài loại tế bào?', 'Why does each virus infect just a few kinds of cell?'), back: q('Gai của nó phải khớp thụ thể trên mặt tế bào.', 'Its spikes must fit a receptor on the cell.') },
          { id: 'b10vi-r3', front: q('HIV tấn công tế bào nào?', 'Which cells does HIV attack?'), back: q('Tế bào T của hệ miễn dịch.', 'T cells of the immune system.') },
          { id: 'b10vi-r4', front: q('Vì sao virus cúm đổi nhanh?', 'Why does the flu virus change fast?'), back: q('Gene là RNA, chép không soát lỗi nên hay sinh biến thể.', 'Its genes are RNA, copied without checking, so variants keep arising.') },
          { id: 'b10vi-r5', front: q('Vaccine giúp cơ thể thế nào?', 'How does a vaccine help?'), back: q('Cho xem trước gai virus để có sẵn kháng thể.', 'It shows the spike early so antibodies are ready.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
