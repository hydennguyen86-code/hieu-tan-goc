/* Lesson: p10-deform — Biến dạng của vật rắn, định luật Hooke (Vật lí 10, Chương VII, Bài 33). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-deform/spring-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (N\/m|kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var spring = M.spring, load = M.load;
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function road(y) { return path('M20,' + y + ' H380', GREY, 4); }
  function roof(x1, x2) { return path('M' + x1 + ',16 H' + x2, INK, 6); }
  function rest() { return path('M20,76 H270', GREY, 2, ' stroke-dasharray="6 5"'); }
  /** A lying coil from x of length L at height y. */
  function coil(x, y, L, c) { var n = 10, h = L / n, d = 'M' + x + ',' + y, i; for (i = 0; i < n; i++) d += ' L' + r1(x + h * (i + 0.5)) + ',' + (y + (i % 2 ? 13 : -13)); return path(d + ' L' + r1(x + L) + ',' + y, c || '#475569', 3.5); }
  function graph(more) { return path('M50,20 V150 H300', INK, 3) + same(34, 32, 'F') + same(322, 156, 'Δl') + more; }

  var figHook = card(coil(60, 40, 90) + coil(60, 100, 90) + go(160, 40, 200, 40, GREEN) + go(160, 100, 320, 100, RED) + coil(60, 150, 240, RED) + same(350, 60, '?', RED, 34), 176);

  /* learning part 1: stretching and squeezing */
  var figTypes = card(coil(120, 40, 160) + go(110, 40, 60, 40, BLUE) + go(290, 40, 340, 40, BLUE) + lab(200, 80, 'kéo: dài ra', 'pull: longer') + coil(165, 136, 70) + go(100, 136, 155, 136, RED) + go(300, 136, 245, 136, RED) + lab(200, 176, 'nén: ngắn lại', 'squeeze: shorter'), 206);
  var figBack = card(coil(40, 40, 110) + coil(40, 90, 190) + go(236, 90, 290, 90, BLUE) + coil(40, 140, 110) + path('M150,16 V164', GREY, 2, ' stroke-dasharray="6 5"') + lab(296, 136, 'thả: về như cũ', 'let go: back', GREEN), 176);
  var figLimit = card(coil(40, 40, 110) + coil(40, 90, 250, RED) + go(296, 90, 350, 90, RED) + coil(40, 140, 170, RED) + path('M150,16 V164', GREY, 2, ' stroke-dasharray="6 5"') + lab(306, 136, 'không về hết', 'not fully back', RED), 176);

  /* learning part 2: Hooke's law */
  var figForce = card(coil(60, 60, 170) + path('M58,30 V90', INK, 6) + box(230, 36, 50, 48) + go(290, 60, 350, 60, BLUE) + go(224, 24, 160, 24, RED) + lab(190, 116, 'lực đàn hồi kéo lại', 'the spring pulls back', RED), 156);
  var figHooke = card(roof(30, 270) + rest() + [[70, 1], [150, 2], [230, 3]].map(function (k) { return spring(k[0], 16, k[1] * 20) + load(k[0], 76 + k[1] * 20, k[1] * 3); }).join('') + same(330, 100, 'F = k·Δl', RED, 22) + same(70, 186, '1') + same(150, 186, '2') + same(230, 186, '3'), 200);
  var figK = card(roof(40, 260) + spring(90, 16, 12) + load(90, 88, 5) + spring(210, 16, 64, '#ea580c') + load(210, 140, 5) + lab(90, 146, 'cứng: k lớn', 'stiff: large k') + lab(318, 100, 'mềm: k nhỏ', 'soft: small k', '#c2410c'), 180);
  var figGraph = card(graph(path('M50,150 L220,30', BLUE, 5) + path('M50,150 L290,80', '#ea580c', 5) + lab(292, 34, 'dốc: cứng', 'steep: stiff', BLUE) + lab(322, 112, 'thoải: mềm', 'gentle: soft', '#c2410c')), 176);

  /* learning part 3 */
  var figTable = card(path('M30,80 Q200,104 370,80', '#92400e', 9) + path('M44,82 V160 M356,82 V160', '#92400e', 7) + box(150, 54, 100, 34, '#93c5fd') + go(200, 156, 200, 106, RED) + lab(120, 136, 'bàn đẩy', 'it pushes', RED), 176);

  var figBridge = card(path('M20,120 H380', '#475569', 9) + path('M80,20 V150 M320,20 V150', INK, 8) + path('M80,24 Q200,150 320,24', RED, 4) + [120, 160, 200, 240, 280].map(function (x) { var u = (x - 80) / 240; return path('M' + x + ',' + r1(24 + 252 * u * (1 - u)) + ' V116', GREY, 3); }).join('') + box(180, 92, 44, 22, '#93c5fd') + lab(200, 156, 'cáp dãn rất ít', 'a tiny stretch'), 190);

  /* questions */
  var figC1 = card(box(100, 60, 200, 20, '#c4b5fd') + '<g transform="rotate(90 150 114)">' + coil(116, 114, 68) + '</g><g transform="rotate(90 250 114)">' + coil(216, 114, 68) + '</g>' + road(150) + dot(200, 22, 14, '#fcd3a5') + path('M200,36 V58', '#7c3aed', 12) + same(340, 100, '?', RED, 32), 166);
  var figC2 = card(graph(path('M50,150 L170,60 Q196,42 290,38', BLUE, 5) + '<circle cx="250" cy="42" r="22" fill="none" stroke="' + RED + '" stroke-width="3"/>' + same(340, 50, '?', RED, 32)), 176);
  var figP1 = card(roof(40, 230) + spring(90, 16, 0) + spring(200, 16, 26) + load(200, 102, 6) + same(90, 104, '20 cm', ORANGE) + same(270, 80, '26 cm', ORANGE) + same(200, 156, '6 N', BLUE) + same(334, 126, 'k = ?', RED), 172);
  var figP2 = card(roof(40, 260) + spring(90, 16, 20) + load(90, 96, 5) + spring(210, 16, 0) + spring(210, 76, 0, '#ea580c') + load(210, 136, 5) + same(310, 90, '?', RED, 34), 176);
  var figP3 = card(box(150, 12, 70, 150, '#f8fafc') + [40, 62, 84, 106, 128].map(function (y) { return path('M154,' + y + ' H178', INK, 3); }).join('') + path('M188,84 H214', RED, 5) + lab(300, 60, 'vạch chia', 'scale marks') + same(300, 126, '?', RED, 32), 176);
  var figP4 = card(roof(60, 200) + spring(130, 16, 40) + load(130, 116, 8) + same(270, 60, '80 N/m', BLUE) + lab(270, 128, '1,2 kg', '1.2 kg') + same(60, 100, '?', RED, 32), 170);
  var figP5 = card(roof(40, 360) + [70, 150, 230, 310].map(function (x, i) { return spring(x, 16, 22, ['#475569', '#ea580c', '#1d4ed8', '#15803d'][i]) + load(x, 98, [2, 4, 7, 8][i]); }).join('') + same(190, 160, 'Δl = ?', RED), 174);
  var figP6 = card(roof(40, 330) + spring(80, 16, 0) + spring(180, 16, 14) + load(180, 90, 4) + spring(290, 16, 42) + load(290, 118, 9) + same(80, 104, '24 cm', ORANGE) + same(180, 136, '5 N', BLUE) + same(236, 60, '26 cm', ORANGE) + same(290, 170, '15 N', BLUE) + same(360, 90, '?', RED, 32), 184);
  var figA1 = card(path('M20,146 H150 Q180,176 210,146 H380', GREY, 5) + dot(120, 122, 22, '#e2e8f0') + dot(280, 122, 22, '#e2e8f0') + '<g transform="rotate(90 120 76)">' + coil(94, 76, 52) + '</g><g transform="rotate(90 280 76)">' + coil(254, 76, 52) + '</g>' + box(96, 28, 210, 22, '#93c5fd') + same(350, 80, '?', RED, 32), 176);
  var figA2 = card('<circle cx="130" cy="96" r="78" fill="none" stroke="#64748b" stroke-width="3" stroke-dasharray="7 6"/>' + coil(130, 96, 64) + dot(208, 96, 13, '#f97316') + dot(130, 96, 5, INK) + go(208, 114, 208, 164, GREEN) + lab(310, 40, '0,4 kg', '0.4 kg') + same(262, 146, '3 m/s', GREEN) + lab(310, 90, '0,6 m', '0.6 m', ORANGE), 188);
  var figA3 = card(box(120, 74, 130, 80, '#e2e8f0') + dot(185, 116, 28, '#f8fafc') + path('M185,116 L200,98', RED, 4) + path('M96,66 H274', INK, 6) + path('M185,66 V74', INK, 5) + box(130, 10, 110, 52, '#94a3b8') + lab(320, 40, 'quá nặng', 'too heavy', RED) + same(320, 126, '?', RED, 32), 170);
  var figSummary = card(roof(30, 170) + spring(100, 16, 40) + load(100, 116, 8) + go(150, 78, 150, 114, ORANGE) + same(182, 104, 'Δl', ORANGE) + same(300, 90, 'F = k·Δl', RED, 28), 166);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-deform',
    version: 1,
    minutes: 35,
    summary: q('Con phân biệt được biến dạng đàn hồi với biến dạng còn lại, và dùng định luật Hooke để tính lực, độ dãn, độ cứng.', 'Tell elastic from lasting deformation, and use Hooke’s law to find force, stretch and stiffness.'),
    terms: [q('biến dạng đàn hồi', 'elastic deformation'), q('giới hạn đàn hồi', 'elastic limit'), q('độ cứng', 'stiffness'), q('định luật Hooke', 'Hooke’s law')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phạm Minh Khoa', verified: '2026-12-27', title: q('Biến dạng của vật rắn, Vật lí 10', 'Deformation of solids, grade 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=4sxSIfzjWB4' },
      { kind: 'video', lang: 'en', source: 'Flipping Physics', verified: '2026-12-27', title: q('Giới thiệu định luật Hooke (tiếng Anh)', 'Hooke’s Law Introduction - Force of a Spring'), url: 'https://www.youtube.com/watch?v=EbVeoJBjHTw' }
    ],
    steps: {
      hook: {
        scenario: q('Con tháo lò xo trong bút bi ra nghịch. Kéo nhẹ rồi thả, nó co lại như cũ. Kéo thật mạnh, nó dài ngoằng ra và không co lại nữa.', 'You take the spring out of a pen. Pull gently, let go, and it springs back. Pull really hard and it stays long and never recovers.'),
        prompt: q('Lần sau có gì khác?', 'What was different the second time?'),
        figure: { svg: figHook, alt: q('Lò xo kéo nhẹ và lò xo kéo mạnh bị dài ra.', 'A spring pulled gently and one pulled hard that stayed long.') },
        options: [
          { text: q('Lò xo đã mệt sau nhiều lần kéo', 'The spring got tired after many pulls') },
          { text: q('Lực kéo vượt quá mức nó chịu được', 'The pull went past what it could take') },
          { text: q('Tay con làm lò xo nóng lên', 'Your hand warmed the spring') }
        ],
        answer: 1,
        reveal: q('Vật nào cũng có một giới hạn. Dưới mức đó, hình dạng tự trở về. Vượt mức đó, bên trong kim loại đã xê dịch hẳn, không trở về được nữa. Kĩ sư tính cầu, cánh máy bay hay ốc vít đều phải ở dưới mức này.', 'Everything has a limit. Below it, the shape comes back. Beyond it, the metal inside has shifted for good. Engineers keep bridges, aircraft wings and bolts below that level.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the result. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-deform/spring-lab',
        tasks: [
          { id: 'p10de-t1', auto: true, text: q('Mở Treo thêm vật. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Add a load. Get 4 cases right on the first guess.') },
          { id: 'p10de-t2', auto: true, text: q('Mở Đọc đồ thị. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Read the graph. Get 4 cases right on the first guess.') },
          { id: 'p10de-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: con bấm bút bi thì lò xo bên trong bị kéo hay bị nén?', 'Answer for yourself, then tick: when you click a pen, is its spring stretched or squeezed?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Kéo, nén, rồi thả', 'Pull, squeeze, let go'),
            items: [
              { svg: figTypes, alt: q('Lò xo bị kéo dài ra; lò xo bị nén ngắn lại.', 'A spring pulled longer; a spring squeezed shorter.'), text: q('Hai lực kéo ra hai phía làm vật dài thêm: **biến dạng kéo**. Hai lực ép vào làm vật ngắn đi: **biến dạng nén**.', 'Two outward pulls make it longer: **stretching**. Two inward pushes make it shorter: **compression**.') },
              { svg: figBack, alt: q('Kéo lò xo rồi thả, nó về đúng chiều dài cũ.', 'Pull a spring, let go, and it returns to its old length.'), text: q('Thả ra mà trở về như cũ thì gọi là **biến dạng đàn hồi**.', 'If it returns when you let go, the deformation is **elastic**.') },
              { svg: figLimit, alt: q('Kéo quá mạnh rồi thả, lò xo vẫn dài hơn cũ.', 'Pulled too hard, the spring stays longer.'), text: q('Kéo quá **giới hạn đàn hồi** thì vật không về hết. Nó đã dài ra hẳn.', 'Past the **elastic limit** it does not fully return. It stays longer for good.') }
            ]
          },
          { type: 'check', question: mc('p10de-c1', 'predict',
            q('Con ngồi xuống ghế nệm, lò xo trong ghế bị nén. Lò xo tác dụng lực lên con về phía nào?', 'You sit on a cushioned chair and squeeze its springs. Which way do the springs push you?'),
            [
              [q('Kéo con xuống, vì lò xo đang đi xuống', 'Down, as the springs are moving down'), q('Nếu vậy thì cái gì đang đỡ con?', 'Then what is holding you up?')],
              [q('Đẩy lên, vì nó muốn dài lại như cũ', 'Up, as they want their old length back'), q('Lực của lò xo luôn chống lại biến dạng.', 'A spring always pushes against its deformation.'), true],
              [q('Không tác dụng gì khi con đã ngồi yên', 'No force at all once you sit still'), q('Rút hết lò xo ra thì con có ngồi yên được không?', 'With the springs gone, would you still sit there?')],
              [q('Đẩy sang hai bên', 'Out to both sides'), q('Lò xo bị nén theo chiều nào?', 'Along which line are they squeezed?')]
            ],
            q('Con ngồi yên được là vì lực ấy vừa bằng trọng lượng của con.', 'You sit still because that push just balances your weight.'),
            { svg: figC1, alt: q('Người ngồi trên nệm có hai lò xo.', 'A person sitting on a cushion with two springs.') }) },
          {
            type: 'chain',
            title: q('Lực đàn hồi tính thế nào?', 'How large is the spring’s force?'),
            items: [
              { svg: figForce, alt: q('Kéo vật sang phải, lò xo kéo lại sang trái.', 'The block is pulled right, the spring pulls back left.'), text: q('**Lực đàn hồi** luôn ngược với chiều biến dạng: bị kéo thì kéo lại, bị nén thì đẩy ra.', 'The **elastic force** always opposes the change: stretched, it pulls back; squeezed, it pushes out.') },
              { svg: figHooke, alt: q('Treo 1, 2, 3 vật thì độ dãn cũng 1, 2, 3 phần.', 'With 1, 2, 3 loads the stretch is 1, 2, 3 parts.'), text: q('Thêm bao nhiêu lực thì dãn thêm bấy nhiêu phần. **Định luật Hooke**: F = k·Δl, trong giới hạn đàn hồi.', 'Add equal loads and it stretches by equal steps. **Hooke’s law**: F = k·Δl, within the elastic limit.') },
              { svg: figK, alt: q('Cùng vật nặng, lò xo cứng dãn ít, lò xo mềm dãn nhiều.', 'The same load stretches the stiff spring a little and the soft one a lot.'), text: q('k là **độ cứng**, đơn vị N/m. Lò xo càng cứng, k càng lớn, càng khó kéo.', 'k is the **stiffness**, in N/m. The stiffer the spring, the larger k and the harder to stretch.') },
              { svg: figGraph, alt: q('Đồ thị lực theo độ dãn: đường dốc là lò xo cứng.', 'Force against stretch: the steep line is the stiff spring.'), text: q('Vẽ lực theo độ dãn thì được đường thẳng qua gốc. Đường càng dốc, lò xo càng cứng.', 'Plot force against stretch and you get a straight line through the origin. Steeper means stiffer.') }
            ]
          },
          { type: 'check', question: mc('p10de-c2', 'explain',
            q('Một nhóm treo thêm dần vật nặng và vẽ đồ thị. Lúc đầu đường rất thẳng, về cuối thì cong đi. Đoạn cong cho biết điều gì?', 'A group adds loads and plots a graph. The line starts out straight but bends near the end. What does the bend tell them?'),
            [
              [q('Nhóm đo sai, vì đồ thị lúc nào cũng phải thẳng', 'They measured badly, as it must always be straight'), q('Hooke có đúng với mọi lực không, hay chỉ tới một mức?', 'Does Hooke’s law hold for any force, or up to a point?')],
              [q('Lò xo cứng hơn trước', 'The spring got stiffer'), q('Ở đoạn cong, thêm một chút lực thì dãn ít hay nhiều?', 'On the bend, does a little more force stretch it a little or a lot?')],
              [q('Lò xo đã bị kéo quá mức chịu đựng', 'The spring has been pulled too far'), q('F và Δl không còn tỉ lệ thuận nữa.', 'F and Δl are no longer proportional.'), true],
              [q('Các vật nặng treo sau nhẹ hơn', 'The later loads were lighter'), q('Trục đứng là lực đo được, đã tính cả vật nặng rồi.', 'The upright axis is the force itself, loads included.')]
            ],
            q('Bỏ hết vật ra, chiếc lò xo ấy sẽ dài hơn lúc đầu.', 'Take the loads off and that spring will be longer than before.'),
            { svg: figC2, alt: q('Đồ thị thẳng rồi cong ở cuối, đoạn cong được khoanh đỏ.', 'A graph that is straight then bends; the bend is circled in red.') }) },
          {
            type: 'chain',
            title: q('Không chỉ có lò xo', 'Not just springs'),
            items: [
              { svg: figTable, alt: q('Mặt bàn hơi võng xuống dưới quyển sách và đẩy sách lên.', 'A table sags slightly under a book and pushes it up.'), text: q('Mặt bàn cũng võng xuống một chút xíu dưới quyển sách. Chính biến dạng ấy đẩy sách lên.', 'A table also sags a tiny bit under a book. That small deformation is what pushes the book up.') },
              { svg: figBridge, alt: q('Cầu treo với dây cáp thép và một chiếc xe.', 'A suspension bridge with steel cables and a car.'), text: q('Cáp thép của cầu treo cũng dãn như lò xo rất cứng. Xe qua rồi, cáp trở về như cũ.', 'The steel cables of a bridge stretch too, like very stiff springs. Once the car has passed, they return.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Δl là phần dài thêm hoặc ngắn đi, không phải cả chiều dài lò xo. Tính k theo N/m thì phải đổi xentimét ra mét.', 'Δl is the extra length or the loss, not the whole length. For k in N/m, change centimetres to metres.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Lò xo dãn Δl, F = k·Δl.', 'A spring stretched by Δl, F = k·Δl.') },
        keyPoints: [
          { svg: figBack, alt: q('Thả ra thì về như cũ.', 'Let go and it returns.'), text: q('Đàn hồi: thôi tác dụng lực thì trở về như cũ.', 'Elastic: it returns when the force is gone.') },
          { svg: figHooke, alt: q('F = k·Δl.', 'F = k·Δl.'), text: q('Trong giới hạn đàn hồi: F = k·Δl.', 'Within the elastic limit: F = k·Δl.') },
          { svg: figK, alt: q('Cứng thì k lớn.', 'Stiff means large k.'), text: q('k càng lớn, lò xo càng cứng.', 'The larger k, the stiffer the spring.') }
        ],
        links: [
          { lesson: 'p10-weight-tension', note: q('Vật treo đứng yên: lực đàn hồi bằng trọng lượng.', 'A hanging load at rest: the elastic force equals the weight.') },
          { lesson: 'p10-force-sum', note: q('Các lực cân bằng cho biết lò xo phải kéo mạnh bao nhiêu.', 'Balanced forces tell you how hard the spring must pull.') }
        ]
      },
      practice: {
        questions: [
          mc('p10de-p1', 'find-error',
            q('Lò xo dài 20 cm. Treo vật 6 N thì nó dài 26 cm. Tú tính k = 6 : 0,26. Tú sai ở đâu?', 'A spring is 20 cm long. With a 6 N load it is 26 cm long. Tu works out k = 6 : 0.26. Where is the mistake?'),
            [
              [q('Phải nhân lực với chiều dài chứ không phải đem chia', 'He should multiply the force by the length, not divide'), q('Từ F = k·Δl, muốn có k thì làm phép gì?', 'From F = k·Δl, how do you get k?')],
              [q('Không cần đổi ra mét khi tính k theo N/m', 'There is no need for metres when k is in N/m'), q('N/m nghĩa là niutơn trên mấy mét?', 'What does the m in N/m stand for?')],
              [q('Phải dùng 0,2 m', 'He should use 0.2 m'), q('0,2 m là chiều dài lúc chưa treo. Nó có do lực 6 N gây ra không?', '0.2 m is the length with no load. Did the 6 N cause it?')],
              [q('Tú lấy cả chiều dài thay cho phần dài thêm', 'He used the whole length, not the extra part'), q('Δl = 26 − 20 = 6 cm = 0,06 m.', 'Δl = 26 − 20 = 6 cm = 0.06 m.'), true]
            ],
            q('Tính đúng: 6 : 0,06 = 100 N/m.', 'Done correctly: 6 : 0.06 = 100 N/m.'),
            { svg: figP1, alt: q('Lò xo 20 cm; treo 6 N thì dài 26 cm.', 'A 20 cm spring; with 6 N it is 26 cm long.') }),
          mc('p10de-p2', 'what-if',
            q('Một lò xo treo một vật. Nay móc thêm một lò xo y hệt nối tiếp bên dưới, rồi treo đúng vật ấy. Bỏ qua khối lượng lò xo. Tổng độ dãn thay đổi thế nào?', 'A spring holds a load. Now hook an identical spring below it, end to end, and hang the same load. Ignore the springs’ mass. How does the total stretch change?'),
            [
              [q('Không đổi, vì vật nặng vẫn như cũ', 'No change, as the load is the same'), q('Mỗi lò xo có dãn như trước không? Có mấy lò xo?', 'Does each spring stretch as before? How many are there?')],
              [q('Còn một nửa, vì hai lò xo chia đôi vật nặng', 'Half, as the two springs share the load'), q('Lò xo trên có phải giữ cả vật không?', 'Does the top spring hold the whole load?')],
              [q('Gấp hai, vì lò xo nào cũng chịu trọn vật', 'Double, as each one bears the full load'), q('Mỗi lò xo dãn như cũ, hai lò xo thì cộng lại.', 'Each stretches as before, and the two add up.'), true],
              [q('Chỉ lò xo dưới dãn', 'Just the lower one stretches'), q('Lò xo trên không bị kéo thì vật treo vào đâu?', 'If the top one is not pulled, what holds everything?')]
            ],
            q('Lò xo dài gấp đôi thì mềm gấp đôi. Ngược lại, cắt đôi lò xo thì mỗi nửa cứng gấp đôi.', 'A spring twice as long is twice as soft. Cut one in half, and each half is twice as stiff.'),
            { svg: figP2, alt: q('Một lò xo treo vật và hai lò xo nối tiếp treo cùng vật.', 'One spring with a load, and two in line with the same load.') }),
          mc('p10de-p3', 'explain',
            q('Vạch chia trên lực kế lò xo cách đều nhau. Nhờ đâu mà chia đều được?', 'The marks on a spring balance are evenly spaced. What makes that possible?'),
            [
              [q('Người ta chia đều cho đẹp, còn số đọc chỉ gần đúng', 'It looks neat, and the readings are just rough'), q('Lực kế dùng để đo. Chia sai thì đo làm gì?', 'It is for measuring. Would wrong marks be any use?')],
              [q('Lực tăng đều thì lò xo dãn đều', 'Equal steps of force give equal stretch'), q('Đó là vì F tỉ lệ thuận với Δl.', 'That is because F is proportional to Δl.'), true],
              [q('Lò xo nào cũng có các vòng cách đều nhau', 'Every spring has evenly spaced turns'), q('Dây cao su không có vòng nào. Nó có dãn khi kéo không?', 'A rubber band has no turns. Does it stretch?')],
              [q('Trọng lực ở mọi nơi trên thang chia đều như nhau', 'Gravity is the same all along the scale'), q('Kéo ngang thì lực kế có còn đo được không?', 'Does the balance still work when pulled sideways?')]
            ],
            q('Dây cao su không theo định luật Hooke tốt như thế, nên không ai làm lực kế bằng dây cao su.', 'Rubber follows Hooke’s law poorly, so nobody makes balances out of rubber bands.'),
            { svg: figP3, alt: q('Lực kế có các vạch cách đều.', 'A spring balance with evenly spaced marks.') }),
          {
            id: 'p10de-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lò xo có độ cứng 80 N/m. Treo vật 1,2 kg vào, lấy g = 10 m/s². Khi vật đứng yên, lò xo dãn bao nhiêu xentimét?', 'A spring has stiffness 80 N/m. Hang a 1.2 kg load on it and take g = 10 m/s². With the load at rest, how many centimetres does it stretch?'),
            figure: { svg: figP4, alt: q('Lò xo 80 N/m treo vật 1,2 kg.', 'An 80 N/m spring holding a 1.2 kg load.') },
            answer: 15, tolerance: 0.05, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 0.15, feedback: q('Đó là số mét. Đề bài hỏi xentimét.', 'That is in metres. The question asks for centimetres.') },
              { value: 1.5, feedback: q('Con dùng khối lượng thay cho lực. Trọng lượng của vật là bao nhiêu niutơn?', 'You used the mass as the force. What is the weight in newtons?') }
            ],
            wrongFeedback: q('Tìm trọng lượng trước, rồi chia cho k, rồi đổi đơn vị.', 'Find the weight first, divide by k, then change the unit.'),
            hint: q('Vật đứng yên nên lực đàn hồi bằng trọng lượng.', 'The load is at rest, so the elastic force equals the weight.'),
            explain: q('F = 1,2 × 10 = 12 N. Δl = 12 : 80 = 0,15 m = 15 cm.', 'F = 1.2 × 10 = 12 N. Δl = 12 : 80 = 0.15 m = 15 cm.')
          },
          {
            id: 'p10de-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp theo độ dãn của lò xo, từ nhỏ tới lớn.', 'Order these by how much the spring stretches, smallest first.'),
            figure: { svg: figP5, alt: q('Bốn lò xo khác nhau treo bốn vật khác nhau.', 'Four different springs with four different loads.') },
            items: [
              { text: q('Lực 2 N, k = 200 N/m', '2 N, k = 200 N/m') },
              { text: q('Lực 6 N, k = 300 N/m', '6 N, k = 300 N/m') },
              { text: q('Lực 10 N, k = 250 N/m', '10 N, k = 250 N/m') },
              { text: q('Lực 14 N, k = 200 N/m', '14 N, k = 200 N/m') }
            ],
            wrongFeedback: q('Độ dãn là F : k. Tính cho từng lò xo.', 'The stretch is F : k. Work it out for each.'),
            hint: q('Lực lớn mà lò xo cứng thì chưa chắc dãn nhiều.', 'A large force on a stiff spring need not stretch it far.'),
            explain: q('Lần lượt 1; 2; 4 và 7 cm.', 'They stretch 1, 2, 4 and 7 cm in turn.')
          },
          mc('p10de-p6', 'compute',
            q('Lò xo dài 24 cm khi chưa treo gì. Treo 5 N thì nó dài 26 cm. Treo 15 N, vẫn trong giới hạn đàn hồi, thì nó dài bao nhiêu?', 'A spring is 24 cm long with no load. With 5 N it is 26 cm long. How long is it with 15 N, still within its elastic limit?'),
            [
              [q('30 cm', '30 cm'), q('Dãn thêm 2 × 3 = 6 cm, cộng với 24 cm.', 'It gains 2 × 3 = 6 cm on top of 24 cm.'), true],
              [q('78 cm', '78 cm'), q('Con nhân ba cả chiều dài. Cái nào mới tỉ lệ với lực?', 'You tripled the whole length. Which part is proportional to the force?')],
              [q('6 cm', '6 cm'), q('Đó là phần dài thêm. Đề bài hỏi cả lò xo.', 'That is the extra part. The question asks for the whole spring.')],
              [q('36 cm', '36 cm'), q('Con cộng 10 N vào 26 cm. Lực và chiều dài không cộng được với nhau.', 'You added 10 N to 26 cm. A force and a length cannot be added.')]
            ],
            q('Độ cứng của nó là 5 : 0,02 = 250 N/m.', 'Its stiffness is 5 : 0.02 = 250 N/m.'),
            { svg: figP6, alt: q('Lò xo 24 cm; treo 5 N dài 26 cm; treo 15 N chưa biết.', 'A 24 cm spring; 26 cm with 5 N; unknown with 15 N.') })
        ]
      },
      apply: {
        intro: q('Giảm xóc, cân, cầu treo: đều sống nhờ biến dạng đàn hồi.', 'Shock absorbers, scales, bridges: all live on elastic deformation.'),
        questions: [
          mc('p10de-a1', 'real-world',
            q('Xe máy có lò xo giảm xóc giữa bánh và khung. Khi bánh sụp ổ gà, người ngồi đỡ bị dằn hơn nhiều. Vì sao?', 'A motorbike has springs between its wheels and frame. When a wheel hits a pothole, the rider is jolted far less. Why?'),
            [
              [q('Lò xo nén dần, nên lực truyền lên người nhỏ đi', 'The springs give gradually, so less force gets through'), q('Cú va được kéo dài ra, như nệm hay túi khí.', 'The blow is spread over time, as with a mat or an airbag.'), true],
              [q('Lò xo làm cho xe nhẹ đi, nên bánh không chạm vào ổ gà nữa', 'The springs make the bike so light that the wheel misses the hole'), q('Bánh xe có tránh được ổ gà không?', 'Does the wheel really miss it?')],
              [q('Lò xo giữ chặt bánh vào khung', 'The springs lock the wheel to the frame'), q('Nếu giữ chặt thì cú xóc truyền lên khung nhiều hơn hay ít hơn?', 'If it were locked, would more or less of the jolt get through?')],
              [q('Lò xo nuốt mất trọng lực của người ngồi', 'The springs swallow the rider’s weight'), q('Trọng lực của người có đổi khi ngồi lên lò xo không?', 'Does your weight change when you sit on a spring?')]
            ],
            q('Bên trong còn có ống dầu, để xe không nhún mãi như con lắc.', 'There is an oil damper inside too, so that the bike does not keep bouncing.'),
            { svg: figA1, alt: q('Thân xe trên hai lò xo, bánh xe tới ổ gà.', 'A frame on two springs with wheels near a pothole.') }),
          mc('p10de-a2', 'connect',
            q('Viên bi 0,4 kg gắn vào lò xo 50 N/m, quay đều trên bàn trơn với tốc độ 3 m/s, cách tâm 0,6 m. Lò xo dãn bao nhiêu?', 'A 0.4 kg ball on a 50 N/m spring goes round on a smooth table at a steady 3 m/s, 0.6 m from the centre. How far is the spring stretched?'),
            [
              [q('8 cm', '8 cm'), q('Con dùng trọng lượng 4 N. Trên bàn nằm ngang, lò xo có đỡ trọng lượng không?', 'You used the 4 N weight. On a level table, does the spring hold it up?')],
              [q('4 cm', '4 cm'), q('Con quên bình phương tốc độ.', 'You forgot to square the speed.')],
              [q('0,12 cm', '0.12 cm'), q('0,12 là số mét.', '0.12 is in metres.')],
              [q('12 cm', '12 cm'), q('Lực hướng tâm 0,4 × 9 : 0,6 = 6 N. Chia cho 50 N/m.', 'The centripetal force is 0.4 × 9 : 0.6 = 6 N. Divide by 50 N/m.'), true]
            ],
            q('Lực đàn hồi ở đây giữ vai trò lực hướng tâm.', 'Here the elastic force does the centripetal job.'),
            { svg: figA2, alt: q('Bi gắn lò xo quay tròn, 0,4 kg, 3 m/s, 0,6 m.', 'A ball on a spring going round: 0.4 kg, 3 m/s, 0.6 m.') }),
          {
            id: 'p10de-a3', type: 'open', kind: 'explain',
            prompt: q('Trên cân lò xo nhà bếp có ghi “tối đa 5 kg”. Nếu ai đó đứng hẳn lên cân thì sau đó cân còn đúng không? Vì sao?', 'A kitchen spring scale says “max 5 kg”. If someone stands on it, will it still be right afterwards? Why?'),
            figure: { svg: figA3, alt: q('Vật quá nặng đặt trên cân đồng hồ lò xo.', 'A load far too heavy on a dial scale.') },
            points: [
              q('Lò xo trong cân bị biến dạng quá giới hạn đàn hồi.', 'The spring inside is deformed past its elastic limit.'),
              q('Bỏ vật ra, lò xo không trở về hình dạng cũ.', 'With the load off, it does not return to its old shape.'),
              q('Kim không về số 0, nên các lần cân sau đều sai.', 'The needle does not go back to 0, so later readings are wrong.')
            ],
            model: q('Cân không còn đúng nữa. Người nặng hơn 5 kg rất nhiều nên lò xo bị biến dạng quá giới hạn đàn hồi. Bước xuống rồi, lò xo vẫn không về như cũ. Kim lệch khỏi số 0, và những lần cân sau đều sai.', 'No, it will not. A person is far more than 5 kg, so the spring is deformed past its elastic limit. Even after they step off, it does not recover. The needle sits off 0, and later readings are wrong.'),
            explain: q('Vì vậy cân, cần cẩu và thang máy đều ghi mức tải tối đa.', 'That is why scales, cranes and lifts all state a maximum load.')
          }
        ],
        mission: q('Treo một sợi dây chun, móc vào đó một túi nhỏ. Cho thêm từng thìa gạo và đo chiều dài dây mỗi lần. Vẽ các điểm lên giấy: chúng có thẳng hàng không?', 'Hang up a rubber band with a small bag on it. Add rice a spoonful at a time and measure the band each time. Plot the points: do they make a straight line?')
      },
      review: {
        cards: [
          { id: 'p10de-r1', front: q('Biến dạng đàn hồi là gì?', 'What is elastic deformation?'), back: q('Biến dạng mà khi thôi tác dụng lực, vật trở về như cũ.', 'One that disappears when the force is taken away.') },
          { id: 'p10de-r2', front: q('Vượt giới hạn đàn hồi thì sao?', 'What happens past the elastic limit?'), back: q('Vật không trở về hẳn, và không còn theo định luật Hooke.', 'It does not fully recover and no longer follows Hooke’s law.') },
          { id: 'p10de-r3', front: q('Định luật Hooke?', 'What is Hooke’s law?'), back: q('F = k·Δl, trong giới hạn đàn hồi.', 'F = k·Δl, within the elastic limit.') },
          { id: 'p10de-r4', front: q('Δl là gì?', 'What is Δl?'), back: q('Phần dài thêm hoặc ngắn đi so với lúc chưa có lực.', 'The extra length, or the loss, compared with no force.') },
          { id: 'p10de-r5', front: q('Độ cứng k cho biết điều gì?', 'What does the stiffness k tell you?'), back: q('Cần bao nhiêu niutơn để dãn một mét. k lớn là lò xo cứng.', 'How many newtons stretch it by a metre. Large k is stiff.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
